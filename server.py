import io
import json
import os
import tempfile
import threading
import time
import urllib.parse
import wave
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import numpy as np

os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")

APP_DIR = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "8123"))
CPU_THREADS = min(8, os.cpu_count() or 4)

_model_lock = threading.Lock()
_models = {}       # 'fast' -> tiny, 'accurate' -> base
_model_errors = {}
_loading_keys = set()


def _warmup_model(model):
    try:
        dummy = np.zeros(8000, dtype=np.float32)
        list(model.transcribe(
            dummy,
            language="zh",
            beam_size=1,
            best_of=1,
            temperature=0.0,
            without_timestamps=True,
            max_new_tokens=8,
            condition_on_previous_text=False
        )[0])
    except Exception:
        pass


def load_model(mode: str = "fast"):
    key = "accurate" if mode == "accurate" else "fast"
    model_name = "base" if key == "accurate" else "tiny"

    with _model_lock:
        if key in _models or key in _loading_keys:
            return
        _loading_keys.add(key)

    try:
        from faster_whisper import WhisperModel
        t0 = time.time()
        model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=CPU_THREADS)
        _warmup_model(model)
        with _model_lock:
            _models[key] = model
            _loading_keys.discard(key)
        print(f"[ASR] faster-whisper '{model_name}' ({key}) ready & warmed in {time.time() - t0:.2f}s", flush=True)
    except Exception as exc:
        with _model_lock:
            _model_errors[key] = str(exc)
            _loading_keys.discard(key)
        print(f"[ASR] Failed to load '{model_name}': {exc}", flush=True)


def get_model(mode: str = "fast"):
    key = "accurate" if mode == "accurate" else "fast"
    if key in _models:
        return _models[key]
    load_model(key)
    for _ in range(120):
        if key in _models or key in _model_errors:
            break
        time.sleep(0.15)
    return _models.get(key)


def trim_silence(arr: np.ndarray, thresh: float = 0.014, pad_samples: int = 1200) -> np.ndarray:
    nz = np.where(np.abs(arr) > thresh)[0]
    if len(nz) == 0:
        return arr
    start = max(0, int(nz[0]) - pad_samples)
    end = min(len(arr), int(nz[-1]) + pad_samples)
    return arr[start:end]


def decode_audio_to_16k_float32(raw_bytes: bytes, content_type: str = "") -> np.ndarray:
    is_wav = raw_bytes[:4] == b"RIFF" or "wav" in content_type.lower()
    if is_wav:
        try:
            with wave.open(io.BytesIO(raw_bytes), "rb") as wf:
                n_channels = wf.getnchannels()
                sampwidth = wf.getsampwidth()
                rate = wf.getframerate()
                frames = wf.readframes(wf.getnframes())
            if sampwidth == 2 and rate == 16000 and n_channels == 1:
                arr = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
                return trim_silence(arr)
        except Exception:
            pass

    import av
    suffix = ".wav"
    ct = content_type.lower()
    if "webm" in ct:
        suffix = ".webm"
    elif "mpeg" in ct or "mp3" in ct:
        suffix = ".mp3"
    elif "mp4" in ct or "m4a" in ct:
        suffix = ".m4a"

    tmp_path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            tmp.write(raw_bytes)
            tmp_path = tmp.name
        container = av.open(tmp_path)
        resampler = av.AudioResampler(format="s16", layout="mono", rate=16000)
        chunks = []
        for frame in container.decode(audio=0):
            for rf in resampler.resample(frame):
                chunks.append(rf.to_ndarray().reshape(-1))
        container.close()
        if not chunks:
            return np.zeros(0, dtype=np.float32)
        pcm = np.concatenate(chunks)
        return trim_silence(pcm.astype(np.float32) / 32768.0)
    finally:
        if tmp_path and os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass


class StreetChineseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIR), **kwargs)

    def end_headers(self):
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status_code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json(200, {
                "ok": True,
                "asr": "faster-whisper-dual",
                "ready": ("fast" in _models) or ("accurate" in _models),
                "modelsReady": list(_models.keys()),
                "loading": list(_loading_keys),
                "errors": _model_errors
            })
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/asr":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        qs = urllib.parse.parse_qs(parsed.query)
        mode = (qs.get("mode", ["fast"])[0] or "fast").lower()
        if mode not in ("fast", "accurate"):
            mode = "fast"

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            content_length = 0

        if content_length <= 0 or content_length > 20 * 1024 * 1024:
            self._send_json(400, {"ok": False, "error": "유효한 음성 데이터가 없습니다."})
            return

        raw_audio = self.rfile.read(content_length)
        content_type = self.headers.get("Content-Type") or ""

        model = get_model(mode)
        if model is None:
            self._send_json(503, {"ok": False, "error": f"음성 인식 모델 초기화 실패: {_model_errors.get(mode)}"})
            return

        try:
            t0 = time.time()
            audio_f32 = decode_audio_to_16k_float32(raw_audio, content_type)
            if audio_f32.size < 1600:
                self._send_json(200, {"ok": True, "text": "", "durationMs": 0, "mode": mode})
                return

            rms = float(np.sqrt(np.mean(audio_f32 ** 2)))
            if rms < 0.002:
                self._send_json(200, {"ok": True, "text": "", "durationMs": 0, "silent": True, "mode": mode})
                return

            segments, _info = model.transcribe(
                audio_f32,
                language="zh",
                initial_prompt="简体中文普通话。",
                beam_size=1,
                best_of=1,
                temperature=0.0,
                without_timestamps=True,
                max_new_tokens=56,
                vad_filter=False,
                condition_on_previous_text=False
            )
            text = "".join(seg.text for seg in segments).strip()
            elapsed_ms = int((time.time() - t0) * 1000)

            self._send_json(200, {
                "ok": True,
                "text": text,
                "durationMs": elapsed_ms,
                "mode": mode
            })
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": f"음성 분석 오류: {exc}"})


def main():
    # Pre-warm fast (tiny) first, then accurate (base) in background
    def prewarm_both():
        load_model("fast")
        load_model("accurate")

    threading.Thread(target=prewarm_both, daemon=True).start()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), StreetChineseHandler)
    print(f"Street Chinese server running at http://localhost:{PORT} (Dual-Speed Local Whisper ASR)", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()

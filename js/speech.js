// Native Studio-Grade Beijing Mandarin (zh-CN Neural MP3) Audio Engine
// + zh-CN Speech Recognition & 100% Pronunciation Similarity Evaluator
// + Cross-platform Self-Comparison Voice Recorder

import { AUDIO_MANIFEST } from './data/audio-manifest.js';

let activeAudio = null;

export function resolveAudioUrl({ phraseId, dialogueKey, tokenText, text, sample, speaker = 'f' } = {}) {
  const sp = speaker === 'm' ? 'm' : 'f';

  if (sample && AUDIO_MANIFEST.samples?.[sp]) {
    return `./${AUDIO_MANIFEST.samples[sp]}`;
  }
  if (dialogueKey && AUDIO_MANIFEST.dialogues?.[dialogueKey]) {
    return `./${AUDIO_MANIFEST.dialogues[dialogueKey]}`;
  }
  if (phraseId && AUDIO_MANIFEST.phrases?.[phraseId]?.[sp]) {
    return `./${AUDIO_MANIFEST.phrases[phraseId][sp]}`;
  }
  if (tokenText && AUDIO_MANIFEST.tokens?.[tokenText]) {
    return `./${AUDIO_MANIFEST.tokens[tokenText]}`;
  }
  if (text) {
    if (AUDIO_MANIFEST.byText?.[text]?.[sp]) {
      return `./${AUDIO_MANIFEST.byText[text][sp]}`;
    }
    if (AUDIO_MANIFEST.tokens?.[text]) {
      return `./${AUDIO_MANIFEST.tokens[text]}`;
    }
  }
  return null;
}

export function hasNativeAudio(opts = {}) {
  return Boolean(resolveAudioUrl(opts));
}

export function stopSpeaking() {
  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

function getStrictZhCnVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return (
    voices.find((v) => {
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      return lang === 'zh-cn' || lang === 'cmn-hans-cn' || lang === 'zh-hans-cn';
    }) ||
    voices.find((v) => {
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      return lang.startsWith('zh-cn') || lang.startsWith('zh-hans') || lang.startsWith('cmn');
    }) ||
    null
  );
}

export function speakMandarin(input, options = {}) {
  const opts = typeof input === 'string' ? { text: input, ...options } : { ...input, ...options };
  const { rate = 1.0, speaker = 'f', onStart, onEnd, onError } = opts;

  stopSpeaking();

  const url = resolveAudioUrl({
    phraseId: opts.phraseId,
    dialogueKey: opts.dialogueKey,
    tokenText: opts.tokenText,
    text: opts.text,
    sample: opts.sample,
    speaker
  });

  if (url) {
    const audio = new Audio(url);
    audio.preload = 'auto';
    const clampedRate = Math.min(1.4, Math.max(0.55, Number(rate) || 1.0));
    audio.playbackRate = clampedRate;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    if ('mozPreservesPitch' in audio) audio.mozPreservesPitch = true;
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;

    audio.onplay = () => {
      if (onStart) onStart();
    };
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      if (onEnd) onEnd();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      if (onError) onError('원어민 음성 파일을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.');
    };

    activeAudio = audio;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (activeAudio === audio) activeAudio = null;
        if (onError) onError('브라우저 자동 재생이 차단되었습니다. 버튼을 한 번 더 눌러 주세요.');
      });
    }
    return true;
  }

  if ('speechSynthesis' in window && opts.text) {
    const zhVoice = getStrictZhCnVoice();
    const utter = new SpeechSynthesisUtterance(opts.text);
    if (zhVoice) utter.voice = zhVoice;
    utter.lang = 'zh-CN';
    utter.rate = Math.min(1.3, Math.max(0.6, Number(rate) || 1.0));
    utter.onstart = () => onStart && onStart();
    utter.onend = () => onEnd && onEnd();
    utter.onerror = () => onError && onError('중국어 음성 재생에 실패했습니다.');
    window.speechSynthesis.speak(utter);
    return true;
  }

  if (onError) {
    onError('이 기기에서 중국어 음성을 재생할 수 없습니다.');
  }
  return false;
}

// ===== Local AI Whisper ASR Backend + Universal 16kHz WAV Mic Capture =====
export async function checkBackendAsr() {
  const host = (window.location.hostname || '').toLowerCase();
  if (
    host.endsWith('github.io') ||
    host.endsWith('netlify.app') ||
    host.endsWith('pages.dev') ||
    host.endsWith('vercel.app')
  ) {
    return { available: false, ready: false };
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch('./api/health', { cache: 'no-store', signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return { available: false, ready: false };
    const data = await res.json();
    return { available: Boolean(data && data.ok), ready: Boolean(data && data.ready) };
  } catch {
    return { available: false, ready: false };
  }
}

export async function transcribeWithBackend(wavBlob, mode = 'fast') {
  const res = await fetch(`./api/asr?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    headers: { 'Content-Type': wavBlob.type || 'audio/wav' },
    body: wavBlob
  });
  const data = await res.json().catch(() => ({ ok: false, error: '서버 응답을 해석할 수 없습니다.' }));
  if (!res.ok || !data.ok) {
    throw new Error(data.error || '음성 인식 분석에 실패했습니다.');
  }
  return data;
}

function downsampleTo16k(floatSamples, inputRate) {
  const targetRate = 16000;
  if (inputRate === targetRate) return floatSamples;
  const ratio = inputRate / targetRate;
  const outLen = Math.max(1, Math.round(floatSamples.length / ratio));
  const out = new Float32Array(outLen);
  let offset = 0;
  for (let i = 0; i < outLen; i++) {
    const nextOffset = Math.min(floatSamples.length, Math.round((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = offset; j < nextOffset; j++) {
      sum += floatSamples[j];
      count++;
    }
    out[i] = count > 0 ? sum / count : 0;
    offset = nextOffset;
  }
  return out;
}

function encodeMonoWav16k(samples16k) {
  const numSamples = samples16k.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, 16000, true); // sample rate
  view.setUint32(28, 16000 * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let pos = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples16k[i]));
    view.setInt16(pos, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    pos += 2;
  }
  return new Blob([view], { type: 'audio/wav' });
}

export class WavSpeechCapture {
  constructor() {
    this.stream = null;
    this.audioCtx = null;
    this.source = null;
    this.processor = null;
    this.buffers = [];
    this.inputRate = 48000;
    this.audioUrl = null;
    this.audioEl = null;
    this.active = false;
  }

  static isSupported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  }

  async start({ onLevel, autoStopSilence = true, onAutoStop } = {}) {
    this.cleanupUrl();
    this.buffers = [];
    this.speechDetected = false;
    this.speechStartTs = 0;
    this.silenceStartTs = 0;
    this.autoStopTriggered = false;

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    });

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.audioCtx = new AudioCtx();
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }
    this.inputRate = this.audioCtx.sampleRate || 48000;
    this.source = this.audioCtx.createMediaStreamSource(this.stream);
    this.processor = this.audioCtx.createScriptProcessor(4096, 1, 1);

    this.processor.onaudioprocess = (e) => {
      if (!this.active) return;
      const input = e.inputBuffer.getChannelData(0);
      this.buffers.push(new Float32Array(input));

      let sumSq = 0;
      for (let i = 0; i < input.length; i++) sumSq += input[i] * input[i];
      const rms = Math.sqrt(sumSq / input.length);

      if (onLevel) {
        const level = Math.min(100, Math.round(rms * 380));
        onLevel(level, this.speechDetected);
      }

      if (autoStopSilence && !this.autoStopTriggered && onAutoStop) {
        const now = performance.now();
        if (rms > 0.024) {
          if (!this.speechDetected) {
            this.speechDetected = true;
            this.speechStartTs = now;
          }
          this.silenceStartTs = 0;
        } else if (this.speechDetected && rms < 0.014) {
          if (!this.silenceStartTs) {
            this.silenceStartTs = now;
          } else if (now - this.speechStartTs > 450 && now - this.silenceStartTs > 1150) {
            this.autoStopTriggered = true;
            onAutoStop();
          }
        }
      }
    };

    const zeroGain = this.audioCtx.createGain();
    zeroGain.gain.value = 0;
    this.source.connect(this.processor);
    this.processor.connect(zeroGain);
    zeroGain.connect(this.audioCtx.destination);
    this.active = true;
  }

  stop() {
    this.active = false;
    try {
      this.processor?.disconnect();
      this.source?.disconnect();
      this.audioCtx?.close();
    } catch {}
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.processor = null;
    this.source = null;
    this.audioCtx = null;

    const totalLen = this.buffers.reduce((acc, b) => acc + b.length, 0);
    if (!totalLen) return null;

    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const buf of this.buffers) {
      merged.set(buf, offset);
      offset += buf.length;
    }
    this.buffers = [];

    let samples16k = downsampleTo16k(merged, this.inputRate);
    // Trim dead leading/trailing silence in browser to cut payload & speed up Whisper
    let startIdx = 0;
    let endIdx = samples16k.length - 1;
    const thresh = 0.012;
    while (startIdx < endIdx && Math.abs(samples16k[startIdx]) < thresh) startIdx++;
    while (endIdx > startIdx && Math.abs(samples16k[endIdx]) < thresh) endIdx--;
    if (endIdx - startIdx > 1600) {
      const pad = 1600; // 100ms margin
      samples16k = samples16k.slice(Math.max(0, startIdx - pad), Math.min(samples16k.length, endIdx + pad));
    }

    const wavBlob = encodeMonoWav16k(samples16k);
    this.audioUrl = URL.createObjectURL(wavBlob);
    return wavBlob;
  }

  playLast() {
    if (!this.audioUrl) return false;
    if (this.audioEl) this.audioEl.pause();
    this.audioEl = new Audio(this.audioUrl);
    this.audioEl.play().catch(() => {});
    return true;
  }

  cleanupUrl() {
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = null;
    }
  }

  destroy() {
    if (this.active) this.stop();
    this.cleanupUrl();
  }
}

// Speech Recognition (zh-CN) — browser fallback for static hosting without local server
export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function createMandarinRecognizer({ onStart, onInterim, onResult, onError, onEnd }) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;

  const rec = new SR();
  rec.lang = 'zh-CN';
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 3;

  let finished = false;
  let latestTranscript = '';

  rec.onstart = () => {
    if (onStart) onStart();
  };

  rec.onresult = (event) => {
    let interim = '';
    let finalText = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        finalText += res[0].transcript;
      } else {
        interim += res[0].transcript;
      }
    }
    if (interim) {
      latestTranscript = interim;
      if (onInterim) onInterim(interim);
    }
    if (finalText) {
      latestTranscript = finalText;
      finished = true;
      if (onResult) onResult(finalText);
    }
  };

  rec.onerror = (event) => {
    let msg = '음성 인식에 실패했습니다.';
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      msg = '마이크 권한이 거부되었습니다. 브라우저 주소창 설정에서 마이크를 허용해 주세요.';
    } else if (event.error === 'no-speech') {
      msg = '목소리가 감지되지 않았어요. 마이크에 가까이 대고 다시 말해 보세요!';
    } else if (event.error === 'network') {
      msg = '음성 인식 서버 연결이 원활하지 않습니다. 아래 "키보드 음성입력 채점" 또는 "녹음 비교"를 이용해 보세요.';
    }
    if (onError) onError(msg, event.error);
  };

  rec.onend = () => {
    if (!finished && latestTranscript && onResult) {
      onResult(latestTranscript);
    }
    if (onEnd) onEnd();
  };

  return rec;
}

// ===== 100% Speaking Similarity Engine =====
const DIGIT_MAP = {
  '0': '零',
  '1': '一',
  '2': '二',
  '3': '三',
  '4': '四',
  '5': '五',
  '6': '六',
  '7': '七',
  '8': '八',
  '9': '九',
  '幺': '一',
  '两': '二',
  '俩': '二'
};

// Common Chinese ASR homophone / near-homophone clusters
const HOMOPHONE_GROUPS = [
  '的得地', '他她它', '在再', '做作坐座', '那哪拿', '吗嘛妈么', '吧把爸',
  '是事试市室时十实识', '一以已意衣亿议艺', '有又友右游', '和合何盒核',
  '几机记寄计挤及极', '到道倒', '点店电', '分份粉', '买卖', '清轻青请',
  '长常场唱', '先现线限', '进近劲金今', '需须续', '定订顶', '报包保',
  '期齐七起气', '付副复负服', '还换环', '单但淡蛋', '对队', '过果国',
  '借结姐解', '程成城承', '回会汇惠', '去取区', '问文稳', '行性星姓',
  '这着者', '就久九酒旧', '不步部布', '好号', '两亮量', '您你', '里理离力利',
  '谢写', '少烧', '多都', '可客刻课', '想向像象项', '真针诊', '太态', '别憋',
  '元原园院员', '发法', '价加家佳', '卡咖', '杯被备', '糖汤', '冰兵', '热惹',
  '车撤', '站占', '票飘', '房放防', '药要', '疼腾', '股古估', '涨张章', '跌爹',
  '开凯', '高告', '低底地', '全权劝', '险显先', '验眼演', '签前钱千',
  '同通痛', '讲将江', '班办半板', '图途', '书数输', '考靠', '吃迟池',
  '面免棉', '水税睡', '菜才财', '辣拉', '咸闲', '油有游'
];

const CHAR_TO_GROUPS = new Map();
HOMOPHONE_GROUPS.forEach((group, gIdx) => {
  for (const ch of group) {
    if (!CHAR_TO_GROUPS.has(ch)) CHAR_TO_GROUPS.set(ch, new Set());
    CHAR_TO_GROUPS.get(ch).add(gIdx);
  }
});

function isNearHomophone(a, b) {
  if (a === b) return true;
  const ga = CHAR_TO_GROUPS.get(a);
  const gb = CHAR_TO_GROUPS.get(b);
  if (!ga || !gb) return false;
  for (const id of ga) {
    if (gb.has(id)) return true;
  }
  return false;
}

function normalizeSpokenUnits(str) {
  const cleaned = (str || '')
    .toLowerCase()
    .replace(/wi-?fi/gi, 'wifi')
    .replace(/[^\u4e00-\u9fff0-9a-z]/g, '');

  return Array.from(cleaned).map((ch) => DIGIT_MAP[ch] || ch);
}

function getGradeMeta(similarity) {
  if (similarity >= 95) {
    return {
      grade: 'S',
      gradeLabel: '원어민급 정확도',
      gradeClass: 'good',
      feedback: '완벽합니다! 북경 현지인과 구별하기 어려울 정도로 정확해요 🎉'
    };
  }
  if (similarity >= 85) {
    return {
      grade: 'A',
      gradeLabel: '아주 정확해요',
      gradeClass: 'good',
      feedback: '훌륭해요! 길거리에서 바로 써도 100% 자연스럽게 통하는 발음입니다 👏'
    };
  }
  if (similarity >= 70) {
    return {
      grade: 'B',
      gradeLabel: '충분히 소통 가능',
      gradeClass: 'mid',
      feedback: '좋아요! 노랑·빨강 표시된 글자의 성조를 한 번 더 다듬어 보세요.'
    };
  }
  if (similarity >= 50) {
    return {
      grade: 'C',
      gradeLabel: '발음 보완 필요',
      gradeClass: 'mid',
      feedback: '원어민 0.75x 천천히 듣기로 성조 곡선을 익힌 뒤 다시 도전해 보세요!'
    };
  }
  return {
    grade: 'D',
    gradeLabel: '다시 도전해 보세요',
    gradeClass: 'low',
    feedback: '마이크에 조금 더 가까이 대고, 한 단어씩 또박또박 말해 보세요!'
  };
}

export function evaluatePronunciation(targetHanzi, spokenText) {
  const displayTargetChars = Array.from(
    (targetHanzi || '').replace(/[^\u4e00-\u9fff0-9a-zA-Z]/g, '')
  );
  const normTarget = normalizeSpokenUnits(targetHanzi);
  const normSpoken = normalizeSpokenUnits(spokenText);

  const m = normTarget.length;
  const n = normSpoken.length;

  if (!m || !n) {
    const meta = getGradeMeta(0);
    return {
      score: 0,
      similarity: 0,
      charAccuracy: 0,
      phoneticSimilarity: 0,
      completeness: 0,
      ...meta,
      charResults: displayTargetChars.map((ch) => ({ char: ch, status: 'miss', matched: false })),
      spoken: spokenText || ''
    };
  }

  // Optimal weighted sequence alignment (Needleman-Wunsch style)
  // Exact match = +1.0, Near-homophone = +0.72, Mismatch = -0.35, Gap = -0.35
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const trace = Array.from({ length: m + 1 }, () => Array(n + 1).fill(''));

  for (let i = 1; i <= m; i++) {
    dp[i][0] = -0.35 * i;
    trace[i][0] = 'U';
  }
  for (let j = 1; j <= n; j++) {
    dp[0][j] = -0.35 * j;
    trace[0][j] = 'L';
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const a = normTarget[i - 1];
      const b = normSpoken[j - 1];
      const diagScore = a === b ? 1.0 : isNearHomophone(a, b) ? 0.72 : -0.35;
      const fromDiag = dp[i - 1][j - 1] + diagScore;
      const fromUp = dp[i - 1][j] - 0.35;
      const fromLeft = dp[i][j - 1] - 0.35;

      if (fromDiag >= fromUp && fromDiag >= fromLeft) {
        dp[i][j] = fromDiag;
        trace[i][j] = 'D';
      } else if (fromUp >= fromLeft) {
        dp[i][j] = fromUp;
        trace[i][j] = 'U';
      } else {
        dp[i][j] = fromLeft;
        trace[i][j] = 'L';
      }
    }
  }

  // Backtrack alignment for each target character
  const statuses = Array(m).fill('miss');
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    const dir = trace[i][j];
    if (dir === 'D' && i > 0 && j > 0) {
      const a = normTarget[i - 1];
      const b = normSpoken[j - 1];
      if (a === b) statuses[i - 1] = 'exact';
      else if (isNearHomophone(a, b)) statuses[i - 1] = 'near';
      else statuses[i - 1] = 'miss';
      i--;
      j--;
    } else if (dir === 'U' && i > 0) {
      // Optional erhua '儿' tolerance when preceding char matched
      if (normTarget[i - 1] === '儿') {
        statuses[i - 1] = 'near';
      } else {
        statuses[i - 1] = 'miss';
      }
      i--;
    } else {
      j--;
    }
  }

  let exactCount = 0;
  let nearCount = 0;
  statuses.forEach((st) => {
    if (st === 'exact') exactCount++;
    else if (st === 'near') nearCount++;
  });

  // 1) Character Accuracy (0-100%)
  const charAccuracy = Math.round(((exactCount + nearCount * 0.55) / m) * 100);

  // 2) Phonetic Similarity (homophone-tolerant edit similarity, 0-100%)
  const editDp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let r = 0; r <= m; r++) editDp[r][0] = r;
  for (let c = 0; c <= n; c++) editDp[0][c] = c;
  for (let r = 1; r <= m; r++) {
    for (let c = 1; c <= n; c++) {
      const a = normTarget[r - 1];
      const b = normSpoken[c - 1];
      const subCost = a === b ? 0 : isNearHomophone(a, b) ? 0.25 : 1;
      const delCost = a === '儿' ? 0.2 : 1;
      editDp[r][c] = Math.min(
        editDp[r - 1][c] + delCost,
        editDp[r][c - 1] + 1,
        editDp[r - 1][c - 1] + subCost
      );
    }
  }
  const maxLen = Math.max(m, n);
  const phoneticSimilarity = Math.max(0, Math.min(100, Math.round((1 - editDp[m][n] / maxLen) * 100)));

  // 3) Completeness & Length Balance (0-100%)
  const coveredRatio = (exactCount + nearCount) / m;
  const lengthRatio = Math.min(m, n) / Math.max(m, n);
  const completeness = Math.max(0, Math.min(100, Math.round((coveredRatio * 0.65 + lengthRatio * 0.35) * 100)));

  // Final Weighted 100% Similarity Score
  let similarity = Math.round(charAccuracy * 0.5 + phoneticSimilarity * 0.3 + completeness * 0.2);
  if (exactCount === m && n === m) similarity = 100;
  similarity = Math.max(0, Math.min(100, similarity));

  const meta = getGradeMeta(similarity);

  const charResults = displayTargetChars.map((ch, idx) => ({
    char: ch,
    status: statuses[idx] || 'miss',
    matched: statuses[idx] === 'exact'
  }));

  return {
    score: similarity,
    similarity,
    charAccuracy,
    phoneticSimilarity,
    completeness,
    exactCount,
    nearCount,
    totalCount: m,
    ...meta,
    charResults,
    spoken: spokenText
  };
}

// Cross-platform Audio Recorder (works on iOS Safari, Android, PC)
export class VoiceCompareRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.chunks = [];
    this.stream = null;
    this.audioUrl = null;
    this.audioEl = null;
  }

  static isSupported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  async start() {
    this.cleanupUrl();
    this.chunks = [];
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaRecorder = new MediaRecorder(this.stream);
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start();
  }

  stop() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve(null);
        return;
      }
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });
        this.audioUrl = URL.createObjectURL(blob);
        this.stopTracks();
        resolve(this.audioUrl);
      };
      this.mediaRecorder.stop();
    });
  }

  playRecording() {
    if (!this.audioUrl) return false;
    if (this.audioEl) this.audioEl.pause();
    this.audioEl = new Audio(this.audioUrl);
    this.audioEl.play().catch(() => {});
    return true;
  }

  stopTracks() {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }

  cleanupUrl() {
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = null;
    }
  }

  destroy() {
    try {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
      }
    } catch {}
    this.stopTracks();
    this.cleanupUrl();
  }
}

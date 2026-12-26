import { CHAPTERS, getChapterById, getPhraseById, getDailyWords, getDailyPick, getDateKey } from './data/index.js';
import { AUDIO_MANIFEST } from './data/audio-manifest.js';
import { store } from './storage.js';
import {
  speakMandarin,
  stopSpeaking,
  checkBackendAsr,
  transcribeWithBackend,
  WavSpeechCapture,
  createMandarinRecognizer,
  evaluatePronunciation,
  VoiceCompareRecorder
} from './speech.js';
import {
  renderHomeView,
  renderTodayView,
  renderChaptersView,
  renderChapterStudioView,
  renderReviewView,
  renderBenchmarkView,
  renderSettingsView,
  renderToneSvg,
  escapeHtml
} from './ui.js';

function buildPuzzleChunks(phrase) {
  const clean = (phrase.hanzi || '').replace(/[，。？！、；：“”‘’（）()…\s]/g, '');
  const src = phrase.hanzi || '';
  const pieces = [];
  let cursor = 0;

  if (phrase.tokens && phrase.tokens.length >= 2) {
    for (const tok of phrase.tokens) {
      const idx = src.indexOf(tok.h, cursor);
      if (idx === -1) continue;
      const before = src.slice(cursor, idx).replace(/[，。？！、；：“”‘’（）()…\s]/g, '');
      if (before) pieces.push(before);
      pieces.push(tok.h);
      cursor = idx + tok.h.length;
    }
    const tail = src.slice(cursor).replace(/[，。？！、；：“”‘’（）()…\s]/g, '');
    if (tail) pieces.push(tail);
  }

  // If still fewer than 3 pieces, split clean string into 2-3 char blocks
  if (pieces.length < 3) {
    const chars = Array.from(clean);
    const out = [];
    const step = chars.length <= 6 ? 2 : 3;
    for (let i = 0; i < chars.length; i += step) {
      out.push(chars.slice(i, i + step).join(''));
    }
    return out;
  }
  return pieces;
}

class StreetChineseApp {
  constructor() {
    this.route = 'home';
    this.previousRoute = 'chapters';
    this.searchQuery = '';
    this.activeLevel = 'all';
    this.activeCategory = '전체';
    this.todayState = { wordMask: 'all', revealedWords: [] };

    this.chapterId = CHAPTERS[0].id;
    this.phraseIndex = 0;
    this.studioMode = 'read';
    this.blindRevealed = false;

    this.isLooping = false;
    this.loopTimer = null;
    this.shadowingState = { running: false, statusText: '' };
    this.shadowTimer = null;

    this.quizState = { currentQuestion: null, answeredId: null, correct: 0, total: 0 };
    this.puzzleState = {
      active: false,
      phrase: null,
      expected: [],
      pool: [],
      selected: [],
      status: null,
      solvedCount: 0
    };

    this.asrBackend = { available: false, ready: false };

    this.speakState = {
      listening: false,
      analyzing: false,
      asrMode: 'fast',
      lastDurationMs: 0,
      interim: '',
      result: null,
      error: '',
      isRecordingAudio: false,
      hasRecording: false,
      hasLastWav: false,
      history: [],
      manualInput: ''
    };
    this.recognizer = null;
    this.wavCapture = new WavSpeechCapture();
    this.recorder = new VoiceCompareRecorder();

    this.dialogueState = {
      playingAll: false,
      activeTurn: -1,
      hideMe: false,
      revealedTurns: []
    };

    this.reviewState = { filter: 'all', cardIdx: 0, flipped: false };
    this.deferredInstallPrompt = null;
    this.toastTimer = null;

    this.touchStartX = 0;
    this.touchStartY = 0;

    this.init();
  }

  init() {
    this.applyTheme();
    this.registerServiceWorker();
    this.bindGlobalEvents();
    this.detectAsrBackend();
    this.render();
    this.prefetchDailyAudio();
  }

  async detectAsrBackend() {
    const info = await checkBackendAsr();
    this.asrBackend = info;
    if (this.route === 'chapter' && this.studioMode === 'speak') {
      this.render();
    }
  }

  registerServiceWorker() {
    if (
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        this.swRegistration = reg;
        reg.update().catch(() => {});
      }).catch(() => {});
      // When a new version takes control, reload once so the update applies immediately
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloading) return;
        reloading = true;
        window.location.reload();
      });
    }
    // Installed PWA has no reload button: on resume, check for updates and refresh the day
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      this.swRegistration?.update().catch(() => {});
      store.syncDate();
      this.render();
    });
  }

  applyTheme() {
    document.documentElement.style.fontSize = `${16 * (store.getSetting('fontScale') || 1)}px`;
    const theme = store.getSetting('theme');
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('header-theme-btn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  showXpFloat(xp) {
    if (!xp) return;
    const badge = document.createElement('div');
    badge.className = 'xp-float-badge';
    badge.textContent = `+${xp} XP ⚡`;
    document.body.appendChild(badge);
    setTimeout(() => badge.remove(), 1250);
  }

  burstConfetti() {
    const colors = ['#D93829', '#0F766E', '#F59E0B', '#2563EB', '#EC4899', '#16A34A'];
    const wrap = document.createElement('div');
    wrap.className = 'confetti-layer';
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = `${15 + Math.random() * 70}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 260}px`);
      p.style.setProperty('--dy', `${-120 - Math.random() * 180}px`);
      p.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      p.style.animationDelay = `${Math.random() * 0.14}s`;
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1400);
  }

  handleRewardFeedback(reward, celebrate = false) {
    if (!reward) return;
    this.showXpFloat(reward.xpGained);
    if (reward.leveledUp && reward.newRank) {
      this.burstConfetti();
      this.showToast(`🎉 승급! Lv.${reward.newRank.level} ${reward.newRank.title}!`);
    } else if (reward.newBadges && reward.newBadges.length) {
      this.burstConfetti();
      const b = reward.newBadges[0];
      this.showToast(`🏅 새 업적 달성: ${b.emoji} ${b.title}!`);
    } else if (celebrate) {
      this.burstConfetti();
    }
  }

  stopAllAudioActivities() {
    this.isLooping = false;
    clearTimeout(this.loopTimer);
    this.shadowingState.running = false;
    this.shadowingState.statusText = '';
    clearTimeout(this.shadowTimer);
    this.dialogueState.playingAll = false;
    this.dialogueState.activeTurn = -1;
    if (this.recognizer) {
      try {
        this.recognizer.abort();
      } catch {}
      this.recognizer = null;
      this.speakState.listening = false;
    }
    if (this.wavCapture && this.wavCapture.active) {
      this.wavCapture.stop();
      this.speakState.listening = false;
    }
    stopSpeaking();
  }

  getCurrentChapter() {
    return getChapterById(this.chapterId);
  }

  getCurrentPhrase() {
    const ch = this.getCurrentChapter();
    return ch.phrases[this.phraseIndex] || ch.phrases[0];
  }

  playAudio(params, btnEl = null) {
    const rate = params.rate || store.getSetting('rate');
    const speaker = params.speaker || store.getSetting('speaker');
    const clearPlaying = () => btnEl?.classList?.remove('is-playing');
    btnEl?.classList?.add('is-playing');
    speakMandarin(params, {
      rate,
      speaker,
      onEnd: clearPlaying,
      onError: (err) => { clearPlaying(); this.showToast(err); }
    });
    if (btnEl) setTimeout(clearPlaying, 4000);
  }

  navigate(route, opts = {}) {
    this.stopAllAudioActivities();
    if (route === 'chapter' && this.route !== 'chapter') {
      this.previousRoute = this.route;
    }
    this.route = route;
    if (route === 'chapter') {
      if (opts.chapterId) this.chapterId = opts.chapterId;
      this.phraseIndex = opts.phraseIndex ?? 0;
      this.studioMode = opts.mode || 'read';
      this.blindRevealed = false;
      this.resetPhraseEphemeralState();
      this.quizState = { currentQuestion: null, answeredId: null, correct: 0, total: 0 };
      this.puzzleState = {
        active: false,
        phrase: null,
        expected: [],
        pool: [],
        selected: [],
        status: null,
        solvedCount: 0
      };
      this.dialogueState = { playingAll: false, activeTurn: -1, hideMe: false, revealedTurns: [] };
      store.setLastStudy(this.chapterId, this.phraseIndex, this.studioMode);
    }
    if (route === 'review') {
      this.reviewState.flipped = false;
    }
    this.render();
    if (opts.scrollToId) {
      const target = document.getElementById(opts.scrollToId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetPhraseEphemeralState() {
    this.blindRevealed = false;
    const prevMode = this.speakState?.asrMode || 'fast';
    this.speakState = {
      listening: false,
      analyzing: false,
      asrMode: prevMode,
      lastDurationMs: 0,
      interim: '',
      result: null,
      error: '',
      isRecordingAudio: false,
      hasRecording: false,
      hasLastWav: false,
      history: [],
      manualInput: ''
    };
    this.wavCapture.destroy();
    this.wavCapture = new WavSpeechCapture();
    this.recorder.destroy();
    this.recorder = new VoiceCompareRecorder();
  }

  goToPhrase(newIdx) {
    const ch = this.getCurrentChapter();
    if (newIdx < 0 || newIdx >= ch.phrases.length) return;
    this.stopAllAudioActivities();
    this.phraseIndex = newIdx;
    this.resetPhraseEphemeralState();
    store.setLastStudy(this.chapterId, this.phraseIndex, this.studioMode);
    this.render();
  }

  updateChrome() {
    const reviewCount = store.getReviewIds().length + store.getDueSrs().length;
    const badge = document.getElementById('sidebar-review-badge');
    const dot = document.getElementById('bottom-review-dot');
    if (badge) {
      badge.textContent = String(reviewCount);
      badge.hidden = reviewCount === 0;
    }
    if (dot) dot.hidden = reviewCount === 0;

    // Daily routine badge/dot
    const todayKey = getDateKey();
    const routine = store.getDailyRoutine(todayKey);
    const todayWords = getDailyWords(new Date(), 5, store.getDailyStartDate());
    const wordsDoneCount = todayWords.filter((w) => routine.wordsDone.includes(w.h)).length;
    const routineDone = (routine.phraseDone ? 1 : 0) + wordsDoneCount;
    const todayTotal = 1 + todayWords.length;
    const todayBadge = document.getElementById('sidebar-today-badge');
    const todayDot = document.getElementById('bottom-today-dot');
    if (todayBadge) {
      todayBadge.textContent = routineDone >= todayTotal ? '✓' : `${routineDone}/${todayTotal}`;
    }
    if (todayDot) {
      todayDot.hidden = routineDone >= todayTotal;
    }

    const streakEl = document.getElementById('sidebar-streak');
    if (streakEl) {
      const rank = store.getRankInfo();
      const goal = store.getDailyGoalInfo();
      streakEl.querySelector('.streak-num').textContent = `Lv.${rank.level} · ${store.state.streak.count}일 연속`;
      streakEl.querySelector('.streak-caption').textContent = `오늘 ${goal.current}/${goal.goal} XP`;
    }

    let activeTab = this.route;
    if (this.route === 'chapter') activeTab = 'chapters';
    else if (this.route === 'benchmark') activeTab = 'settings';

    document.querySelectorAll('[data-nav]').forEach((el) => {
      if (el.classList.contains('nav-item') || el.classList.contains('bottom-nav-item')) {
        el.classList.toggle('active', el.dataset.nav === activeTab);
      }
    });

    const backBtn = document.getElementById('header-back-btn');
    const homeBtn = document.getElementById('header-home-btn');
    const titleEl = document.getElementById('header-title');
    const subEl = document.getElementById('header-subtitle');

    if (homeBtn) {
      homeBtn.hidden = this.route === 'home';
    }

    if (this.route === 'chapter') {
      const ch = this.getCurrentChapter();
      backBtn.hidden = false;
      titleEl.textContent = `${ch.emoji} ${ch.title}`;
      subEl.textContent = `${ch.levelLabel} · 챕터 ${ch.number} · ${store.state.xp} XP`;
    } else if (this.route === 'benchmark') {
      backBtn.hidden = false;
      titleEl.textContent = '학습법 & 특징';
      subEl.textContent = '길거리 중국어 v6 설계 & 성조 가이드';
    } else {
      backBtn.hidden = true;
      const rank = store.getRankInfo();
      const titles = {
        home: ['길거리 중국어', `Lv.${rank.level} ${rank.title} · ${store.state.xp} XP`],
        today: ['오늘 루틴', `표현 ${routine.phraseDone ? 1 : 0}/1 · 단어 ${wordsDoneCount}/${todayWords.length}`],
        chapters: ['상황별 챕터', '초급·중급·고급 24챕터 · 365표현'],
        review: ['복습 & 플래시카드', '저장 및 약점 표현 집중 훈련'],
        settings: ['음성 & 설정', '북경어 음성 · 목표 · 앱 특징']
      };
      const [t, s] = titles[this.route] || titles.home;
      titleEl.textContent = t;
      subEl.textContent = s;
    }
  }

  prefetchDailyAudio() {
    // Cache today's routine audio so it plays offline later (6 small MP3s)
    setTimeout(() => {
      try {
        if (!navigator.onLine) return;
        const sp = store.getSetting('speaker') || 'f';
        const urls = [];
        const daily = getDailyPick(new Date(), store.getDailyStartDate());
        const dp = AUDIO_MANIFEST.phrases[daily.id];
        if (dp) urls.push(dp[sp] || dp.f);
        for (const w of getDailyWords(new Date(), 5, store.getDailyStartDate())) {
          const u = AUDIO_MANIFEST.tokens[w.h];
          if (u) urls.push(u);
        }
        urls.forEach((u) => fetch(u).catch(() => {}));
      } catch { /* prefetch is best-effort */ }
    }, 1500);
  }

  render() {
    const sameRoute = this._lastRenderedRoute === this.route;
    const prevScrollY = sameRoute ? window.scrollY : 0;
    this.updateChrome();
    const main = document.getElementById('main-content');
    if (!main) return;

    if (this.route === 'home') {
      main.innerHTML = renderHomeView({
        searchQuery: this.searchQuery,
        activeLevel: this.activeLevel,
        activeCategory: this.activeCategory
      });
    } else if (this.route === 'today') {
      main.innerHTML = renderTodayView(this.todayState);
    } else if (this.route === 'chapters') {
      main.innerHTML = renderChaptersView({
        searchQuery: this.searchQuery,
        activeLevel: this.activeLevel,
        activeCategory: this.activeCategory
      });
    } else if (this.route === 'chapter') {
      main.innerHTML = renderChapterStudioView({
        chapter: this.getCurrentChapter(),
        phraseIndex: this.phraseIndex,
        mode: this.studioMode,
        isLooping: this.isLooping,
        blindRevealed: this.blindRevealed,
        shadowingState: this.shadowingState,
        quizState: this.quizState,
        puzzleState: this.puzzleState,
        speakState: { ...this.speakState, backendAvailable: this.asrBackend.available },
        dialogueState: this.dialogueState
      });
    } else if (this.route === 'review') {
      main.innerHTML = renderReviewView(this.reviewState);
    } else if (this.route === 'benchmark') {
      main.innerHTML = renderBenchmarkView();
    } else if (this.route === 'settings') {
      main.innerHTML = renderSettingsView({ canInstallPwa: Boolean(this.deferredInstallPrompt) });
    }
    this._lastRenderedRoute = this.route;
    if (sameRoute && prevScrollY > 0) window.scrollTo(0, prevScrollY);
  }

  openWordModal(tokenIdx) {
    const phrase = this.getCurrentPhrase();
    const tok = phrase.tokens[tokenIdx];
    if (!tok) return;

    const modal = document.getElementById('word-modal');
    const title = document.getElementById('word-modal-title');
    const pinyin = document.getElementById('word-modal-pinyin');
    const body = document.getElementById('word-modal-body');

    title.textContent = tok.h;
    pinyin.textContent = tok.p;

    const chars = Array.from(tok.h);
    const toneItems = chars
      .map((ch, i) => {
        const tone = tok.t && tok.t[i] !== undefined ? tok.t[i] : 0;
        return `
          <div class="wm-tone-box">
            <div class="wm-char tone-c-${tone}">${escapeHtml(ch)}</div>
            ${renderToneSvg(tone, 36)}
          </div>
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="wm-meaning">${escapeHtml(tok.m)}</div>
      <div class="wm-tones">${toneItems}</div>
      <div class="wm-actions">
        <button class="btn btn-primary" data-action="speak-token" data-token="${escapeHtml(tok.h)}" data-rate="0.9">
          🔊 이 단어만 듣기
        </button>
        <button class="btn btn-outline" data-action="speak-phrase" data-id="${phrase.id}">
          🔊 전체 문장 듣기
        </button>
      </div>
    `;

    modal.hidden = false;
    this.playAudio({ tokenText: tok.h, rate: 0.9 });
  }

  closeWordModal() {
    const modal = document.getElementById('word-modal');
    if (modal) modal.hidden = true;
  }

  toggleLoop() {
    if (this.isLooping) {
      this.isLooping = false;
      clearTimeout(this.loopTimer);
      stopSpeaking();
      this.render();
      return;
    }
    this.isLooping = true;
    this.render();
    const runLoop = () => {
      if (!this.isLooping) return;
      const phrase = this.getCurrentPhrase();
      speakMandarin(
        { phraseId: phrase.id, text: phrase.hanzi },
        {
          rate: store.getSetting('rate'),
          speaker: store.getSetting('speaker'),
          onEnd: () => {
            if (!this.isLooping) return;
            this.loopTimer = setTimeout(runLoop, 1300);
          },
          onError: () => {
            this.isLooping = false;
            this.render();
          }
        }
      );
    };
    runLoop();
  }

  toggleShadowing() {
    if (this.shadowingState.running) {
      this.shadowingState.running = false;
      this.shadowingState.statusText = '쉐도잉이 중지되었습니다.';
      clearTimeout(this.shadowTimer);
      stopSpeaking();
      this.render();
      return;
    }

    const chapter = this.getCurrentChapter();
    this.shadowingState.running = true;

    const playStep = () => {
      if (!this.shadowingState.running) return;
      const phrase = chapter.phrases[this.phraseIndex];
      this.shadowingState.statusText = `🔊 북경 원어민 발음 듣는 중 (${this.phraseIndex + 1}/${chapter.phrases.length})`;
      this.render();

      speakMandarin(
        { phraseId: phrase.id, text: phrase.hanzi },
        {
          rate: store.getSetting('rate'),
          speaker: store.getSetting('speaker'),
          onEnd: () => {
            if (!this.shadowingState.running) return;
            const pauseMs = Math.max(2500, Math.min(4200, phrase.hanzi.length * 250));
            this.shadowingState.statusText = '🗣️ 지금 큰 소리로 따라 말해 보세요! (3초 대기)';
            this.render();
            this.shadowTimer = setTimeout(() => {
              if (!this.shadowingState.running) return;
              this.phraseIndex = (this.phraseIndex + 1) % chapter.phrases.length;
              playStep();
            }, pauseMs);
          },
          onError: (err) => {
            this.shadowingState.running = false;
            this.showToast(err);
            this.render();
          }
        }
      );
    };

    playStep();
  }

  // ===== Sentence Builder Puzzle =====
  startPuzzle() {
    const ch = this.getCurrentChapter();
    const candidates = ch.phrases;
    const phrase = candidates[Math.floor(Math.random() * candidates.length)];
    const expected = buildPuzzleChunks(phrase);
    const pool = expected
      .map((text, id) => ({ id, text, used: false }))
      .sort(() => Math.random() - 0.5);

    this.puzzleState = {
      ...this.puzzleState,
      active: true,
      phrase,
      expected,
      pool,
      selected: [],
      status: null
    };
    this.render();
    this.playAudio({ phraseId: phrase.id, text: phrase.hanzi, rate: 0.95 });
  }

  pickPuzzleBlock(poolIdx) {
    const item = this.puzzleState.pool[poolIdx];
    if (!item || item.used || this.puzzleState.status === 'correct') return;
    item.used = true;
    this.puzzleState.selected.push({ poolIdx, text: item.text });
    this.puzzleState.status = null;
    this.render();
  }

  removePuzzleBlock(pos) {
    if (this.puzzleState.status === 'correct') return;
    const removed = this.puzzleState.selected.splice(pos, 1)[0];
    if (removed && this.puzzleState.pool[removed.poolIdx]) {
      this.puzzleState.pool[removed.poolIdx].used = false;
    }
    this.puzzleState.status = null;
    this.render();
  }

  clearPuzzle() {
    this.puzzleState.pool.forEach((p) => (p.used = false));
    this.puzzleState.selected = [];
    this.puzzleState.status = null;
    this.render();
  }

  checkPuzzle() {
    const built = this.puzzleState.selected.map((s) => s.text).join('');
    const target = this.puzzleState.expected.join('');
    if (built === target) {
      this.puzzleState.status = 'correct';
      this.puzzleState.solvedCount += 1;
      const reward = store.awardXp(20, { chapters: CHAPTERS, isComboHit: true });
      this.handleRewardFeedback(reward, true);
      this.playAudio({ phraseId: this.puzzleState.phrase.id, text: this.puzzleState.phrase.hanzi });
    } else {
      this.puzzleState.status = 'wrong';
      store.resetCombo();
    }
    this.render();
  }

  // ===== Listening Quiz =====
  startQuizQuestion() {
    const chapter = this.getCurrentChapter();
    const pool = chapter.phrases;
    const answer = pool[Math.floor(Math.random() * pool.length)];
    const distractors = pool
      .filter((p) => p.id !== answer.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [answer, ...distractors].sort(() => Math.random() - 0.5);

    this.quizState.currentQuestion = { answer, options };
    this.quizState.answeredId = null;
    this.render();
    this.playAudio({ phraseId: answer.id, text: answer.hanzi, rate: 1.0 });
  }

  answerQuiz(selectedId) {
    if (!this.quizState.currentQuestion || this.quizState.answeredId) return;
    const correctId = this.quizState.currentQuestion.answer.id;
    this.quizState.answeredId = selectedId;
    this.quizState.total += 1;
    if (selectedId === correctId) {
      this.quizState.correct += 1;
      const reward = store.awardXp(15, { chapters: CHAPTERS, isComboHit: true });
      this.handleRewardFeedback(reward, store.state.combo >= 3);
    } else {
      store.resetCombo();
      store.addWeak(correctId);
    }
    this.render();
  }

  // ===== Local Whisper ASR + Auto-VAD Stop =====
  async finishWavAndScore() {
    if (!this.wavCapture.active) return;
    const wavBlob = this.wavCapture.stop();
    this.speakState.listening = false;
    this.speakState.hasLastWav = Boolean(wavBlob && this.wavCapture.audioUrl);

    if (!wavBlob || wavBlob.size < 3200) {
      this.speakState.error = '녹음 시간이 너무 짧습니다. 1초 이상 중국어로 말해 보세요.';
      this.render();
      return;
    }

    this.speakState.analyzing = true;
    this.speakState.error = '';
    this.render();

    try {
      const phrase = this.getCurrentPhrase();
      const data = await transcribeWithBackend(wavBlob, this.speakState.asrMode || 'fast');
      const recognized = (data.text || '').trim();
      this.speakState.analyzing = false;
      this.speakState.lastDurationMs = data.durationMs || 0;

      if (!recognized) {
        this.speakState.error = '목소리가 뚜렷하게 들리지 않았어요. 마이크에 가까이 대고 다시 말해 보세요!';
        this.render();
        return;
      }

      const evaluated = evaluatePronunciation(phrase.hanzi, recognized);
      this.speakState.result = evaluated;
      this.speakState.history = [...(this.speakState.history || []), evaluated.similarity].slice(-5);
      const reward = store.saveSpeakingScore(phrase.id, evaluated.similarity, CHAPTERS);
      this.handleRewardFeedback(reward, evaluated.similarity >= 90);
      this.render();
    } catch (err) {
      this.speakState.analyzing = false;
      this.speakState.error = err.message || '음성 분석 중 오류가 발생했습니다.';
      this.render();
    }
  }

  async toggleRecognition() {
    if (this.speakState.analyzing) return;

    if (!this.asrBackend.available) {
      this.asrBackend = await checkBackendAsr();
    }

    if (this.asrBackend.available && WavSpeechCapture.isSupported()) {
      if (this.speakState.listening && this.wavCapture.active) {
        await this.finishWavAndScore();
        return;
      }

      stopSpeaking();
      this.speakState.error = '';
      this.speakState.interim = '';
      const autoStop = Boolean(store.getSetting('autoStopSilence'));

      try {
        await this.wavCapture.start({
          autoStopSilence: autoStop,
          onLevel: (level, speechDetected) => {
            const bar = document.getElementById('mic-level-bar');
            if (bar) bar.style.width = `${Math.max(4, level)}%`;
            const lbl = document.getElementById('mic-vad-label');
            if (lbl) {
              lbl.textContent = speechDetected
                ? autoStop
                  ? '🗣️ 인식 중! 말이 끝나면 자동 채점'
                  : '🗣️ 음성 입력 중…'
                : '🎤 말씀해 주세요…';
            }
          },
          onAutoStop: () => {
            this.finishWavAndScore();
          }
        });
        this.speakState.listening = true;
        this.render();
      } catch {
        this.speakState.listening = false;
        this.speakState.error = '마이크 접근 권한이 필요합니다. 브라우저 상단에서 마이크 권한을 허용해 주세요.';
        this.render();
      }
      return;
    }

    // Fallback: Web Speech API (static deployment without server.py)
    if (this.speakState.listening && this.recognizer) {
      try {
        this.recognizer.stop();
      } catch {}
      this.speakState.listening = false;
      this.render();
      return;
    }

    stopSpeaking();
    const phrase = this.getCurrentPhrase();
    this.speakState.error = '';
    this.speakState.interim = '';
    this.speakState.result = null;

    this.recognizer = createMandarinRecognizer({
      onStart: () => {
        this.speakState.listening = true;
        this.render();
      },
      onInterim: (text) => {
        this.speakState.interim = text;
        this.render();
      },
      onResult: (finalText) => {
        const evaluated = evaluatePronunciation(phrase.hanzi, finalText);
        this.speakState.result = evaluated;
        this.speakState.interim = '';
        this.speakState.history = [...(this.speakState.history || []), evaluated.similarity].slice(-5);
        const reward = store.saveSpeakingScore(phrase.id, evaluated.similarity, CHAPTERS);
        this.handleRewardFeedback(reward, evaluated.similarity >= 90);
        this.render();
      },
      onError: (msg) => {
        this.speakState.error = msg;
        this.speakState.listening = false;
        this.render();
      },
      onEnd: () => {
        this.speakState.listening = false;
        this.recognizer = null;
        this.render();
      }
    });

    if (this.recognizer) {
      try {
        this.recognizer.start();
      } catch {
        this.speakState.error = '음성 인식을 시작할 수 없습니다. 잠시 후 다시 시도해 주세요.';
        this.render();
      }
    }
  }

  evaluateManualSpoken() {
    const input = document.getElementById('manual-spoken-input');
    const text = (input ? input.value : this.speakState.manualInput || '').trim();
    if (!text) {
      this.showToast('중국어로 말하거나 입력한 뒤 측정 버튼을 눌러 주세요.');
      return;
    }
    const phrase = this.getCurrentPhrase();
    const evaluated = evaluatePronunciation(phrase.hanzi, text);
    this.speakState.result = evaluated;
    this.speakState.error = '';
    this.speakState.lastDurationMs = 0;
    this.speakState.manualInput = text;
    this.speakState.history = [...(this.speakState.history || []), evaluated.similarity].slice(-5);
    const reward = store.saveSpeakingScore(phrase.id, evaluated.similarity, CHAPTERS);
    this.handleRewardFeedback(reward, evaluated.similarity >= 90);
    this.render();
  }

  async toggleAudioRecord() {
    if (this.speakState.isRecordingAudio) {
      const url = await this.recorder.stop();
      this.speakState.isRecordingAudio = false;
      this.speakState.hasRecording = Boolean(url);
      this.render();
      if (url) this.showToast('녹음 완료! “내 목소리 듣기”로 원어민과 비교해 보세요.');
      return;
    }

    stopSpeaking();
    try {
      await this.recorder.start();
      this.speakState.isRecordingAudio = true;
      this.speakState.hasRecording = false;
      this.render();
    } catch {
      this.showToast('마이크 권한을 허용해 주세요.');
    }
  }

  playDialogueAll() {
    if (this.dialogueState.playingAll) {
      this.dialogueState.playingAll = false;
      this.dialogueState.activeTurn = -1;
      stopSpeaking();
      this.render();
      return;
    }

    const ch = this.getCurrentChapter();
    const turns = ch.dialogue.turns;
    this.dialogueState.playingAll = true;
    let idx = 0;

    const speakNext = () => {
      if (!this.dialogueState.playingAll || idx >= turns.length) {
        this.dialogueState.playingAll = false;
        this.dialogueState.activeTurn = -1;
        const reward = store.awardXp(15, { chapters: CHAPTERS });
        this.handleRewardFeedback(reward, false);
        this.render();
        return;
      }
      this.dialogueState.activeTurn = idx;
      this.render();
      speakMandarin(
        { dialogueKey: `${ch.id}_${idx}`, text: turns[idx].hanzi },
        {
          rate: store.getSetting('rate'),
          onEnd: () => {
            idx += 1;
            setTimeout(speakNext, 550);
          },
          onError: () => {
            this.dialogueState.playingAll = false;
            this.dialogueState.activeTurn = -1;
            this.render();
          }
        }
      );
    };

    speakNext();
  }

  bindGlobalEvents() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      const sideBtn = document.getElementById('install-pwa-sidebar');
      if (sideBtn) sideBtn.hidden = false;
      if (this.route === 'settings') this.render();
    });

    document.getElementById('header-back-btn')?.addEventListener('click', () => {
      if (this.route === 'benchmark') this.navigate('settings');
      else this.navigate(this.previousRoute || 'chapters');
    });
    document.getElementById('header-theme-btn')?.addEventListener('click', () => {
      const next = store.getSetting('theme') === 'dark' ? 'light' : 'dark';
      store.updateSetting('theme', next);
      this.applyTheme();
      if (this.route === 'settings') this.render();
    });

    document.getElementById('install-pwa-sidebar')?.addEventListener('click', () => this.triggerPwaInstall());
    document.addEventListener('change', async (e) => {
      if (e.target.id !== 'import-file' || !e.target.files?.length) return;
      try {
        const parsed = JSON.parse(await e.target.files[0].text());
        if (parsed.app !== 'street-chinese' || !parsed.state) throw new Error('bad file');
        if (!window.confirm('백업 기록으로 현재 기록을 바꿀까요?')) return;
        window.localStorage.setItem('street_chinese_v4_state', JSON.stringify(parsed.state));
        this.showToast('기록을 가져왔습니다. 새로고침합니다…');
        setTimeout(() => window.location.reload(), 600);
      } catch {
        this.showToast('백업 파일을 읽지 못했습니다. 길거리 중국어 백업 파일인지 확인해 주세요.');
      }
    });
    document.getElementById('word-modal-close')?.addEventListener('click', () => this.closeWordModal());
    document.getElementById('word-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'word-modal') this.closeWordModal();
    });

    // Mobile Swipe Left / Right on study cards
    document.addEventListener(
      'touchstart',
      (e) => {
        if (!e.target.closest('#swipe-study-card') || e.touches.length !== 1) return;
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    document.addEventListener(
      'touchend',
      (e) => {
        if (!this.touchStartX || !e.changedTouches.length || this.route !== 'chapter') return;
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        const dy = e.changedTouches[0].clientY - this.touchStartY;
        this.touchStartX = 0;
        this.touchStartY = 0;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) this.goToPhrase(this.phraseIndex + 1);
          else this.goToPhrase(this.phraseIndex - 1);
        }
      },
      { passive: true }
    );

    document.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl && !e.target.closest('[data-action]')) {
        this.navigate(navEl.dataset.nav);
        return;
      }
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      this.handleAction(actionEl.dataset.action, actionEl);
    });

    document.addEventListener('input', (e) => {
      if (e.target.id === 'chapter-search-input') {
        this.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        this.render();
        const input = document.getElementById('chapter-search-input');
        if (input) {
          input.focus();
          input.setSelectionRange(pos, pos);
        }
      } else if (e.target.id === 'manual-spoken-input') {
        this.speakState.manualInput = e.target.value;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.target.id === 'manual-spoken-input' && e.key === 'Enter') {
        e.preventDefault();
        this.evaluateManualSpoken();
        return;
      }
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Escape') {
        this.closeWordModal();
        return;
      }
      if (this.route !== 'chapter') return;

      if (e.code === 'Space') {
        e.preventDefault();
        const p = this.getCurrentPhrase();
        this.playAudio({ phraseId: p.id, text: p.hanzi });
      } else if (e.key === 'ArrowRight') {
        this.goToPhrase(this.phraseIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        this.goToPhrase(this.phraseIndex - 1);
      } else if (e.key.toLowerCase() === 'p' && this.studioMode === 'read') {
        const order = ['all', 'hideMeaning', 'hidePinyin', 'blind'];
        const cur = store.getSetting('maskMode');
        const next = order[(order.indexOf(cur) + 1) % order.length];
        store.updateSetting('maskMode', next);
        this.blindRevealed = false;
        this.render();
      } else if (e.key.toLowerCase() === 's') {
        this.stopAllAudioActivities();
        this.studioMode = 'speak';
        this.render();
      }
    });
  }

  async triggerPwaInstall() {
    if (!this.deferredInstallPrompt) return;
    this.deferredInstallPrompt.prompt();
    const res = await this.deferredInstallPrompt.userChoice;
    if (res.outcome === 'accepted') {
      this.showToast('길거리 중국어 앱이 설치되었습니다!');
    }
    this.deferredInstallPrompt = null;
    const sideBtn = document.getElementById('install-pwa-sidebar');
    if (sideBtn) sideBtn.hidden = true;
  }

  handleAction(action, el) {
    switch (action) {
      case 'continue-study': {
        const last = store.state.lastStudy;
        if (last) {
          this.navigate('chapter', {
            chapterId: last.chapterId,
            phraseIndex: last.phraseIndex || 0,
            mode: last.mode || 'read'
          });
        }
        break;
      }
      case 'speak-phrase': {
        const id = el.dataset.id;
        const p = getPhraseById(id);
        this.playAudio({
          phraseId: id,
          text: p?.hanzi,
          rate: el.dataset.rate ? Number(el.dataset.rate) : undefined
        }, el);
        break;
      }
      case 'open-today-words':
        this.navigate('today', { scrollToId: 'daily-words-section' });
        break;
      case 'toggle-daily-phrase': {
        const res = store.toggleDailyPhraseDone(el.dataset.id, CHAPTERS, getDateKey());
        if (res.done) {
          if (res.reward) {
            this.showToast('🎉 오늘의 표현 완료! (+20 XP)');
            this.handleRewardFeedback(res.reward, true);
          } else {
            this.showToast('✓ 오늘의 표현 완료! (오늘 XP는 이미 지급됨)');
          }
        } else {
          this.showToast('오늘의 표현 완료 표시를 해제했습니다.');
        }
        this.render();
        break;
      }
      case 'set-daily-word-mask':
        this.todayState.wordMask = el.dataset.mask || 'all';
        this.todayState.revealedWords = [];
        this.render();
        break;
      case 'flip-daily-word': {
        const w = el.dataset.word;
        if (!w) break;
        const idx = this.todayState.revealedWords.indexOf(w);
        if (idx >= 0) this.todayState.revealedWords.splice(idx, 1);
        else this.todayState.revealedWords.push(w);
        this.render();
        break;
      }
      case 'toggle-daily-word': {
        const word = el.dataset.word;
        const todayWords = getDailyWords(new Date(), 5, store.getDailyStartDate());
        const res = store.toggleDailyWordDone(word, todayWords, CHAPTERS, getDateKey());
        if (res.allDone && res.memorized) {
          if (res.reward) {
            this.showToast('🎉 오늘 단어 5개 모두 암기 완료! (+25 XP)');
            this.handleRewardFeedback(res.reward, true);
          } else {
            this.showToast('✓ 오늘 단어 5개 완료! (오늘 XP는 이미 지급됨)');
          }
        } else if (res.memorized) {
          this.showToast(`✓ 외웠어요 (${res.doneCount}/${res.total})`);
        } else {
          this.showToast(`체크 해제 (${res.doneCount}/${res.total})`);
        }
        this.render();
        break;
      }
      case 'speak-token':
        this.playAudio({
          tokenText: el.dataset.token,
          text: el.dataset.token,
          rate: el.dataset.rate ? Number(el.dataset.rate) : 0.9
        }, el);
        break;
      case 'speak-current': {
        const p = this.getCurrentPhrase();
        this.playAudio({ phraseId: p.id, text: p.hanzi });
        const reward = store.recordPractice();
        this.handleRewardFeedback(reward, false);
        this.updateChrome();
        break;
      }
      case 'set-speaker': {
        const sp = el.dataset.speaker === 'm' ? 'm' : 'f';
        store.updateSetting('speaker', sp);
        this.render();
        this.showToast(sp === 'f' ? '여성 원어민(샤오샤오)으로 변경됨' : '남성 원어민(윤시)으로 변경됨');
        if (this.route === 'chapter') {
          const p = this.getCurrentPhrase();
          this.playAudio({ phraseId: p.id, text: p.hanzi, speaker: sp });
        }
        break;
      }
      case 'toggle-speaker': {
        const nextSp = store.getSetting('speaker') === 'f' ? 'm' : 'f';
        store.updateSetting('speaker', nextSp);
        this.render();
        this.showToast(nextSp === 'f' ? '여성 원어민(샤오샤오) 선택' : '남성 원어민(윤시) 선택');
        this.playAudio({ sample: true, speaker: nextSp });
        break;
      }
      case 'set-asr-mode':
        this.speakState.asrMode = el.dataset.asrMode === 'accurate' ? 'accurate' : 'fast';
        this.showToast(
          this.speakState.asrMode === 'fast'
            ? '⚡ 초고속 모드 (~1초) 활성화'
            : '🎯 고정밀 모드 (~2초) 활성화'
        );
        this.render();
        break;
      case 'set-daily-goal':
        store.setDailyGoal(Number(el.dataset.goal));
        this.showToast(`일일 목표가 ${el.dataset.goal} XP로 설정되었습니다.`);
        this.render();
        break;
      case 'test-voice': {
        const sp = el.dataset.speaker || store.getSetting('speaker');
        store.updateSetting('speaker', sp);
        this.render();
        this.playAudio({ sample: true, speaker: sp });
        break;
      }
      case 'filter-level':
        this.activeLevel = el.dataset.level;
        this.render();
        break;
      case 'filter-category':
        this.activeCategory = el.dataset.category;
        this.render();
        break;
      case 'clear-search':
        this.searchQuery = '';
        this.render();
        break;
      case 'open-chapter':
        this.navigate('chapter', { chapterId: el.dataset.chapter, phraseIndex: 0 });
        break;
      case 'open-phrase': {
        const ch = getChapterById(el.dataset.chapter);
        const idx = Math.max(0, ch.phrases.findIndex((p) => p.id === el.dataset.phrase));
        this.navigate('chapter', { chapterId: ch.id, phraseIndex: idx, mode: 'read' });
        break;
      }
      case 'set-mode':
        this.stopAllAudioActivities();
        this.studioMode = el.dataset.mode;
        store.setLastStudy(this.chapterId, this.phraseIndex, this.studioMode);
        this.render();
        break;
      case 'prev-phrase':
        this.goToPhrase(this.phraseIndex - 1);
        break;
      case 'next-phrase':
        this.goToPhrase(this.phraseIndex + 1);
        break;
      case 'select-phrase':
        this.goToPhrase(Number(el.dataset.index));
        break;
      case 'set-mask':
        store.updateSetting('maskMode', el.dataset.mask);
        this.blindRevealed = false;
        this.render();
        break;
      case 'reveal-blind':
        this.blindRevealed = true;
        this.render();
        break;
      case 'reveal-masked':
        if (el.classList.contains('masked')) {
          store.updateSetting('maskMode', 'all');
          this.render();
        }
        break;
      case 'set-rate':
        store.updateSetting('rate', Number(el.dataset.rate));
        this.render();
        if (this.route === 'chapter') {
          const p = this.getCurrentPhrase();
          this.playAudio({ phraseId: p.id, text: p.hanzi, rate: Number(el.dataset.rate) });
        }
        break;
      case 'toggle-loop':
        this.toggleLoop();
        break;
      case 'toggle-bookmark': {
        const saved = store.toggleBookmark(el.dataset.id);
        this.showToast(saved ? '복습장에 저장했습니다 ★' : '즐겨찾기에서 해제했습니다.');
        this.render();
        break;
      }
      case 'toggle-mastered': {
        const { mastered, reward } = store.toggleMastered(el.dataset.id, CHAPTERS);
        if (mastered) {
          this.showToast('마스터 완료! 멋져요 🎉');
          this.handleRewardFeedback(reward, true);
        } else {
          this.showToast('완료 표시를 해제했습니다.');
        }
        this.render();
        break;
      }
      case 'inspect-token':
        this.openWordModal(Number(el.dataset.tokenIdx));
        break;
      case 'toggle-shadowing':
        this.toggleShadowing();
        break;
      case 'puzzle-start':
      case 'puzzle-next':
        this.startPuzzle();
        break;
      case 'puzzle-pick':
        this.pickPuzzleBlock(Number(el.dataset.poolIdx));
        break;
      case 'puzzle-remove':
        this.removePuzzleBlock(Number(el.dataset.pos));
        break;
      case 'puzzle-clear':
        this.clearPuzzle();
        break;
      case 'puzzle-check':
        this.checkPuzzle();
        break;
      case 'quiz-start':
      case 'quiz-next':
        this.startQuizQuestion();
        break;
      case 'quiz-replay':
        if (this.quizState.currentQuestion) {
          const ans = this.quizState.currentQuestion.answer;
          this.playAudio({ phraseId: ans.id, text: ans.hanzi, rate: Number(el.dataset.rate) });
        }
        break;
      case 'quiz-answer':
        this.answerQuiz(el.dataset.id);
        break;
      case 'toggle-recognition':
        this.toggleRecognition();
        break;
      case 'eval-manual-spoken':
        this.evaluateManualSpoken();
        break;
      case 'toggle-audio-record':
        this.toggleAudioRecord();
        break;
      case 'play-my-recording':
        this.recorder.playRecording();
        break;
      case 'play-last-wav':
        this.wavCapture.playLast();
        break;
      case 'self-mark-mastered': {
        const reward = store.markMastered(el.dataset.id, CHAPTERS);
        this.showToast('마스터로 기록했습니다! ✓');
        this.handleRewardFeedback(reward, true);
        this.render();
        break;
      }
      case 'self-mark-weak':
        store.addWeak(el.dataset.id);
        this.showToast('약점 복습장에 추가했습니다 ↻');
        this.render();
        break;
      case 'dialogue-play-all':
        this.playDialogueAll();
        break;
      case 'dialogue-toggle-hide-me':
        this.dialogueState.hideMe = !this.dialogueState.hideMe;
        this.dialogueState.revealedTurns = [];
        this.render();
        break;
      case 'dialogue-reveal-turn': {
        const idx = Number(el.dataset.turn);
        if (!this.dialogueState.revealedTurns.includes(idx)) {
          this.dialogueState.revealedTurns.push(idx);
        }
        this.render();
        const ch = this.getCurrentChapter();
        const turn = ch.dialogue.turns[idx];
        if (turn) this.playAudio({ dialogueKey: `${ch.id}_${idx}`, text: turn.hanzi });
        break;
      }
      case 'dialogue-play-turn': {
        const idx = Number(el.dataset.turn);
        const ch = this.getCurrentChapter();
        const turn = ch.dialogue.turns[idx];
        if (turn) {
          this.dialogueState.activeTurn = idx;
          this.render();
          speakMandarin(
            { dialogueKey: `${ch.id}_${idx}`, text: turn.hanzi },
            {
              rate: store.getSetting('rate'),
              onEnd: () => {
                this.dialogueState.activeTurn = -1;
                this.render();
              }
            }
          );
        }
        break;
      }
      case 'srs-known': {
        const res = store.gradeSrs(el.dataset.key, true);
        this.showToast(res ? `좋아요! ${res.nextInDays}일 뒤에 다시 만나요 🔁` : '처리했습니다');
        this.render();
        break;
      }
      case 'srs-again': {
        store.gradeSrs(el.dataset.key, false);
        this.showToast('내일 다시 복습해요 🔁');
        this.render();
        break;
      }
      case 'review-filter':
        this.reviewState.filter = el.dataset.filter;
        this.reviewState.cardIdx = 0;
        this.reviewState.flipped = false;
        this.render();
        break;
      case 'review-flip':
        this.reviewState.flipped = !this.reviewState.flipped;
        this.render();
        break;
      case 'review-next':
        this.reviewState.cardIdx += 1;
        this.reviewState.flipped = false;
        this.render();
        break;
      case 'review-master': {
        const reward = store.markMastered(el.dataset.id, CHAPTERS);
        store.removeWeak(el.dataset.id);
        this.reviewState.flipped = false;
        this.showToast('복습 완료! 약점 목록에서 제거되었습니다 🎉');
        this.handleRewardFeedback(reward, true);
        this.render();
        break;
      }
      case 'toggle-setting': {
        const key = el.dataset.key;
        store.updateSetting(key, !store.getSetting(key));
        this.render();
        break;
      }
      case 'toggle-theme': {
        const next = store.getSetting('theme') === 'dark' ? 'light' : 'dark';
        store.updateSetting('theme', next);
        this.applyTheme();
        this.render();
        break;
      }
      case 'set-font-scale':
        store.updateSetting('fontScale', Number(el.dataset.scale) || 1);
        this.applyTheme();
        this.render();
        break;
      case 'download-chapter-audio': {
        const ch = getChapterById(el.dataset.chapter);
        const sp = store.getSetting('speaker') || 'f';
        const urls = new Set();
        for (const ph of ch.phrases) {
          const a = AUDIO_MANIFEST.phrases[ph.id];
          if (a) { urls.add(a[sp] || a.f); urls.add(a[sp === 'f' ? 'm' : 'f']); }
          for (const t of ph.tokens || []) { const u = AUDIO_MANIFEST.tokens[t.h]; if (u) urls.add(u); }
        }
        Object.entries(AUDIO_MANIFEST.dialogues).forEach(([k, u]) => { if (k.startsWith(ch.id + '_')) urls.add(u); });
        const list = [...urls];
        this.showToast(`오프라인 음성 ${list.length}개를 받는 중…`);
        (async () => {
          let ok = 0;
          for (let i = 0; i < list.length; i += 6) {
            const batch = list.slice(i, i + 6);
            const res = await Promise.allSettled(batch.map((u) => fetch(u)));
            ok += res.filter((r) => r.status === 'fulfilled' && r.value.ok).length;
          }
          this.showToast(`오프라인 음성 ${ok}/${list.length}개 저장 완료 ⬇️`);
        })();
        break;
      }
      case 'export-data': {
        const payload = JSON.stringify({ app: 'street-chinese', version: 1, exportedAt: new Date().toISOString(), state: store.state }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `길거리중국어-백업-${getDateKey()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3000);
        this.showToast('백업 파일을 받았습니다 💾');
        break;
      }
      case 'import-data':
        document.getElementById('import-file')?.click();
        break;
      case 'reload-app':
        this.showToast('최신 버전으로 새로고침합니다…');
        setTimeout(() => window.location.reload(), 300);
        break;
      case 'trigger-pwa-install':
        this.triggerPwaInstall();
        break;
      case 'reset-data':
        if (window.confirm('모든 XP, 업적, 학습 진행률, 복습 기록을 초기화할까요?')) {
          store.resetAll();
          this.showToast('학습 기록이 초기화되었습니다.');
          this.render();
        }
        break;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new StreetChineseApp();
});

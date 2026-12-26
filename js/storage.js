const STORAGE_KEY = 'street_chinese_v4_state';

export const LEARNER_RANKS = [
  { level: 1, minXp: 0, title: '베이징 첫걸음', emoji: '🌱' },
  { level: 2, minXp: 100, title: '후통 탐험가', emoji: '🚶' },
  { level: 3, minXp: 250, title: '길거리 생존자', emoji: '🥟' },
  { level: 4, minXp: 500, title: '산리툰 단골', emoji: '🧋' },
  { level: 5, minXp: 900, title: '궈마오 프로', emoji: '💼' },
  { level: 6, minXp: 1500, title: '북경 토박이 (老北京)', emoji: '🏮' }
];

export const ACHIEVEMENT_DEFS = [
  { id: 'first_step', emoji: '🏮', title: '첫 걸음', desc: '첫 표현 마스터 완료' },
  { id: 'daily_goal', emoji: '🎯', title: '오늘의 목표', desc: '일일 XP 목표 100% 달성' },
  { id: 'speak_90', emoji: '🎙️', title: '발음 유망주', desc: '말하기 유사도 90% 이상' },
  { id: 'speak_100', emoji: '👑', title: '퍼펙트 100%', desc: '말하기 유사도 100% 만점' },
  { id: 'combo_3', emoji: '⚡', title: '3연속 콤보', desc: '퀴즈·말하기 3연속 성공' },
  { id: 'chapter_clear', emoji: '🏆', title: '챕터 완주자', desc: '챕터 1개 100% 완주' },
  { id: 'collector_10', emoji: '📚', title: '열정 수집가', desc: '총 10개 표현 마스터' },
  { id: 'collector_30', emoji: '🐉', title: '북경어 마스터', desc: '총 30개 표현 마스터' }
];

const DEFAULT_STATE = {
  mastered: [],
  bookmarks: [],
  weak: [],
  speakingScores: {},
  xp: 0,
  todayXp: 0,
  dailyGoalXp: 100,
  combo: 0,
  maxCombo: 0,
  unlockedBadges: [],
  dailyLog: {}, // { 'YYYY-MM-DD': xp }
  dailyRoutine: {}, // { 'YYYY-MM-DD': { phraseDone, phraseId, phraseXpClaimed, wordsDone, wordsXpClaimed } }
  dailyStartDate: null, // first-use date; daily expression starts at beginner from here
  srs: {}, // { 'p:<phraseId>'|'w:<hanzi>': { type, ref, stage, due } } spaced repetition
  lastStudy: null, // { chapterId, phraseIndex, mode, updatedAt }
  streak: {
    count: 1,
    lastDate: null,
    todayCount: 0
  },
  settings: {
    rate: 1.0,
    speaker: 'f', // 'f' (Xiaoxiao) | 'm' (Yunxi)
    autoStopSilence: true, // Smart VAD auto-stop after speaking
    toneColors: true,
    showKoPron: true,
    theme: 'light',
    maskMode: 'all',
    fontScale: 1
  }
};

function getDateStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

class StorageStore {
  constructor() {
    this.state = this.load();
    if (!this.state.dailyStartDate) {
      this.state.dailyStartDate = getDateStr(0);
      this.save();
    }
    this.syncDate();
  }

  getDailyStartDate() {
    return this.state.dailyStartDate || getDateStr(0);
  }

  load() {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem('street_chinese_v2_state') ||
        window.localStorage.getItem('street_chinese_v1_state');
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        dailyLog: { ...(parsed.dailyLog || {}) },
        dailyRoutine: { ...(parsed.dailyRoutine || {}) },
        srs: { ...(parsed.srs || {}) },
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : []
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore private mode / quota errors
    }
  }

  syncDate() {
    const today = getDateStr(0);
    const last = this.state.streak.lastDate;
    if (!last) {
      this.state.streak.lastDate = today;
      this.state.streak.count = 1;
      this.state.streak.todayCount = 0;
      this.state.todayXp = 0;
      this.save();
      return;
    }
    if (last !== today) {
      if (last === getDateStr(-1)) {
        this.state.streak.count += 1;
      } else {
        this.state.streak.count = 1;
      }
      this.state.streak.lastDate = today;
      this.state.streak.todayCount = 0;
      this.state.todayXp = this.state.dailyLog[today] || 0;
      this.save();
    }
  }

  setLastStudy(chapterId, phraseIndex, mode = 'read') {
    this.state.lastStudy = {
      chapterId,
      phraseIndex,
      mode,
      updatedAt: Date.now()
    };
    this.save();
  }

  awardXp(amount, { chapters = null, isComboHit = false } = {}) {
    this.syncDate();
    const prevRank = this.getRankInfo().level;
    const today = getDateStr(0);

    this.state.xp += amount;
    this.state.todayXp += amount;
    this.state.streak.todayCount += 1;
    this.state.dailyLog[today] = (this.state.dailyLog[today] || 0) + amount;

    if (isComboHit) {
      this.state.combo += 1;
      this.state.maxCombo = Math.max(this.state.maxCombo, this.state.combo);
    }

    const newBadges = this.evaluateBadges(chapters);
    const nextRank = this.getRankInfo().level;
    this.save();

    return {
      xpGained: amount,
      leveledUp: nextRank > prevRank,
      newRank: nextRank > prevRank ? this.getRankInfo() : null,
      newBadges,
      combo: this.state.combo
    };
  }

  resetCombo() {
    this.state.combo = 0;
    this.save();
  }

  evaluateBadges(chapters = null) {
    const newlyUnlocked = [];
    const unlock = (id) => {
      if (!this.state.unlockedBadges.includes(id)) {
        this.state.unlockedBadges.push(id);
        const def = ACHIEVEMENT_DEFS.find((b) => b.id === id);
        if (def) newlyUnlocked.push(def);
      }
    };

    const masteredCount = this.state.mastered.length;
    if (masteredCount >= 1) unlock('first_step');
    if (masteredCount >= 10) unlock('collector_10');
    if (masteredCount >= 30) unlock('collector_30');
    if (this.state.todayXp >= this.state.dailyGoalXp) unlock('daily_goal');
    if (this.state.maxCombo >= 3 || this.state.combo >= 3) unlock('combo_3');

    const scores = Object.values(this.state.speakingScores || {});
    if (scores.some((s) => s >= 90)) unlock('speak_90');
    if (scores.some((s) => s >= 100)) unlock('speak_100');

    if (chapters && chapters.some((ch) => ch.phrases.every((p) => this.state.mastered.includes(p.id)))) {
      unlock('chapter_clear');
    }

    return newlyUnlocked;
  }

  getRankInfo() {
    const xp = this.state.xp || 0;
    let cur = LEARNER_RANKS[0];
    let next = LEARNER_RANKS[1] || null;
    for (let i = 0; i < LEARNER_RANKS.length; i++) {
      if (xp >= LEARNER_RANKS[i].minXp) {
        cur = LEARNER_RANKS[i];
        next = LEARNER_RANKS[i + 1] || null;
      }
    }
    const progressToNext = next
      ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100))
      : 100;
    return {
      ...cur,
      xp,
      nextRank: next,
      xpNeeded: next ? Math.max(0, next.minXp - xp) : 0,
      progressToNext
    };
  }

  getDailyGoalInfo() {
    this.syncDate();
    const goal = this.state.dailyGoalXp || 100;
    const current = this.state.todayXp || 0;
    return {
      current,
      goal,
      percent: Math.min(100, Math.round((current / goal) * 100)),
      completed: current >= goal
    };
  }

  getWeeklyActivity() {
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const result = [];
    for (let i = -6; i <= 0; i++) {
      const dateStr = getDateStr(i);
      const d = new Date();
      d.setDate(d.getDate() + i);
      const xp = this.state.dailyLog[dateStr] || 0;
      result.push({
        dateStr,
        label: i === 0 ? '오늘' : dayNames[d.getDay()],
        xp,
        isToday: i === 0
      });
    }
    return result;
  }

  setDailyGoal(xpGoal) {
    this.state.dailyGoalXp = Number(xpGoal) || 100;
    this.save();
  }

  getDailyRoutine(dateStr = getDateStr(0)) {
    const raw = (this.state.dailyRoutine && this.state.dailyRoutine[dateStr]) || null;
    return {
      phraseDone: Boolean(raw && raw.phraseDone),
      phraseId: (raw && raw.phraseId) || null,
      phraseXpClaimed: Boolean(raw && raw.phraseXpClaimed),
      wordsDone: Array.isArray(raw && raw.wordsDone) ? [...raw.wordsDone] : [],
      wordsXpClaimed: Boolean(raw && raw.wordsXpClaimed)
    };
  }

  _ensureDailyRoutine(dateStr = getDateStr(0)) {
    if (!this.state.dailyRoutine || typeof this.state.dailyRoutine !== 'object') {
      this.state.dailyRoutine = {};
    }
    if (!this.state.dailyRoutine[dateStr]) {
      this.state.dailyRoutine[dateStr] = {
        phraseDone: false,
        phraseId: null,
        phraseXpClaimed: false,
        wordsDone: [],
        wordsXpClaimed: false
      };
    }
    const entry = this.state.dailyRoutine[dateStr];
    if (!Array.isArray(entry.wordsDone)) entry.wordsDone = [];
    return entry;
  }

  isDailyPhraseDone(dateStr = getDateStr(0)) {
    return this.getDailyRoutine(dateStr).phraseDone;
  }

  toggleDailyPhraseDone(phraseId, chapters = null, dateStr = getDateStr(0)) {
    this.syncDate();
    const entry = this._ensureDailyRoutine(dateStr);
    entry.phraseDone = !entry.phraseDone;
    entry.phraseId = phraseId || entry.phraseId;
    if (entry.phraseDone && entry.phraseId) this.scheduleSrs('p', entry.phraseId);

    let reward = null;
    if (entry.phraseDone && !entry.phraseXpClaimed) {
      entry.phraseXpClaimed = true;
      reward = this.awardXp(20, { chapters });
    } else {
      this.save();
    }

    return {
      done: entry.phraseDone,
      reward,
      xpClaimed: entry.phraseXpClaimed
    };
  }

  isDailyWordDone(wordHanzi, dateStr = getDateStr(0)) {
    return this.getDailyRoutine(dateStr).wordsDone.includes(wordHanzi);
  }

  toggleDailyWordDone(wordHanzi, todayWords = [], chapters = null, dateStr = getDateStr(0)) {
    this.syncDate();
    const entry = this._ensureDailyRoutine(dateStr);
    const idx = entry.wordsDone.indexOf(wordHanzi);
    let memorized = false;
    if (idx >= 0) {
      entry.wordsDone.splice(idx, 1);
    } else {
      entry.wordsDone.push(wordHanzi);
      memorized = true;
      this.scheduleSrs('w', wordHanzi);
    }

    const expectedKeys = todayWords.map((w) => (typeof w === 'string' ? w : w.h));
    const doneCount = expectedKeys.length
      ? expectedKeys.filter((h) => entry.wordsDone.includes(h)).length
      : entry.wordsDone.length;
    const total = expectedKeys.length || 5;
    const allDone = total > 0 && doneCount >= total;

    let reward = null;
    if (allDone && !entry.wordsXpClaimed) {
      entry.wordsXpClaimed = true;
      reward = this.awardXp(25, { chapters });
    } else {
      this.save();
    }

    return {
      memorized,
      doneCount,
      total,
      allDone,
      reward,
      xpClaimed: entry.wordsXpClaimed
    };
  }

  // --- Spaced repetition (1/3/7/14/30/60 days) ---
  scheduleSrs(type, ref) {
    if (!this.state.srs) this.state.srs = {};
    const key = `${type}:${ref}`;
    if (!this.state.srs[key]) {
      this.state.srs[key] = { type, ref, stage: 0, due: getDateStr(1) };
      this.save();
    }
  }

  gradeSrs(key, known) {
    const item = this.state.srs?.[key];
    if (!item) return null;
    const intervals = [1, 3, 7, 14, 30, 60];
    item.stage = known ? Math.min(item.stage + 1, intervals.length - 1) : 0;
    item.due = getDateStr(intervals[item.stage]);
    this.save();
    return { ...item, nextInDays: intervals[item.stage] };
  }

  getDueSrs(dateStr = getDateStr(0)) {
    return Object.entries(this.state.srs || {})
      .filter(([, v]) => v.due <= dateStr)
      .map(([key, v]) => ({ key, ...v }))
      .sort((a, b) => a.due.localeCompare(b.due));
  }

  recordPractice() {
    return this.awardXp(5);
  }

  isMastered(phraseId) {
    return this.state.mastered.includes(phraseId);
  }

  toggleMastered(phraseId, chapters = null) {
    const idx = this.state.mastered.indexOf(phraseId);
    let nowMastered = false;
    let reward = null;
    if (idx >= 0) {
      this.state.mastered.splice(idx, 1);
    } else {
      this.state.mastered.push(phraseId);
      nowMastered = true;
      this.scheduleSrs('p', phraseId);
      this.removeWeak(phraseId);
      reward = this.awardXp(15, { chapters });
    }
    this.save();
    return { mastered: nowMastered, reward };
  }

  markMastered(phraseId, chapters = null) {
    if (!this.state.mastered.includes(phraseId)) {
      this.state.mastered.push(phraseId);
      this.removeWeak(phraseId);
      const reward = this.awardXp(15, { chapters });
      this.save();
      return reward;
    }
    return null;
  }

  isBookmarked(phraseId) {
    return this.state.bookmarks.includes(phraseId);
  }

  toggleBookmark(phraseId) {
    const idx = this.state.bookmarks.indexOf(phraseId);
    let active = false;
    if (idx >= 0) {
      this.state.bookmarks.splice(idx, 1);
    } else {
      this.state.bookmarks.push(phraseId);
      active = true;
    }
    this.save();
    return active;
  }

  isWeak(phraseId) {
    return this.state.weak.includes(phraseId);
  }

  addWeak(phraseId) {
    this.scheduleSrs('p', phraseId);
    if (!this.state.weak.includes(phraseId)) {
      this.state.weak.push(phraseId);
      this.save();
    }
  }

  removeWeak(phraseId) {
    const idx = this.state.weak.indexOf(phraseId);
    if (idx >= 0) {
      this.state.weak.splice(idx, 1);
      this.save();
    }
  }

  saveSpeakingScore(phraseId, score, chapters = null) {
    const prev = this.state.speakingScores[phraseId] || 0;
    this.state.speakingScores[phraseId] = Math.max(prev, score);
    let xp = 10;
    let isHit = false;
    if (score >= 95) {
      xp = 30;
      isHit = true;
    } else if (score >= 85) {
      xp = 20;
      isHit = true;
    } else if (score >= 70) {
      xp = 12;
      isHit = true;
    } else {
      this.resetCombo();
      this.addWeak(phraseId);
    }

    if (score >= 85 && !this.state.mastered.includes(phraseId)) {
      this.state.mastered.push(phraseId);
      this.removeWeak(phraseId);
    }

    const reward = this.awardXp(xp, { chapters, isComboHit: isHit });
    this.save();
    return reward;
  }

  getSpeakingScore(phraseId) {
    return this.state.speakingScores[phraseId] ?? null;
  }

  updateSetting(key, value) {
    this.state.settings[key] = value;
    this.save();
  }

  getSetting(key) {
    return this.state.settings[key];
  }

  getChapterProgress(chapter) {
    const total = chapter.phrases.length;
    const done = chapter.phrases.filter((p) => this.isMastered(p.id)).length;
    return {
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0
    };
  }

  getLevelProgress(levelId, chapters) {
    const filtered = levelId === 'all' ? chapters : chapters.filter((c) => c.level === levelId);
    const total = filtered.reduce((acc, ch) => acc + ch.phrases.length, 0);
    const done = filtered.reduce(
      (acc, ch) => acc + ch.phrases.filter((p) => this.isMastered(p.id)).length,
      0
    );
    return {
      chapters: filtered.length,
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0
    };
  }

  getReviewIds() {
    return Array.from(new Set([...this.state.weak, ...this.state.bookmarks]));
  }

  resetAll() {
    const theme = this.state.settings.theme;
    this.state = structuredClone(DEFAULT_STATE);
    this.state.dailyStartDate = getDateStr(0);
    this.state.settings.theme = theme;
    this.syncDate();
    this.save();
  }
}

export const store = new StorageStore();

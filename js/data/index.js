import { CHAPTERS_BEGINNER } from './chapters-beginner.js';
import { CHAPTERS_INTERMEDIATE } from './chapters-intermediate.js';
import { CHAPTERS_ADVANCED } from './chapters-advanced.js';
import { AUDIO_MANIFEST } from './audio-manifest.js';

export const CHAPTERS = [
  ...CHAPTERS_BEGINNER,
  ...CHAPTERS_INTERMEDIATE,
  ...CHAPTERS_ADVANCED
];

export const LEVELS = [
  {
    id: 'all',
    label: '전체 레벨',
    shortLabel: '전체',
    emoji: '🏮',
    desc: '초급·중급·고급 24개 상황별 챕터 · 365개 실전 표현 전체 보기'
  },
  {
    id: 'beginner',
    label: '초급 (생존·이동·여행)',
    shortLabel: '초급',
    emoji: '🌱',
    desc: '인사·식당·카페·편의점·마트·지하철/버스·공항·관광지 필수 128표현'
  },
  {
    id: 'intermediate',
    label: '중급 (생활·학교·쇼핑)',
    shortLabel: '중급',
    emoji: '🌿',
    desc: '백화점·결제/흥정·택시/렌트카·호텔·학교·친구·은행/유심·여가 120표현'
  },
  {
    id: 'advanced',
    label: '고급 (금융·회의·미팅·대처)',
    shortLabel: '고급',
    emoji: '🔥',
    desc: '병원/응급·주식/시황·사내 회의·클라이언트 미팅·식사 매너·클레임·부동산 117표현'
  }
];

export const CATEGORIES = [
  '전체',
  '필수 생존',
  '먹거리',
  '교통·공항',
  '쇼핑·생활',
  '여행·여가',
  '학교·직장',
  '금융·의료',
  '소통·대처'
];

export const ALL_PHRASES = CHAPTERS.flatMap((chapter) =>
  chapter.phrases.map((phrase) => ({
    ...phrase,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
    chapterEmoji: chapter.emoji,
    level: chapter.level,
    levelLabel: chapter.levelLabel
  }))
);

// Deterministic PRNG (Mulberry32) so daily phrase & word pools are stable across devices/reloads
function createSeededRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(list, seed) {
  const arr = list.slice();
  const rand = createSeededRng(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Daily expression progresses beginner -> intermediate -> advanced across the year
// (days 1-128 beginner, 129-248 intermediate, 249-365 advanced; shuffled within level)
export const DAILY_PHRASE_POOL = [
  ...deterministicShuffle(ALL_PHRASES.filter((p) => p.level === 'beginner'), 20260101),
  ...deterministicShuffle(ALL_PHRASES.filter((p) => p.level === 'intermediate'), 20260202),
  ...deterministicShuffle(ALL_PHRASES.filter((p) => p.level === 'advanced'), 20260303)
];

// Unique token pool for Today's 5 Words: prioritize tokens with native word MP3 audio
function buildDailyWordPool() {
  const seen = new Map();
  for (const phrase of ALL_PHRASES) {
    for (const tok of phrase.tokens || []) {
      if (!tok || !tok.h || seen.has(tok.h)) continue;
      seen.set(tok.h, {
        h: tok.h,
        p: tok.p,
        t: tok.t,
        m: tok.m,
        hasAudio: Boolean(AUDIO_MANIFEST.tokens?.[tok.h]),
        phraseId: phrase.id,
        phraseHanzi: phrase.hanzi,
        phraseMeaning: phrase.meaning,
        chapterId: phrase.chapterId,
        chapterTitle: phrase.chapterTitle,
        chapterEmoji: phrase.chapterEmoji,
        level: phrase.level,
        levelLabel: phrase.levelLabel
      });
    }
  }
  const all = Array.from(seen.values());
  const withAudio = deterministicShuffle(
    all.filter((w) => w.hasAudio),
    20260569
  );
  const withoutAudio = deterministicShuffle(
    all.filter((w) => !w.hasAudio),
    20260999
  );
  // Prioritize native MP3 tokens (826 words = 165+ days with zero repeats and native MP3 on every word)
  return withAudio.length >= 5 ? withAudio : [...withAudio, ...withoutAudio];
}

export const DAILY_WORD_POOL = buildDailyWordPool();

export function getDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatKoreanDate(date = new Date()) {
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${dayNames[date.getDay()]})`;
}

// 1-indexed day of year (1..365, and 1..366 in leap years including Feb 29), immune to DST
export function getDayOfYear(date = new Date()) {
  const start = Date.UTC(date.getFullYear(), 0, 1);
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((current - start) / 86400000) + 1;
}

export function getEpochDay(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

export function getPhraseById(id) {
  return ALL_PHRASES.find((p) => p.id === id) || null;
}

// Daily sequence starts at beginner on the user's first day (startKey 'YYYY-MM-DD'),
// then progresses beginner -> intermediate -> advanced over 365 days, then repeats.
export function getDailyIndex(date = new Date(), startKey = null) {
  const len = DAILY_PHRASE_POOL.length;
  if (startKey) {
    const [y, m, d] = startKey.split('-').map(Number);
    if (y && m && d) {
      const startEpoch = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
      const diff = getEpochDay(date) - startEpoch;
      return ((diff % len) + len) % len;
    }
  }
  return (getDayOfYear(date) - 1) % len;
}

export function getDailyPick(date = new Date(), startKey = null) {
  return DAILY_PHRASE_POOL[getDailyIndex(date, startKey)];
}

// Daily words follow the daily expression's level block (beginner -> intermediate -> advanced).
// Up to 2 words come from today's expression itself; the rest rotate through that level's pool.
const WORD_BY_HANZI = new Map(DAILY_WORD_POOL.map((w) => [w.h, w]));
const WORD_POOLS_BY_LEVEL = {
  beginner: DAILY_WORD_POOL.filter((w) => w.level === 'beginner'),
  intermediate: DAILY_WORD_POOL.filter((w) => w.level === 'intermediate'),
  advanced: DAILY_WORD_POOL.filter((w) => w.level === 'advanced')
};

export function getDailyWords(date = new Date(), count = 5, startKey = null) {
  const daily = getDailyPick(date, startKey);
  const idx = getDailyIndex(date, startKey);
  const words = [];
  const seen = new Set();
  for (const tok of daily.tokens || []) {
    if (words.length >= Math.min(2, count)) break;
    const w = WORD_BY_HANZI.get(tok.h);
    if (w && !seen.has(w.h)) { words.push(w); seen.add(w.h); }
  }
  const pool = WORD_POOLS_BY_LEVEL[daily.level] || DAILY_WORD_POOL;
  let cursor = (idx * 3) % pool.length;
  while (words.length < count && pool.length) {
    const w = pool[cursor % pool.length];
    cursor++;
    if (!seen.has(w.h)) { words.push(w); seen.add(w.h); }
  }
  return words;
}

export const BENCHMARK_IMPROVEMENTS = [
  {
    icon: '🎙️',
    title: '실제 북경 표준어 스튜디오 MP3 전 표현 수록',
    pain: '기존 웹 앱은 모든 문장을 OS 기본 TTS에만 의존해 중국어 발음과 성조 품질이 들쭉날쭉합니다.',
    fix: '365개 핵심 표현(여성 Xiaoxiao / 남성 Yunxi), 24개 2인 실전 대화, 826개 핵심 단어까지 실제 북경 표준어 신경망 원어민 MP3를 내장했습니다.'
  },
  {
    icon: '☀️',
    title: '매일 3분 루틴: 365일 데일리 표현 1개 + 오늘 단어 5개',
    pain: '학습량이 많으면 무엇부터 시작해야 할지 막막해 매일 꾸준히 열기 어렵습니다.',
    fix: '초급→중급→고급 순으로 1년 365일 겹치지 않는 오늘의 표현 1개와 원어민 MP3 우선 오늘의 단어 5개를 홈 최상단에 배치해, 앱을 열고 2탭 이내에 하루 루틴을 끝낼 수 있게 설계했습니다.'
  },
  {
    icon: '🎯',
    title: '100% 기준 정밀 말하기 유사도 측정 (글자 + 발음 + 완성도)',
    pain: '말하기 연습 시 "맞음/틀림"만 뜨거나, 동음이의어 때문에 제대로 발음했는데도 오답 처리되어 좌절하기 쉽습니다.',
    fix: '글자 일치도(50%) + 동음이의 보정 발음 유사도(30%) + 문장 완성도(20%)를 합산해 0~100% 원형 게이지와 S~D 등급, 글자별 정오(일치/유사/누락) 피드백 및 최근 도전 기록을 제공합니다.'
  },
  {
    icon: '📚',
    title: '초급 · 중급 · 고급 24개 생활·직장·금융 챕터 (365표현)',
    pain: '기초 인사·식당 위주 표현만 있어 예약 변경, 문제 해결, 정중한 거절, 병원·주식·회의·부동산 등 실전 상황에 바로 쓰기 어렵습니다.',
    fix: '초급 8챕터(128표현) · 중급 8챕터(120표현) · 고급 8챕터(117표현) 총 365개 북경 구어 표현으로 확장해 여행부터 현지 생활·업무까지 매일 1표현씩 1년 완주할 수 있습니다.'
  },
  {
    icon: '👁️',
    title: '4단계 읽기 훈련 + 단어별 탭 분해 + 성조 컬러링',
    pain: '병음에 의존하면 한자를 못 읽게 되고, 반대로 병음을 끄면 모르는 단어를 사전에서 일일이 찾아야 합니다.',
    fix: '전체 보기 → 뜻 가리기 → 병음 가리기(읽기 실전) → 블라인드(듣기 집중)를 원터치로 전환하고, 단어를 누르면 뜻·성조 곡선·개별 발음이 즉시 열립니다.'
  },
  {
    icon: '📱',
    title: '아이폰 한 손 조작 최적화 & 오프라인 PWA 지원',
    pain: '모바일에서 홈으로 돌아가기 번거롭거나 하단 버튼이 좁아 한 손 조작이 불편합니다.',
    fix: '모든 서브 화면 모바일 헤더에 홈 버튼(🏠)을 배치하고, 하단 5탭(홈·오늘·챕터·복습·설정)과 44px 이상 터치 영역, iOS safe-area 및 PC 사이드바/단축키를 모두 지원합니다.'
  }
];

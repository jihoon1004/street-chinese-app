import { CHAPTERS_BEGINNER } from './chapters-beginner.js';
import { CHAPTERS_INTERMEDIATE } from './chapters-intermediate.js';
import { CHAPTERS_ADVANCED } from './chapters-advanced.js';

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
    desc: '초급·중급·고급 24개 상황별 챕터 · 240개 실전 표현 전체 보기'
  },
  {
    id: 'beginner',
    label: '초급 (생존·이동·여행)',
    shortLabel: '초급',
    emoji: '🌱',
    desc: '인사·식당·카페·편의점·마트·지하철/버스·공항·관광지 필수 80표현'
  },
  {
    id: 'intermediate',
    label: '중급 (생활·학교·쇼핑)',
    shortLabel: '중급',
    emoji: '🌿',
    desc: '백화점·결제/흥정·택시/렌트카·호텔·학교·친구·은행/유심·여가 80표현'
  },
  {
    id: 'advanced',
    label: '고급 (금융·회의·미팅·대처)',
    shortLabel: '고급',
    emoji: '🔥',
    desc: '병원/응급·주식/시황·사내 회의·클라이언트 미팅·식사 매너·클레임·부동산 80표현'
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

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

export function getPhraseById(id) {
  return ALL_PHRASES.find((p) => p.id === id) || null;
}

export function getDailyPick() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return ALL_PHRASES[seed % ALL_PHRASES.length];
}

export const BENCHMARK_IMPROVEMENTS = [
  {
    icon: '🎙️',
    title: '로봇 기계음 제거 → 실제 네이티브 북경 표준어 스튜디오 음성',
    pain: '기존 웹 앱은 OS 기본 TTS(한국어/기계음)에 의존해 PC·모바일마다 중국어 발음과 성조가 엉망으로 들립니다.',
    fix: '240개 표현, 24개 2인 실전 대화, 모든 핵심 단어까지 실제 북경 표준어 신경망 원어민 음성(여성 Xiaoxiao / 남성 Yunxi) MP3를 내장해 전 기기에서 동일한 본토 발음으로 들립니다.'
  },
  {
    icon: '🎯',
    title: '100% 기준 정밀 말하기 유사도 측정 (글자 + 발음 + 완성도)',
    pain: '말하기 연습 시 "맞음/틀림"만 뜨거나, 동음이의어 때문에 제대로 발음했는데도 오답 처리되어 좌절하기 쉽습니다.',
    fix: '글자 일치도(50%) + 동음이의 보정 발음 유사도(30%) + 문장 완성도(20%)를 합산해 0~100% 원형 게이지와 S~D 등급, 글자별 정오(일치/유사/누락) 피드백 및 최근 도전 기록을 제공합니다.'
  },
  {
    icon: '📚',
    title: '초급 · 중급 · 고급 24개 생활·직장·금융 챕터 (240표현)',
    pain: '기초 인사·식당 위주 표현만 있어 학교·병원·주식·백화점·마트·공항·렌트카·회의·미팅 같은 실무 상황에 바로 쓰기 어렵습니다.',
    fix: '초급 8챕터(80표현) · 중급 8챕터(80표현) · 고급 8챕터(80표현)로 대폭 확장하여 여행부터 유학, 투자, 출장, 장기 체류까지 한 번에 커버합니다.'
  },
  {
    icon: '👁️',
    title: '4단계 읽기 훈련 + 단어별 탭 분해 + 성조 컬러링',
    pain: '병음에 의존하면 한자를 못 읽게 되고, 반대로 병음을 끄면 모르는 단어를 사전에서 일일이 찾아야 합니다.',
    fix: '전체 보기 → 뜻 가리기 → 병음 가리기(읽기 실전) → 블라인드(듣기 집중)를 원터치로 전환하고, 단어를 누르면 뜻·성조 곡선·개별 원어민 발음이 즉시 열립니다.'
  },
  {
    icon: '📱',
    title: '아이폰 · 안드로이드 · PC 단일 앱(PWA) & 오프라인 지원',
    pain: '기기마다 별도 설치가 필요하거나 PC에서는 단축키가 없고 모바일에서는 화면이 깨집니다.',
    fix: 'iOS 홈 화면 추가, Android PWA 설치, PC 데스크톱 사이드바 & 키보드 단축키(Space/←/→/S/P)와 iOS 키보드 음성입력 채점 폴백까지 완벽 지원합니다.'
  }
];

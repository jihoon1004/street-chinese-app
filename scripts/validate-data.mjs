import {
  CHAPTERS,
  ALL_PHRASES,
  DAILY_PHRASE_POOL,
  DAILY_WORD_POOL,
  getDailyPick,
  getDailyWords,
  getDayOfYear
} from '../js/data/index.js';
import { AUDIO_MANIFEST } from '../js/data/audio-manifest.js';

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Chapter & Phrase Counts
const byLevel = { beginner: 0, intermediate: 0, advanced: 0 };
const chaptersByLevel = { beginner: [], intermediate: [], advanced: [] };
for (const ch of CHAPTERS) {
  byLevel[ch.level] = (byLevel[ch.level] || 0) + ch.phrases.length;
  (chaptersByLevel[ch.level] ||= []).push(ch.phrases.length);
}

assert(CHAPTERS.length === 24, `Expected 24 chapters, got ${CHAPTERS.length}`);
assert(ALL_PHRASES.length === 365, `Expected 365 phrases, got ${ALL_PHRASES.length}`);
assert(byLevel.beginner === 128, `Expected 128 beginner phrases, got ${byLevel.beginner}`);
assert(byLevel.intermediate === 120, `Expected 120 intermediate phrases, got ${byLevel.intermediate}`);
assert(byLevel.advanced === 117, `Expected 117 advanced phrases, got ${byLevel.advanced}`);

// 2. Duplicates, Required Fields & Token Tone Lengths
const idSet = new Set();
const hanziSet = new Set();
let dupIdCount = 0;
let dupHanziCount = 0;
let missingFieldCount = 0;
let tokenLenMismatchCount = 0;
let invalidToneCount = 0;

const REQUIRED_FIELDS = [
  'id',
  'hanzi',
  'pinyin',
  'koPron',
  'meaning',
  'literal',
  'textbook',
  'streetTip',
  'tokens'
];

for (const ch of CHAPTERS) {
  for (const p of ch.phrases) {
    if (idSet.has(p.id)) {
      dupIdCount++;
      errors.push(`Duplicate phrase id: ${p.id}`);
    }
    idSet.add(p.id);

    if (hanziSet.has(p.hanzi)) {
      dupHanziCount++;
      errors.push(`Duplicate hanzi in ${p.id}: ${p.hanzi}`);
    }
    hanziSet.add(p.hanzi);

    for (const key of REQUIRED_FIELDS) {
      const val = p[key];
      const empty =
        val === undefined ||
        val === null ||
        (typeof val === 'string' && val.trim() === '') ||
        (Array.isArray(val) && val.length === 0);
      if (empty) {
        missingFieldCount++;
        errors.push(`Missing required field "${key}" in ${p.id}`);
      }
    }

    if (Array.isArray(p.tokens)) {
      for (const tok of p.tokens) {
        if (!tok || !tok.h || !tok.p || !tok.m || !Array.isArray(tok.t)) {
          missingFieldCount++;
          errors.push(`Malformed token in ${p.id}: ${JSON.stringify(tok)}`);
          continue;
        }
        const charLen = Array.from(tok.h).length;
        if (charLen !== tok.t.length) {
          tokenLenMismatchCount++;
          errors.push(`Token t length mismatch in ${p.id}: "${tok.h}" (${charLen}) vs t=[${tok.t}]`);
        }
        if (!tok.t.every((n) => Number.isInteger(n) && n >= 0 && n <= 4)) {
          invalidToneCount++;
          errors.push(`Invalid tone value in ${p.id}: "${tok.h}" t=[${tok.t}]`);
        }
      }
    }
  }
}

// 3. Daily Expression Mapping (365 unique across a year + leap year Feb 29 handling)
const year2026Picks = [];
const year2026Set = new Set();
for (let dayOffset = 0; dayOffset < 365; dayOffset++) {
  const d = new Date(2026, 0, 1 + dayOffset);
  const pick1 = getDailyPick(d);
  const pick2 = getDailyPick(new Date(d.getTime()));
  assert(Boolean(pick1 && pick1.id), `Empty daily pick on ${d.toISOString()}`);
  assert(pick1.id === pick2.id, `Non-deterministic daily pick on ${d.toISOString()}`);
  year2026Picks.push(pick1.id);
  year2026Set.add(pick1.id);
}
assert(
  year2026Set.size === 365,
  `Expected 365 unique daily expressions in 2026, got ${year2026Set.size}`
);

// Leap year 2028 check (366 days including Feb 29)
const feb28 = getDailyPick(new Date(2028, 1, 28));
const feb29 = getDailyPick(new Date(2028, 1, 29));
const mar01 = getDailyPick(new Date(2028, 2, 1));
const dec31Leap = getDailyPick(new Date(2028, 11, 31));
assert(getDayOfYear(new Date(2028, 1, 29)) === 60, 'Expected Feb 29 to be day 60 of leap year');
assert(getDayOfYear(new Date(2028, 11, 31)) === 366, 'Expected Dec 31 to be day 366 of leap year');
assert(Boolean(feb29 && feb29.id), 'Feb 29 must return a valid daily phrase');
assert(feb28.id !== feb29.id && feb29.id !== mar01.id, 'Feb 28, Feb 29, Mar 1 must be distinct');
assert(Boolean(dec31Leap && dec31Leap.id), 'Leap year Dec 31 must safely wrap to a valid phrase');

const leapFirst365 = new Set();
for (let dayOffset = 0; dayOffset < 365; dayOffset++) {
  leapFirst365.add(getDailyPick(new Date(2028, 0, 1 + dayOffset)).id);
}
assert(
  leapFirst365.size === 365,
  `Expected 365 unique daily expressions across first 365 days of leap year 2028, got ${leapFirst365.size}`
);

// 4. Daily 5 Words Mapping (deterministic, MP3-prioritized, zero repeats across full pool cycle)
const poolSize = DAILY_WORD_POOL.length;
const mp3BackedCount = DAILY_WORD_POOL.filter((w) => Boolean(AUDIO_MANIFEST.tokens?.[w.h])).length;
assert(poolSize >= 569, `Expected DAILY_WORD_POOL >= 569, got ${poolSize}`);
assert(
  mp3BackedCount === poolSize,
  `Expected MP3-prioritized pool to have all ${poolSize} words backed by MP3, got ${mp3BackedCount}`
);

const fullNoRepeatDays = Math.floor(poolSize / 5);
const seenWords = new Set();
let wordOverlapDuringCycle = 0;
let sameDayDupWords = 0;

for (let dayOffset = 0; dayOffset < fullNoRepeatDays; dayOffset++) {
  const d = new Date(2026, 0, 1 + dayOffset);
  const w1 = getDailyWords(d, 5);
  const w2 = getDailyWords(new Date(d.getTime()), 5);
  assert(w1.length === 5, `Expected 5 daily words on offset ${dayOffset}, got ${w1.length}`);
  assert(
    w1.map((x) => x.h).join('|') === w2.map((x) => x.h).join('|'),
    `Non-deterministic daily words on offset ${dayOffset}`
  );
  const daySet = new Set(w1.map((x) => x.h));
  if (daySet.size !== 5) sameDayDupWords++;
  for (const item of w1) {
    if (seenWords.has(item.h)) wordOverlapDuringCycle++;
    seenWords.add(item.h);
  }
}

// Check full coverage over ceil(poolSize / 5) days
const coverageDays = Math.ceil(poolSize / 5);
const fullCoverageSet = new Set();
for (let dayOffset = 0; dayOffset < coverageDays; dayOffset++) {
  const w = getDailyWords(new Date(2026, 0, 1 + dayOffset), 5);
  if (new Set(w.map((x) => x.h)).size !== 5) sameDayDupWords++;
  w.forEach((item) => fullCoverageSet.add(item.h));
}

assert(wordOverlapDuringCycle === 0, `Found ${wordOverlapDuringCycle} repeated words before pool exhausted`);
assert(sameDayDupWords === 0, `Found ${sameDayDupWords} days with duplicate words within the same day`);
assert(
  fullCoverageSet.size === poolSize,
  `Expected all ${poolSize} words covered in ${coverageDays} days, got ${fullCoverageSet.size}`
);

const summary = {
  chapters: CHAPTERS.length,
  phrases: ALL_PHRASES.length,
  byLevel,
  chaptersByLevel,
  dupIdCount,
  dupHanziCount,
  missingFieldCount,
  tokenLenMismatchCount,
  invalidToneCount,
  dailyPhrasePoolSize: DAILY_PHRASE_POOL.length,
  uniqueDailyExpressions2026: year2026Set.size,
  uniqueDailyExpressionsLeap2028First365: leapFirst365.size,
  leapFeb29Phrase: feb29?.id,
  leapDec31Phrase: dec31Leap?.id,
  dailyWordPoolSize: poolSize,
  dailyWordPoolMp3Backed: mp3BackedCount,
  dailyWordNoRepeatDays: fullNoRepeatDays,
  dailyWordUniqueOverCycle: seenWords.size,
  dailyWordOverlapDuringCycle: wordOverlapDuringCycle,
  dailyWordFullCoverageInDays: `${fullCoverageSet.size}/${poolSize} in ${coverageDays} days`,
  sameDayDupWords
};

console.log(JSON.stringify(summary, null, 2));

if (errors.length > 0) {
  console.error('\nVALIDATION FAILED:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log('\nALL VALIDATIONS PASSED.');

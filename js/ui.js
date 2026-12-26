import {
  CHAPTERS,
  LEVELS,
  CATEGORIES,
  ALL_PHRASES,
  BENCHMARK_IMPROVEMENTS,
  DAILY_WORD_POOL,
  getDailyPick,
  getDailyIndex,
  getDailyWords,
  getDateKey,
  formatKoreanDate,
  getDayOfYear,
  getChapterById
} from './data/index.js';
import { store, ACHIEVEMENT_DEFS } from './storage.js';
import { isSpeechRecognitionSupported, WavSpeechCapture, VoiceCompareRecorder, hasNativeAudio } from './speech.js';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderToneSvg(tone, size = 34) {
  const paths = {
    1: 'M 4 8 L 30 8',
    2: 'M 4 24 Q 16 18 30 7',
    3: 'M 4 17 Q 15 30 30 13',
    4: 'M 4 7 L 30 26',
    0: 'M 15 17 A 2.5 2.5 0 1 0 19.5 17 A 2.5 2.5 0 1 0 15 17'
  };
  const labels = { 1: '1성', 2: '2성', 3: '3성', 4: '4성', 0: '경성' };
  const t = [1, 2, 3, 4, 0].includes(tone) ? tone : 0;
  const strokeColor = `var(--tone-${t})`;
  return `
    <span class="tone-glyph tone-${t}" title="${labels[t]}">
      <svg width="${size}" height="${size}" viewBox="0 0 34 34" aria-hidden="true">
        <line x1="2" y1="8" x2="32" y2="8" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="2 2"/>
        <line x1="2" y1="26" x2="32" y2="26" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="2 2"/>
        <path d="${paths[t]}" fill="${t === 0 ? strokeColor : 'none'}" stroke="${strokeColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="tone-glyph-label">${labels[t]}</span>
    </span>
  `;
}

export function renderToneColoredHanzi(phrase, useToneColors) {
  if (!useToneColors || !phrase.tokens || !phrase.tokens.length) {
    return escapeHtml(phrase.hanzi);
  }
  let cursor = 0;
  const src = phrase.hanzi;
  const parts = [];

  for (const tok of phrase.tokens) {
    const idx = src.indexOf(tok.h, cursor);
    if (idx === -1) continue;
    if (idx > cursor) {
      parts.push(`<span class="hanzi-punct">${escapeHtml(src.slice(cursor, idx))}</span>`);
    }
    const chars = Array.from(tok.h);
    const coloredToken = chars
      .map((ch, i) => {
        const tone = tok.t && tok.t[i] !== undefined ? tok.t[i] : 0;
        return `<span class="tone-char tone-c-${tone}">${escapeHtml(ch)}</span>`;
      })
      .join('');
    parts.push(`<span class="hanzi-tok">${coloredToken}</span>`);
    cursor = idx + tok.h.length;
  }

  if (cursor < src.length) {
    parts.push(`<span class="hanzi-punct">${escapeHtml(src.slice(cursor))}</span>`);
  }
  return parts.join('');
}

function renderLevelBadge(level, label) {
  const icons = { beginner: '🌱', intermediate: '🌿', advanced: '🔥' };
  return `<span class="badge badge-level-${level}">${icons[level] || ''} ${escapeHtml(label)}</span>`;
}

function renderMiniRing(percent, size = 68, strokeWidth = 7, color = 'var(--jade)') {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, percent)) / 100);
  return `
    <div class="mini-ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${strokeWidth}"/>
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
      </svg>
      <div class="mini-ring-text">${percent}%</div>
    </div>
  `;
}

function renderToneColoredToken(token, useToneColors) {
  if (!useToneColors || !token || !token.h) {
    return escapeHtml(token?.h || '');
  }
  return Array.from(token.h)
    .map((ch, i) => {
      const tone = token.t && token.t[i] !== undefined ? token.t[i] : 0;
      return `<span class="tone-char tone-c-${tone}">${escapeHtml(ch)}</span>`;
    })
    .join('');
}

function renderChapterExplorerSection({
  searchQuery = '',
  activeLevel = 'all',
  activeCategory = '전체',
  compactHome = false
}) {
  const totalChapters = CHAPTERS.length;
  const totalPhrases = ALL_PHRASES.length;
  const q = searchQuery.trim().toLowerCase();

  const filteredChapters = CHAPTERS.filter((ch) => {
    const lvlOk = activeLevel === 'all' || ch.level === activeLevel;
    const catOk = activeCategory === '전체' || ch.category === activeCategory;
    if (!lvlOk || !catOk) return false;
    if (!q) return true;
    if (
      ch.title.toLowerCase().includes(q) ||
      ch.subtitle.toLowerCase().includes(q) ||
      ch.category.toLowerCase().includes(q) ||
      ch.levelLabel.toLowerCase().includes(q)
    ) {
      return true;
    }
    return ch.phrases.some(
      (p) =>
        p.hanzi.toLowerCase().includes(q) ||
        p.pinyin.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q)
    );
  });

  const matchedPhrases = q
    ? ALL_PHRASES.filter((p) => {
        if (activeLevel !== 'all' && p.level !== activeLevel) return false;
        return (
          p.hanzi.toLowerCase().includes(q) ||
          p.pinyin.toLowerCase().includes(q) ||
          p.meaning.toLowerCase().includes(q) ||
          p.koPron.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : [];

  const isFiltered = Boolean(q || activeLevel !== 'all' || activeCategory !== '전체');
  const displayedChapters = compactHome && !isFiltered ? filteredChapters.slice(0, 6) : filteredChapters;
  const activeLevelObj = LEVELS.find((l) => l.id === activeLevel) || LEVELS[0];

  return `
      <!-- Level Selector: 초급 · 중급 · 고급 -->
      <section class="level-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">${compactHome ? '🏮 챕터 탐색 (초급 · 중급 · 고급)' : '🎯 수준별 단계 선택 (초급 · 중급 · 고급)'}</h2>
            <p class="section-desc">${escapeHtml(activeLevelObj.desc)}</p>
          </div>
          ${compactHome ? `<button class="btn btn-soft btn-sm" data-nav="chapters">전체 ${totalChapters}챕터 →</button>` : ''}
        </div>
        <div class="level-grid" role="tablist" aria-label="학습 난이도 선택">
          ${LEVELS.map((lvl) => {
            const lp = store.getLevelProgress(lvl.id, CHAPTERS);
            const isActive = activeLevel === lvl.id;
            return `
              <button
                class="level-card level-${lvl.id} ${isActive ? 'active' : ''}"
                data-action="filter-level"
                data-level="${lvl.id}"
                role="tab"
                aria-selected="${isActive}"
              >
                <div class="level-card-head">
                  <span class="level-emoji">${lvl.emoji}</span>
                  <span class="level-name">${escapeHtml(lvl.shortLabel)}</span>
                  <span class="level-ch-count">${lp.chapters}챕터</span>
                </div>
                <div class="level-card-sub">${lvl.id === 'all' ? `전체 ${totalPhrases}개 표현` : escapeHtml(lvl.label.replace(/^.+\((.+)\)$/, '$1'))}</div>
                <div class="progress-bar thin">
                  <div class="progress-fill" style="width:${lp.percent}%"></div>
                </div>
                <div class="level-card-meta">${lp.done}/${lp.total} 완료 (${lp.percent}%)</div>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Search & Category Filter -->
      <section class="filter-section">
        <div class="search-box">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            id="chapter-search-input"
            class="search-input"
            placeholder="검색 (예: 예약, 카페, 병원)"
            value="${escapeHtml(searchQuery)}"
            autocomplete="off"
          />
          ${searchQuery ? `<button class="search-clear" data-action="clear-search" aria-label="검색어 지우기">✕</button>` : ''}
        </div>
        <div class="category-chips" role="tablist" aria-label="카테고리 필터">
          ${CATEGORIES.map(
            (cat) => `
            <button class="chip ${activeCategory === cat ? 'active' : ''}" data-action="filter-category" data-category="${escapeHtml(cat)}">
              ${escapeHtml(cat)}
            </button>
          `
          ).join('')}
        </div>
      </section>

      ${
        matchedPhrases.length
          ? `
        <section class="search-results-section">
          <h2 class="section-title">표현 바로 찾기 (${matchedPhrases.length})</h2>
          <div class="phrase-mini-list">
            ${matchedPhrases
              .map(
                (p) => `
              <div class="phrase-mini-card">
                <div class="phrase-mini-main" data-action="open-phrase" data-chapter="${p.chapterId}" data-phrase="${p.id}" role="button" tabindex="0">
                  <div class="phrase-mini-top">
                    <span class="phrase-mini-hanzi">${escapeHtml(p.hanzi)}</span>
                    ${renderLevelBadge(p.level, p.levelLabel)}
                  </div>
                  <div class="phrase-mini-sub">${escapeHtml(p.pinyin)} · ${escapeHtml(p.meaning)}</div>
                </div>
                <button class="icon-btn-round" data-action="speak-phrase" data-id="${p.id}" aria-label="듣기">🔊</button>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
          : ''
      }

      <!-- Situation Chapters -->
      <section class="chapters-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">${
              compactHome && !isFiltered
                ? '생활 고빈도 추천 챕터'
                : isFiltered
                ? `검색·필터 결과 챕터 (${filteredChapters.length})`
                : activeLevel === 'all'
                ? `생활 고빈도 상황별 챕터 (${totalChapters})`
                : `${activeLevelObj.emoji} ${activeLevelObj.label} 챕터`
            }</h2>
            <p class="section-desc">24챕터 365표현 · 전 표현 여성·남성 원어민 MP3 수록</p>
          </div>
          <span class="chapter-count-pill">${filteredChapters.length}개 챕터</span>
        </div>

        ${
          displayedChapters.length
            ? `
          <div class="chapter-grid">
            ${displayedChapters
              .map((ch) => {
                const prog = store.getChapterProgress(ch);
                const isDone = prog.done === prog.total && prog.total > 0;
                return `
                <article class="chapter-card ${isDone ? 'chapter-completed' : ''}" data-action="open-chapter" data-chapter="${ch.id}" role="button" tabindex="0">
                  <div class="chapter-card-top">
                    <div class="chapter-emoji-box">${ch.emoji}</div>
                    <div class="chapter-badges">
                      ${isDone ? `<span class="badge badge-done">🏆 완주</span>` : ''}
                      ${renderLevelBadge(ch.level, ch.levelLabel)}
                      <span class="badge badge-freq">${escapeHtml(ch.frequency)}</span>
                    </div>
                  </div>
                  <div class="chapter-num">CHAPTER ${String(ch.number).padStart(2, '0')} · ${escapeHtml(ch.category)}</div>
                  <h3 class="chapter-title">${escapeHtml(ch.title)}</h3>
                  <p class="chapter-subtitle">${escapeHtml(ch.subtitle)}</p>
                  <div class="chapter-preview-phrase">“${escapeHtml(ch.phrases[0].hanzi)}”</div>
                  <div class="chapter-footer">
                    <div class="progress-bar thin">
                      <div class="progress-fill" style="width:${prog.percent}%"></div>
                    </div>
                    <div class="chapter-meta-row">
                      <span>${ch.phrases.length}개 표현 + 2인 실전 대화</span>
                      <strong>${prog.done}/${prog.total} (${prog.percent}%)</strong>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>
          ${
            compactHome && !isFiltered && filteredChapters.length > displayedChapters.length
              ? `
            <div class="see-all-chapters-wrap">
              <button class="btn btn-outline btn-block" data-nav="chapters">
                🏮 전체 ${totalChapters}개 챕터 (${totalPhrases}표현) 모두 보기 →
              </button>
            </div>
          `
              : ''
          }
        `
            : `<div class="empty-state">선택한 레벨/카테고리에 맞는 챕터가 없습니다. 필터를 변경해 보세요!</div>`
        }
      </section>
  `;
}

export function renderHomeView({ searchQuery = '', activeLevel = 'all', activeCategory = '전체' }) {
  const now = new Date();
  const todayKey = getDateKey(now);
  const dateLabel = formatKoreanDate(now);
  const dailyIndex = getDailyIndex(now, store.getDailyStartDate());
  const daily = getDailyPick(now, store.getDailyStartDate());
  const dailyWords = getDailyWords(now, 5, store.getDailyStartDate());
  const routine = store.getDailyRoutine(todayKey);
  const wordsDoneCount = dailyWords.filter((w) => routine.wordsDone.includes(w.h)).length;
  const routineStepsDone = (routine.phraseDone ? 1 : 0) + wordsDoneCount;
  const routinePercent = Math.round((routineStepsDone / 6) * 100);
  const routineComplete = routine.phraseDone && wordsDoneCount >= dailyWords.length;

  const totalPhrases = ALL_PHRASES.length;
  const masteredCount = store.state.mastered.length;
  const overallPercent = Math.round((masteredCount / totalPhrases) * 100);
  const { count: streakCount } = store.state.streak;
  const speaker = store.getSetting('speaker');
  const toneColors = store.getSetting('toneColors');
  const dailyHasMp3 = hasNativeAudio({ phraseId: daily.id, speaker });

  const rank = store.getRankInfo();
  const dailyGoal = store.getDailyGoalInfo();
  const weekly = store.getWeeklyActivity();
  const maxWeekXp = Math.max(dailyGoal.goal, ...weekly.map((w) => w.xp), 50);
  const lastStudy = store.state.lastStudy;
  const lastChapter = lastStudy ? getChapterById(lastStudy.chapterId) : null;
  const lastPhrase = lastChapter ? lastChapter.phrases[lastStudy.phraseIndex] || lastChapter.phrases[0] : null;
  const lastProg = lastChapter ? store.getChapterProgress(lastChapter) : null;
  const unlockedSet = new Set(store.state.unlockedBadges || []);

  return `
    <div class="page-wrap home-page fade-in">
      <!-- 1. Today's Routine (Daily Expression 1 + Daily Words 5) -->
      <section class="routine-shell">
        <div class="routine-head">
          <div>
            <div class="routine-date-line">📅 ${escapeHtml(dateLabel)} · <strong>Day ${dailyIndex + 1}/365</strong></div>
            <h2 class="routine-heading">☀️ 오늘 루틴</h2>
          </div>
          <span class="pill ${routineComplete ? 'pill-jade' : 'pill-accent'}">
            ${routineComplete ? '🎉 오늘 루틴 완료!' : `표현 ${routine.phraseDone ? 1 : 0}/1 · 단어 ${wordsDoneCount}/${dailyWords.length}`}
          </span>
        </div>

        <div class="progress-bar thin">
          <div class="progress-fill ${routineComplete ? 'fill-jade' : ''}" style="width:${routinePercent}%"></div>
        </div>

        <div class="routine-grid">
          <!-- Daily Expression Card -->
          <div class="hero-card daily-card ${routine.phraseDone ? 'card-done' : ''}">
            <div class="daily-top">
              <span class="pill pill-accent">☀️ 오늘의 표현 (1/1)</span>
              <div class="daily-tags">
                ${renderLevelBadge(daily.level, daily.levelLabel)}
                <span class="daily-chapter-tag">${daily.chapterEmoji} ${escapeHtml(daily.chapterTitle)}</span>
              </div>
            </div>
            <div class="daily-hanzi">${renderToneColoredHanzi(daily, toneColors)}</div>
            <div class="daily-pinyin">${escapeHtml(daily.pinyin)}</div>
            <div class="daily-meaning">${escapeHtml(daily.meaning)}</div>
            <div class="daily-audio-note">
              ${dailyHasMp3 ? '🎙️ 북경 원어민 MP3' : '🔊 기기 중국어(zh-CN) 음성'}
            </div>
            <div class="daily-actions">
              <button class="btn btn-primary" data-action="speak-phrase" data-id="${daily.id}">
                🔊 듣기
              </button>
              <button class="btn btn-outline" data-action="open-phrase" data-chapter="${daily.chapterId}" data-phrase="${daily.id}">
                이 표현 배우기 →
              </button>
              <button class="btn ${routine.phraseDone ? 'btn-jade' : 'btn-soft'}" data-action="toggle-daily-phrase" data-id="${daily.id}">
                ${routine.phraseDone ? '✓ 완료됨' : '○ 완료 체크 (+20XP)'}
              </button>
            </div>
          </div>

          <!-- Today's 5 Words Quick Entry Card -->
          <div class="hero-card daily-words-preview-card ${wordsDoneCount >= dailyWords.length ? 'card-done' : ''}">
            <div class="daily-top">
              <span class="pill pill-jade">🃏 오늘 단어 외우기 5개</span>
              <span class="words-progress-pill">${wordsDoneCount} / ${dailyWords.length}</span>
            </div>
            <p class="dwp-desc">원어민 단어 MP3로 매일 5단어씩 가볍게 암기해요 (중복 없이 ${DAILY_WORD_POOL.length}단어 순환)</p>
            <div class="progress-bar thin">
              <div class="progress-fill fill-jade" style="width:${Math.round((wordsDoneCount / dailyWords.length) * 100)}%"></div>
            </div>
            <div class="dwp-chip-row">
              ${dailyWords
                .map((w) => {
                  const done = routine.wordsDone.includes(w.h);
                  return `<button type="button" class="dwp-word-chip ${done ? 'done' : ''}" data-action="speak-token" data-token="${escapeHtml(w.h)}" aria-label="${escapeHtml(w.h)} 듣기">${done ? '✓ ' : '🔊 '}${escapeHtml(w.h)}</button>`;
                })
                .join('')}
            </div>
            <div class="dwp-actions">
              <button class="btn btn-jade btn-block" data-action="open-today-words">
                ${wordsDoneCount >= dailyWords.length ? '✓ 오늘 5단어 복습하기 →' : '▶ 오늘 단어 5개 외우기 →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Continue Learning Smart Banner -->
      ${
        lastChapter && lastPhrase
          ? `
        <section class="continue-banner" data-action="continue-study" role="button" tabindex="0">
          <div class="continue-left">
            <div class="continue-kicker">⚡ 방금 학습하던 곳에서 바로 이어하기</div>
            <div class="continue-title">
              <span>${lastChapter.emoji} ${escapeHtml(lastChapter.title)}</span>
              ${renderLevelBadge(lastChapter.level, lastChapter.levelLabel)}
            </div>
            <div class="continue-phrase">
              #${(lastStudy.phraseIndex || 0) + 1} · <span class="zh-inline">${escapeHtml(lastPhrase.hanzi)}</span> — ${escapeHtml(lastPhrase.meaning)}
            </div>
          </div>
          <div class="continue-right">
            <div class="continue-prog-pill">${lastProg.done}/${lastProg.total} 완료</div>
            <span class="btn btn-primary btn-sm">이어서 하기 →</span>
          </div>
        </section>
      `
          : `
        <section class="continue-banner" data-action="open-chapter" data-chapter="${CHAPTERS[0].id}" role="button" tabindex="0">
          <div class="continue-left">
            <div class="continue-kicker">⚡ 처음이라면 여기서 1탭으로 시작!</div>
            <div class="continue-title">
              <span>${CHAPTERS[0].emoji} ${escapeHtml(CHAPTERS[0].title)}</span>
              ${renderLevelBadge(CHAPTERS[0].level, CHAPTERS[0].levelLabel)}
            </div>
            <div class="continue-phrase">
              “${escapeHtml(CHAPTERS[0].phrases[0].hanzi)}” — ${escapeHtml(CHAPTERS[0].phrases[0].meaning)}
            </div>
          </div>
          <div class="continue-right">
            <span class="btn btn-primary btn-sm">바로 시작 →</span>
          </div>
        </section>
      `
      }

      <!-- 3. Quick Start (chapter exploration lives in the 챕터 tab) -->
      <section class="quick-start-section">
        <div class="quick-start-grid">
          <button class="quick-start-card" data-nav="chapters">
            <span class="qs-icon">🏮</span>
            <span class="qs-title">상황별 챕터</span>
            <span class="qs-sub">24챕터 · 365표현 · 검색</span>
          </button>
          <button class="quick-start-card" data-nav="review">
            <span class="qs-icon">🗂️</span>
            <span class="qs-title">복습</span>
            <span class="qs-sub">${store.getDueSrs().length ? `오늘 복습 ${store.getDueSrs().length}개` : `저장·약점 ${store.getReviewIds().length}개`}</span>
          </button>
          <button class="quick-start-card" data-nav="today">
            <span class="qs-icon">☀️</span>
            <span class="qs-title">오늘 루틴</span>
            <span class="qs-sub">표현 1 + 단어 5</span>
          </button>
        </div>
      </section>

      <!-- 4. Learner Stats, Level & Badges (below routine & chapter exploration) -->
      <section class="stats-overview-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">📊 나의 학습 기록 &amp; 업적</h2>
            <p class="section-desc">매일 루틴과 챕터 학습으로 XP와 배지를 차곡차곡 쌓아 보세요</p>
          </div>
        </div>

        <div class="hero-card stats-card">
          <div class="stats-header">
            <div class="rank-pill-head">
              <span class="rank-emoji">${rank.emoji}</span>
              <div>
                <div class="stats-title">Lv.${rank.level} ${escapeHtml(rank.title)}</div>
                <div class="rank-sub">${rank.xp} XP ${rank.nextRank ? `· 다음 등급까지 ${rank.xpNeeded} XP` : '· 최고 등급 달성!'}</div>
              </div>
            </div>
            <span class="pill pill-jade">🔥 ${streakCount}일</span>
          </div>

          <div class="goal-dashboard-row">
            ${renderMiniRing(dailyGoal.percent, 72, 7, dailyGoal.completed ? 'var(--jade)' : 'var(--accent)')}
            <div class="goal-meta">
              <div class="goal-title">${dailyGoal.completed ? '🎉 오늘의 목표 달성!' : '🎯 오늘의 학습 목표'}</div>
              <div class="goal-numbers"><strong>${dailyGoal.current}</strong> / ${dailyGoal.goal} XP</div>
              <div class="goal-sub">마스터 ${masteredCount}/${totalPhrases} (${overallPercent}%) · 복습 ${store.getReviewIds().length}개</div>
            </div>
          </div>

          <!-- 7-Day Activity Mini Chart -->
          <div class="weekly-chart" aria-label="최근 7일 학습량">
            ${weekly
              .map((day) => {
                const h = Math.max(8, Math.round((day.xp / maxWeekXp) * 100));
                return `
                  <div class="wk-col ${day.isToday ? 'today' : ''}" title="${day.dateStr}: ${day.xp} XP">
                    <div class="wk-bar-wrap">
                      <div class="wk-bar ${day.xp >= dailyGoal.goal ? 'goal-hit' : ''}" style="height:${h}%"></div>
                    </div>
                    <span class="wk-label">${day.label}</span>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="quick-start-row">
            <button class="btn btn-soft btn-sm" data-nav="review">🗂️ 복습 카드</button>
            <button class="btn btn-soft btn-sm" data-action="toggle-speaker">
              ${speaker === 'f' ? '👩 여성 (샤오샤오)' : '👨 남성 (윤시)'}
            </button>
          </div>
        </div>

        <div class="achievements-strip">
          <div class="ach-header">
            <span class="ach-title">🏅 나의 학습 업적 (${unlockedSet.size}/${ACHIEVEMENT_DEFS.length})</span>
            <span class="ach-hint">표현 마스터 · 말하기 90%+ · 3연속 콤보로 배지를 모아 보세요</span>
          </div>
          <div class="ach-list">
            ${ACHIEVEMENT_DEFS.map((b) => {
              const on = unlockedSet.has(b.id);
              return `
                <div class="ach-chip ${on ? 'unlocked' : 'locked'}" title="${escapeHtml(b.desc)}">
                  <span class="ach-emoji">${b.emoji}</span>
                  <div class="ach-txt">
                    <strong>${escapeHtml(b.title)}</strong>
                    <span>${escapeHtml(b.desc)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

export function renderTodayView({ wordMask = 'all', revealedWords = [] }) {
  const now = new Date();
  const todayKey = getDateKey(now);
  const dateLabel = formatKoreanDate(now);
  const dailyIndex = getDailyIndex(now, store.getDailyStartDate());
  const daily = getDailyPick(now, store.getDailyStartDate());
  const dailyWords = getDailyWords(now, 5, store.getDailyStartDate());
  const routine = store.getDailyRoutine(todayKey);
  const toneColors = store.getSetting('toneColors');
  const showKoPron = store.getSetting('showKoPron');
  const speaker = store.getSetting('speaker');
  const dailyHasMp3 = hasNativeAudio({ phraseId: daily.id, speaker });

  const wordsDoneCount = dailyWords.filter((w) => routine.wordsDone.includes(w.h)).length;
  const allWordsDone = wordsDoneCount >= dailyWords.length;
  const totalDone = (routine.phraseDone ? 1 : 0) + wordsDoneCount;
  const totalPercent = Math.round((totalDone / 6) * 100);

  return `
    <div class="page-wrap today-page fade-in">
      <!-- Routine Summary Header -->
      <section class="today-banner">
        <div class="routine-head">
          <div>
            <div class="routine-date-line">📅 ${escapeHtml(dateLabel)} · <strong>Day ${dailyIndex + 1}/365</strong></div>
            <h2 class="routine-heading">☀️ 오늘의 짧은 루틴 (표현 1 + 단어 5)</h2>
          </div>
          <span class="pill ${totalDone >= 6 ? 'pill-jade' : 'pill-accent'}">
            ${totalDone >= 6 ? '🎉 오늘 루틴 100% 완료!' : `진행률 ${totalDone}/6 (${totalPercent}%)`}
          </span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${totalDone >= 6 ? 'fill-jade' : ''}" style="width:${totalPercent}%"></div>
        </div>
      </section>

      <!-- Today's 5 Words -->
      <section class="panel-card daily-words-section" id="daily-words-section">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">🃏 오늘 단어 외우기 5개 (${wordsDoneCount}/${dailyWords.length})</h3>
            <p class="panel-hint">카드를 눌러 뜻을 가리거나 뒤집어 확인하고, 5개를 모두 외우면 +25 XP (하루 1회)</p>
          </div>
          <span class="pill ${allWordsDone ? 'pill-jade' : 'pill-soft'}">
            ${routine.wordsXpClaimed ? '✓ +25 XP 지급됨' : allWordsDone ? '완료!' : `${wordsDoneCount}/${dailyWords.length}`}
          </span>
        </div>

        <div class="progress-bar thin">
          <div class="progress-fill fill-jade" style="width:${Math.round((wordsDoneCount / dailyWords.length) * 100)}%"></div>
        </div>

        <div class="assist-toolbar">
          <div class="mask-segmented" role="group" aria-label="단어 가리기 모드">
            <button class="seg-btn ${wordMask === 'all' ? 'active' : ''}" data-action="set-daily-word-mask" data-mask="all">전체 보기</button>
            <button class="seg-btn ${wordMask === 'hideMeaning' ? 'active' : ''}" data-action="set-daily-word-mask" data-mask="hideMeaning">뜻 가리기</button>
            <button class="seg-btn ${wordMask === 'hideAll' ? 'active' : ''}" data-action="set-daily-word-mask" data-mask="hideAll">병음·뜻 가리기</button>
          </div>
          <span class="panel-hint">각 카드를 탭해도 뒤집기 가능</span>
        </div>

        <div class="daily-word-list">
          ${dailyWords
            .map((w, idx) => {
              const memorized = routine.wordsDone.includes(w.h);
              const toggled = revealedWords.includes(w.h);
              const hideMeaning = wordMask === 'all' ? toggled : !toggled;
              const hidePinyin = wordMask === 'hideAll' ? !toggled : wordMask === 'all' ? toggled : false;

              return `
                <article class="daily-word-card ${memorized ? 'is-memorized' : ''}">
                  <div class="dwc-top">
                    <span class="dwc-index">${idx + 1} / ${dailyWords.length}</span>
                    <button
                      class="dwc-source-btn"
                      data-action="open-phrase"
                      data-chapter="${w.chapterId}"
                      data-phrase="${w.phraseId}"
                      title="이 단어가 쓰인 표현 보기"
                    >
                      ${w.chapterEmoji} ${escapeHtml(w.chapterTitle)} →
                    </button>
                  </div>

                  <div class="dwc-main-row">
                    <div
                      class="dwc-flip-area"
                      data-action="flip-daily-word"
                      data-word="${escapeHtml(w.h)}"
                      role="button"
                      tabindex="0"
                      aria-label="단어 뜻 가리기 또는 보기"
                    >
                      <div class="dwc-hanzi">${renderToneColoredToken(w, toneColors)}</div>
                      <div class="dwc-pinyin ${hidePinyin ? 'masked-inline' : ''}">
                        ${hidePinyin ? '병음 숨김 · 탭해서 보기' : escapeHtml(w.p)}
                      </div>
                      <div class="dwc-meaning ${hideMeaning ? 'masked-inline' : ''}">
                        ${hideMeaning ? '뜻 숨김 · 탭해서 확인' : escapeHtml(w.m)}
                      </div>
                    </div>

                    <div class="dwc-side-actions">
                      <button
                        class="btn btn-soft dwc-audio-btn"
                        data-action="speak-token"
                        data-token="${escapeHtml(w.h)}"
                        data-rate="0.9"
                        aria-label="${escapeHtml(w.h)} 듣기"
                      >
                        🔊 듣기
                      </button>
                      <button
                        class="btn ${memorized ? 'btn-jade' : 'btn-outline'} dwc-check-btn"
                        data-action="toggle-daily-word"
                        data-word="${escapeHtml(w.h)}"
                      >
                        ${memorized ? '✓ 외웠어요' : '○ 외웠어요'}
                      </button>
                    </div>
                  </div>
                  <div class="dwc-example">예문 <span class="zh-inline">${escapeHtml(w.phraseHanzi)}</span>${hideMeaning ? '' : ` · ${escapeHtml(w.phraseMeaning)}`}</div>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- Today's Expression (1 per day, 365 unique) -->
      <section class="hero-card daily-card ${routine.phraseDone ? 'card-done' : ''}" id="daily-expression-section">
        <div class="daily-top">
          <span class="pill pill-accent">☀️ 오늘의 표현 (Day ${dailyIndex + 1}/365)</span>
          <div class="daily-tags">
            ${renderLevelBadge(daily.level, daily.levelLabel)}
            <span class="daily-chapter-tag">${daily.chapterEmoji} ${escapeHtml(daily.chapterTitle)}</span>
          </div>
        </div>
        <div class="daily-hanzi">${renderToneColoredHanzi(daily, toneColors)}</div>
        <div class="daily-pinyin">${escapeHtml(daily.pinyin)}</div>
        ${showKoPron ? `<div class="phrase-kopron">[ ${escapeHtml(daily.koPron)} ]</div>` : ''}
        <div class="daily-meaning">${escapeHtml(daily.meaning)}</div>
        <div class="phrase-literal">직역: ${escapeHtml(daily.literal)}</div>
        <div class="daily-tip-box">💡 ${escapeHtml(daily.streetTip)}</div>
        <div class="daily-audio-note">
          ${dailyHasMp3 ? '🎙️ 북경 원어민 MP3 재생' : '🔊 기기 중국어(zh-CN) 음성 폴백 재생'}
        </div>
        <div class="daily-actions">
          <button class="btn btn-primary" data-action="speak-phrase" data-id="${daily.id}">
            🔊 듣기
          </button>
          <button class="btn btn-outline" data-action="open-phrase" data-chapter="${daily.chapterId}" data-phrase="${daily.id}">
            이 표현 배우기 →
          </button>
          <button class="btn ${routine.phraseDone ? 'btn-jade' : 'btn-soft'}" data-action="toggle-daily-phrase" data-id="${daily.id}">
            ${routine.phraseDone ? '✓ 오늘 표현 완료됨' : routine.phraseXpClaimed ? '○ 완료 체크' : '○ 완료 체크 (+20XP)'}
          </button>
        </div>
      </section>
    </div>
  `;
}

export function renderChaptersView({ searchQuery = '', activeLevel = 'all', activeCategory = '전체' }) {
  return `
    <div class="page-wrap chapters-page fade-in">
      ${renderChapterExplorerSection({ searchQuery, activeLevel, activeCategory, compactHome: false })}
    </div>
  `;
}

export function renderChapterStudioView(ctx) {
  const {
    chapter,
    phraseIndex,
    mode,
    isLooping,
    shadowingState,
    quizState,
    puzzleState,
    speakState,
    dialogueState
  } = ctx;

  const phrase = chapter.phrases[phraseIndex] || chapter.phrases[0];
  const mastered = store.isMastered(phrase.id);
  const bookmarked = store.isBookmarked(phrase.id);
  const rate = store.getSetting('rate');
  const speaker = store.getSetting('speaker');
  const toneColors = store.getSetting('toneColors');
  const showKoPron = store.getSetting('showKoPron');
  const maskMode = store.getSetting('maskMode');
  const prog = store.getChapterProgress(chapter);
  const dailyGoal = store.getDailyGoalInfo();
  const combo = store.state.combo || 0;

  const modes = [
    { id: 'read', icon: '📖', label: '읽기·표현' },
    { id: 'listen', icon: '🎧', label: '듣기·퀴즈' },
    { id: 'speak', icon: '🎙️', label: '말하기' },
    { id: 'dialogue', icon: '💬', label: '실전 대화' }
  ];

  let modeContent = '';
  if (mode === 'read') {
    modeContent = renderReadMode({ phrase, mastered, bookmarked, rate, speaker, toneColors, showKoPron, maskMode, isLooping, blindRevealed: ctx.blindRevealed });
  } else if (mode === 'listen') {
    modeContent = renderListenMode({ chapter, phrase, rate, speaker, shadowingState, quizState, puzzleState });
  } else if (mode === 'speak') {
    modeContent = renderSpeakMode({ chapter, phraseIndex, phrase, speaker, toneColors, speakState });
  } else if (mode === 'dialogue') {
    modeContent = renderDialogueMode({ chapter, dialogueState });
  }

  return `
    <div class="page-wrap studio-page fade-in">
      <!-- Chapter Top Bar + Live Progress & XP Strip -->
      <div class="studio-top">
        <button class="btn btn-ghost btn-sm desktop-back-btn" data-nav="chapters">← 챕터 목록</button>
        <div class="studio-chapter-info">
          <span class="studio-emoji">${chapter.emoji}</span>
          <div>
            <div class="studio-title-row">
              <span class="studio-title">${escapeHtml(chapter.title)}</span>
              ${renderLevelBadge(chapter.level, chapter.levelLabel)}
            </div>
            <div class="studio-sub">진도 ${prog.done}/${prog.total} (${prog.percent}%) · 오늘 ${dailyGoal.current}/${dailyGoal.goal} XP</div>
          </div>
        </div>
        <div class="studio-gamify-pills">
          <button class="btn btn-soft btn-sm" data-action="download-chapter-audio" data-chapter="${chapter.id}">⬇️ 오프라인 음성</button>
          <span class="pill pill-accent">⚡ ${store.state.xp} XP</span>
          ${combo >= 2 ? `<span class="pill pill-gold combo-pop">🔥 ${combo}콤보</span>` : ''}
        </div>
      </div>

      <div class="studio-progress-bar">
        <div class="progress-bar thin">
          <div class="progress-fill" style="width:${prog.percent}%"></div>
        </div>
      </div>

      <!-- Mode Switcher Tabs -->
      <div class="mode-tabs" role="tablist">
        ${modes
          .map(
            (m) => `
          <button class="mode-tab ${mode === m.id ? 'active' : ''}" data-action="set-mode" data-mode="${m.id}" role="tab" aria-selected="${mode === m.id}">
            <span>${m.icon}</span>
            <span>${m.label}</span>
          </button>
        `
          )
          .join('')}
      </div>

      ${
        mode !== 'dialogue'
          ? `
        <div class="phrase-stepper">
          <button class="step-arrow" data-action="prev-phrase" ${phraseIndex === 0 ? 'disabled' : ''} aria-label="이전 표현">‹</button>
          <div class="step-dots" role="tablist" aria-label="표현 선택">
            ${chapter.phrases
              .map((p, idx) => {
                const isDone = store.isMastered(p.id);
                const isCur = idx === phraseIndex;
                return `
                  <button
                    class="step-dot ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}"
                    data-action="select-phrase"
                    data-index="${idx}"
                    title="${escapeHtml(p.meaning)}"
                  >
                    ${idx + 1}
                  </button>
                `;
              })
              .join('')}
          </div>
          <button class="step-arrow" data-action="next-phrase" ${phraseIndex === chapter.phrases.length - 1 ? 'disabled' : ''} aria-label="다음 표현">›</button>
        </div>
      `
          : ''
      }

      ${modeContent}

      ${
        mode !== 'dialogue'
          ? `
        <!-- Thumb-friendly Bottom Phrase & Master Controls (Swipe supported too!) -->
        <div class="bottom-nav-controls">
          <button class="btn btn-outline thumb-nav-btn" data-action="prev-phrase" ${phraseIndex === 0 ? 'disabled' : ''}>
            ← 이전
          </button>
          <button class="btn ${mastered ? 'btn-jade' : 'btn-soft'} thumb-master-btn" data-action="toggle-mastered" data-id="${phrase.id}">
            ${mastered ? '✓ 외웠어요' : '○ 외웠어요'}
          </button>
          <button class="btn btn-primary thumb-nav-btn" data-action="next-phrase" ${phraseIndex === chapter.phrases.length - 1 ? 'disabled' : ''}>
            다음 →
          </button>
        </div>
        <div class="studio-swipe-caption">${phraseIndex + 1} / ${chapter.phrases.length} · 카드 좌우 스와이프 가능</div>
      `
          : ''
      }

      <div class="pc-shortcut-hint">
        <span>💡 PC 단축키:</span>
        <kbd>Space</kbd> 원어민 듣기 · <kbd>←</kbd><kbd>→</kbd> 이전/다음 · <kbd>P</kbd> 읽기 가림막 · <kbd>S</kbd> 말하기
      </div>
    </div>
  `;
}

function renderReadMode({ phrase, mastered, bookmarked, rate, speaker, toneColors, showKoPron, maskMode, isLooping, blindRevealed }) {
  const isBlindHidden = maskMode === 'blind' && !blindRevealed;
  const hidePinyin = maskMode === 'hidePinyin' || isBlindHidden;
  const hideMeaning = maskMode === 'hideMeaning' || isBlindHidden;
  const isNativeMp3 = hasNativeAudio({ phraseId: phrase.id, speaker });

  return `
    <div class="assist-toolbar">
      <div class="mask-segmented" role="group" aria-label="읽기 난이도 가림막">
        <button class="seg-btn ${maskMode === 'all' ? 'active' : ''}" data-action="set-mask" data-mask="all">전체 보기</button>
        <button class="seg-btn ${maskMode === 'hideMeaning' ? 'active' : ''}" data-action="set-mask" data-mask="hideMeaning">뜻 가리기</button>
        <button class="seg-btn ${maskMode === 'hidePinyin' ? 'active' : ''}" data-action="set-mask" data-mask="hidePinyin">병음 가리기</button>
        <button class="seg-btn ${maskMode === 'blind' ? 'active' : ''}" data-action="set-mask" data-mask="blind">블라인드</button>
      </div>
      <div class="assist-toggles">
        <button class="mini-toggle ${toneColors ? 'on' : ''}" data-action="toggle-setting" data-key="toneColors">🎨 성조색</button>
        <button class="mini-toggle ${showKoPron ? 'on' : ''}" data-action="toggle-setting" data-key="showKoPron">한글발음</button>
      </div>
    </div>

    <section class="study-card swipeable-card" id="swipe-study-card">
      <div class="study-card-top">
        <div class="tone-legend-mini">
          <span class="tl tone-c-1">1성 ˉ</span>
          <span class="tl tone-c-2">2성 ˊ</span>
          <span class="tl tone-c-3">3성 ˇ</span>
          <span class="tl tone-c-4">4성 ˋ</span>
        </div>
        <div class="card-top-actions">
          <button class="icon-pill ${bookmarked ? 'active-star' : ''}" data-action="toggle-bookmark" data-id="${phrase.id}">
            ${bookmarked ? '★ 저장됨' : '☆ 저장'}
          </button>
          <button class="icon-pill ${mastered ? 'active-done' : ''}" data-action="toggle-mastered" data-id="${phrase.id}">
            ${mastered ? '✓ 외웠어요' : '○ 외웠어요 (+15XP)'}
          </button>
        </div>
      </div>

      <div class="phrase-display ${isBlindHidden ? 'is-blind' : ''}">
        ${
          isBlindHidden
            ? `
          <div class="blind-cover">
            <div class="blind-icon">🎧</div>
            <div class="blind-text">먼저 북경 원어민 소리를 듣고 머릿속으로 떠올려 보세요!</div>
            <button class="btn btn-outline btn-sm" data-action="reveal-blind">정답 보기</button>
          </div>
        `
            : `
          <div class="phrase-hanzi">${renderToneColoredHanzi(phrase, toneColors)}</div>
          <div class="phrase-pinyin ${hidePinyin ? 'masked' : ''}" data-action="reveal-masked" title="누르면 확인">
            ${hidePinyin ? '병음 숨김 (읽기 실전 모드 · 누르면 확인)' : escapeHtml(phrase.pinyin)}
          </div>
          ${showKoPron && !hidePinyin ? `<div class="phrase-kopron">[ ${escapeHtml(phrase.koPron)} ]</div>` : ''}
          <div class="phrase-meaning ${hideMeaning ? 'masked' : ''}" data-action="reveal-masked">
            ${hideMeaning ? '뜻 숨김 (눌러서 확인하기)' : escapeHtml(phrase.meaning)}
          </div>
          ${!hideMeaning ? `<div class="phrase-literal">직역: ${escapeHtml(phrase.literal)}</div>` : ''}
        `
        }
      </div>

      <div class="audio-control-bar">
        <button class="btn btn-primary btn-lg play-main-btn" data-action="speak-current">
          ${isNativeMp3 ? '🔊 북경 원어민 듣기' : '🔊 중국어 듣기 (기기 음성)'}
        </button>
        <div class="speaker-toggle" role="group" aria-label="원어민 성별 선택">
          <button class="speed-btn ${speaker === 'f' ? 'active' : ''}" data-action="set-speaker" data-speaker="f">👩 여성</button>
          <button class="speed-btn ${speaker === 'm' ? 'active' : ''}" data-action="set-speaker" data-speaker="m">👨 남성</button>
        </div>
        <div class="speed-group" role="group" aria-label="재생 속도">
          ${[0.7, 0.85, 1.0, 1.15]
            .map(
              (spd) => `
            <button class="speed-btn ${Math.abs(rate - spd) < 0.05 ? 'active' : ''}" data-action="set-rate" data-rate="${spd}">
              ${spd}x
            </button>
          `
            )
            .join('')}
        </div>
        <button class="btn btn-soft btn-sm ${isLooping ? 'btn-active-loop' : ''}" data-action="toggle-loop">
          ${isLooping ? '⏹ 반복 중지' : '🔁 무한 반복'}
        </button>
      </div>
    </section>

    <section class="panel-card">
      <div class="panel-header">
        <h3 class="panel-title">🔍 단어별 탭 분해</h3>
        <span class="panel-hint">단어를 누르면 뜻·성조 곡선·개별 발음이 재생돼요</span>
      </div>
      <div class="token-chip-grid">
        ${phrase.tokens
          .map(
            (tok, idx) => `
          <button class="token-chip" data-action="inspect-token" data-token-idx="${idx}">
            <span class="tok-h">${escapeHtml(tok.h)}</span>
            <span class="tok-p">${escapeHtml(tok.p)}</span>
            <span class="tok-m">${escapeHtml(tok.m)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    </section>

    <section class="insight-grid">
      <div class="insight-card compare-card">
        <div class="insight-label">🆚 교과서 표현 vs 현지 길거리</div>
        <div class="compare-row muted">
          <span class="compare-tag">교과서</span>
          <span>${escapeHtml(phrase.textbook)}</span>
        </div>
        <div class="compare-row highlight">
          <span class="compare-tag live">실전</span>
          <strong>${escapeHtml(phrase.hanzi)}</strong>
        </div>
      </div>

      <div class="insight-card tip-card">
        <div class="insight-label">💡 베이징 현지인 꿀팁</div>
        <p class="insight-text">${escapeHtml(phrase.streetTip)}</p>
      </div>
    </section>
  `;
}

function renderListenMode({ chapter, phrase, rate, speaker, shadowingState, quizState, puzzleState }) {
  const isPlayingShadow = shadowingState.running;

  return `
    <div class="listen-stack">
      <!-- Competitor-inspired Interactive Sentence Builder Puzzle (Cake / Duolingo style!) -->
      <section class="panel-card puzzle-card">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">🧩 어순 조립 퍼즐 (+20 XP)</h3>
            <p class="panel-hint">원어민 발음과 한국어 뜻을 보고 중국어 블록을 순서대로 조립해 보세요</p>
          </div>
          <span class="pill pill-accent">성공 ${puzzleState.solvedCount}회</span>
        </div>

        ${
          puzzleState.active
            ? `
          <div class="puzzle-prompt-row">
            <div class="puzzle-meaning">“${escapeHtml(puzzleState.phrase.meaning)}”</div>
            <button class="btn btn-soft btn-sm" data-action="speak-phrase" data-id="${puzzleState.phrase.id}">🔊 힌트 듣기</button>
          </div>

          <div class="puzzle-answer-zone ${puzzleState.status === 'correct' ? 'ok' : puzzleState.status === 'wrong' ? 'fail' : ''}">
            ${
              puzzleState.selected.length
                ? puzzleState.selected
                    .map(
                      (item, idx) => `
                  <button class="puzzle-block placed" data-action="puzzle-remove" data-pos="${idx}" ${puzzleState.status === 'correct' ? 'disabled' : ''}>
                    ${escapeHtml(item.text)}
                  </button>
                `
                    )
                    .join('')
                : `<span class="puzzle-placeholder">아래 단어 블록을 순서대로 눌러 문장을 완성하세요</span>`
            }
          </div>

          <div class="puzzle-bank">
            ${puzzleState.pool
              .map(
                (item, idx) => `
              <button
                class="puzzle-block ${item.used ? 'used' : ''}"
                data-action="puzzle-pick"
                data-pool-idx="${idx}"
                ${item.used || puzzleState.status === 'correct' ? 'disabled' : ''}
              >
                ${escapeHtml(item.text)}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="puzzle-actions">
            ${
              puzzleState.status === 'correct'
                ? `
              <div class="quiz-feedback ok">🎉 완벽한 어순입니다! (+20 XP)</div>
              <button class="btn btn-primary btn-sm" data-action="puzzle-next">다음 퍼즐 →</button>
            `
                : `
              ${puzzleState.status === 'wrong' ? `<div class="quiz-feedback fail">어순이 조금 달라요! 블록을 눌러 다시 맞춰 보세요.</div>` : `<span></span>`}
              <div class="puzzle-btn-group">
                <button class="btn btn-soft btn-sm" data-action="puzzle-clear">↺ 비우기</button>
                <button class="btn btn-primary btn-sm" data-action="puzzle-check" ${puzzleState.selected.length === puzzleState.expected.length ? '' : 'disabled'}>정답 확인</button>
              </div>
            `
            }
          </div>
        `
            : `
          <div class="quiz-start-box">
            <p>듣기와 중국어 어순 감각을 게임처럼 동시에 익혀 보세요!</p>
            <button class="btn btn-primary" data-action="puzzle-start">🧩 문장 조립 퍼즐 시작</button>
          </div>
        `
        }
      </section>

      <div class="listen-grid">
        <section class="panel-card shadowing-card">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">🎧 핸즈프리 출퇴근 쉐도잉</h3>
              <p class="panel-hint">중국어 재생 → 따라 말하기(3초) → 자동 진행</p>
            </div>
            <span class="pill ${isPlayingShadow ? 'pill-accent' : 'pill-soft'}">
              ${isPlayingShadow ? '재생 중' : '대기'}
            </span>
          </div>

          <div class="shadowing-stage">
            <div class="shadowing-status">${escapeHtml(shadowingState.statusText || '시작 버튼을 누르면 챕터 전체를 순서대로 들려드려요.')}</div>
            <div class="shadowing-now-hanzi">${escapeHtml(phrase.hanzi)}</div>
            <div class="shadowing-now-meaning">${escapeHtml(phrase.meaning)}</div>
          </div>

          <div class="shadowing-controls">
            <button class="btn ${isPlayingShadow ? 'btn-danger' : 'btn-primary'} btn-lg" data-action="toggle-shadowing">
              ${isPlayingShadow ? '⏹ 핸즈프리 중지' : '▶ 자동 쉐도잉 시작'}
            </button>
            <div class="speaker-toggle">
              <button class="speed-btn ${speaker === 'f' ? 'active' : ''}" data-action="set-speaker" data-speaker="f">👩 여성</button>
              <button class="speed-btn ${speaker === 'm' ? 'active' : ''}" data-action="set-speaker" data-speaker="m">👨 남성</button>
            </div>
            <div class="speed-group">
              ${[0.7, 0.85, 1.0, 1.15]
                .map(
                  (spd) => `
                <button class="speed-btn ${Math.abs(rate - spd) < 0.05 ? 'active' : ''}" data-action="set-rate" data-rate="${spd}">
                  ${spd}x
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="panel-card quiz-card">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">👂 길거리 청해 4지선다 (+15 XP)</h3>
              <p class="panel-hint">소리를 듣고 의미를 맞추세요 (오답은 복습장 자동 등록)</p>
            </div>
            <span class="pill pill-jade">점수 ${quizState.correct}/${quizState.total}</span>
          </div>

          ${
            quizState.currentQuestion
              ? `
            <div class="quiz-audio-box">
              <button class="btn btn-primary" data-action="quiz-replay" data-rate="1.0">🔊 정상 속도</button>
              <button class="btn btn-outline" data-action="quiz-replay" data-rate="0.75">🐢 천천히</button>
            </div>

            <div class="quiz-options">
              ${quizState.currentQuestion.options
                .map((opt) => {
                  let stateClass = '';
                  if (quizState.answeredId) {
                    if (opt.id === quizState.currentQuestion.answer.id) stateClass = 'correct';
                    else if (opt.id === quizState.answeredId) stateClass = 'wrong';
                  }
                  return `
                  <button
                    class="quiz-option ${stateClass}"
                    data-action="quiz-answer"
                    data-id="${opt.id}"
                    ${quizState.answeredId ? 'disabled' : ''}
                  >
                    <span class="quiz-opt-meaning">${escapeHtml(opt.meaning)}</span>
                    ${quizState.answeredId ? `<span class="quiz-opt-hanzi">${escapeHtml(opt.hanzi)} (${escapeHtml(opt.pinyin)})</span>` : ''}
                  </button>
                `;
                })
                .join('')}
            </div>

            ${
              quizState.answeredId
                ? `
              <div class="quiz-next-row">
                <div class="quiz-feedback ${quizState.answeredId === quizState.currentQuestion.answer.id ? 'ok' : 'fail'}">
                  ${
                    quizState.answeredId === quizState.currentQuestion.answer.id
                      ? '✅ 정확히 들으셨어요! (+15 XP)'
                      : '📌 아쉬워요! 복습장에 약점 표현으로 자동 저장했습니다.'
                  }
                </div>
                <button class="btn btn-primary btn-sm" data-action="quiz-next">다음 문제 →</button>
              </div>
            `
                : ''
            }
          `
              : `
            <div class="quiz-start-box">
              <p>이 챕터(${chapter.phrases.length}개 표현)로 중국어 듣기 테스트를 시작할까요?</p>
              <button class="btn btn-primary" data-action="quiz-start">🎯 청해 퀴즈 시작하기</button>
            </div>
          `
          }
        </section>
      </div>
    </div>
  `;
}

function renderSimilarityRing(percent, gradeClass) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, percent)) / 100);
  const colorMap = { good: 'var(--jade)', mid: 'var(--gold)', low: 'var(--accent)' };
  const stroke = colorMap[gradeClass] || 'var(--accent)';
  return `
    <div class="sim-ring-wrap" aria-label="발음 유사도 ${percent}%">
      <svg width="104" height="104" viewBox="0 0 104 104">
        <circle cx="52" cy="52" r="${r}" fill="none" stroke="var(--border)" stroke-width="9" />
        <circle
          cx="52" cy="52" r="${r}"
          fill="none"
          stroke="${stroke}"
          stroke-width="9"
          stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(1)}"
          stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 52 52)"
        />
      </svg>
      <div class="sim-ring-center">
        <div class="sim-ring-num ${gradeClass}">${percent}<span>%</span></div>
        <div class="sim-ring-sub">유사도</div>
      </div>
    </div>
  `;
}

function renderSpeakMode({ chapter, phraseIndex, phrase, speaker, toneColors, speakState }) {
  const canUseAiMic = Boolean(speakState.backendAvailable && WavSpeechCapture.isSupported());
  const srSupported = canUseAiMic || isSpeechRecognitionSupported();
  const recSupported = VoiceCompareRecorder.isSupported();
  const bestScore = store.getSpeakingScore(phrase.id);
  const autoStop = store.getSetting('autoStopSilence');
  const asrMode = speakState.asrMode || 'fast';
  const res = speakState.result;

  const syllableTones = phrase.tokens.flatMap((tok) => {
    const chars = Array.from(tok.h);
    return chars.map((ch, idx) => ({
      char: ch,
      tone: tok.t && tok.t[idx] !== undefined ? tok.t[idx] : 0
    }));
  });

  return `
    <section class="study-card speak-card swipeable-card" id="swipe-study-card">
      <div class="study-card-top">
        <span class="pill pill-accent">🎙️ 표준 북경어 말하기 · 100% 유사도</span>
        ${bestScore !== null ? `<span class="pill pill-jade">최고 유사도 ${bestScore}%</span>` : ''}
      </div>

      <div class="phrase-display compact">
        <div class="phrase-hanzi">${renderToneColoredHanzi(phrase, toneColors)}</div>
        <div class="phrase-pinyin">${escapeHtml(phrase.pinyin)}</div>
        <div class="phrase-meaning">${escapeHtml(phrase.meaning)}</div>
      </div>

      <div class="tone-ribbon-wrap">
        <div class="tone-ribbon-label">성조 높낮이 가이드 (눈으로 따라가며 말해 보세요)</div>
        <div class="tone-ribbon">
          ${syllableTones
            .map(
              (s) => `
            <div class="tone-ribbon-item">
              <div class="tr-char tone-c-${s.tone}">${escapeHtml(s.char)}</div>
              ${renderToneSvg(s.tone, 28)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="speak-model-row">
        <button class="btn btn-soft" data-action="speak-phrase" data-id="${phrase.id}" data-rate="1.0">
          ${hasNativeAudio({ phraseId: phrase.id, speaker }) ? '🔊 원어민 (정상 1.0x)' : '🔊 듣기 (정상 1.0x)'}
        </button>
        <button class="btn btn-soft" data-action="speak-phrase" data-id="${phrase.id}" data-rate="0.75">
          ${hasNativeAudio({ phraseId: phrase.id, speaker }) ? '🐢 원어민 (천천히 0.75x)' : '🐢 천천히 (0.75x)'}
        </button>
        <div class="speaker-toggle">
          <button class="speed-btn ${speaker === 'f' ? 'active' : ''}" data-action="set-speaker" data-speaker="f">👩 여성</button>
          <button class="speed-btn ${speaker === 'm' ? 'active' : ''}" data-action="set-speaker" data-speaker="m">👨 남성</button>
        </div>
      </div>

      <div class="speak-engine-grid">
        <div class="speak-panel">
          <div class="speak-panel-head">
            <div class="speak-panel-title">1) 실시간 AI 음성 인식 · 100% 유사도</div>
            ${canUseAiMic ? `<span class="asr-badge-live">🧠 로컬 AI ON</span>` : ''}
          </div>

          ${
            canUseAiMic
              ? `
            <div class="asr-ux-bar">
              <div class="speed-group" role="group" aria-label="음성 인식 속도 모드">
                <button class="speed-btn ${asrMode === 'fast' ? 'active' : ''}" data-action="set-asr-mode" data-asr-mode="fast">⚡ 초고속 (~1초)</button>
                <button class="speed-btn ${asrMode === 'accurate' ? 'active' : ''}" data-action="set-asr-mode" data-asr-mode="accurate">🎯 고정밀 (~2초)</button>
              </div>
              <button class="mini-toggle ${autoStop ? 'on' : ''}" data-action="toggle-setting" data-key="autoStopSilence" title="말이 끝나면 자동으로 녹음 종료 후 즉시 채점">
                ✨ 자동 종료 ${autoStop ? 'ON' : 'OFF'}
              </button>
            </div>
          `
              : ''
          }

          ${
            srSupported
              ? `
            <button
              class="mic-hero-btn ${speakState.listening ? 'recording' : ''} ${speakState.analyzing ? 'analyzing' : ''}"
              data-action="toggle-recognition"
              ${speakState.analyzing ? 'disabled' : ''}
            >
              <span class="mic-circle">${speakState.analyzing ? '⏳' : speakState.listening ? '⏹' : '🎙️'}</span>
              <span>${
                speakState.analyzing
                  ? '북경어 발음 분석 중…'
                  : speakState.listening
                  ? autoStop && canUseAiMic
                    ? '듣는 중… 말 끝나면 자동 채점 (눌러서 즉시 종료)'
                    : '녹음 중… 말 끝나면 눌러서 채점하기'
                  : '마이크 누르고 중국어로 말하기'
              }</span>
            </button>
            ${
              speakState.listening && canUseAiMic
                ? `
              <div class="mic-meter-wrap">
                <span class="mic-meter-label" id="mic-vad-label">🎤 말씀해 주세요…</span>
                <div class="mic-meter-track"><div id="mic-level-bar" class="mic-meter-bar" style="width:6%"></div></div>
              </div>
            `
                : ''
            }
          `
              : `
            <div class="fallback-notice">
              이 브라우저에서는 실시간 웹 음성 인식이 제한됩니다. 아래 <strong>키보드 음성입력(🎙️)</strong>으로 중국어를 말하면 동일한 <strong>100% 유사도 분석</strong>을 받을 수 있어요!
            </div>
          `
          }

          ${speakState.interim ? `<div class="interim-box">실시간 인식 중: “${escapeHtml(speakState.interim)}”</div>` : ''}
          ${speakState.error ? `<div class="speak-error-box">${escapeHtml(speakState.error)}</div>` : ''}

          ${
            res
              ? `
            <div class="score-result-card pop-in">
              <div class="sim-overview">
                ${renderSimilarityRing(res.similarity, res.gradeClass)}
                <div class="sim-meta">
                  <div class="sim-grade-row">
                    <span class="grade-badge ${res.gradeClass}">${res.grade}등급</span>
                    <strong>${escapeHtml(res.gradeLabel)}</strong>
                    ${speakState.lastDurationMs ? `<span class="latency-pill">⚡ ${(speakState.lastDurationMs / 1000).toFixed(1)}초</span>` : ''}
                  </div>
                  <div class="score-fb-text">${escapeHtml(res.feedback)}</div>
                  <div class="sim-bars">
                    <div class="sim-bar-item">
                      <span>글자 정확도</span>
                      <div class="sim-bar-track"><div class="sim-bar-fill" style="width:${res.charAccuracy}%"></div></div>
                      <strong>${res.charAccuracy}%</strong>
                    </div>
                    <div class="sim-bar-item">
                      <span>발음 유사도</span>
                      <div class="sim-bar-track"><div class="sim-bar-fill jade" style="width:${res.phoneticSimilarity}%"></div></div>
                      <strong>${res.phoneticSimilarity}%</strong>
                    </div>
                    <div class="sim-bar-item">
                      <span>문장 완성도</span>
                      <div class="sim-bar-track"><div class="sim-bar-fill gold" style="width:${res.completeness}%"></div></div>
                      <strong>${res.completeness}%</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div class="sim-compare-box">
                <div class="sim-compare-line"><span class="sc-tag">목표</span><span class="zh-txt">${escapeHtml(phrase.hanzi)}</span></div>
                <div class="sim-compare-line"><span class="sc-tag mine">내 발음</span><span class="zh-txt">${escapeHtml(res.spoken)}</span></div>
                ${
                  speakState.hasLastWav
                    ? `<div class="sim-replay-row">
                        <button class="btn btn-soft btn-sm" data-action="play-last-wav">▶ 내 목소리 듣기</button>
                        <button class="btn btn-soft btn-sm" data-action="speak-phrase" data-id="${phrase.id}">🔊 원어민 비교</button>
                      </div>`
                    : ''
                }
              </div>

              <div class="char-diff-legend">
                <span><i class="dot hit"></i>정확 일치</span>
                <span><i class="dot near"></i>유사 발음</span>
                <span><i class="dot miss"></i>누락·오류</span>
              </div>
              <div class="char-diff-row">
                ${res.charResults
                  .map((c) => `<span class="diff-char ${c.status === 'exact' ? 'hit' : c.status === 'near' ? 'near' : 'miss'}">${escapeHtml(c.char)}</span>`)
                  .join('')}
              </div>

              ${
                speakState.history && speakState.history.length > 1
                  ? `
                <div class="sim-history-row">
                  <span class="sim-hist-label">도전 추이:</span>
                  ${speakState.history
                    .map((h, i) => `<span class="sim-hist-pill">${i + 1}차 <strong>${h}%</strong></span>`)
                    .join('')}
                </div>
              `
                  : ''
              }

              <div class="result-next-actions">
                <button class="btn btn-soft btn-sm" data-action="toggle-recognition">🔄 바로 다시 도전</button>
                ${
                  phraseIndex < chapter.phrases.length - 1
                    ? `<button class="btn btn-primary btn-sm" data-action="next-phrase">다음 표현으로 →</button>`
                    : `<button class="btn btn-jade btn-sm" data-action="set-mode" data-mode="dialogue">💬 실전 대화 해보기 →</button>`
                }
              </div>
            </div>
          `
              : `<p class="panel-hint center">마이크를 누르고 말하면 자동 종료 후 0~100% 유사도와 XP를 바로 계산해 드립니다.</p>`
          }

          <div class="manual-eval-box">
            <label for="manual-spoken-input" class="manual-eval-label">📱 키보드 음성입력(🎙️) / 직접 입력 유사도 채점</label>
            <div class="manual-eval-row">
              <input
                type="text"
                id="manual-spoken-input"
                class="manual-input"
                placeholder="중국어 음성입력 또는 입력 후 채점…"
                value="${escapeHtml(speakState.manualInput || '')}"
              />
              <button class="btn btn-primary btn-sm" data-action="eval-manual-spoken">유사도 측정</button>
            </div>
          </div>
        </div>

        <div class="speak-panel">
          <div class="speak-panel-title">2) 내 목소리 녹음 &amp; 원어민 비교 (전 기기 지원)</div>
          ${
            recSupported
              ? `
            <div class="recorder-actions">
              <button
                class="btn ${speakState.isRecordingAudio ? 'btn-danger' : 'btn-outline'}"
                data-action="toggle-audio-record"
              >
                ${speakState.isRecordingAudio ? '⏹ 녹음 끝내기' : '🔴 내 발음 녹음하기'}
              </button>
              <button
                class="btn btn-soft"
                data-action="play-my-recording"
                ${speakState.hasRecording ? '' : 'disabled'}
              >
                ▶ 내 목소리 듣기
              </button>
            </div>
            <p class="panel-hint">원어민 듣기 → 내 목소리 녹음 → 번갈아 들으며 성조를 교정해 보세요.</p>
          `
              : `<p class="panel-hint">마이크 접근이 HTTPS 또는 localhost 환경에서 활성화됩니다.</p>`
          }
          <div class="self-eval-row">
            <span class="self-eval-label">자가 체크:</span>
            <button class="btn btn-jade btn-sm" data-action="self-mark-mastered" data-id="${phrase.id}">✓ 자신 있어요 (+15XP)</button>
            <button class="btn btn-soft btn-sm" data-action="self-mark-weak" data-id="${phrase.id}">↻ 복습장에 추가</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderDialogueMode({ chapter, dialogueState }) {
  const dlg = chapter.dialogue;
  return `
    <section class="panel-card dialogue-card">
      <div class="dialogue-header">
        <div>
          <span class="pill pill-accent">💬 2인 북경 원어민 실전 롤플레이</span>
          <h3 class="dialogue-title">${escapeHtml(dlg.title)}</h3>
          <p class="dialogue-setting">${escapeHtml(dlg.setting)} · (현지인 남성 · 나 여성 음성)</p>
        </div>
        <div class="dialogue-controls">
          <button class="btn ${dialogueState.playingAll ? 'btn-danger' : 'btn-primary'} btn-sm" data-action="dialogue-play-all">
            ${dialogueState.playingAll ? '⏹ 대화 중지' : '▶ 전체 이어듣기'}
          </button>
          <button class="btn btn-soft btn-sm ${dialogueState.hideMe ? 'btn-active-loop' : ''}" data-action="dialogue-toggle-hide-me">
            ${dialogueState.hideMe ? '👁️ 내 대사 보이기' : '🎭 내 대사 가리기 (연기)'}
          </button>
        </div>
      </div>

      <div class="chat-stream">
        ${dlg.turns
          .map((turn, idx) => {
            const isMe = turn.speaker === 'me';
            const isActive = dialogueState.activeTurn === idx;
            const hideText = isMe && dialogueState.hideMe && !dialogueState.revealedTurns.includes(idx);
            return `
            <div class="chat-row ${isMe ? 'me' : 'local'} ${isActive ? 'speaking' : ''}">
              <div class="chat-avatar">${isMe ? '🙋‍♀️' : '🗣️'}</div>
              <div class="chat-bubble">
                <div class="chat-role-row">
                  <span class="chat-role">${escapeHtml(turn.role)}</span>
                  <button class="chat-play-btn" data-action="dialogue-play-turn" data-turn="${idx}" aria-label="이 대사 듣기">🔊</button>
                </div>
                ${
                  hideText
                    ? `
                  <div class="chat-hidden-prompt" data-action="dialogue-reveal-turn" data-turn="${idx}" role="button" tabindex="0">
                    <div class="chat-meaning-hint">말해보세요: “${escapeHtml(turn.meaning)}”</div>
                    <span class="chat-reveal-cta">눌러서 중국어 정답 보기</span>
                  </div>
                `
                    : `
                  <div class="chat-hanzi">${escapeHtml(turn.hanzi)}</div>
                  <div class="chat-pinyin">${escapeHtml(turn.pinyin)}</div>
                  <div class="chat-meaning">${escapeHtml(turn.meaning)}</div>
                `
                }
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    </section>
  `;
}

export function renderReviewView({ filter = 'all', cardIdx = 0, flipped = false }) {
  const weakIds = store.state.weak;
  const bmIds = store.state.bookmarks;
  const dueSrs = store.getDueSrs();
  const srsCards = dueSrs.map((item) => {
    if (item.type === 'p') {
      const ph = ALL_PHRASES.find((x) => x.id === item.ref);
      if (!ph) return '';
      return `<div class="srs-card">
        <div class="srs-main"><div class="srs-hanzi">${escapeHtml(ph.hanzi)}</div>
        <div class="srs-sub">${escapeHtml(ph.pinyin)} · ${escapeHtml(ph.meaning)}</div></div>
        <div class="srs-actions">
          <button class="btn btn-soft btn-sm" data-action="speak-phrase" data-id="${ph.id}">🔊</button>
          <button class="btn btn-soft btn-sm" data-action="srs-again" data-key="${escapeHtml(item.key)}">다시</button>
          <button class="btn btn-jade btn-sm" data-action="srs-known" data-key="${escapeHtml(item.key)}">알아요 ✓</button>
        </div></div>`;
    }
    let tok = null;
    for (const ph of ALL_PHRASES) { tok = (ph.tokens || []).find((t) => t.h === item.ref); if (tok) break; }
    if (!tok) return '';
    return `<div class="srs-card">
      <div class="srs-main"><div class="srs-hanzi">${escapeHtml(tok.h)}</div>
      <div class="srs-sub">${escapeHtml(tok.p)} · ${escapeHtml(tok.m)}</div></div>
      <div class="srs-actions">
        <button class="btn btn-soft btn-sm" data-action="speak-token" data-token="${escapeHtml(tok.h)}">🔊</button>
        <button class="btn btn-soft btn-sm" data-action="srs-again" data-key="${escapeHtml(item.key)}">다시</button>
        <button class="btn btn-jade btn-sm" data-action="srs-known" data-key="${escapeHtml(item.key)}">알아요 ✓</button>
      </div></div>`;
  }).join('');
  const srsSection = `
      <section class="panel-card srs-section">
        <div class="panel-header"><h3 class="panel-title">🔁 오늘 복습 (간격반복)</h3>
        <span class="pill ${dueSrs.length ? 'pill-accent' : 'pill-jade'}">${dueSrs.length ? `${dueSrs.length}개 대기` : '오늘 완료 ✓'}</span></div>
        <p class="panel-hint">외운 표현·단어가 1일 → 3일 → 7일 → 14일 → 30일 간격으로 다시 나옵니다. ‘알아요’를 누르면 다음 간격으로, ‘다시’를 누르면 내일 다시 나옵니다.</p>
        ${srsCards || '<div class="empty-state">오늘 복습할 항목이 없습니다. 오늘 루틴을 완료하면 내일부터 여기에 쌓입니다.</div>'}
      </section>`;

  let ids = [];
  if (filter === 'weak') ids = weakIds;
  else if (filter === 'bookmark') ids = bmIds;
  else ids = Array.from(new Set([...weakIds, ...bmIds]));

  const items = ids.map((id) => ALL_PHRASES.find((p) => p.id === id)).filter(Boolean);
  const safeIdx = items.length ? Math.min(cardIdx, items.length - 1) : 0;
  const current = items[safeIdx] || null;

  return `
    <div class="page-wrap review-page fade-in">
      <div class="section-header">
        <div>
          <h2 class="section-title">🗂️ 나만의 복습장 &amp; 플래시카드</h2>
          <p class="section-desc">즐겨찾기한 표현과 듣기·말하기에서 틀린 약점 표현을 집중 복습합니다.</p>
        </div>
      </div>
      ${srsSection}

      <div class="category-chips">
        <button class="chip ${filter === 'all' ? 'active' : ''}" data-action="review-filter" data-filter="all">
          전체 (${Array.from(new Set([...weakIds, ...bmIds])).length})
        </button>
        <button class="chip ${filter === 'weak' ? 'active' : ''}" data-action="review-filter" data-filter="weak">
          🔥 약점 표현 (${weakIds.length})
        </button>
        <button class="chip ${filter === 'bookmark' ? 'active' : ''}" data-action="review-filter" data-filter="bookmark">
          ★ 즐겨찾기 (${bmIds.length})
        </button>
      </div>

      ${
        current
          ? `
        <section class="flashcard-stage">
          <div class="flashcard-counter">
            ${safeIdx + 1} / ${items.length} · ${renderLevelBadge(current.level, current.levelLabel)} · ${current.chapterEmoji} ${escapeHtml(current.chapterTitle)}
          </div>
          <div class="flashcard ${flipped ? 'is-flipped' : ''}" data-action="review-flip" role="button" tabindex="0">
            ${
              !flipped
                ? `
              <div class="fc-label">한국어 상황을 보고 북경어로 말해 보세요</div>
              <div class="fc-prompt">${escapeHtml(current.meaning)}</div>
              <div class="fc-tap-hint">카드를 누르면 중국어 정답이 공개됩니다</div>
            `
                : `
              <div class="fc-label">표준 북경어 정답</div>
              <div class="fc-hanzi">${renderToneColoredHanzi(current, store.getSetting('toneColors'))}</div>
              <div class="fc-pinyin">${escapeHtml(current.pinyin)}</div>
              <div class="fc-meaning">${escapeHtml(current.meaning)}</div>
            `
            }
          </div>

          <div class="flashcard-actions">
            <button class="btn btn-soft" data-action="speak-phrase" data-id="${current.id}">🔊 듣기</button>
            <button class="btn btn-soft" data-action="review-next">다음 카드 →</button>
            <button class="btn btn-jade" data-action="review-master" data-id="${current.id}">✓ 완벽히 외웠어요 (+15XP)</button>
          </div>
        </section>

        <section class="panel-card">
          <h3 class="panel-title">복습 목록 (${items.length})</h3>
          <div class="phrase-mini-list">
            ${items
              .map(
                (p) => `
              <div class="phrase-mini-card">
                <div class="phrase-mini-main" data-action="open-phrase" data-chapter="${p.chapterId}" data-phrase="${p.id}" role="button" tabindex="0">
                  <div class="phrase-mini-top">
                    <span class="phrase-mini-hanzi">${escapeHtml(p.hanzi)}</span>
                    ${renderLevelBadge(p.level, p.levelLabel)}
                  </div>
                  <div class="phrase-mini-sub">${escapeHtml(p.pinyin)} · ${escapeHtml(p.meaning)}</div>
                </div>
                <button class="icon-btn-round" data-action="speak-phrase" data-id="${p.id}" aria-label="듣기">🔊</button>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
          : `
        <div class="empty-state">
          <div class="empty-emoji">🌟</div>
          <h3>복습할 표현이 비어 있어요!</h3>
          <p>챕터 학습 중 <strong>☆ 저장</strong>을 누르거나, 청해 퀴즈/말하기에서 어려운 문장이 생기면 이곳에 자동으로 모입니다.</p>
          <button class="btn btn-primary" data-nav="home">챕터 학습하러 가기</button>
        </div>
      `
      }
    </div>
  `;
}

export function renderBenchmarkView() {
  return `
    <div class="page-wrap benchmark-page fade-in">
      <div class="section-header">
        <div>
          <h2 class="section-title">✨ 기존 앱 벤치마킹 &amp; 개선 설계</h2>
          <p class="section-desc">유사 중국어 학습 앱·웹사이트의 불편한 점을 분석해 실전 중심으로 업그레이드했습니다.</p>
        </div>
        <button class="btn btn-soft btn-sm" data-nav="settings">← 설정으로</button>
      </div>

      <div class="benchmark-grid">
        ${BENCHMARK_IMPROVEMENTS.map(
          (item) => `
          <article class="panel-card bench-card">
            <div class="bench-icon">${item.icon}</div>
            <h3 class="bench-title">${escapeHtml(item.title)}</h3>
            <div class="bench-row pain">
              <span class="bench-tag">기존 불편</span>
              <p>${escapeHtml(item.pain)}</p>
            </div>
            <div class="bench-row fix">
              <span class="bench-tag">개선 구현</span>
              <p>${escapeHtml(item.fix)}</p>
            </div>
          </article>
        `
        ).join('')}
      </div>

      <section class="panel-card">
        <h3 class="panel-title">🎵 북경 표준어(普通话) 4성 + 경성 한눈에 보기</h3>
        <div class="tone-guide-grid">
          <div class="tone-guide-item">
            ${renderToneSvg(1, 42)}
            <strong>1성 (높고 평평하게)</strong>
            <p>솔(높은 음)을 길게 쭉 끌기 · 예: 妈 mā</p>
          </div>
          <div class="tone-guide-item">
            ${renderToneSvg(2, 42)}
            <strong>2성 (되묻듯 올리기)</strong>
            <p>"응?" 하듯 아래서 위로 힘 있게 · 예: 麻 má</p>
          </div>
          <div class="tone-guide-item">
            ${renderToneSvg(3, 42)}
            <strong>3성 (낮게 꺾었다 올리기)</strong>
            <p>목 깊이 낮게 깔기 (연결 시 반3성) · 예: 马 mǎ</p>
          </div>
          <div class="tone-guide-item">
            ${renderToneSvg(4, 42)}
            <strong>4성 (짧고 강하게 내리기)</strong>
            <p>단호하게 뚝 떨어뜨리기 · 예: 骂 mà</p>
          </div>
          <div class="tone-guide-item">
            ${renderToneSvg(0, 42)}
            <strong>경성 (가볍고 짧게)</strong>
            <p>힘을 빼고 톡 치듯 발음 · 예: 吗 ma, 没事儿</p>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function renderSettingsView({ canInstallPwa }) {
  const speaker = store.getSetting('speaker');
  const rate = store.getSetting('rate');
  const toneColors = store.getSetting('toneColors');
  const showKoPron = store.getSetting('showKoPron');
  const autoStop = store.getSetting('autoStopSilence');
  const theme = store.getSetting('theme');
  const goalXp = store.state.dailyGoalXp || 100;

  return `
    <div class="page-wrap settings-page fade-in">
      <div class="section-header">
        <div>
          <h2 class="section-title">⚙️ 표준 북경어 음성 &amp; 학습 설정</h2>
          <p class="section-desc">365표현·24대화·826단어 원어민 MP3와 일일 목표를 설정합니다.</p>
        </div>
      </div>

      <!-- Native Speaker Selector -->
      <section class="panel-card">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">🎙️ 북경 표준어(普通话) 원어민 화자 선택</h3>
            <p class="panel-hint">365표현·24대화·826단어 전부 북경 원어민 MP3로 재생됩니다.</p>
          </div>
          <span class="pill pill-jade">✓ 1,658개 MP3 내장</span>
        </div>

        <div class="speaker-cards">
          <div class="speaker-card ${speaker === 'f' ? 'active' : ''}" data-action="set-speaker" data-speaker="f" role="button" tabindex="0">
            <div class="sp-avatar">👩</div>
            <div class="sp-info">
              <strong>샤오샤오 (Xiaoxiao · 북경 여성)</strong>
              <span>자연스럽고 또렷한 표준 북경어 · 일상 회화 최적화</span>
            </div>
            <button class="btn btn-soft btn-sm" data-action="test-voice" data-speaker="f">🔊 들어보기</button>
          </div>

          <div class="speaker-card ${speaker === 'm' ? 'active' : ''}" data-action="set-speaker" data-speaker="m" role="button" tabindex="0">
            <div class="sp-avatar">👨</div>
            <div class="sp-info">
              <strong>윤시 (Yunxi · 북경 남성)</strong>
              <span>차분하고 실제 현지인 억양의 북경 표준어 남성 화자</span>
            </div>
            <button class="btn btn-soft btn-sm" data-action="test-voice" data-speaker="m">🔊 들어보기</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-name">기본 듣기 속도 (성조 피치 유지)</div>
            <div class="setting-desc">현재 ${rate}x 배속 · 속도를 낮춰도 성조 높낮이가 왜곡되지 않습니다.</div>
          </div>
          <div class="speed-group">
            ${[0.7, 0.85, 1.0, 1.15]
              .map(
                (spd) => `
              <button class="speed-btn ${Math.abs(rate - spd) < 0.05 ? 'active' : ''}" data-action="set-rate" data-rate="${spd}">
                ${spd}x
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Learning & Gamification Preferences -->
      <section class="panel-card">
        <h3 class="panel-title">🎯 일일 목표 &amp; UX 편의 설정</h3>
        <div class="setting-row">
          <div>
            <div class="setting-name">일일 학습 XP 목표</div>
            <div class="setting-desc">매일 목표 XP를 채우면 목표 링이 완성되고 업적 배지가 해금됩니다.</div>
          </div>
          <div class="speed-group">
            ${[50, 100, 200]
              .map(
                (g) => `
              <button class="speed-btn ${goalXp === g ? 'active' : ''}" data-action="set-daily-goal" data-goal="${g}">
                ${g} XP
              </button>
            `
              )
              .join('')}
          </div>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-name">말하기 침묵 감지 자동 종료 (Auto-VAD)</div>
            <div class="setting-desc">중국어 문장을 다 말하고 1.2초 조용해지면 자동으로 녹음을 마치고 즉시 채점합니다.</div>
          </div>
          <button class="switch-btn ${autoStop ? 'on' : ''}" data-action="toggle-setting" data-key="autoStopSilence" aria-pressed="${autoStop}">
            <span></span>
          </button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-name">성조 컬러 코딩</div>
            <div class="setting-desc">1성(빨강), 2성(초록), 3성(파랑), 4성(보라)으로 한자 색 구분</div>
          </div>
          <button class="switch-btn ${toneColors ? 'on' : ''}" data-action="toggle-setting" data-key="toneColors" aria-pressed="${toneColors}">
            <span></span>
          </button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-name">한국어 발음 힌트 표시</div>
            <div class="setting-desc">입문자를 위해 병음 아래 한글 근사 발음을 함께 표시</div>
          </div>
          <button class="switch-btn ${showKoPron ? 'on' : ''}" data-action="toggle-setting" data-key="showKoPron" aria-pressed="${showKoPron}">
            <span></span>
          </button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-name">글자 크기</div>
            <div class="setting-desc">병음·뜻 글자가 작게 느껴지면 크게 키우세요</div>
          </div>
          <div class="mask-segmented" role="group" aria-label="글자 크기">
            ${[[1,'보통'],[1.15,'크게'],[1.3,'아주 크게']].map(([v,label]) => `<button class="seg-btn ${(store.getSetting('fontScale') || 1) === v ? 'active' : ''}" data-action="set-font-scale" data-scale="${v}">${label}</button>`).join('')}
          </div>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-name">다크 모드</div>
            <div class="setting-desc">야간 학습 시 눈이 편안한 어두운 테마</div>
          </div>
          <button class="switch-btn ${theme === 'dark' ? 'on' : ''}" data-action="toggle-theme" aria-pressed="${theme === 'dark'}">
            <span></span>
          </button>
        </div>
      </section>

      <!-- Backup / device transfer -->
      <section class="panel-card">
        <div class="panel-header"><h3 class="panel-title">💾 학습 기록 백업 · 기기 이전</h3></div>
        <p class="panel-hint">기록은 이 기기에만 저장됩니다. 폰을 바꾸기 전에 백업 파일을 받아 두고, 새 기기에서 가져오세요.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" data-action="export-data">백업 파일 받기</button>
          <button class="btn btn-soft btn-sm" data-action="import-data">백업 가져오기</button>
          <input type="file" id="import-file" accept="application/json,.json" hidden />
        </div>
      </section>

      <!-- Cross-platform PWA Install Guide -->
      <section class="panel-card">
        <div class="panel-header">
          <h3 class="panel-title">📲 아이폰 · 안드로이드 · PC 앱 설치 가이드</h3>
          <span>
            <button class="btn btn-soft btn-sm" data-action="reload-app">🔄 새로고침</button>
            ${canInstallPwa ? `<button class="btn btn-primary btn-sm" data-action="trigger-pwa-install">지금 설치</button>` : ''}
          </span>
        </div>
        <div class="platform-grid">
          <div class="platform-box">
            <strong>🍎 iPhone / iPad (Safari)</strong>
            <p>Safari 하단 <strong>공유 버튼(□↑)</strong> → <strong>“홈 화면에 추가”</strong>를 누르면 일반 iOS 앱처럼 전체화면·오프라인으로 실행됩니다.</p>
          </div>
          <div class="platform-box">
            <strong>🤖 Android (Chrome)</strong>
            <p>우측 상단 메뉴(⋮) → <strong>“앱 설치”</strong> 또는 <strong>“홈 화면에 추가”</strong>를 누르면 네이티브 앱처럼 아이콘이 생성됩니다.</p>
          </div>
          <div class="platform-box">
            <strong>💻 PC (Windows / Mac)</strong>
            <p>Chrome·Edge 주소창 오른쪽의 <strong>앱 설치(⊕)</strong> 아이콘을 클릭하면 독립 창으로 실행되며 키보드 단축키를 지원합니다.</p>
          </div>
        </div>
      </section>

      <!-- Learning Guide & App Benchmark Link -->
      <section class="panel-card">
        <div class="setting-row">
          <div>
            <div class="setting-name">✨ 학습법 &amp; 앱 특징 (성조 가이드 포함)</div>
            <div class="setting-desc">길거리 중국어 v6 설계 포인트와 북경어 4성 + 경성 한눈에 보기를 확인합니다.</div>
          </div>
          <button class="btn btn-soft btn-sm" data-nav="benchmark">자세히 보기 →</button>
        </div>
      </section>

      <section class="panel-card danger-card">
        <div class="setting-row">
          <div>
            <div class="setting-name">학습 기록 초기화</div>
            <div class="setting-desc">XP, 업적, 마스터 표시, 즐겨찾기, 복습 기록을 모두 처음 상태로 되돌립니다.</div>
          </div>
          <button class="btn btn-danger btn-sm" data-action="reset-data">초기화</button>
        </div>
      </section>
    </div>
  `;
}

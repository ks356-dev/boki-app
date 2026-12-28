/**
 * 学習データ永続化モジュール（localStorage / Ver.0.5 Staging）
 * ---------------------------------------------------------
 * ・既存の保存キー（boki3_step_learning_v1）および records / calcRecords /
 *   flashcardRecords / syllabusChecks を完全維持。
 * ・Ver.0.5 で講義進捗（lectureRecords）、第2問（q2Records）、第3問（q3Records）、
 *   模試履歴（mockHistory：初回/再試行区別）、模試中断下書き（mockDraft）を追加。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var STORAGE_KEY = 'boki3_step_learning_v1';
  var READING_STORAGE_KEY = 'bokiReadingProgress:v1';
  var SCHEMA_VERSION = 1;
  var BACKUP_VERSION = 2;
  var SUPPORTED_BACKUP_VERSIONS = [1, 2];
  var MASTERY_THRESHOLD = 2;
  var TABLE_SCORING_VERSIONS = { q2: 1, q3: 2 };

  // 旧Ver.0.6（採点基準v1）および現行Ver.0.6.1+（採点基準v2）の第3問満点テーブル
  // 既存履歴のバージョン推定および Ver.0.6→Ver.0.6.1 混在履歴の厳密救済のみに使用する
  var LEGACY_Q3_MAX_SCORES_V1 = {
    'q3-001': 52, 'q3-002': 64, 'q3-003': 154, 'q3-004': 184, 'q3-005': 184,
    'q3-006': 34, 'q3-007': 32, 'q3-008': 37, 'q3-009': 32, 'q3-010': 38
  };
  var CURRENT_Q3_MAX_SCORES_V2 = {
    'q3-001': 41, 'q3-002': 52, 'q3-003': 82, 'q3-004': 98, 'q3-005': 106,
    'q3-006': 53, 'q3-007': 50, 'q3-008': 58, 'q3-009': 51, 'q3-010': 59
  };

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  function isNonNegativeInt(v) {
    return typeof v === 'number' && Number.isFinite(v) && Math.floor(v) === v && v >= 0;
  }

  function isPositiveInt(v) {
    return isNonNegativeInt(v) && v >= 1;
  }

  function isIsoOrNull(v) {
    return v === null || typeof v === 'undefined' || (typeof v === 'string' && v.length > 0 && Number.isFinite(Date.parse(v)));
  }

  function clonePlain(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function inferTableScoringVersion(kind, exerciseId, rec) {
    if (rec && isPositiveInt(rec.scoringVersion)) return rec.scoringVersion;
    if (kind === 'q3') {
      if (hasOwn(LEGACY_Q3_MAX_SCORES_V1, exerciseId) && rec && rec.maxScore === LEGACY_Q3_MAX_SCORES_V1[exerciseId]) {
        return 1;
      }
      if (hasOwn(CURRENT_Q3_MAX_SCORES_V2, exerciseId) && rec && rec.maxScore === CURRENT_Q3_MAX_SCORES_V2[exerciseId]) {
        return 2;
      }
      return 1;
    }
    return 1;
  }

  function canRescueLegacyQ3Mismatch(kind, exerciseId, rec) {
    if (kind !== 'q3' || !isPlainObject(rec)) return false;
    if (!hasOwn(LEGACY_Q3_MAX_SCORES_V1, exerciseId) || !hasOwn(CURRENT_Q3_MAX_SCORES_V2, exerciseId)) return false;
    var v1Max = LEGACY_Q3_MAX_SCORES_V1[exerciseId];
    var v2Max = CURRENT_Q3_MAX_SCORES_V2[exerciseId];
    if (!isNonNegativeInt(rec.attempts) || !isNonNegativeInt(rec.perfectCount) || rec.perfectCount > rec.attempts) return false;
    if (!isNonNegativeInt(rec.bestScore) || !isNonNegativeInt(rec.maxScore) || !isNonNegativeInt(rec.lastScore)) return false;
    // 旧満点（v1Max）以下だった bestScore が、新満点（v2Max）へ上書きされた Ver.0.6→Ver.0.6.1 特有の混在パターンのみ厳密救済
    return rec.maxScore === v2Max && rec.bestScore > rec.maxScore && rec.bestScore <= v1Max && rec.lastScore <= rec.maxScore && rec.attempts >= 1;
  }

  function buildCleanLegacySnapshot(rec, fallbackVersion) {
    var sv = isPositiveInt(rec.scoringVersion) ? rec.scoringVersion : fallbackVersion;
    return {
      scoringVersion: sv,
      attempts: Number(rec.attempts) || 0,
      perfectCount: Number(rec.perfectCount) || 0,
      bestScore: Number(rec.bestScore) || 0,
      maxScore: Number(rec.maxScore) || 0,
      lastScore: Number(rec.lastScore) || 0,
      needsReview: Boolean(rec.needsReview),
      lastAnsweredAt: rec.lastAnsweredAt || null
    };
  }

  function archiveLegacyRecord(legacyMap, snapshot) {
    var out = isPlainObject(legacyMap) ? clonePlain(legacyMap) : {};
    var baseKey = 'v' + snapshot.scoringVersion;
    var key = baseKey;
    if (hasOwn(out, baseKey) && out[baseKey].maxScore !== snapshot.maxScore) {
      key = baseKey + '_m' + snapshot.maxScore;
    }
    if (hasOwn(out, key) && out[key].maxScore === snapshot.maxScore) {
      var ex = out[key];
      ex.attempts += snapshot.attempts;
      ex.perfectCount += snapshot.perfectCount;
      if (snapshot.bestScore > ex.bestScore) ex.bestScore = snapshot.bestScore;
      ex.lastScore = snapshot.lastScore;
      ex.needsReview = snapshot.needsReview;
      ex.lastAnsweredAt = snapshot.lastAnsweredAt || ex.lastAnsweredAt;
    } else {
      out[key] = clonePlain(snapshot);
    }
    return out;
  }

  function normalizeAndRescueTableRecord(kind, exerciseId, rec) {
    if (!isPlainObject(rec)) return { record: null, rescued: false };
    var existingLegacy = isPlainObject(rec.legacyRecords) ? clonePlain(rec.legacyRecords) : null;

    if (canRescueLegacyQ3Mismatch(kind, exerciseId, rec)) {
      var v1Max = LEGACY_Q3_MAX_SCORES_V1[exerciseId];
      var v2Max = rec.maxScore;
      var v2LastPerfect = rec.lastScore === v2Max ? 1 : 0;
      var v1Attempts = Math.max(1, rec.attempts - 1);
      var remPerfect = Math.max(0, rec.perfectCount - v2LastPerfect);
      var v1Perfect = Math.min(v1Attempts, rec.bestScore === v1Max ? Math.max(1, remPerfect) : remPerfect);
      var v1Snap = {
        scoringVersion: 1,
        attempts: v1Attempts,
        perfectCount: v1Perfect,
        bestScore: rec.bestScore,
        maxScore: v1Max,
        lastScore: rec.bestScore,
        needsReview: rec.bestScore < v1Max,
        lastAnsweredAt: rec.lastAnsweredAt || null,
        recoveredFromMismatch: true
      };
      var mergedLegacy = archiveLegacyRecord(existingLegacy || {}, v1Snap);
      return {
        rescued: true,
        record: {
          scoringVersion: 2,
          attempts: 1,
          perfectCount: v2LastPerfect,
          bestScore: rec.lastScore,
          maxScore: v2Max,
          lastScore: rec.lastScore,
          needsReview: rec.lastScore < v2Max,
          lastAnsweredAt: rec.lastAnsweredAt || null,
          legacyRecords: mergedLegacy
        }
      };
    }

    var sv = inferTableScoringVersion(kind, exerciseId, rec);
    var normalized = {
      scoringVersion: sv,
      attempts: Number(rec.attempts) || 0,
      perfectCount: Number(rec.perfectCount) || 0,
      bestScore: Number(rec.bestScore) || 0,
      maxScore: Number(rec.maxScore) || 0,
      lastScore: Number(rec.lastScore) || 0,
      needsReview: Boolean(rec.needsReview),
      lastAnsweredAt: rec.lastAnsweredAt || null
    };
    if (existingLegacy && Object.keys(existingLegacy).length > 0) {
      normalized.legacyRecords = existingLegacy;
    }
    return { record: normalized, rescued: false };
  }

  function normalizeTableRecordsMap(kind, mapObj) {
    var out = {};
    var rescuedIds = [];
    if (!isPlainObject(mapObj)) return { map: out, rescuedIds: rescuedIds };
    var keys = Object.keys(mapObj);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var res = normalizeAndRescueTableRecord(kind, k, mapObj[k]);
      if (res.record) {
        out[k] = res.record;
        if (res.rescued) rescuedIds.push(k);
      }
    }
    return { map: out, rescuedIds: rescuedIds };
  }

  function createEmptyReadingState() {
    return {
      version: 1,
      updatedAt: null,
      lastPageId: null,
      lastChapterId: 'K01',
      pages: {},
      unitTests: {}
    };
  }

  var readingFallback = createEmptyReadingState();

  function loadReadingState() {
    try {
      var raw = global.localStorage.getItem(READING_STORAGE_KEY);
      if (!raw) return createEmptyReadingState();
      var parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) return createEmptyReadingState();
      return {
        version: 1,
        updatedAt: parsed.updatedAt || null,
        lastPageId: typeof parsed.lastPageId === 'string' ? parsed.lastPageId : null,
        lastChapterId: typeof parsed.lastChapterId === 'string' && parsed.lastChapterId ? parsed.lastChapterId : 'K01',
        pages: isPlainObject(parsed.pages) ? parsed.pages : {},
        unitTests: isPlainObject(parsed.unitTests) ? parsed.unitTests : {}
      };
    } catch (e) {
      return readingFallback;
    }
  }

  function saveReadingState(rState) {
    var nextState = clonePlain(rState);
    nextState.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(nextState));
      readingFallback = nextState;
      rState.updatedAt = nextState.updatedAt;
      return true;
    } catch (e) {
      return false;
    }
  }

  function markPageVisited(pageId, chapterId) {
    if (!pageId) return loadReadingState();
    var rState = loadReadingState();
    rState.lastPageId = pageId;
    if (chapterId) rState.lastChapterId = chapterId;
    saveReadingState(rState);
    return rState;
  }

  function markPageRead(pageId, chapterId) {
    if (!pageId) return loadReadingState();
    var rState = loadReadingState();
    var existing = rState.pages[pageId] || { readAt: null, selfCheck: 'unanswered', checkedAt: null };
    if (!existing.readAt) existing.readAt = new Date().toISOString();
    rState.pages[pageId] = existing;
    rState.lastPageId = pageId;
    if (chapterId) rState.lastChapterId = chapterId;
    saveReadingState(rState);
    return rState;
  }

  function setPageSelfCheck(pageId, chapterId, status) {
    if (!pageId) return loadReadingState();
    var validStatus = (status === 'remembered' || status === 'review') ? status : 'unanswered';
    var rState = loadReadingState();
    var existing = rState.pages[pageId] || { readAt: null, selfCheck: 'unanswered', checkedAt: null };
    existing.selfCheck = validStatus;
    existing.checkedAt = new Date().toISOString();
    if (!existing.readAt) existing.readAt = existing.checkedAt;
    rState.pages[pageId] = existing;
    rState.lastPageId = pageId;
    if (chapterId) rState.lastChapterId = chapterId;
    saveReadingState(rState);
    return rState;
  }

  function recordUnitTest(blockId, correctCount, totalCount) {
    var rState = loadReadingState();
    var rate = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    var existing = rState.unitTests[blockId] || { attempts: 0, bestRate: 0, lastRate: 0, lastAt: null };
    existing.attempts += 1;
    existing.lastRate = rate;
    if (rate > existing.bestRate) existing.bestRate = rate;
    existing.lastAt = new Date().toISOString();
    rState.unitTests[blockId] = existing;
    saveReadingState(rState);
    return existing;
  }

  function getReadingStats(course) {
    var rState = loadReadingState();
    var chapters = (course && course.chapters) || [];
    var totalPages = 0;
    var readCount = 0;
    var rememberedCount = 0;
    var reviewPages = [];
    var firstUnreadPage = null;
    var chapterStats = {};

    for (var c = 0; c < chapters.length; c++) {
      var ch = chapters[c];
      var pgs = ch.pages || [];
      var cRead = 0;
      var cRem = 0;
      var cRev = 0;
      var cFirstUnread = null;

      for (var p = 0; p < pgs.length; p++) {
        var pg = pgs[p];
        totalPages += 1;
        var rec = rState.pages[pg.id];
        if (rec && rec.readAt) {
          readCount += 1;
          cRead += 1;
        } else {
          if (!firstUnreadPage) firstUnreadPage = { chapter: ch, page: pg, pageIndex: p };
          if (!cFirstUnread) cFirstUnread = { chapter: ch, page: pg, pageIndex: p };
        }
        if (rec && rec.selfCheck === 'remembered') {
          rememberedCount += 1;
          cRem += 1;
        } else if (rec && rec.selfCheck === 'review') {
          cRev += 1;
          reviewPages.push({ chapter: ch, page: pg, pageIndex: p });
        }
      }

      chapterStats[ch.id] = {
        chapter: ch,
        totalPages: pgs.length,
        readCount: cRead,
        rememberedCount: cRem,
        reviewCount: cRev,
        isCompleted: pgs.length > 0 && cRead >= pgs.length,
        firstUnread: cFirstUnread,
        unitTest: rState.unitTests[ch.id] || null
      };
    }

    var resumeTarget = null;
    if (rState.lastPageId && course && typeof course.getPageContext === 'function') {
      var lastCtx = course.getPageContext(rState.lastPageId);
      if (lastCtx) {
        var lastRec = rState.pages[rState.lastPageId];
        if (lastRec && lastRec.readAt) {
          // 直前ページが読了済みなら次ページ（あれば）を推奨、なければ最初の未読ページ
          var nextIdx = lastCtx.globalIndex + 1;
          if (course.allPages && nextIdx < course.allPages.length) {
            var nxt = course.allPages[nextIdx];
            var nxtCtx = course.getPageContext(nxt.page.id);
            resumeTarget = { chapter: nxt.chapter, page: nxt.page, pageIndex: nxtCtx ? nxtCtx.pageIndex : 0 };
          } else if (firstUnreadPage) {
            resumeTarget = firstUnreadPage;
          } else {
            resumeTarget = { chapter: lastCtx.chapter, page: lastCtx.chapter.pages[lastCtx.pageIndex], pageIndex: lastCtx.pageIndex };
          }
        } else {
          resumeTarget = { chapter: lastCtx.chapter, page: lastCtx.chapter.pages[lastCtx.pageIndex], pageIndex: lastCtx.pageIndex };
        }
      }
    }
    if (!resumeTarget && firstUnreadPage) {
      resumeTarget = firstUnreadPage;
    }
    if (!resumeTarget && chapters.length > 0 && chapters[0].pages && chapters[0].pages.length > 0) {
      resumeTarget = { chapter: chapters[0], page: chapters[0].pages[0], pageIndex: 0 };
    }

    return {
      state: rState,
      isFirstTime: readCount === 0 && !rState.lastPageId,
      totalPages: totalPages,
      readCount: readCount,
      rememberedCount: rememberedCount,
      reviewPages: reviewPages,
      allRead: totalPages > 0 && readCount >= totalPages,
      readRate: totalPages > 0 ? Math.round((readCount / totalPages) * 100) : 0,
      firstUnreadPage: firstUnreadPage,
      resumeTarget: resumeTarget,
      chapterStats: chapterStats
    };
  }

  function createEmptyState() {
    return {
      version: SCHEMA_VERSION,
      updatedAt: null,
      totalAttempts: 0,
      totalCorrect: 0,
      streak: 0,
      bestStreak: 0,
      records: {},
      calcRecords: {},
      flashcardRecords: {},
      syllabusChecks: {},
      lectureRecords: {},
      q2Records: {},
      q3Records: {},
      mockHistory: [],
      mockDraft: null
    };
  }

  var memoryFallback = createEmptyState();

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      var parsed = JSON.parse(raw);
      if (!isPlainObject(parsed) || !isPlainObject(parsed.records)) {
        return createEmptyState();
      }
      var q2Norm = normalizeTableRecordsMap('q2', parsed.q2Records);
      var q3Norm = normalizeTableRecordsMap('q3', parsed.q3Records);
      var loadedState = {
        version: SCHEMA_VERSION,
        updatedAt: parsed.updatedAt || null,
        totalAttempts: Number(parsed.totalAttempts) || 0,
        totalCorrect: Number(parsed.totalCorrect) || 0,
        streak: Number(parsed.streak) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        records: parsed.records,
        calcRecords: isPlainObject(parsed.calcRecords) ? parsed.calcRecords : {},
        flashcardRecords: isPlainObject(parsed.flashcardRecords) ? parsed.flashcardRecords : {},
        syllabusChecks: isPlainObject(parsed.syllabusChecks) ? parsed.syllabusChecks : {},
        lectureRecords: isPlainObject(parsed.lectureRecords) ? parsed.lectureRecords : {},
        q2Records: q2Norm.map,
        q3Records: q3Norm.map,
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
        mockDraft: isPlainObject(parsed.mockDraft) ? parsed.mockDraft : null
      };
      if (q3Norm.rescuedIds.length > 0) {
        saveState(loadedState);
      }
      return loadedState;
    } catch (e) {
      return memoryFallback;
    }
  }

  function saveState(state) {
    var nextState = clonePlain(state);
    nextState.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      memoryFallback = nextState;
      state.updatedAt = nextState.updatedAt;
      return true;
    } catch (e) {
      return false;
    }
  }

  function getQuestionStatus(rec) {
    if (!rec || !rec.attempts || rec.attempts <= 0) return 'unanswered';
    if (rec.needsReview) return 'review';
    if (rec.lastResult === 'correct') {
      return (Number(rec.correctCount) || 0) >= MASTERY_THRESHOLD ? 'mastered' : 'checking';
    }
    return 'review';
  }

  function recordAnswer(questionId, isCorrect) {
    var state = loadState();
    var existing = state.records[questionId] || {
      attempts: 0,
      correctCount: 0,
      lastResult: null,
      needsReview: false,
      lastAnsweredAt: null
    };
    existing.attempts += 1;
    if (isCorrect) {
      existing.correctCount += 1;
      existing.lastResult = 'correct';
      existing.needsReview = false;
      state.totalCorrect += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      existing.lastResult = 'incorrect';
      existing.needsReview = true;
      state.streak = 0;
    }
    existing.lastAnsweredAt = new Date().toISOString();
    state.totalAttempts += 1;
    state.records[questionId] = existing;
    saveState(state);
    return { state: state, record: existing, status: getQuestionStatus(existing) };
  }

  function recordCalcAnswer(calcId, isCorrect) {
    var state = loadState();
    var existing = state.calcRecords[calcId] || {
      attempts: 0,
      correctCount: 0,
      lastResult: null,
      needsReview: false,
      lastAnsweredAt: null
    };
    existing.attempts += 1;
    if (isCorrect) {
      existing.correctCount += 1;
      existing.lastResult = 'correct';
      existing.needsReview = false;
    } else {
      existing.lastResult = 'incorrect';
      existing.needsReview = true;
    }
    existing.lastAnsweredAt = new Date().toISOString();
    state.calcRecords[calcId] = existing;
    saveState(state);
    return { record: existing, status: getQuestionStatus(existing) };
  }

  function recordFlashcard(fcId, confidence) {
    var state = loadState();
    var existing = state.flashcardRecords[fcId] || {
      reviewedCount: 0,
      confidence: 'again',
      lastReviewedAt: null
    };
    existing.reviewedCount += 1;
    existing.confidence = confidence === 'ok' ? 'ok' : 'again';
    existing.lastReviewedAt = new Date().toISOString();
    state.flashcardRecords[fcId] = existing;
    saveState(state);
    return existing;
  }

  function toggleSyllabusOk(syllabusId) {
    var state = loadState();
    if (state.syllabusChecks[syllabusId] === 'ok') {
      delete state.syllabusChecks[syllabusId];
    } else {
      state.syllabusChecks[syllabusId] = 'ok';
    }
    saveState(state);
    return state.syllabusChecks[syllabusId] === 'ok';
  }

  function markLectureSectionRead(lecId, sectionId, totalSections) {
    var state = loadState();
    var rec = state.lectureRecords[lecId] || { completedSections: {}, completedAt: null };
    rec.completedSections[sectionId] = true;
    if (Object.keys(rec.completedSections).length >= totalSections) {
      rec.completedAt = new Date().toISOString();
    }
    state.lectureRecords[lecId] = rec;
    saveState(state);
    return rec;
  }

  function recordTableResult(kind, exerciseId, gradeResult) {
    var state = loadState();
    var bucket = kind === 'q3' ? state.q3Records : state.q2Records;
    var targetVersion = (gradeResult && isPositiveInt(gradeResult.scoringVersion))
      ? gradeResult.scoringVersion
      : (kind === 'q3' ? TABLE_SCORING_VERSIONS.q3 : TABLE_SCORING_VERSIONS.q2);
    var prev = bucket[exerciseId] || null;
    var rec;

    if (prev) {
      var prevVersion = inferTableScoringVersion(kind, exerciseId, prev);
      var needsSplit = (prevVersion !== targetVersion) || (prev.maxScore !== gradeResult.maxScore);
      if (needsSplit) {
        // 採点基準または満点が変わった場合、旧成績を legacyRecords へ保全し新版を独立記録する
        var prevSnap = buildCleanLegacySnapshot(prev, prevVersion);
        var archivedLegacy = archiveLegacyRecord(prev.legacyRecords || {}, prevSnap);
        rec = {
          scoringVersion: targetVersion,
          attempts: 0,
          perfectCount: 0,
          bestScore: 0,
          maxScore: gradeResult.maxScore,
          lastScore: 0,
          needsReview: false,
          lastAnsweredAt: null,
          legacyRecords: archivedLegacy
        };
      } else {
        rec = prev;
        rec.scoringVersion = targetVersion;
      }
    } else {
      rec = {
        scoringVersion: targetVersion,
        attempts: 0,
        perfectCount: 0,
        bestScore: 0,
        maxScore: gradeResult.maxScore,
        lastScore: 0,
        needsReview: false,
        lastAnsweredAt: null
      };
    }

    rec.attempts += 1;
    rec.maxScore = gradeResult.maxScore;
    rec.lastScore = gradeResult.earnedScore;
    if (gradeResult.earnedScore > rec.bestScore) rec.bestScore = gradeResult.earnedScore;
    if (gradeResult.isPerfect) {
      rec.perfectCount += 1;
      rec.needsReview = false;
    } else {
      rec.needsReview = true;
    }
    rec.lastAnsweredAt = new Date().toISOString();
    bucket[exerciseId] = rec;
    saveState(state);
    return rec;
  }

  function recordMockResult(mockId, scores, elapsedSec, passed) {
    var state = loadState();
    var hasPrior = false;
    for (var i = 0; i < state.mockHistory.length; i++) {
      if (state.mockHistory[i].mockId === mockId) {
        hasPrior = true;
        break;
      }
    }
    var entry = {
      mockId: mockId,
      takenAt: new Date().toISOString(),
      attemptType: hasPrior ? 'retry' : 'first',
      scores: scores,
      elapsedSec: elapsedSec,
      passed: Boolean(passed)
    };
    state.mockHistory.push(entry);
    if (state.mockDraft && state.mockDraft.mockId === mockId) {
      state.mockDraft = null;
    }
    saveState(state);
    return entry;
  }

  function saveMockDraft(draft) {
    var state = loadState();
    state.mockDraft = draft;
    saveState(state);
  }

  function clearMockDraft() {
    var state = loadState();
    state.mockDraft = null;
    saveState(state);
  }

  function getQuestionRecord(questionId) {
    var state = loadState();
    return state.records[questionId] || null;
  }

  function getStats(questions) {
    var state = loadState();
    var totalQuestions = questions.length;
    var answeredCount = 0;
    var masteredCount = 0;
    var checkingCount = 0;
    var reviewQuestions = [];
    var unansweredQuestions = [];
    var checkingQuestions = [];
    var categoryMap = {};
    var categoryOrder = [];

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var rec = state.records[q.id];
      var status = getQuestionStatus(rec);

      if (!categoryMap[q.category]) {
        categoryMap[q.category] = { name: q.category, total: 0, mastered: 0, checking: 0, review: 0, questions: [] };
        categoryOrder.push(q.category);
      }
      categoryMap[q.category].total += 1;
      categoryMap[q.category].questions.push(q);

      if (status === 'unanswered') {
        unansweredQuestions.push(q);
      } else {
        answeredCount += 1;
        if (status === 'review') {
          reviewQuestions.push(q);
          categoryMap[q.category].review += 1;
        } else if (status === 'checking') {
          checkingCount += 1;
          checkingQuestions.push(q);
          categoryMap[q.category].checking += 1;
        } else if (status === 'mastered') {
          masteredCount += 1;
          categoryMap[q.category].mastered += 1;
        }
      }
    }

    var accuracyRate = state.totalAttempts > 0
      ? Math.round((state.totalCorrect / state.totalAttempts) * 100)
      : null;

    var progressRate = totalQuestions > 0
      ? Math.round((masteredCount / totalQuestions) * 100)
      : 0;

    var categories = [];
    for (var c = 0; c < categoryOrder.length; c++) categories.push(categoryMap[categoryOrder[c]]);

    return {
      masteryThreshold: MASTERY_THRESHOLD,
      totalQuestions: totalQuestions,
      answeredCount: answeredCount,
      masteredCount: masteredCount,
      checkingCount: checkingCount,
      reviewCount: reviewQuestions.length,
      reviewQuestions: reviewQuestions,
      checkingQuestions: checkingQuestions,
      unansweredQuestions: unansweredQuestions,
      totalAttempts: state.totalAttempts,
      totalCorrect: state.totalCorrect,
      accuracyRate: accuracyRate,
      progressRate: progressRate,
      streak: state.streak,
      bestStreak: state.bestStreak,
      categories: categories,
      records: state.records,
      calcRecords: state.calcRecords,
      flashcardRecords: state.flashcardRecords,
      syllabusChecks: state.syllabusChecks,
      lectureRecords: state.lectureRecords,
      q2Records: state.q2Records,
      q3Records: state.q3Records,
      mockHistory: state.mockHistory,
      mockDraft: state.mockDraft
    };
  }

  function getCurriculumStats(syllabus, questions, calculations, flashcards, q2List, q3List, mocksList) {
    var state = loadState();
    var blocks = syllabus ? syllabus.blocks : [];
    var items = syllabus ? syllabus.items : [];
    var calcs = calculations || [];
    var cards = flashcards || [];
    var q2s = q2List || [];
    var q3s = q3List || [];
    var mocks = mocksList || [];

    var syllabusOkCount = 0;
    for (var s = 0; s < items.length; s++) {
      if (state.syllabusChecks[items[s].id] === 'ok') syllabusOkCount += 1;
    }

    var calcMastered = 0;
    var calcChecking = 0;
    var calcReviewList = [];
    for (var ci = 0; ci < calcs.length; ci++) {
      var cs = getQuestionStatus(state.calcRecords[calcs[ci].id]);
      if (cs === 'mastered') calcMastered += 1;
      else if (cs === 'checking') calcChecking += 1;
      else if (cs === 'review') calcReviewList.push(calcs[ci]);
    }

    var fcOkCount = 0;
    for (var fi = 0; fi < cards.length; fi++) {
      var fr = state.flashcardRecords[cards[fi].id];
      if (fr && fr.confidence === 'ok') fcOkCount += 1;
    }

    var q2Solved = 0;
    var q2ReviewList = [];
    for (var i2 = 0; i2 < q2s.length; i2++) {
      var r2 = state.q2Records[q2s[i2].id];
      if (r2 && r2.perfectCount > 0) q2Solved += 1;
      if (r2 && r2.needsReview) q2ReviewList.push(q2s[i2]);
    }

    var q3Solved = 0;
    var q3ReviewList = [];
    for (var i3 = 0; i3 < q3s.length; i3++) {
      var r3 = state.q3Records[q3s[i3].id];
      if (r3 && r3.perfectCount > 0) q3Solved += 1;
      if (r3 && r3.needsReview) q3ReviewList.push(q3s[i3]);
    }

    var blockSummaries = [];
    for (var b = 0; b < blocks.length; b++) {
      var blk = blocks[b];
      var bItems = syllabus.getItemsByBlock(blk.id);
      var bItemsOk = 0;
      for (var bi = 0; bi < bItems.length; bi++) {
        if (state.syllabusChecks[bItems[bi].id] === 'ok') bItemsOk += 1;
      }

      var bQuestions = [];
      var bQMastered = 0;
      var bQChecking = 0;
      var bQReview = 0;
      for (var qi = 0; qi < questions.length; qi++) {
        if (questions[qi].blockId === blk.id) {
          bQuestions.push(questions[qi]);
          var qs = getQuestionStatus(state.records[questions[qi].id]);
          if (qs === 'mastered') bQMastered += 1;
          else if (qs === 'checking') bQChecking += 1;
          else if (qs === 'review') bQReview += 1;
        }
      }

      var bCalcs = [];
      var bCalcMastered = 0;
      for (var ck = 0; ck < calcs.length; ck++) {
        if (calcs[ck].blockId === blk.id) {
          bCalcs.push(calcs[ck]);
          if (getQuestionStatus(state.calcRecords[calcs[ck].id]) === 'mastered') bCalcMastered += 1;
        }
      }

      var bCards = [];
      var bCardsOk = 0;
      for (var fk = 0; fk < cards.length; fk++) {
        if (cards[fk].blockId === blk.id) {
          bCards.push(cards[fk]);
          var frec = state.flashcardRecords[cards[fk].id];
          if (frec && frec.confidence === 'ok') bCardsOk += 1;
        }
      }

      var bQ2 = [];
      for (var m2 = 0; m2 < q2s.length; m2++) {
        if (Array.isArray(q2s[m2].blockIds) && q2s[m2].blockIds.indexOf(blk.id) !== -1) bQ2.push(q2s[m2]);
      }
      var bQ3 = [];
      for (var m3 = 0; m3 < q3s.length; m3++) {
        if (Array.isArray(q3s[m3].blockIds) && q3s[m3].blockIds.indexOf(blk.id) !== -1) bQ3.push(q3s[m3]);
      }

      blockSummaries.push({
        block: blk,
        syllabusItems: bItems,
        syllabusOk: bItemsOk,
        questions: bQuestions,
        qMastered: bQMastered,
        qChecking: bQChecking,
        qReview: bQReview,
        calculations: bCalcs,
        calcMastered: bCalcMastered,
        flashcards: bCards,
        cardsOk: bCardsOk,
        q2List: bQ2,
        q3List: bQ3
      });
    }

    var mocksPassed = 0;
    var mockAttemptedSet = {};
    for (var mh = 0; mh < state.mockHistory.length; mh++) {
      mockAttemptedSet[state.mockHistory[mh].mockId] = true;
      if (state.mockHistory[mh].passed) mocksPassed += 1;
    }

    return {
      syllabusTotal: items.length,
      syllabusOkCount: syllabusOkCount,
      syllabusRate: items.length > 0 ? Math.round((syllabusOkCount / items.length) * 100) : 0,
      calcTotal: calcs.length,
      calcMastered: calcMastered,
      calcChecking: calcChecking,
      calcReviewList: calcReviewList,
      fcTotal: cards.length,
      fcOkCount: fcOkCount,
      q2Total: q2s.length,
      q2Solved: q2Solved,
      q2ReviewList: q2ReviewList,
      q3Total: q3s.length,
      q3Solved: q3Solved,
      q3ReviewList: q3ReviewList,
      mockTotal: mocks.length,
      mockAttemptedUnique: Object.keys(mockAttemptedSet).length,
      mocksPassed: mocksPassed,
      blockSummaries: blockSummaries
    };
  }

  function getWeakBlocks(syllabus, questions, calculations) {
    var state = loadState();
    var blocks = syllabus ? syllabus.blocks : [];
    var out = [];

    for (var b = 0; b < blocks.length; b++) {
      var blk = blocks[b];
      var attempts = 0;
      var correct = 0;
      var wrongCount = 0;

      for (var qi = 0; qi < (questions || []).length; qi++) {
        if (questions[qi].blockId !== blk.id) continue;
        var qr = state.records[questions[qi].id];
        if (!qr || !qr.attempts) continue;
        attempts += qr.attempts;
        correct += (qr.correctCount || 0);
        if (qr.needsReview) wrongCount += 1;
      }
      for (var ci = 0; ci < (calculations || []).length; ci++) {
        if (calculations[ci].blockId !== blk.id) continue;
        var cr = state.calcRecords[calculations[ci].id];
        if (!cr || !cr.attempts) continue;
        attempts += cr.attempts;
        correct += (cr.correctCount || 0);
        if (cr.needsReview) wrongCount += 1;
      }

      if (attempts > 0) {
        var acc = Math.round((correct / attempts) * 100);
        if (wrongCount > 0 || acc < 80) {
          out.push({
            block: blk,
            attempts: attempts,
            correct: correct,
            accuracy: acc,
            wrongCount: wrongCount
          });
        }
      }
    }

    out.sort(function (a, b) {
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return a.accuracy - b.accuracy;
    });
    return out;
  }

  function getSpacedReviewItems(questions, calculations, flashcards, nowMs) {
    var state = loadState();
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var DAY_MS = 24 * 60 * 60 * 1000;
    var dueJournal = [];
    var dueCalc = [];
    var dueCards = [];

    function classifyDue(rec) {
      if (!rec || !rec.lastAnsweredAt && !rec.lastReviewedAt) return null;
      var ts = Date.parse(rec.lastAnsweredAt || rec.lastReviewedAt);
      if (!Number.isFinite(ts)) return null;
      var elapsed = Math.max(0, now - ts);
      if (rec.needsReview || rec.confidence === 'again') {
        return { due: true, label: '当日〜翌日復習', priority: 1 };
      }
      var correctCnt = Number(rec.correctCount) || 0;
      if (correctCnt === 1 && elapsed >= DAY_MS) {
        return { due: true, label: '1日経過（確認中）', priority: 2 };
      }
      if (correctCnt === 2 && elapsed >= 3 * DAY_MS) {
        return { due: true, label: '3日経過（定着確認）', priority: 3 };
      }
      if (correctCnt >= 3 && elapsed >= 7 * DAY_MS) {
        return { due: true, label: '7日経過（記憶維持）', priority: 4 };
      }
      return null;
    }

    for (var qi = 0; qi < (questions || []).length; qi++) {
      var qInfo = classifyDue(state.records[questions[qi].id]);
      if (qInfo) dueJournal.push({ item: questions[qi], reason: qInfo.label, priority: qInfo.priority });
    }
    for (var ci = 0; ci < (calculations || []).length; ci++) {
      var cInfo = classifyDue(state.calcRecords[calculations[ci].id]);
      if (cInfo) dueCalc.push({ item: calculations[ci], reason: cInfo.label, priority: cInfo.priority });
    }
    for (var fi = 0; fi < (flashcards || []).length; fi++) {
      var fRec = state.flashcardRecords[flashcards[fi].id];
      if (!fRec) continue;
      if (fRec.confidence === 'again') {
        dueCards.push({ item: flashcards[fi], reason: 'もう一回対象', priority: 1 });
      } else if (fRec.confidence === 'ok' && fRec.lastReviewedAt) {
        var fTs = Date.parse(fRec.lastReviewedAt);
        if (Number.isFinite(fTs) && (now - fTs) >= 3 * DAY_MS) {
          dueCards.push({ item: flashcards[fi], reason: '3日経過（再確認）', priority: 3 });
        }
      }
    }

    return {
      dueJournal: dueJournal,
      dueCalc: dueCalc,
      dueCards: dueCards,
      totalDue: dueJournal.length + dueCalc.length + dueCards.length
    };
  }

  function exportBackupJson() {
    return JSON.stringify({
      app: 'boki3-step',
      backupVersion: BACKUP_VERSION,
      tableScoringVersions: clonePlain(TABLE_SCORING_VERSIONS),
      exportedAt: new Date().toISOString(),
      learningState: loadState(),
      readingState: loadReadingState()
    }, null, 2);
  }

  function validateAttemptRecordMap(mapObj, label) {
    if (!isPlainObject(mapObj)) {
      return { error: label + ' はオブジェクト形式である必要があります。', sumAttempts: 0, sumCorrect: 0 };
    }
    var keys = Object.keys(mapObj);
    var sumAttempts = 0;
    var sumCorrect = 0;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var rec = mapObj[k];
      if (!isPlainObject(rec)) return { error: label + '[' + k + '] が不正です。', sumAttempts: 0, sumCorrect: 0 };
      if (!isNonNegativeInt(rec.attempts) || !isNonNegativeInt(rec.correctCount)) {
        return { error: label + '[' + k + '] の回数データが不正です。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.correctCount > rec.attempts) {
        return { error: label + '[' + k + '] の正解数が解答数を超えています。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.lastResult !== null && rec.lastResult !== 'correct' && rec.lastResult !== 'incorrect') {
        return { error: label + '[' + k + '] の最終結果が不正です。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.attempts === 0 && (rec.correctCount > 0 || rec.lastResult !== null)) {
        return { error: label + '[' + k + '] の未解答レコードに矛盾があります。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.attempts > 0 && rec.lastResult === null) {
        return { error: label + '[' + k + '] の解答済みレコードに最終結果がありません。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.lastResult === 'correct' && rec.correctCount === 0) {
        return { error: label + '[' + k + '] の最終結果と正解数が矛盾しています。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (rec.lastResult === 'incorrect' && rec.correctCount === rec.attempts) {
        return { error: label + '[' + k + '] の最終結果と正解数が矛盾しています。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (typeof rec.needsReview !== 'boolean') {
        return { error: label + '[' + k + '] の復習フラグが不正です。', sumAttempts: 0, sumCorrect: 0 };
      }
      if (!isIsoOrNull(rec.lastAnsweredAt)) {
        return { error: label + '[' + k + '] の日時形式が不正です。', sumAttempts: 0, sumCorrect: 0 };
      }
      sumAttempts += rec.attempts;
      sumCorrect += rec.correctCount;
    }
    return { error: null, sumAttempts: sumAttempts, sumCorrect: sumCorrect };
  }

  function validateSingleTableRecord(rec, label, kind, exerciseId, allowLegacyRescue) {
    if (!isPlainObject(rec)) return { error: label + ' が不正です。', record: null, rescued: false };
    if (!isNonNegativeInt(rec.attempts) || !isNonNegativeInt(rec.perfectCount) || rec.perfectCount > rec.attempts) {
      return { error: label + ' の演習回数が不正です。', record: null, rescued: false };
    }
    if (!isNonNegativeInt(rec.bestScore) || !isNonNegativeInt(rec.maxScore) || !isNonNegativeInt(rec.lastScore)) {
      return { error: label + ' のスコア値が不正です。', record: null, rescued: false };
    }
    if (typeof rec.needsReview !== 'boolean') {
      return { error: label + ' の復習フラグが不正です。', record: null, rescued: false };
    }
    if (!isIsoOrNull(rec.lastAnsweredAt)) {
      return { error: label + ' の日時形式が不正です。', record: null, rescued: false };
    }
    if (hasOwn(rec, 'scoringVersion') && !isPositiveInt(rec.scoringVersion)) {
      return { error: label + ' の採点基準バージョン（scoringVersion）が不正です。', record: null, rescued: false };
    }
    if (rec.lastScore > rec.maxScore) {
      return { error: label + ' の最終得点が満点を超えています。', record: null, rescued: false };
    }

    if (hasOwn(rec, 'legacyRecords')) {
      if (!isPlainObject(rec.legacyRecords)) {
        return { error: label + '.legacyRecords の形式が不正です。', record: null, rescued: false };
      }
      var lKeys = Object.keys(rec.legacyRecords);
      for (var li = 0; li < lKeys.length; li++) {
        var lk = lKeys[li];
        var lRec = rec.legacyRecords[lk];
        if (!isPlainObject(lRec) || !isPositiveInt(lRec.scoringVersion)) {
          return { error: label + '.legacyRecords[' + lk + '] の採点基準バージョンが不正です。', record: null, rescued: false };
        }
        var lCheck = validateSingleTableRecord(lRec, label + '.legacyRecords[' + lk + ']', kind, exerciseId, false);
        if (lCheck.error) return lCheck;
      }
    }

    if (rec.bestScore > rec.maxScore) {
      if (allowLegacyRescue && canRescueLegacyQ3Mismatch(kind, exerciseId, rec)) {
        var rescued = normalizeAndRescueTableRecord(kind, exerciseId, rec);
        return { error: null, record: rescued.record, rescued: true };
      }
      return { error: label + ' の最高得点が満点を超えています。', record: null, rescued: false };
    }

    var norm = normalizeAndRescueTableRecord(kind, exerciseId, rec);
    return { error: null, record: norm.record, rescued: false };
  }

  function validateTableRecordMap(mapObj, label, kind, allowLegacyRescue) {
    if (!isPlainObject(mapObj)) {
      return { error: label + ' はオブジェクト形式である必要があります。', normalized: {}, rescuedIds: [] };
    }
    var keys = Object.keys(mapObj);
    var normalized = {};
    var rescuedIds = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var res = validateSingleTableRecord(mapObj[k], label + '[' + k + ']', kind, k, allowLegacyRescue);
      if (res.error) return { error: res.error, normalized: {}, rescuedIds: [] };
      normalized[k] = res.record;
      if (res.rescued) rescuedIds.push(k);
    }
    return { error: null, normalized: normalized, rescuedIds: rescuedIds };
  }

  function validateBackupJson(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, message: 'バックアップファイルが空です。' };
    }
    var parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      return { ok: false, message: 'JSONの構文が正しくありません：' + e.message };
    }

    if (!isPlainObject(parsed)) {
      return { ok: false, message: 'バックアップJSONの最上位はオブジェクトである必要があります。' };
    }
    if (parsed.app !== 'boki3-step') {
      return { ok: false, message: '簿記3級ステップ学習（app: "boki3-step"）のバックアップ形式ではありません。' };
    }
    if (SUPPORTED_BACKUP_VERSIONS.indexOf(parsed.backupVersion) === -1) {
      return { ok: false, message: '未対応または欠落したバックアップバージョンです（backupVersion: ' + String(parsed.backupVersion) + '）。' };
    }
    var bVer = parsed.backupVersion;
    if (!hasOwn(parsed, 'exportedAt') || typeof parsed.exportedAt !== 'string' || !Number.isFinite(Date.parse(parsed.exportedAt))) {
      return { ok: false, message: 'バックアップ日時（exportedAt）が欠落または不正です。' };
    }
    if (bVer === 2) {
      if (!isPlainObject(parsed.tableScoringVersions) || !isPositiveInt(parsed.tableScoringVersions.q2) || !isPositiveInt(parsed.tableScoringVersions.q3)) {
        return { ok: false, message: 'バックアップ形式v2の必須項目（tableScoringVersions）が欠落または不正です。' };
      }
    }

    // learningState の必須項目・厳密検証（形式ごとの必須キー欠落を一切許可しない）
    if (!isPlainObject(parsed.learningState)) {
      return { ok: false, message: '学習履歴データ（learningState）が欠落または不正です。' };
    }
    var src = parsed.learningState;
    var requiredLearningKeys = [
      'version', 'totalAttempts', 'totalCorrect', 'streak', 'bestStreak',
      'records', 'calcRecords', 'flashcardRecords', 'syllabusChecks',
      'lectureRecords', 'q2Records', 'q3Records', 'mockHistory', 'mockDraft'
    ];
    for (var rlk = 0; rlk < requiredLearningKeys.length; rlk++) {
      if (!hasOwn(src, requiredLearningKeys[rlk])) {
        return { ok: false, message: '学習履歴の必須項目（learningState.' + requiredLearningKeys[rlk] + '）が欠落しています。' };
      }
    }
    if (src.version !== SCHEMA_VERSION) {
      return { ok: false, message: '学習履歴スキーマバージョンが未対応です。' };
    }
    if (!isNonNegativeInt(src.totalAttempts) || !isNonNegativeInt(src.totalCorrect) ||
        !isNonNegativeInt(src.streak) || !isNonNegativeInt(src.bestStreak)) {
      return { ok: false, message: '学習集計値（解答数・正解数・連続正解数）が欠落または不正です。' };
    }
    if (src.totalCorrect > src.totalAttempts) {
      return { ok: false, message: '学習集計値に矛盾があります（totalCorrect > totalAttempts）。' };
    }
    if (src.streak > src.bestStreak) {
      return { ok: false, message: '学習集計値に矛盾があります（streak > bestStreak）。' };
    }
    if (src.bestStreak > src.totalCorrect) {
      return { ok: false, message: '学習集計値に矛盾があります（bestStreak > totalCorrect）。' };
    }
    if (!isIsoOrNull(src.updatedAt)) {
      return { ok: false, message: 'learningState.updatedAt の日時形式が不正です。' };
    }

    var recRes = validateAttemptRecordMap(src.records, 'learningState.records');
    if (recRes.error) return { ok: false, message: recRes.error };
    if (recRes.sumAttempts !== src.totalAttempts) {
      return { ok: false, message: '累計解答数（totalAttempts=' + src.totalAttempts + '）と個別仕訳履歴の合計（' + recRes.sumAttempts + '）が矛盾しています。' };
    }
    if (recRes.sumCorrect !== src.totalCorrect) {
      return { ok: false, message: '累計正解数（totalCorrect=' + src.totalCorrect + '）と個別仕訳履歴の合計（' + recRes.sumCorrect + '）が矛盾しています。' };
    }

    var calcRes = validateAttemptRecordMap(src.calcRecords, 'learningState.calcRecords');
    if (calcRes.error) return { ok: false, message: calcRes.error };

    var fcObj = src.flashcardRecords;
    if (!isPlainObject(fcObj)) return { ok: false, message: 'learningState.flashcardRecords の形式が不正です。' };
    var fcKeys = Object.keys(fcObj);
    for (var fi = 0; fi < fcKeys.length; fi++) {
      var fr = fcObj[fcKeys[fi]];
      if (!isPlainObject(fr) || !isNonNegativeInt(fr.reviewedCount) || (fr.confidence !== 'ok' && fr.confidence !== 'again') || !isIsoOrNull(fr.lastReviewedAt)) {
        return { ok: false, message: 'learningState.flashcardRecords[' + fcKeys[fi] + '] が不正です。' };
      }
    }

    var sylObj = src.syllabusChecks;
    if (!isPlainObject(sylObj)) return { ok: false, message: 'learningState.syllabusChecks の形式が不正です。' };
    var sylKeys = Object.keys(sylObj);
    for (var si = 0; si < sylKeys.length; si++) {
      if (sylObj[sylKeys[si]] !== 'ok') {
        return { ok: false, message: 'learningState.syllabusChecks[' + sylKeys[si] + '] が不正です。' };
      }
    }

    var lecObj = src.lectureRecords;
    if (!isPlainObject(lecObj)) return { ok: false, message: 'learningState.lectureRecords の形式が不正です。' };
    var lecKeys = Object.keys(lecObj);
    for (var li = 0; li < lecKeys.length; li++) {
      var lr = lecObj[lecKeys[li]];
      if (!isPlainObject(lr) || !isPlainObject(lr.completedSections) || !isIsoOrNull(lr.completedAt)) {
        return { ok: false, message: 'learningState.lectureRecords[' + lecKeys[li] + '] が不正です。' };
      }
    }

    var q2Res = validateTableRecordMap(src.q2Records, 'learningState.q2Records', 'q2', false);
    if (q2Res.error) return { ok: false, message: q2Res.error };

    // 旧版（backupVersion === 1）の Ver.0.6→Ver.0.6.1 混在Q3のみ厳密条件付きで自動救済。v2では一切許可しない。
    var q3Res = validateTableRecordMap(src.q3Records, 'learningState.q3Records', 'q3', bVer === 1);
    if (q3Res.error) return { ok: false, message: q3Res.error };

    var mockHist = src.mockHistory;
    if (!Array.isArray(mockHist)) {
      return { ok: false, message: 'learningState.mockHistory は配列である必要があります。' };
    }
    for (var mi = 0; mi < mockHist.length; mi++) {
      var mh = mockHist[mi];
      if (!isPlainObject(mh) || typeof mh.mockId !== 'string' || !mh.mockId ||
          !isPlainObject(mh.scores) || !isNonNegativeInt(mh.elapsedSec) ||
          typeof mh.passed !== 'boolean' || (mh.attemptType !== 'first' && mh.attemptType !== 'retry') ||
          !isIsoOrNull(mh.takenAt)) {
        return { ok: false, message: 'learningState.mockHistory[' + mi + '] の形式が不正です。' };
      }
    }

    var mockDraft = src.mockDraft;
    if (mockDraft !== null) {
      if (!isPlainObject(mockDraft) || typeof mockDraft.mockId !== 'string' || !mockDraft.mockId || !isNonNegativeInt(mockDraft.elapsedSec)) {
        return { ok: false, message: 'learningState.mockDraft の形式が不正です。' };
      }
    }

    // readingState の必須項目・厳密検証
    if (!isPlainObject(parsed.readingState)) {
      return { ok: false, message: '読書進捗データ（readingState）が欠落または不正です。' };
    }
    var rSrc = parsed.readingState;
    var requiredReadingKeys = ['version', 'lastPageId', 'lastChapterId', 'pages', 'unitTests'];
    for (var rrk = 0; rrk < requiredReadingKeys.length; rrk++) {
      if (!hasOwn(rSrc, requiredReadingKeys[rrk])) {
        return { ok: false, message: '読書進捗の必須項目（readingState.' + requiredReadingKeys[rrk] + '）が欠落しています。' };
      }
    }
    if (rSrc.version !== 1) {
      return { ok: false, message: '読書進捗スキーマバージョンが未対応です。' };
    }
    if (rSrc.lastPageId !== null && (typeof rSrc.lastPageId !== 'string' || !rSrc.lastPageId)) {
      return { ok: false, message: 'readingState.lastPageId の形式が不正です。' };
    }
    if (typeof rSrc.lastChapterId !== 'string' || !rSrc.lastChapterId) {
      return { ok: false, message: 'readingState.lastChapterId が欠落または不正です。' };
    }
    if (!isIsoOrNull(rSrc.updatedAt)) {
      return { ok: false, message: 'readingState.updatedAt の日時形式が不正です。' };
    }
    if (!isPlainObject(rSrc.pages)) {
      return { ok: false, message: 'readingState.pages はオブジェクト形式である必要があります。' };
    }
    var pKeys = Object.keys(rSrc.pages);
    var readPageCount = 0;
    for (var pi = 0; pi < pKeys.length; pi++) {
      var pr = rSrc.pages[pKeys[pi]];
      if (!isPlainObject(pr) ||
          (pr.selfCheck !== 'unanswered' && pr.selfCheck !== 'remembered' && pr.selfCheck !== 'review') ||
          !isIsoOrNull(pr.readAt) || !isIsoOrNull(pr.checkedAt)) {
        return { ok: false, message: 'readingState.pages[' + pKeys[pi] + '] の形式が不正です。' };
      }
      if (pr.readAt) readPageCount += 1;
    }

    var utObj = rSrc.unitTests;
    if (!isPlainObject(utObj)) {
      return { ok: false, message: 'readingState.unitTests はオブジェクト形式である必要があります。' };
    }
    var utKeys = Object.keys(utObj);
    for (var ui = 0; ui < utKeys.length; ui++) {
      var ur = utObj[utKeys[ui]];
      if (!isPlainObject(ur) || !isNonNegativeInt(ur.attempts) ||
          !isNonNegativeInt(ur.bestRate) || ur.bestRate > 100 ||
          !isNonNegativeInt(ur.lastRate) || ur.lastRate > 100 ||
          ur.lastRate > ur.bestRate || !isIsoOrNull(ur.lastAt)) {
        return { ok: false, message: 'readingState.unitTests[' + utKeys[ui] + '] の形式が不正です。' };
      }
    }

    var mergedLearning = createEmptyState();
    mergedLearning.updatedAt = src.updatedAt || null;
    mergedLearning.totalAttempts = src.totalAttempts;
    mergedLearning.totalCorrect = src.totalCorrect;
    mergedLearning.streak = src.streak;
    mergedLearning.bestStreak = src.bestStreak;
    mergedLearning.records = clonePlain(src.records);
    mergedLearning.calcRecords = clonePlain(src.calcRecords);
    mergedLearning.flashcardRecords = clonePlain(fcObj);
    mergedLearning.syllabusChecks = clonePlain(sylObj);
    mergedLearning.lectureRecords = clonePlain(lecObj);
    mergedLearning.q2Records = clonePlain(q2Res.normalized);
    mergedLearning.q3Records = clonePlain(q3Res.normalized);
    mergedLearning.mockHistory = clonePlain(mockHist);
    mergedLearning.mockDraft = mockDraft ? clonePlain(mockDraft) : null;

    var mergedReading = createEmptyReadingState();
    mergedReading.updatedAt = rSrc.updatedAt || null;
    mergedReading.lastPageId = rSrc.lastPageId;
    mergedReading.lastChapterId = rSrc.lastChapterId;
    mergedReading.pages = clonePlain(rSrc.pages);
    mergedReading.unitTests = clonePlain(utObj);

    return {
      ok: true,
      normalized: {
        learningState: mergedLearning,
        readingState: mergedReading
      },
      summary: {
        backupVersion: bVer,
        rescuedQ3Ids: q3Res.rescuedIds,
        exportedAt: parsed.exportedAt || null,
        totalAttempts: mergedLearning.totalAttempts,
        totalCorrect: mergedLearning.totalCorrect,
        journalCount: Object.keys(mergedLearning.records).length,
        calcCount: Object.keys(mergedLearning.calcRecords).length,
        cardCount: Object.keys(mergedLearning.flashcardRecords).length,
        q2Count: Object.keys(mergedLearning.q2Records).length,
        q3Count: Object.keys(mergedLearning.q3Records).length,
        mockCount: mergedLearning.mockHistory.length,
        readPageCount: readPageCount
      }
    };
  }

  function restoreRawKey(key, rawValue) {
    try {
      if (rawValue === null) global.localStorage.removeItem(key);
      else global.localStorage.setItem(key, rawValue);
    } catch (e) {
      // ロールバック時の例外は握りつぶしてメモリ退避値を維持
    }
  }

  function importBackupJson(rawText) {
    var validation = validateBackupJson(rawText);
    if (!validation.ok) {
      return { ok: false, message: validation.message };
    }

    var prevLearnRaw = null;
    var prevReadRaw = null;
    var prevLearnMem = memoryFallback;
    var prevReadMem = readingFallback;
    try {
      prevLearnRaw = global.localStorage.getItem(STORAGE_KEY);
      prevReadRaw = global.localStorage.getItem(READING_STORAGE_KEY);
    } catch (eSnapshot) {
      return { ok: false, message: '既存データの退避に失敗したため復元を中止しました。' };
    }

    var learnSaved = saveState(validation.normalized.learningState);
    if (!learnSaved) {
      restoreRawKey(STORAGE_KEY, prevLearnRaw);
      restoreRawKey(READING_STORAGE_KEY, prevReadRaw);
      memoryFallback = prevLearnMem;
      readingFallback = prevReadMem;
      return { ok: false, message: '学習履歴の保存に失敗したため、既存データを保持して復元を中止しました。' };
    }

    var readSaved = saveReadingState(validation.normalized.readingState);
    if (!readSaved) {
      restoreRawKey(STORAGE_KEY, prevLearnRaw);
      restoreRawKey(READING_STORAGE_KEY, prevReadRaw);
      memoryFallback = prevLearnMem;
      readingFallback = prevReadMem;
      return { ok: false, message: '読書進捗の保存に失敗したため、学習履歴を含めて復元前の状態へ戻しました。' };
    }

    // 保存後の整合確認（両方とも localStorage から読み戻せること）
    try {
      var verifyLearn = global.localStorage.getItem(STORAGE_KEY);
      var verifyRead = global.localStorage.getItem(READING_STORAGE_KEY);
      if (!verifyLearn || !verifyRead) {
        restoreRawKey(STORAGE_KEY, prevLearnRaw);
        restoreRawKey(READING_STORAGE_KEY, prevReadRaw);
        memoryFallback = prevLearnMem;
        readingFallback = prevReadMem;
        return { ok: false, message: '復元後の保存検証に失敗したため、復元前の状態へ戻しました。' };
      }
    } catch (eVerify) {
      restoreRawKey(STORAGE_KEY, prevLearnRaw);
      restoreRawKey(READING_STORAGE_KEY, prevReadRaw);
      memoryFallback = prevLearnMem;
      readingFallback = prevReadMem;
      return { ok: false, message: '復元後の保存確認に失敗したため、復元前の状態へ戻しました。' };
    }

    return { ok: true, message: '学習データと読書進捗を復元しました。', summary: validation.summary };
  }

  function resetAll() {
    var empty = createEmptyState();
    var emptyRead = createEmptyReadingState();
    memoryFallback = empty;
    readingFallback = emptyRead;
    try {
      global.localStorage.removeItem(STORAGE_KEY);
      global.localStorage.removeItem(READING_STORAGE_KEY);
    } catch (e) {
      // 無視
    }
    return empty;
  }

  app.storage = {
    STORAGE_KEY: STORAGE_KEY,
    READING_STORAGE_KEY: READING_STORAGE_KEY,
    BACKUP_VERSION: BACKUP_VERSION,
    TABLE_SCORING_VERSIONS: TABLE_SCORING_VERSIONS,
    LEGACY_Q3_MAX_SCORES_V1: LEGACY_Q3_MAX_SCORES_V1,
    CURRENT_Q3_MAX_SCORES_V2: CURRENT_Q3_MAX_SCORES_V2,
    MASTERY_THRESHOLD: MASTERY_THRESHOLD,
    loadState: loadState,
    loadReadingState: loadReadingState,
    markPageVisited: markPageVisited,
    markPageRead: markPageRead,
    setPageSelfCheck: setPageSelfCheck,
    recordUnitTest: recordUnitTest,
    getReadingStats: getReadingStats,
    getWeakBlocks: getWeakBlocks,
    getSpacedReviewItems: getSpacedReviewItems,
    exportBackupJson: exportBackupJson,
    validateBackupJson: validateBackupJson,
    importBackupJson: importBackupJson,
    recordAnswer: recordAnswer,
    recordCalcAnswer: recordCalcAnswer,
    recordFlashcard: recordFlashcard,
    toggleSyllabusOk: toggleSyllabusOk,
    markLectureSectionRead: markLectureSectionRead,
    recordTableResult: recordTableResult,
    recordMockResult: recordMockResult,
    saveMockDraft: saveMockDraft,
    clearMockDraft: clearMockDraft,
    getQuestionRecord: getQuestionRecord,
    getQuestionStatus: getQuestionStatus,
    getStats: getStats,
    getCurriculumStats: getCurriculumStats,
    resetAll: resetAll
  };
})(window);

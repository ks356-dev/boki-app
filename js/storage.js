/**
 * 学習データ永続化モジュール（localStorage / Ver.0.5.2）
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
  var SCHEMA_VERSION = 1;
  var MASTERY_THRESHOLD = 2;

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
      if (!parsed || typeof parsed !== 'object' || typeof parsed.records !== 'object') {
        return createEmptyState();
      }
      return {
        version: SCHEMA_VERSION,
        updatedAt: parsed.updatedAt || null,
        totalAttempts: Number(parsed.totalAttempts) || 0,
        totalCorrect: Number(parsed.totalCorrect) || 0,
        streak: Number(parsed.streak) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        records: parsed.records || {},
        calcRecords: (parsed.calcRecords && typeof parsed.calcRecords === 'object') ? parsed.calcRecords : {},
        flashcardRecords: (parsed.flashcardRecords && typeof parsed.flashcardRecords === 'object') ? parsed.flashcardRecords : {},
        syllabusChecks: (parsed.syllabusChecks && typeof parsed.syllabusChecks === 'object') ? parsed.syllabusChecks : {},
        lectureRecords: (parsed.lectureRecords && typeof parsed.lectureRecords === 'object') ? parsed.lectureRecords : {},
        q2Records: (parsed.q2Records && typeof parsed.q2Records === 'object') ? parsed.q2Records : {},
        q3Records: (parsed.q3Records && typeof parsed.q3Records === 'object') ? parsed.q3Records : {},
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
        mockDraft: (parsed.mockDraft && typeof parsed.mockDraft === 'object') ? parsed.mockDraft : null
      };
    } catch (e) {
      return memoryFallback;
    }
  }

  function saveState(state) {
    state.updatedAt = new Date().toISOString();
    memoryFallback = state;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
    var rec = bucket[exerciseId] || {
      attempts: 0,
      perfectCount: 0,
      bestScore: 0,
      maxScore: gradeResult.maxScore,
      lastScore: 0,
      needsReview: false,
      lastAnsweredAt: null
    };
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

  function resetAll() {
    var empty = createEmptyState();
    memoryFallback = empty;
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // 無視
    }
    return empty;
  }

  app.storage = {
    MASTERY_THRESHOLD: MASTERY_THRESHOLD,
    loadState: loadState,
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

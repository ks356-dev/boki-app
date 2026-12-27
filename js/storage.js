/**
 * 学習データ永続化モジュール（localStorage / Ver.0.4）
 * ---------------------------------------------------------
 * ・既存の保存キー（boki3_step_learning_v1）および records 形式を完全維持。
 * ・Ver.0.4 で計算問題（calcRecords）、暗記カード（flashcardRecords）、
 *   公式62項目チェック（syllabusChecks）を後方互換で追加します。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var STORAGE_KEY = 'boki3_step_learning_v1';
  var SCHEMA_VERSION = 1;
  var MASTERY_THRESHOLD = 2; // 2回以上正解かつ直近正解で「定着済み」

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
      syllabusChecks: {}
    };
  }

  var memoryFallback = createEmptyState();

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createEmptyState();
      }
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
        syllabusChecks: (parsed.syllabusChecks && typeof parsed.syllabusChecks === 'object') ? parsed.syllabusChecks : {}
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
    if (!rec || !rec.attempts || rec.attempts <= 0) {
      return 'unanswered';
    }
    if (rec.needsReview) {
      return 'review';
    }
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
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
    } else {
      existing.lastResult = 'incorrect';
      existing.needsReview = true;
      state.streak = 0;
    }

    existing.lastAnsweredAt = new Date().toISOString();
    state.totalAttempts += 1;
    state.records[questionId] = existing;
    saveState(state);
    return {
      state: state,
      record: existing,
      status: getQuestionStatus(existing)
    };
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
    return {
      record: existing,
      status: getQuestionStatus(existing)
    };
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
        categoryMap[q.category] = {
          name: q.category,
          total: 0,
          mastered: 0,
          checking: 0,
          review: 0,
          questions: []
        };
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
    for (var c = 0; c < categoryOrder.length; c++) {
      categories.push(categoryMap[categoryOrder[c]]);
    }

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
      syllabusChecks: state.syllabusChecks
    };
  }

  function getCurriculumStats(syllabus, questions, calculations, flashcards) {
    var state = loadState();
    var blocks = syllabus ? syllabus.blocks : [];
    var items = syllabus ? syllabus.items : [];
    var calcs = calculations || [];
    var cards = flashcards || [];

    var syllabusOkCount = 0;
    for (var s = 0; s < items.length; s++) {
      if (state.syllabusChecks[items[s].id] === 'ok') {
        syllabusOkCount += 1;
      }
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
        cardsOk: bCardsOk
      });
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
    getQuestionRecord: getQuestionRecord,
    getQuestionStatus: getQuestionStatus,
    getStats: getStats,
    getCurriculumStats: getCurriculumStats,
    resetAll: resetAll
  };
})(window);

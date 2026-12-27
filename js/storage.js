/**
 * 学習データ永続化モジュール（localStorage）
 * ---------------------------------------------------------
 * スキーマバージョン管理付き。localStorage が利用できない環境でも
 * メモリ上へフォールバックして安全に動作します。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var STORAGE_KEY = 'boki3_step_learning_v1';
  var SCHEMA_VERSION = 1;

  function createEmptyState() {
    return {
      version: SCHEMA_VERSION,
      updatedAt: null,
      totalAttempts: 0,
      totalCorrect: 0,
      streak: 0,
      bestStreak: 0,
      records: {}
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
        records: parsed.records || {}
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
    return state;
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
    var reviewQuestions = [];
    var unansweredQuestions = [];
    var categoryMap = {};
    var categoryOrder = [];

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var rec = state.records[q.id];

      if (!categoryMap[q.category]) {
        categoryMap[q.category] = { name: q.category, total: 0, mastered: 0, review: 0 };
        categoryOrder.push(q.category);
      }
      categoryMap[q.category].total += 1;

      if (rec && rec.attempts > 0) {
        answeredCount += 1;
        if (rec.needsReview) {
          reviewQuestions.push(q);
          categoryMap[q.category].review += 1;
        } else if (rec.lastResult === 'correct') {
          masteredCount += 1;
          categoryMap[q.category].mastered += 1;
        }
      } else {
        unansweredQuestions.push(q);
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
      totalQuestions: totalQuestions,
      answeredCount: answeredCount,
      masteredCount: masteredCount,
      reviewCount: reviewQuestions.length,
      reviewQuestions: reviewQuestions,
      unansweredQuestions: unansweredQuestions,
      totalAttempts: state.totalAttempts,
      totalCorrect: state.totalCorrect,
      accuracyRate: accuracyRate,
      progressRate: progressRate,
      streak: state.streak,
      bestStreak: state.bestStreak,
      categories: categories,
      records: state.records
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
    loadState: loadState,
    recordAnswer: recordAnswer,
    getQuestionRecord: getQuestionRecord,
    getStats: getStats,
    resetAll: resetAll
  };
})(window);

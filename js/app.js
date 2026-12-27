/**
 * 簿記3級 ステップ学習 - アプリケーション制御 (Ver.0.5.2)
 * ---------------------------------------------------------
 * ・16単元（段階講義16・公式62項目チェック）
 * ・暗記188枚 / 通常仕訳240問 / 計算76問 / 第2問40問 / 第3問10問
 * ・未見模試5回（独立バンク：Q1 75問・Q2 10問・Q3 5問を通常プールから完全隔離）
 * ・答案・解説・正答ヒントになるメタ情報は提出前完全非表示
 */
(function (global) {
  'use strict';

  var app = global.BokiApp;
  var syllabus = app.syllabus;
  var questions = app.questions || [];
  var accounts = app.accounts;
  var flashcards = app.flashcards || [];
  var calculations = app.calculations || [];
  var lectures = app.lectures || { list: [], getByBlock: function () { return null; } };
  var q2List = app.q2 || [];
  var q3List = app.q3 || [];
  var mocksList = app.mocks || [];
  var storage = app.storage;
  var grading = app.grading;
  var pwa = app.pwa;

  var appShellEl = document.querySelector('.app-shell');

  // ===== アプリ状態 =====
  var uiState = {
    view: 'home',              // 'home'|'blocks'|'block-detail'|'lecture'|'list'|'review'|'quiz'|'calc'|'flashcard'|'table-quiz'|'mock'|'summary'
    blockFilter: 'all',
    activeBlockId: 'K01',
    blockReturnView: 'blocks',
    listTab: 'journal',        // 'journal' | 'q2' | 'q3' | 'mock'
    listFilter: 'all',
    listBlock: 'all',
    quiz: null,
    calcSession: null,
    fcSession: null,
    lectureSession: null,      // { lecture, stepIndex, revealedChecks: {}, returnView }
    tableSession: null,        // { kind:'q2'|'q3', queue, currentIndex, values:{}, submitted, lastGrade, returnView }
    mockSession: null,         // { mock, section:'q1'|'q2'|'q3', q1Index, q1Entries:{}, tableValues:{}, elapsedSec, submitted, lastGrade, historyEntry }
    summary: null,
    picker: {
      open: false,
      context: 'quiz',         // 'quiz' | 'mock'
      side: null,
      rowIndex: 0,
      tab: 'choices',
      query: ''
    },
    settingsOpen: false,
    confirmReset: false,
    pwaTipDismissed: false
  };

  var mockTimerId = null;

  var els = {
    headerTitle: document.getElementById('header-title'),
    headerSubtitle: document.getElementById('header-subtitle'),
    headerBackBtn: document.getElementById('header-back-btn'),
    openSettingsBtn: document.getElementById('open-settings-btn'),
    offlineBanner: document.getElementById('offline-banner'),
    main: document.getElementById('app-main'),
    quizFooter: document.getElementById('quiz-footer'),
    bottomNav: document.getElementById('bottom-nav'),
    navItems: document.querySelectorAll('.nav-item'),
    navReviewBadge: document.getElementById('nav-review-badge'),
    accountBackdrop: document.getElementById('account-sheet-backdrop'),
    accountTitle: document.getElementById('account-sheet-title'),
    accountSubtitle: document.getElementById('account-sheet-subtitle'),
    closeAccountBtn: document.getElementById('close-account-sheet-btn'),
    sheetTabs: document.querySelectorAll('.sheet-tab'),
    sheetSearchWrap: document.getElementById('sheet-search-wrap'),
    accountSearchInput: document.getElementById('account-search-input'),
    accountSheetBody: document.getElementById('account-sheet-body'),
    settingsBackdrop: document.getElementById('settings-sheet-backdrop'),
    closeSettingsBtn: document.getElementById('close-settings-sheet-btn'),
    settingsSheetBody: document.getElementById('settings-sheet-body'),
    toast: document.getElementById('toast')
  };

  var toastTimer = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.add('hidden'); }, 2400);
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getQuestionNumber(questionId) {
    for (var i = 0; i < questions.length; i++) {
      if (questions[i].id === questionId) return i + 1;
    }
    return 1;
  }

  function renderDifficultyStars(level) {
    var count = Math.max(1, Math.min(3, Number(level) || 1));
    var stars = '';
    for (var i = 0; i < 3; i++) stars += i < count ? '★' : '☆';
    return stars;
  }

  function createEmptyEntry() {
    return { debit: [{ account: '', amount: '' }], credit: [{ account: '', amount: '' }] };
  }

  function formatTimer(seconds) {
    var s = Math.max(0, Math.floor(seconds));
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function stopMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  function startMockTimer() {
    stopMockTimer();
    mockTimerId = setInterval(function () {
      if (!uiState.mockSession || uiState.mockSession.submitted || uiState.view !== 'mock') {
        stopMockTimer();
        return;
      }
      var limitSec = (Number(uiState.mockSession.mock.durationMinutes) || 60) * 60;
      uiState.mockSession.elapsedSec += 1;
      var rem = Math.max(0, limitSec - uiState.mockSession.elapsedSec);
      var clockEl = document.getElementById('mock-timer-clock');
      if (clockEl) {
        clockEl.textContent = '残り ' + formatTimer(rem);
        clockEl.classList.toggle('is-low', rem <= 300);
      }
      if (rem <= 0) {
        stopMockTimer();
        showToast('制限時間（60分）に達したため自動採点します');
        handleSubmitMock();
      }
    }, 1000);
  }

  function findBlockSummary(curStats, blockId) {
    for (var i = 0; i < curStats.blockSummaries.length; i++) {
      if (curStats.blockSummaries[i].block.id === blockId) return curStats.blockSummaries[i];
    }
    return null;
  }

  function getCurriculum() {
    return storage.getCurriculumStats(syllabus, questions, calculations, flashcards, q2List, q3List, mocksList);
  }

  // ===== セッション開始 =====
  function clearActiveSessions() {
    stopMockTimer();
    uiState.quiz = null;
    uiState.calcSession = null;
    uiState.fcSession = null;
    uiState.lectureSession = null;
    uiState.tableSession = null;
    uiState.mockSession = null;
  }

  function startQuizSession(questionList, modeLabel, returnView) {
    if (!questionList || questionList.length === 0) { showToast('対象の仕訳問題がありません'); return; }
    clearActiveSessions();
    uiState.quiz = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      queue: questionList.slice(),
      currentIndex: 0,
      entry: createEmptyEntry(),
      hintOpen: false,
      validationError: '',
      submitted: false,
      lastGrade: null,
      lastUserEntry: null,
      lastRecordInfo: null,
      results: []
    };
    uiState.view = 'quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startCalcSession(calcList, modeLabel, returnView) {
    if (!calcList || calcList.length === 0) { showToast('対象の計算問題がありません'); return; }
    clearActiveSessions();
    uiState.calcSession = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      queue: calcList.slice(),
      currentIndex: 0,
      inputValue: '',
      hintOpen: false,
      validationError: '',
      submitted: false,
      lastGrade: null,
      lastRecordInfo: null,
      results: []
    };
    uiState.view = 'calc';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startFlashcardSession(cardList, modeLabel, returnView) {
    if (!cardList || cardList.length === 0) { showToast('対象の暗記カードがありません'); return; }
    clearActiveSessions();
    uiState.fcSession = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      queue: cardList.slice(),
      currentIndex: 0,
      revealed: false,
      results: []
    };
    uiState.view = 'flashcard';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startLectureSession(blockId, returnView) {
    var lec = lectures.getByBlock(blockId);
    if (!lec) { showToast('この単元の講義が見つかりません'); return; }
    clearActiveSessions();
    uiState.lectureSession = {
      lecture: lec,
      stepIndex: 0, // 0..sections.length-1 は概念セクション、sections.length は確認チェックまとめ
      revealedChecks: {},
      returnView: returnView || 'block-detail'
    };
    if (lec.sections && lec.sections.length > 0) {
      storage.markLectureSectionRead(lec.id, lec.sections[0].id, lec.sections.length);
    }
    uiState.view = 'lecture';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startTableSession(kind, list, modeLabel, returnView) {
    if (!list || list.length === 0) { showToast('対象の問題がありません'); return; }
    clearActiveSessions();
    uiState.tableSession = {
      kind: kind,
      modeLabel: modeLabel,
      returnView: returnView || 'list',
      queue: list.slice(),
      currentIndex: 0,
      values: {}, // キーは exercise.id + ':' + cellId
      submitted: false,
      lastGrade: null,
      results: []
    };
    uiState.view = 'table-quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startMockSession(mockId, resumeDraft) {
    var mock = null;
    for (var i = 0; i < mocksList.length; i++) {
      if (mocksList[i].id === mockId) { mock = mocksList[i]; break; }
    }
    if (!mock) { showToast('模試が見つかりません'); return; }
    clearActiveSessions();

    var q1Entries = {};
    for (var j = 0; j < mock.q1.length; j++) {
      q1Entries[mock.q1[j].id] = createEmptyEntry();
    }

    var session = {
      mock: mock,
      section: 'q1',
      q1Index: 0,
      q1Entries: q1Entries,
      tableValues: {},
      elapsedSec: 0,
      submitted: false,
      lastGrade: null,
      historyEntry: null
    };

    if (resumeDraft) {
      var st = storage.loadState();
      if (st.mockDraft && st.mockDraft.mockId === mockId) {
        session.section = st.mockDraft.section || 'q1';
        session.q1Index = Number(st.mockDraft.q1Index) || 0;
        session.q1Entries = st.mockDraft.q1Entries || q1Entries;
        session.tableValues = st.mockDraft.tableValues || {};
        session.elapsedSec = Number(st.mockDraft.elapsedSec) || 0;
      }
    }

    uiState.mockSession = session;
    uiState.view = 'mock';
    render();
    startMockTimer();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function currentQuestion() {
    return uiState.quiz ? (uiState.quiz.queue[uiState.quiz.currentIndex] || null) : null;
  }
  function currentCalc() {
    return uiState.calcSession ? (uiState.calcSession.queue[uiState.calcSession.currentIndex] || null) : null;
  }
  function currentCard() {
    return uiState.fcSession ? (uiState.fcSession.queue[uiState.fcSession.currentIndex] || null) : null;
  }
  function currentTableExercise() {
    return uiState.tableSession ? (uiState.tableSession.queue[uiState.tableSession.currentIndex] || null) : null;
  }
  function currentMockQ1() {
    return uiState.mockSession ? (uiState.mockSession.mock.q1[uiState.mockSession.q1Index] || null) : null;
  }

  // ===== ヘッダー・ナビ更新 =====
  function updateChrome() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var totalReview = stats.reviewCount + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length;

    if (totalReview > 0) {
      els.navReviewBadge.textContent = String(totalReview);
      els.navReviewBadge.classList.remove('hidden');
    } else {
      els.navReviewBadge.classList.add('hidden');
    }

    var isWide = uiState.view === 'table-quiz' || uiState.view === 'mock';
    if (appShellEl) appShellEl.classList.toggle('is-wide-view', isWide);

    var activeTab = (uiState.view === 'block-detail' || uiState.view === 'lecture') ? 'blocks' : uiState.view;
    for (var i = 0; i < els.navItems.length; i++) {
      els.navItems[i].classList.toggle('active', els.navItems[i].getAttribute('data-nav') === activeTab);
    }

    var isSessionView = uiState.view === 'quiz' || uiState.view === 'calc' || uiState.view === 'flashcard' ||
      uiState.view === 'lecture' || uiState.view === 'table-quiz' || uiState.view === 'mock';

    if (isSessionView) {
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.add('hidden');
      els.quizFooter.classList.remove('hidden');
      els.main.classList.add('has-quiz-footer');

      if (uiState.view === 'lecture' && uiState.lectureSession) {
        var lec = uiState.lectureSession.lecture;
        var totalSteps = lec.sections.length + (lec.checks && lec.checks.length > 0 ? 1 : 0);
        els.headerTitle.textContent = lec.title;
        els.headerSubtitle.textContent = 'ステップ ' + (uiState.lectureSession.stepIndex + 1) + ' / ' + totalSteps;
      } else if (uiState.view === 'table-quiz' && uiState.tableSession) {
        var ts = uiState.tableSession;
        els.headerTitle.textContent = ts.modeLabel;
        els.headerSubtitle.textContent = '問題 ' + (ts.currentIndex + 1) + ' / ' + ts.queue.length;
      } else if (uiState.view === 'mock' && uiState.mockSession) {
        els.headerTitle.textContent = uiState.mockSession.mock.title;
        els.headerSubtitle.textContent = uiState.mockSession.submitted ? '採点結果・解説' : '60分・100点満点（45/20/35）';
      } else {
        var sess = uiState.quiz || uiState.calcSession || uiState.fcSession;
        var unitWord = uiState.view === 'flashcard' ? 'カード ' : '問題 ';
        els.headerTitle.textContent = sess ? sess.modeLabel : '演習';
        els.headerSubtitle.textContent = sess ? (unitWord + (sess.currentIndex + 1) + ' / ' + sess.queue.length) : '';
      }
    } else if (uiState.view === 'block-detail') {
      var blk = syllabus.getBlock(uiState.activeBlockId);
      els.headerTitle.textContent = blk ? (blk.id + ' ' + blk.title) : '単元詳細';
      els.headerSubtitle.textContent = blk ? ('優先' + blk.priority + ' / 予定 ' + blk.plannedHours + 'h') : '';
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.remove('hidden');
      els.quizFooter.classList.add('hidden');
      els.main.classList.remove('has-quiz-footer');
    } else if (uiState.view === 'summary') {
      els.headerTitle.textContent = '学習結果';
      els.headerSubtitle.textContent = uiState.summary ? uiState.summary.modeLabel : '完了';
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.remove('hidden');
      els.quizFooter.classList.add('hidden');
      els.main.classList.remove('has-quiz-footer');
    } else {
      els.headerBackBtn.classList.add('hidden');
      els.bottomNav.classList.remove('hidden');
      els.quizFooter.classList.add('hidden');
      els.main.classList.remove('has-quiz-footer');

      if (uiState.view === 'home') {
        els.headerTitle.textContent = '簿記3級 ステップ学習';
        els.headerSubtitle.textContent = '仕訳' + questions.length + '・計算' + calculations.length + '・Q2/Q3・模試' + mocksList.length;
      } else if (uiState.view === 'blocks') {
        els.headerTitle.textContent = '16学習ブロック・基礎講義';
        els.headerSubtitle.textContent = '公式62項目 自力OK：' + cur.syllabusOkCount + ' / ' + cur.syllabusTotal;
      } else if (uiState.view === 'list') {
        els.headerTitle.textContent = '演習問題・未見模試';
        els.headerSubtitle.textContent = '通常プールと未見模試を分離管理';
      } else if (uiState.view === 'review') {
        els.headerTitle.textContent = '間違えた問題の復習';
        els.headerSubtitle.textContent = totalReview > 0 ? ('要復習 ' + totalReview + ' 問') : 'すべての問題をクリアしています';
      }
    }
  }

  // ===== ホーム画面 =====
  function renderHome() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var totalQ = stats.totalQuestions;
    var randomCount = Math.min(10, totalQ);
    var totalReview = stats.reviewCount + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length;

    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var dashOffset = circumference * (1 - stats.progressRate / 100);

    var headline = '16単元の基礎講義・仕訳・模試で合格へ！';
    if (stats.masteredCount === totalQ && totalQ > 0) {
      headline = '通常仕訳 全' + totalQ + '問の定着を達成！';
    } else if (totalReview > 0) {
      headline = '間違えた ' + totalReview + ' 問を復習しましょう';
    } else if (stats.answeredCount > 0) {
      headline = '未回答仕訳あと ' + stats.unansweredQuestions.length + ' 問！コツコツ進めよう';
    }

    var primaryActionTitle = '通常仕訳 全' + totalQ + '問にチャレンジ';
    var primaryActionDesc = '第1問から順番に仕訳演習（模試75問は別バンク隔離）';
    var primaryActionType = 'start-all';
    if (stats.unansweredQuestions.length > 0 && stats.answeredCount > 0) {
      primaryActionTitle = '未回答の仕訳から再開（残り' + stats.unansweredQuestions.length + '問）';
      primaryActionDesc = 'まだ解いていない通常仕訳から続けて学習します';
      primaryActionType = 'start-unanswered';
    } else if (stats.checkingCount > 0 && stats.unansweredQuestions.length === 0) {
      primaryActionTitle = '1回正解の仕訳を再確認（' + stats.checkingCount + '問）';
      primaryActionDesc = '2回以上正解すると「定着済み」になります';
      primaryActionType = 'start-checking';
    }

    var accuracyDisplay = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';

    var reviewBtnHtml = totalReview > 0
      ? '<button type="button" class="action-card-btn action-card-btn--review" data-action="go-review">' +
          '<span class="action-card-icon" aria-hidden="true">↺</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">間違えた問題を復習 <span class="pill-count">' + totalReview + '問</span></span>' +
            '<span class="action-card-desc">仕訳・計算・第2問・第3問の要復習を確認</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>'
      : '';

    var blocksHtml = '';
    for (var i = 0; i < cur.blockSummaries.length; i++) {
      var bs = cur.blockSummaries[i];
      var qTotal = bs.questions.length;
      var masteredPct = qTotal > 0 ? Math.round((bs.qMastered / qTotal) * 100) : Math.round((bs.syllabusOk / Math.max(1, bs.syllabusItems.length)) * 100);
      var checkingPct = qTotal > 0 ? Math.round((bs.qChecking / qTotal) * 100) : 0;
      var metaText = qTotal > 0
        ? ('仕訳 ' + bs.qMastered + '/' + qTotal + (bs.q2List.length ? '・Q2 ' + bs.q2List.length : '') + ' ›')
        : ('講義・範囲 ' + bs.syllabusOk + '/' + bs.syllabusItems.length + ' ›');

      blocksHtml +=
        '<button type="button" class="category-action-btn" data-open-block="' + escapeHtml(bs.block.id) + '" data-block-source="home">' +
          '<div class="category-row-top">' +
            '<span class="category-name"><span class="block-id-badge">' + escapeHtml(bs.block.id) + '</span> ' + escapeHtml(bs.block.title) + '</span>' +
            '<span class="category-meta tabular-nums">' + escapeHtml(metaText) + '</span>' +
          '</div>' +
          '<div class="bar-track">' +
            '<div class="bar-fill bar-fill--success" style="width: ' + masteredPct + '%"></div>' +
            '<div class="bar-fill bar-fill--checking" style="width: ' + checkingPct + '%"></div>' +
          '</div>' +
        '</button>';
    }

    els.main.innerHTML =
      '<section class="card hero-card" aria-label="学習進捗サマリー">' +
        '<div class="hero-top">' +
          '<div class="progress-ring-wrap">' +
            '<svg class="progress-ring-svg" viewBox="0 0 92 92" aria-hidden="true">' +
              '<circle class="progress-ring-bg" cx="46" cy="46" r="' + radius + '"></circle>' +
              '<circle class="progress-ring-fill" cx="46" cy="46" r="' + radius + '" stroke-dasharray="' + circumference.toFixed(1) + '" stroke-dashoffset="' + dashOffset.toFixed(1) + '"></circle>' +
            '</svg>' +
            '<div class="progress-ring-center">' +
              '<span class="progress-ring-value tabular-nums">' + stats.progressRate + '%</span>' +
              '<span class="progress-ring-label">仕訳定着</span>' +
            '</div>' +
          '</div>' +
          '<div class="hero-info">' +
            '<div class="hero-greeting">Ver.0.5.2（通常仕訳 ' + totalQ + '問）</div>' +
            '<h2 class="hero-headline">' + escapeHtml(headline) + '</h2>' +
            '<p class="hero-mastery-note">※ 2回以上正解で「定着」（1回正解は確認中）</p>' +
          '</div>' +
        '</div>' +
        '<div class="hero-stats-grid">' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + escapeHtml(accuracyDisplay) + '</div>' +
            '<div class="hero-stat-label">累計正答率</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.masteredCount + ' / ' + totalQ + '</div>' +
            '<div class="hero-stat-label">仕訳定着（2回+）</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.checkingCount + '問</div>' +
            '<div class="hero-stat-label">1回正解（確認中）</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + totalReview + '問</div>' +
            '<div class="hero-stat-label">要復習合計</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-sub-strip">' +
          '<span class="hero-mini-pill tabular-nums">講義 ' + lectures.list.length + '</span>' +
          '<span class="hero-mini-pill tabular-nums">62項目OK ' + cur.syllabusOkCount + '/' + cur.syllabusTotal + '</span>' +
          '<span class="hero-mini-pill tabular-nums">暗記 ' + cur.fcOkCount + '/' + cur.fcTotal + '</span>' +
          '<span class="hero-mini-pill tabular-nums">計算 ' + cur.calcMastered + '/' + cur.calcTotal + '</span>' +
          '<span class="hero-mini-pill tabular-nums">Q2 ' + cur.q2Solved + '/' + cur.q2Total + '</span>' +
          '<span class="hero-mini-pill tabular-nums">Q3 ' + cur.q3Solved + '/' + cur.q3Total + '</span>' +
          '<span class="hero-mini-pill tabular-nums">模試 ' + cur.mockAttemptedUnique + '/' + cur.mockTotal + '</span>' +
        '</div>' +
      '</section>' +

      '<section class="action-stack" aria-label="学習メニュー">' +
        '<button type="button" class="action-card-btn action-card-btn--primary" data-action="' + primaryActionType + '">' +
          '<span class="action-card-icon" aria-hidden="true">▶</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">' + escapeHtml(primaryActionTitle) + '</span>' +
            '<span class="action-card-desc">' + escapeHtml(primaryActionDesc) + '</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>' +

        reviewBtnHtml +

        '<button type="button" class="action-card-btn" data-action="start-random">' +
          '<span class="action-card-icon" aria-hidden="true">🔀</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">ランダム仕訳（' + randomCount + '問）</span>' +
            '<span class="action-card-desc">通常プール' + totalQ + '問からランダム出題（模試問は除外）</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>' +

        '<div class="mini-action-grid">' +
          '<button type="button" class="mini-action-card" data-action="start-all-flashcards">' +
            '<div class="mini-action-top"><span class="mini-action-title">暗記カード</span><span class="tag tag--blue tabular-nums">' + cur.fcTotal + '枚</span></div>' +
            '<span class="mini-action-desc">用語・5分類（済 ' + cur.fcOkCount + '枚）</span>' +
          '</button>' +
          '<button type="button" class="mini-action-card" data-action="start-all-calcs">' +
            '<div class="mini-action-top"><span class="mini-action-title">計算ドリル</span><span class="tag tag--blue tabular-nums">' + cur.calcTotal + '問</span></div>' +
            '<span class="mini-action-desc">数値自動採点（定着 ' + cur.calcMastered + '問）</span>' +
          '</button>' +
          '<button type="button" class="mini-action-card" data-open-list-tab="q2">' +
            '<div class="mini-action-top"><span class="mini-action-title">第2問・第3問</span><span class="tag tag--blue tabular-nums">' + cur.q2Total + '+' + cur.q3Total + '</span></div>' +
            '<span class="mini-action-desc">帳簿・台帳・精算表・B/S・P/L</span>' +
          '</button>' +
          '<button type="button" class="mini-action-card" data-open-list-tab="mock">' +
            '<div class="mini-action-top"><span class="mini-action-title">未見模試</span><span class="tag tag--warning tabular-nums">' + cur.mockTotal + '回</span></div>' +
            '<span class="mini-action-desc">60分・100点（独立バンク）</span>' +
          '</button>' +
        '</div>' +
      '</section>' +

      '<section class="card" aria-label="16学習ブロック">' +
        '<div class="section-header">' +
          '<h3 class="section-title">16学習ブロック（講義・暗記・演習）</h3>' +
          '<span class="tag tag--blue tabular-nums">累計 ' + stats.totalAttempts + ' 回</span>' +
        '</div>' +
        '<div class="category-list">' + blocksHtml + '</div>' +
      '</section>' +
      buildPwaTipCardHtml();
  }

  function buildPwaTipCardHtml() {
    if (!pwa || uiState.pwaTipDismissed) return '';
    var info = pwa.getInfo();
    if (info.standalone) return '';
    var actionBtnHtml = info.canInstallPrompt
      ? '<button type="button" class="btn btn-primary btn-sm" data-action="install-pwa">追加</button>'
      : '<button type="button" class="btn btn-secondary btn-sm" data-action="open-pwa-guide">手順</button>';
    return (
      '<section class="pwa-tip-card">' +
        '<div class="pwa-tip-icon"><img src="./icons/icon-192.png" alt="アイコン" width="38" height="38"></div>' +
        '<div class="pwa-tip-body">' +
          '<p class="pwa-tip-title">ホーム画面に追加してオフライン学習</p>' +
          '<p class="pwa-tip-desc">全16講義・240仕訳・76計算・Q2/Q3・模試5回をオフライン対応</p>' +
        '</div>' +
        '<div class="pwa-tip-actions">' + actionBtnHtml +
          '<button type="button" class="icon-btn" data-action="dismiss-pwa-tip" aria-label="閉じる" style="width:32px;height:32px;">✕</button>' +
        '</div>' +
      '</section>'
    );
  }

  // ===== 16学習ブロック一覧 =====
  function renderBlocks() {
    var cur = getCurriculum();
    var st = storage.loadState();
    var filters = [
      { key: 'all', label: 'すべて (16)' },
      { key: 'A', label: '優先A (14)' },
      { key: 'B', label: '優先B (2)' }
    ];
    var filterHtml = '';
    for (var f = 0; f < filters.length; f++) {
      filterHtml += '<button type="button" class="chip-btn' + (uiState.blockFilter === filters[f].key ? ' active' : '') + '" data-block-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var cardsHtml = '';
    for (var i = 0; i < cur.blockSummaries.length; i++) {
      var bs = cur.blockSummaries[i];
      if (uiState.blockFilter !== 'all' && bs.block.priority !== uiState.blockFilter) continue;
      var prioCls = bs.block.priority === 'A' ? 'block-priority-a' : 'block-priority-b';
      var lec = lectures.getByBlock(bs.block.id);
      var lecRec = lec ? st.lectureRecords[lec.id] : null;
      var lecDone = lecRec && lec && Object.keys(lecRec.completedSections || {}).length >= lec.sections.length;
      var qTotal = bs.questions.length;
      var masteredPct = qTotal > 0 ? Math.round((bs.qMastered / qTotal) * 100) : Math.round((bs.syllabusOk / Math.max(1, bs.syllabusItems.length)) * 100);
      var checkingPct = qTotal > 0 ? Math.round((bs.qChecking / qTotal) * 100) : 0;

      cardsHtml +=
        '<button type="button" class="block-card-btn" data-open-block="' + escapeHtml(bs.block.id) + '" data-block-source="blocks">' +
          '<div class="block-card-head">' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<span class="block-id-badge">' + escapeHtml(bs.block.id) + '</span>' +
              '<span class="tag ' + prioCls + '">優先' + escapeHtml(bs.block.priority) + '</span>' +
              (lecDone ? '<span class="tag tag--success">講義済</span>' : (lec ? '<span class="tag tag--blue">講義' + lec.sections.length + '章</span>' : '')) +
            '</div>' +
            '<span class="category-meta">開く ›</span>' +
          '</div>' +
          '<h3 class="block-card-title">' + escapeHtml(bs.block.title) + '</h3>' +
          '<div class="block-card-counts tabular-nums">' +
            '<span>範囲 ' + bs.syllabusOk + '/' + bs.syllabusItems.length + '</span>' +
            '<span>・暗記 ' + bs.cardsOk + '/' + bs.flashcards.length + '</span>' +
            (qTotal > 0 ? '<span>・仕訳 ' + bs.qMastered + '/' + qTotal + '</span>' : '') +
            (bs.calculations.length > 0 ? '<span>・計算 ' + bs.calcMastered + '/' + bs.calculations.length + '</span>' : '') +
            (bs.q2List.length > 0 ? '<span>・Q2 ' + bs.q2List.length + '問</span>' : '') +
            (bs.q3List.length > 0 ? '<span>・Q3 ' + bs.q3List.length + '問</span>' : '') +
          '</div>' +
          '<div class="bar-track">' +
            '<div class="bar-fill bar-fill--success" style="width: ' + masteredPct + '%"></div>' +
            '<div class="bar-fill bar-fill--checking" style="width: ' + checkingPct + '%"></div>' +
          '</div>' +
        '</button>';
    }

    els.main.innerHTML =
      '<section class="card">' +
        '<div class="section-header">' +
          '<h2 class="section-title">公式出題範囲62項目の網羅状況</h2>' +
          '<span class="tag tag--success tabular-nums">' + cur.syllabusOkCount + ' / ' + cur.syllabusTotal + ' 自力OK（' + cur.syllabusRate + '%）</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill bar-fill--success" style="width: ' + cur.syllabusRate + '%"></div></div>' +
      '</section>' +
      '<div class="filter-chips">' + filterHtml + '</div>' +
      '<div class="question-list">' + cardsHtml + '</div>';
  }

  // ===== 単元詳細（講義ランチャー＋各演習＋62項目チェック） =====
  function renderBlockDetail() {
    var cur = getCurriculum();
    var bs = findBlockSummary(cur, uiState.activeBlockId);
    if (!bs) { uiState.view = 'blocks'; render(); return; }
    var state = storage.loadState();
    var blk = bs.block;
    var lec = lectures.getByBlock(blk.id);
    var lecRec = lec ? state.lectureRecords[lec.id] : null;
    var readCnt = lecRec ? Object.keys(lecRec.completedSections || {}).length : 0;

    var kwHtml = '';
    for (var k = 0; k < blk.keywords.length; k++) kwHtml += '<span class="tag tag--blue">' + escapeHtml(blk.keywords[k]) + '</span>';

    var launchHtml = '';
    if (lec) {
      launchHtml +=
        '<button type="button" class="action-card-btn action-card-btn--primary" data-start-lecture="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">📖</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">基礎講義を段階学習（全' + lec.sections.length + '概念）</span>' +
            '<span class="action-card-desc">1概念1画面で理解＋確認チェック（読了 ' + readCnt + '/' + lec.sections.length + '）</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.flashcards.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-fc="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">🃏</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">暗記カード（' + bs.flashcards.length + '枚）</span>' +
            '<span class="action-card-desc">わかった済み ' + bs.cardsOk + ' / ' + bs.flashcards.length + '枚</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.questions.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-quiz="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">✎</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">通常仕訳演習（' + bs.questions.length + '問）</span>' +
            '<span class="action-card-desc">定着 ' + bs.qMastered + ' / 確認中 ' + bs.qChecking + ' / 要復習 ' + bs.qReview + '</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.calculations.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-calc="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">🧮</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">計算ドリル（' + bs.calculations.length + '問）</span>' +
            '<span class="action-card-desc">定着 ' + bs.calcMastered + ' / ' + bs.calculations.length + '問</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.q2List.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-q2="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">📋</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">第2問 演習（' + bs.q2List.length + '問）</span>' +
            '<span class="action-card-desc">帳簿・伝票・勘定記入・台帳のセル採点演習</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.q3List.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-q3="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">📊</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">第3問 総合演習（' + bs.q3List.length + '問）</span>' +
            '<span class="action-card-desc">整理後試算表・精算表・財務諸表</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }

    var syllabusListHtml = '';
    for (var s = 0; s < bs.syllabusItems.length; s++) {
      var item = bs.syllabusItems[s];
      var isOk = state.syllabusChecks[item.id] === 'ok';
      syllabusListHtml +=
        '<button type="button" class="syllabus-check-item' + (isOk ? ' is-ok' : '') + '" data-toggle-syllabus="' + escapeHtml(item.id) + '">' +
          '<span class="syllabus-check-box" aria-hidden="true">' + (isOk ? '✓' : '') + '</span>' +
          '<span>' +
            '<span class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(item.id) + '</span><span class="tag ' + (isOk ? 'tag--success' : '') + '">' + (isOk ? '自力OK' : '未チェック') + '</span></span>' +
            '<div class="syllabus-item-title">' + escapeHtml(item.title) + '</div>' +
            '<div class="syllabus-item-criterion">' + escapeHtml(item.criterion) + '</div>' +
          '</span>' +
        '</button>';
    }

    els.main.innerHTML =
      '<section class="card">' +
        '<div class="q-item-meta">' +
          '<span class="block-id-badge">' + escapeHtml(blk.id) + '</span>' +
          '<span class="tag ' + (blk.priority === 'A' ? 'block-priority-a' : 'block-priority-b') + '">優先' + escapeHtml(blk.priority) + '</span>' +
          '<span class="tag tabular-nums">目安 ' + blk.plannedHours + 'h</span>' +
        '</div>' +
        '<h2 style="margin:6px 0;font-size:17px;font-weight:800;">' + escapeHtml(blk.title) + '</h2>' +
        '<p class="explanation-text" style="margin-bottom:8px;">' + escapeHtml(lec ? lec.summary : blk.summary) + '</p>' +
        '<div class="hint-box" style="margin-top:0;"><strong>到達ゴール：</strong>' + escapeHtml(lec ? lec.goal : blk.goal) + '</div>' +
        '<div class="keyword-chips">' + kwHtml + '</div>' +
      '</section>' +
      '<section class="action-stack">' + launchHtml + '</section>' +
      '<section class="card">' +
        '<div class="section-header">' +
          '<h3 class="section-title">公式出題範囲チェック（タップで自力OK）</h3>' +
          '<span class="tag tag--success tabular-nums">' + bs.syllabusOk + ' / ' + bs.syllabusItems.length + '</span>' +
        '</div>' +
        '<div class="syllabus-check-list">' + syllabusListHtml + '</div>' +
      '</section>';
  }

  // ===== 段階基礎講義（1概念1画面・確認チェックはタップまで答え非表示） =====
  function renderLecture() {
    var sess = uiState.lectureSession;
    if (!sess) return;
    var lec = sess.lecture;
    var hasChecks = Array.isArray(lec.checks) && lec.checks.length > 0;
    var totalSteps = lec.sections.length + (hasChecks ? 1 : 0);
    var idx = sess.stepIndex;
    var pct = Math.round(((idx + 1) / totalSteps) * 100);

    var bodyHtml = '';
    if (idx < lec.sections.length) {
      var sec = lec.sections[idx];
      var srcHtml = buildSourceRefsHtml(sec.sourceRefs);
      bodyHtml =
        '<section class="card lecture-card">' +
          '<div class="q-item-meta">' +
            '<span class="block-id-badge">' + escapeHtml(lec.blockId) + '</span>' +
            '<span class="tag tag--blue">' + escapeHtml(sec.syllabusId) + '</span>' +
            '<span class="tag">概念 ' + (idx + 1) + ' / ' + lec.sections.length + '</span>' +
          '</div>' +
          '<h2 style="margin:0;font-size:17.5px;font-weight:800;">' + escapeHtml(sec.title) + '</h2>' +
          '<p class="lecture-body">' + escapeHtml(sec.body) + '</p>' +
          (sec.workedExample ? '<div class="lecture-example-box"><strong>具体例：</strong>' + escapeHtml(sec.workedExample) + '</div>' : '') +
          (sec.commonMistake ? '<div class="lecture-mistake-box"><strong>よくあるミス：</strong>' + escapeHtml(sec.commonMistake) + '</div>' : '') +
          (sec.practiceGoal ? '<div style="font-size:12.5px;color:var(--text-secondary);"><strong>到達イメージ：</strong>' + escapeHtml(sec.practiceGoal) + '</div>' : '') +
          srcHtml +
        '</section>';
    } else {
      // 最終ステップ：理解確認チェック（答えを見るまで答え・解説非表示）
      var checksHtml = '';
      for (var c = 0; c < lec.checks.length; c++) {
        var chk = lec.checks[c];
        var rev = Boolean(sess.revealedChecks[chk.id]);
        checksHtml +=
          '<div class="lecture-check-item">' +
            '<div class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(chk.syllabusId) + '</span><span class="tag">確認 ' + (c + 1) + '</span></div>' +
            '<div style="font-size:14.5px;font-weight:700;">' + escapeHtml(chk.prompt) + '</div>' +
            (rev
              ? '<div class="flashcard-answer-box">' +
                  '<p class="flashcard-answer-main">' + escapeHtml(chk.answer) + '</p>' +
                  '<p class="flashcard-answer-detail">' + escapeHtml(chk.explanation) + '</p>' +
                '</div>'
              : '<button type="button" class="btn btn-secondary btn-sm" data-reveal-lec-check="' + escapeHtml(chk.id) + '">答えと解説を見る</button>') +
          '</div>';
      }
      var mistakesHtml = '';
      if (Array.isArray(lec.commonMistakes) && lec.commonMistakes.length > 0) {
        mistakesHtml = '<div class="lecture-mistake-box"><strong>この単元の注意点：</strong><ul style="margin:4px 0 0;padding-left:18px;">' +
          lec.commonMistakes.map(function (m) {
            if (typeof m === 'string') return '<li>' + escapeHtml(m) + '</li>';
            var sid = m && m.syllabusId ? ('<strong>[' + escapeHtml(m.syllabusId) + ']</strong> ') : '';
            var txt = m && (m.text || m.mistake || m.body) ? (m.text || m.mistake || m.body) : '';
            return '<li>' + sid + escapeHtml(txt) + '</li>';
          }).join('') +
          '</ul></div>';
      }
      bodyHtml =
        '<section class="card lecture-card">' +
          '<h2 style="margin:0;font-size:16px;font-weight:800;">理解度ミニチェック（答えを見るまで非表示）</h2>' +
          checksHtml +
          mistakesHtml +
        '</section>';
    }

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<span>' + escapeHtml(lec.title) + '</span>' +
          '<span class="tabular-nums">' + (idx + 1) + ' / ' + totalSteps + '</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width: ' + pct + '%"></div></div>' +
      '</div>' +
      bodyHtml;

    var prevDisabled = idx <= 0 ? ' disabled' : '';
    var isLast = idx >= totalSteps - 1;
    els.quizFooter.innerHTML =
      '<div class="quiz-footer-dual">' +
        '<button type="button" class="btn btn-secondary" data-action="lecture-prev"' + prevDisabled + '>← 前へ</button>' +
        '<button type="button" class="btn btn-primary" data-action="lecture-next">' + (isLast ? '講義を完了する ✓' : '次の概念へ →') + '</button>' +
      '</div>';
  }

  function buildSourceRefsHtml(refs) {
    if (!Array.isArray(refs) || refs.length === 0) return '';
    var items = [];
    for (var i = 0; i < refs.length; i++) {
      var r = refs[i];
      if (!r || !r.url) continue;
      items.push('<div>・' + escapeHtml(r.basis || '参照資料') + '（<a href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">公式参照リンク</a>）</div>');
    }
    if (items.length === 0) return '';
    return '<div class="source-refs-box"><strong>参照根拠（オリジナル教材）：</strong>' + items.join('') + '</div>';
  }

  // ===== 演習・模試タブ（仕訳240 / 第2問40 / 第3問10 / 未見模試5） =====
  function renderList() {
    var modeTabsHtml =
      '<div class="mode-tabs" role="tablist" aria-label="演習種別">' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'journal' ? ' active' : '') + '" data-list-tab="journal">仕訳(' + questions.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'q2' ? ' active' : '') + '" data-list-tab="q2">第2問(' + q2List.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'q3' ? ' active' : '') + '" data-list-tab="q3">第3問(' + q3List.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'mock' ? ' active' : '') + '" data-list-tab="mock">模試(' + mocksList.length + ')</button>' +
      '</div>';

    if (uiState.listTab === 'q2') { renderQ2List(modeTabsHtml); return; }
    if (uiState.listTab === 'q3') { renderQ3List(modeTabsHtml); return; }
    if (uiState.listTab === 'mock') { renderMockList(modeTabsHtml); return; }

    var stats = storage.getStats(questions);
    var cur = getCurriculum();

    var filters = [
      { key: 'all', label: 'すべて (' + stats.totalQuestions + ')' },
      { key: 'unanswered', label: '未回答 (' + stats.unansweredQuestions.length + ')' },
      { key: 'review', label: '要復習 (' + stats.reviewCount + ')' },
      { key: 'checking', label: '1回正解 (' + stats.checkingCount + ')' },
      { key: 'mastered', label: '定着 (' + stats.masteredCount + ')' }
    ];
    var chipsHtml = '';
    for (var f = 0; f < filters.length; f++) {
      chipsHtml += '<button type="button" class="chip-btn' + (uiState.listFilter === filters[f].key ? ' active' : '') + '" data-list-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var blockChipsHtml = '<button type="button" class="chip-btn' + (uiState.listBlock === 'all' ? ' active' : '') + '" data-list-block="all">全単元</button>';
    for (var b = 0; b < cur.blockSummaries.length; b++) {
      var bs = cur.blockSummaries[b];
      if (bs.questions.length === 0) continue;
      blockChipsHtml += '<button type="button" class="chip-btn' + (uiState.listBlock === bs.block.id ? ' active' : '') + '" data-list-block="' + escapeHtml(bs.block.id) + '">' + escapeHtml(bs.block.id + ' ' + bs.block.shortTitle) + ' (' + bs.questions.length + ')</button>';
    }

    var filtered = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var rec = stats.records[q.id];
      var status = storage.getQuestionStatus(rec);
      if ((uiState.listFilter === 'all' || uiState.listFilter === status) && (uiState.listBlock === 'all' || uiState.listBlock === q.blockId)) {
        filtered.push({ question: q, index: i, record: rec, status: status });
      }
    }

    var batchHtml = (uiState.listBlock !== 'all' && filtered.length > 0)
      ? '<button type="button" class="btn btn-primary" data-action="start-filtered-list">' + escapeHtml(uiState.listBlock) + ' をまとめて演習（' + filtered.length + '問）</button>'
      : '';

    var itemsHtml = '';
    if (filtered.length === 0) {
      itemsHtml = '<div class="card empty-state"><h3 class="empty-state-title">該当する問題はありません</h3><button type="button" class="btn btn-secondary btn-sm" data-action="reset-list-filters">フィルタを解除</button></div>';
    } else {
      for (var k = 0; k < filtered.length; k++) {
        itemsHtml += buildQuestionListItemHtml(filtered[k].question, filtered[k].index, filtered[k].record, filtered[k].status, 'list');
      }
    }

    els.main.innerHTML = modeTabsHtml +
      '<div class="filter-chips">' + chipsHtml + '</div>' +
      '<div class="filter-chips">' + blockChipsHtml + '</div>' +
      batchHtml +
      '<div class="question-list">' + itemsHtml + '</div>';
  }

  function renderQ2List(modeTabsHtml) {
    var st = storage.loadState();
    var html = '';
    for (var i = 0; i < q2List.length; i++) {
      var item = q2List[i];
      var rec = st.q2Records[item.id];
      var dotCls = 'q-status-dot--unanswered';
      var dotTxt = 'Q2';
      var badge = '<span class="tag">未回答</span>';
      if (rec && rec.attempts > 0) {
        if (rec.needsReview) {
          dotCls = 'q-status-dot--review'; dotTxt = '!';
          badge = '<span class="tag tag--danger">要復習 (' + rec.lastScore + '/' + rec.maxScore + '点)</span>';
        } else {
          dotCls = 'q-status-dot--correct'; dotTxt = '○';
          badge = '<span class="tag tag--success">満点 (' + rec.bestScore + '/' + rec.maxScore + '点)</span>';
        }
      }
      html +=
        '<button type="button" class="question-list-item" data-open-q2="' + escapeHtml(item.id) + '">' +
          '<span class="q-status-dot ' + dotCls + '">' + escapeHtml(dotTxt) + '</span>' +
          '<span class="q-item-body">' +
            '<span class="q-item-meta">' +
              '<span class="tag tag--blue">' + escapeHtml((item.blockIds || []).join(', ')) + '</span>' +
              badge +
              '<span class="tag tabular-nums">' + item.cells.length + 'セル</span>' +
            '</span>' +
            '<span class="q-item-title">' + escapeHtml(item.id + '：' + item.title) + '</span>' +
            '<span class="q-item-preview">' + escapeHtml(item.scenario) + '</span>' +
          '</span>' +
        '</button>';
    }
    els.main.innerHTML = modeTabsHtml + '<div class="question-list">' + html + '</div>';
  }

  function renderQ3List(modeTabsHtml) {
    var st = storage.loadState();
    var html = '';
    for (var i = 0; i < q3List.length; i++) {
      var item = q3List[i];
      var rec = st.q3Records[item.id];
      var dotCls = 'q-status-dot--unanswered';
      var dotTxt = 'Q3';
      var badge = '<span class="tag">未回答</span>';
      if (rec && rec.attempts > 0) {
        if (rec.needsReview) {
          dotCls = 'q-status-dot--review'; dotTxt = '!';
          badge = '<span class="tag tag--danger">要復習 (' + rec.lastScore + '/' + rec.maxScore + '点)</span>';
        } else {
          dotCls = 'q-status-dot--correct'; dotTxt = '○';
          badge = '<span class="tag tag--success">満点 (' + rec.bestScore + '/' + rec.maxScore + '点)</span>';
        }
      }
      html +=
        '<button type="button" class="question-list-item" data-open-q3="' + escapeHtml(item.id) + '">' +
          '<span class="q-status-dot ' + dotCls + '">' + escapeHtml(dotTxt) + '</span>' +
          '<span class="q-item-body">' +
            '<span class="q-item-meta">' +
              '<span class="tag tag--blue">' + escapeHtml((item.blockIds || []).join(', ')) + '</span>' +
              badge +
              '<span class="tag tabular-nums">' + item.cells.length + 'セル</span>' +
            '</span>' +
            '<span class="q-item-title">' + escapeHtml(item.id + '：' + item.title) + '</span>' +
            '<span class="q-item-preview">' + escapeHtml(item.scenario) + '</span>' +
          '</span>' +
        '</button>';
    }
    els.main.innerHTML = modeTabsHtml +
      '<div class="card" style="padding:12px;"><div style="font-size:12.5px;color:var(--text-secondary);">第3問（決算整理後残高試算表・8桁精算表・財務諸表）は PC や横画面での入力も快適です。空欄の0は「空欄に0を一括入力」ボタンで補助できます。</div></div>' +
      '<div class="question-list">' + html + '</div>';
  }

  function renderMockList(modeTabsHtml) {
    var st = storage.loadState();
    var draft = st.mockDraft;
    var cardsHtml = '';

    for (var i = 0; i < mocksList.length; i++) {
      var m = mocksList[i];
      var history = [];
      var best = -1;
      for (var h = 0; h < st.mockHistory.length; h++) {
        if (st.mockHistory[h].mockId === m.id) {
          history.push(st.mockHistory[h]);
          if (st.mockHistory[h].scores.total > best) best = st.mockHistory[h].scores.total;
        }
      }
      var hasDraft = draft && draft.mockId === m.id;
      var statusBadge = history.length === 0
        ? '<span class="tag tag--blue">未受験（初見）</span>'
        : '<span class="tag ' + (best >= 70 ? 'tag--success' : 'tag--warning') + '">受験' + history.length + '回 / 最高 ' + best + '点</span>';

      cardsHtml +=
        '<div class="card" style="display:flex;flex-direction:column;gap:10px;">' +
          '<div class="q-item-meta">' +
            '<span class="block-id-badge">' + escapeHtml(m.id) + '</span>' +
            statusBadge +
            '<span class="tag">60分 / 100点</span>' +
          '</div>' +
          '<h3 style="margin:0;font-size:15.5px;font-weight:800;">' + escapeHtml(m.title) + '</h3>' +
          '<div style="font-size:12.5px;color:var(--text-secondary);">第1問：仕訳15問（45点） / 第2問：小問2題（20点） / 第3問：総合1題（35点）</div>' +
          (hasDraft
            ? '<div class="quiz-footer-dual">' +
                '<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-resume-mock="' + escapeHtml(m.id) + '">中断から再開</button>' +
                '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-start-mock="' + escapeHtml(m.id) + '">最初からやり直す</button>' +
              '</div>'
            : '<button type="button" class="btn btn-primary" data-start-mock="' + escapeHtml(m.id) + '">' + (history.length === 0 ? '初回受験をスタート（60分）' : '再試行をスタート（60分）') + '</button>') +
        '</div>';
    }

    var histHtml = '';
    if (st.mockHistory.length > 0) {
      var rows = '';
      for (var r = st.mockHistory.length - 1; r >= 0; r--) {
        var rec = st.mockHistory[r];
        rows +=
          '<div class="summary-row">' +
            '<div>' +
              '<div style="font-size:13px;font-weight:700;">' + escapeHtml(rec.mockId) + ' <span class="tag ' + (rec.attemptType === 'first' ? 'tag--blue' : '') + '">' + (rec.attemptType === 'first' ? '初回' : '再試行') + '</span></div>' +
              '<div style="font-size:11.5px;color:var(--text-secondary);">Q1:' + rec.scores.q1 + '/45 ・ Q2:' + rec.scores.q2 + '/20 ・ Q3:' + rec.scores.q3 + '/35（' + formatTimer(rec.elapsedSec) + '）</div>' +
            '</div>' +
            '<span class="tag ' + (rec.passed ? 'tag--success' : 'tag--danger') + ' tabular-nums">' + rec.scores.total + '点</span>' +
          '</div>';
      }
      histHtml = '<section class="card"><div class="section-header"><h3 class="section-title">模試受験履歴（初回／再試行を区別）</h3></div><div class="summary-list">' + rows + '</div></section>';
    }

    els.main.innerHTML = modeTabsHtml +
      '<div class="card" style="padding:12px;"><div style="font-size:12.5px;color:var(--text-secondary);"><strong>独立バンク保証：</strong>模試5回の全問題（第1問75仕訳・第2問10題・第3問5題）は通常の練習問題と完全隔離されています。提出まで答案・解説・正答ヒントタイトルは非表示です。</div></div>' +
      cardsHtml +
      histHtml;
  }

  function buildQuestionListItemHtml(q, idx, rec, status, sourceView) {
    var dotClass = 'q-status-dot--unanswered';
    var dotText = 'Q' + (idx + 1);
    var statusTag = '<span class="tag">未回答</span>';
    if (status === 'mastered') {
      dotClass = 'q-status-dot--correct'; dotText = '◎';
      statusTag = '<span class="tag tag--success">定着（' + rec.correctCount + '回）</span>';
    } else if (status === 'checking') {
      dotClass = 'q-status-dot--checking'; dotText = '○';
      statusTag = '<span class="tag tag--checking">1回正解</span>';
    } else if (status === 'review') {
      dotClass = 'q-status-dot--review'; dotText = '!';
      statusTag = '<span class="tag tag--danger">要復習</span>';
    }
    var rateText = (rec && rec.attempts > 0) ? ('<span class="tag tabular-nums">正答率 ' + Math.round((rec.correctCount / rec.attempts) * 100) + '%</span>') : '';
    return (
      '<button type="button" class="question-list-item" data-open-question="' + escapeHtml(q.id) + '" data-source-view="' + sourceView + '">' +
        '<span class="q-status-dot ' + dotClass + '">' + escapeHtml(dotText) + '</span>' +
        '<span class="q-item-body">' +
          '<span class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(q.blockId + ' ' + q.id) + '</span>' + statusTag + rateText + '</span>' +
          '<span class="q-item-title">第' + (idx + 1) + '問：' + escapeHtml(q.title) + '</span>' +
          '<span class="q-item-preview">' + escapeHtml(q.prompt) + '</span>' +
        '</span>' +
      '</button>'
    );
  }

  // ===== 復習画面（仕訳・計算・第2問・第3問） =====
  function renderReview() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var totalReview = stats.reviewQuestions.length + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length;

    if (totalReview === 0) {
      els.main.innerHTML =
        '<div class="card empty-state">' +
          '<div class="empty-state-icon" aria-hidden="true">✓</div>' +
          '<h2 class="empty-state-title">要復習の問題はありません！</h2>' +
          '<p class="empty-state-desc">間違えた仕訳・計算・第2問・第3問がここに自動で集まります。</p>' +
          '<button type="button" class="btn btn-primary" data-action="start-all">通常仕訳にチャレンジ</button>' +
        '</div>';
      return;
    }

    var html = '';
    if (stats.reviewQuestions.length > 0) {
      var listHtml = '';
      for (var i = 0; i < stats.reviewQuestions.length; i++) {
        var q = stats.reviewQuestions[i];
        listHtml += buildQuestionListItemHtml(q, getQuestionNumber(q.id) - 1, stats.records[q.id], 'review', 'review');
      }
      html += '<div class="card"><div class="section-header"><h2 class="section-title">間違えた仕訳</h2><span class="tag tag--danger">' + stats.reviewQuestions.length + '問</span></div>' +
        '<button type="button" class="btn btn-primary" data-action="start-review">仕訳をまとめて復習（' + stats.reviewQuestions.length + '問）</button></div>' +
        '<div class="question-list">' + listHtml + '</div>';
    }
    if (cur.calcReviewList.length > 0) {
      var cHtml = '';
      for (var c = 0; c < cur.calcReviewList.length; c++) {
        var cq = cur.calcReviewList[c];
        cHtml += '<button type="button" class="question-list-item" data-open-calc="' + escapeHtml(cq.id) + '"><span class="q-status-dot q-status-dot--review">!</span><span class="q-item-body"><span class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(cq.blockId) + ' 計算</span><span class="tag tag--danger">要復習</span></span><span class="q-item-title">' + escapeHtml(cq.title) + '</span><span class="q-item-preview">' + escapeHtml(cq.prompt) + '</span></span></button>';
      }
      html += '<div class="card"><div class="section-header"><h2 class="section-title">間違えた計算問題</h2><span class="tag tag--danger">' + cur.calcReviewList.length + '問</span></div>' +
        '<button type="button" class="btn btn-review" data-action="start-calc-review">計算をまとめて復習（' + cur.calcReviewList.length + '問）</button></div>' +
        '<div class="question-list">' + cHtml + '</div>';
    }
    if (cur.q2ReviewList.length > 0) {
      var q2Html = cur.q2ReviewList.map(function (it) {
        return '<button type="button" class="question-list-item" data-open-q2="' + escapeHtml(it.id) + '"><span class="q-status-dot q-status-dot--review">!</span><span class="q-item-body"><span class="q-item-meta"><span class="tag tag--blue">第2問</span><span class="tag tag--danger">要復習</span></span><span class="q-item-title">' + escapeHtml(it.id + '：' + it.title) + '</span></span></button>';
      }).join('');
      html += '<div class="card"><div class="section-header"><h2 class="section-title">間違えた第2問</h2><span class="tag tag--danger">' + cur.q2ReviewList.length + '問</span></div></div><div class="question-list">' + q2Html + '</div>';
    }
    if (cur.q3ReviewList.length > 0) {
      var q3Html = cur.q3ReviewList.map(function (it) {
        return '<button type="button" class="question-list-item" data-open-q3="' + escapeHtml(it.id) + '"><span class="q-status-dot q-status-dot--review">!</span><span class="q-item-body"><span class="q-item-meta"><span class="tag tag--blue">第3問</span><span class="tag tag--danger">要復習</span></span><span class="q-item-title">' + escapeHtml(it.id + '：' + it.title) + '</span></span></button>';
      }).join('');
      html += '<div class="card"><div class="section-header"><h2 class="section-title">間違えた第3問</h2><span class="tag tag--danger">' + cur.q3ReviewList.length + '問</span></div></div><div class="question-list">' + q3Html + '</div>';
    }
    els.main.innerHTML = html;
  }

  // ===== 汎用テーブル演習レンダラー（Q2 / Q3 / Mock Q2 / Mock Q3 共通） =====
  function buildGenericTablesHtml(exercise, valuesMap, submitted, gradeResult, inputAttrPrefix) {
    var cellMap = {};
    for (var i = 0; i < (exercise.cells || []).length; i++) {
      cellMap[exercise.cells[i].id] = exercise.cells[i];
    }
    var scoreByCell = exercise.scoreByCell || {};
    var tablesHtml = '';

    for (var t = 0; t < (exercise.tables || []).length; t++) {
      var tbl = exercise.tables[t];
      var cols = tbl.columns || [];
      var thead = '<tr><th>項目</th>' + cols.map(function (col) { return '<th>' + escapeHtml(col.label) + '</th>'; }).join('') + '</tr>';

      var tbody = '';
      for (var r = 0; r < (tbl.rows || []).length; r++) {
        var row = tbl.rows[r];
        var cellsHtml = '<td class="row-label-cell">' + escapeHtml(row.label) + '</td>';

        for (var c = 0; c < cols.length; c++) {
          var colId = cols[c].id;
          var val = row.values ? row.values[colId] : '';

          if (val && typeof val === 'object' && val.cellId) {
            var cid = val.cellId;
            var cellDef = cellMap[cid];
            var isScored = (Number(scoreByCell[cid]) || 0) > 0;
            if (!cellDef || !isScored) {
              // 採点対象外セルは入力欄として見せない
              cellsHtml += '<td class="static-val-cell">—</td>';
              continue;
            }
            var compKey = exercise.id + ':' + cid;
            var curVal = Object.prototype.hasOwnProperty.call(valuesMap, compKey) ? valuesMap[compKey] : '';
            var isNum = cellDef.inputType === 'number';
            var resCell = (submitted && gradeResult && gradeResult.cellResults) ? gradeResult.cellResults[cid] : null;
            var stateCls = resCell ? (resCell.isCorrect ? ' is-correct' : ' is-wrong') : '';
            var expHint = (resCell && !resCell.isCorrect)
              ? '<div class="cell-expected-hint">正答：' + escapeHtml(resCell.expectedDisplay) + (cellDef.unit ? escapeHtml(cellDef.unit) : '') + '</div>'
              : '';

            cellsHtml +=
              '<td>' +
                '<input type="text" class="cell-input ' + (isNum ? 'cell-input--number' : 'cell-input--text') + stateCls + '" ' +
                  'data-table-cell="' + escapeHtml(compKey) + '" data-table-ctx="' + escapeHtml(inputAttrPrefix) + '" ' +
                  'placeholder="' + (isNum ? '0' : '入力') + '" value="' + escapeHtml(curVal) + '" ' +
                  'aria-label="' + escapeHtml(row.label + ' ' + cols[c].label) + '"' + (submitted ? ' disabled' : '') + '>' +
                expHint +
              '</td>';
          } else {
            var isStrVal = typeof val === 'string';
            var displayStatic = typeof val === 'number' ? grading.formatAmount(val) : (val == null ? '' : String(val));
            cellsHtml += '<td class="static-val-cell' + (isStrVal ? ' is-text' : '') + '">' + escapeHtml(displayStatic) + '</td>';
          }
        }
        tbody += '<tr>' + cellsHtml + '</tr>';
      }

      tablesHtml +=
        '<div class="table-card">' +
          '<div class="table-card-head"><span>' + escapeHtml(tbl.title || '表') + '</span></div>' +
          '<div class="table-scroll"><table class="boki-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div>' +
        '</div>';
    }
    return tablesHtml;
  }

  function buildTableFeedbackDetailsHtml(exercise, gradeResult) {
    var rows = '';
    var cells = exercise.cells || [];
    for (var i = 0; i < cells.length; i++) {
      var cid = cells[i].id;
      var cr = gradeResult.cellResults[cid];
      if (!cr) continue;
      rows +=
        '<div class="cell-explain-row' + (cr.isCorrect ? '' : ' is-wrong') + '">' +
          '<div><strong>' + (cr.isCorrect ? '○ ' : '✕ ') + escapeHtml(cid) + '</strong>（' + cr.earned + '/' + cr.score + '点）' +
            ' あなた：<code>' + escapeHtml(cr.userDisplay) + '</code> ／ 正答：<strong>' + escapeHtml(cr.expectedDisplay) + '</strong></div>' +
          (cr.explanation ? '<div style="margin-top:2px;color:var(--text-secondary);">' + escapeHtml(cr.explanation) + '</div>' : '') +
        '</div>';
    }

    // Q3の決算整理仕訳（提出後のみ表示！）
    var adjList = exercise.solutionJournal || exercise.adjustmentEntries || null;
    var adjHtml = '';
    if (Array.isArray(adjList) && adjList.length > 0) {
      var adjRows = adjList.map(function (entry, idx) {
        if (typeof entry === 'string') return '<li>' + escapeHtml(entry) + '</li>';
        var dStr = (entry.debit || []).map(function (l) { return l.account + ' ' + grading.formatAmount(l.amount); }).join(' / ');
        var cStr = (entry.credit || []).map(function (l) { return l.account + ' ' + grading.formatAmount(l.amount); }).join(' / ');
        var lbl = entry.label || entry.note || ('整理 ' + (idx + 1));
        return '<li><strong>' + escapeHtml(lbl) + '：</strong>借 ' + escapeHtml(dStr) + ' ／ 貸 ' + escapeHtml(cStr) + '</li>';
      }).join('');
      adjHtml = '<div class="explanation-box" style="margin-top:10px;"><h4 class="explanation-heading">整理仕訳の解説</h4><ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.65;">' + adjRows + '</ul></div>';
    }

    return (
      '<div class="explanation-box">' +
        '<h4 class="explanation-heading">セル別採点・解説（' + gradeResult.correctCells + ' / ' + gradeResult.totalCells + ' セル正解）</h4>' +
        '<div class="cell-explain-list">' + rows + '</div>' +
        buildSourceRefsHtml(exercise.sourceRefs) +
      '</div>' +
      adjHtml
    );
  }

  function renderTableQuiz() {
    var ts = uiState.tableSession;
    var ex = currentTableExercise();
    if (!ts || !ex) return;

    var pct = Math.round(((ts.currentIndex + (ts.submitted ? 1 : 0)) / ts.queue.length) * 100);
    var tablesHtml = buildGenericTablesHtml(ex, ts.values, ts.submitted, ts.lastGrade, 'table-quiz');

    var toolsHtml = !ts.submitted
      ? '<div class="table-tools-bar">' +
          '<span style="font-size:12px;color:var(--text-secondary);">※ 負数は「-」（マイナス）付きで入力</span>' +
          '<button type="button" class="copy-amount-btn" data-action="fill-table-zeros">空欄の数値に 0 を一括入力</button>' +
        '</div>'
      : '';

    var fbHtml = '';
    if (ts.submitted && ts.lastGrade) {
      var gr = ts.lastGrade;
      fbHtml =
        '<section class="feedback-card ' + (gr.isPerfect ? 'feedback-card--correct' : 'feedback-card--incorrect') + '" id="table-feedback-card">' +
          '<div class="feedback-header">' +
            '<span class="feedback-icon">' + (gr.isPerfect ? '✓' : '!') + '</span>' +
            '<div>' +
              '<h3 class="feedback-title">' + gr.earnedScore + ' / ' + gr.maxScore + ' 点（' + (gr.isPerfect ? '全セル正解！' : '間違いセルを確認') + '）</h3>' +
              '<p class="feedback-sub">' + escapeHtml(ex.scoringNote || '教材独自のセル別採点です。') + '</p>' +
            '</div>' +
          '</div>' +
          buildTableFeedbackDetailsHtml(ex, gr) +
        '</section>';
    }

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<span>' + escapeHtml(ex.id + '：' + ex.title) + '</span>' +
          '<span class="tabular-nums">' + (ts.currentIndex + 1) + ' / ' + ts.queue.length + '</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<section class="card">' +
        '<div class="q-item-meta">' +
          '<span class="tag tag--blue">' + escapeHtml((ex.blockIds || []).join(', ')) + '</span>' +
          '<span class="tag">' + (ex.kind === 'q3' ? '第3問 総合' : '第2問') + '</span>' +
          '<span class="tag tabular-nums">全' + ex.cells.length + 'セル</span>' +
        '</div>' +
        '<p class="scenario-text">' + escapeHtml(ex.scenario) + '</p>' +
      '</section>' +
      toolsHtml +
      tablesHtml +
      fbHtml;

    if (!ts.submitted) {
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="submit-table-quiz">この解答で採点する</button>';
    } else {
      var isLast = ts.currentIndex >= ts.queue.length - 1;
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="next-table-quiz">' + (isLast ? '結果を見る' : '次の問題へ →') + '</button>';
    }
  }

  // ===== 未見模試画面（60分タイマー・独立バンク・提出前ネタバレ完全遮断） =====
  function renderMock() {
    var ms = uiState.mockSession;
    if (!ms) return;
    var mock = ms.mock;
    var limitSec = (Number(mock.durationMinutes) || 60) * 60;
    var rem = Math.max(0, limitSec - ms.elapsedSec);
    var q3Norm = grading.normalizeMockQ3List(mock);

    var timerBar = !ms.submitted
      ? '<div class="mock-timer-bar">' +
          '<span class="mock-timer-clock' + (rem <= 300 ? ' is-low' : '') + '" id="mock-timer-clock">残り ' + formatTimer(rem) + '</span>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="pause-mock">中断保存</button>' +
          '</div>' +
        '</div>'
      : '';

    var resultBanner = '';
    if (ms.submitted && ms.lastGrade) {
      var sc = ms.lastGrade.scores;
      var attemptLabel = (ms.historyEntry && ms.historyEntry.attemptType === 'first') ? '初回受験' : '再試行';
      resultBanner =
        '<section class="feedback-card ' + (ms.lastGrade.passed ? 'feedback-card--correct' : 'feedback-card--incorrect') + '" id="mock-result-banner">' +
          '<div class="feedback-header">' +
            '<span class="feedback-icon">' + (ms.lastGrade.passed ? '✓' : '!') + '</span>' +
            '<div>' +
              '<h3 class="feedback-title">合計 ' + sc.total + ' / ' + sc.totalMax + ' 点（' + (ms.lastGrade.passed ? '合格基準70点以上！' : '70点まであと ' + (70 - sc.total) + '点') + '）</h3>' +
              '<p class="feedback-sub">' + attemptLabel + '・所要時間 ' + formatTimer(ms.elapsedSec) + ' ／ 第1問 ' + sc.q1 + '/' + sc.q1Max + '・第2問 ' + sc.q2 + '/' + sc.q2Max + '・第3問 ' + sc.q3 + '/' + sc.q3Max + '</p>' +
            '</div>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--text-secondary);">' + escapeHtml(mock.scoringNote || '') + '</div>' +
        '</section>';
    }

    var secTabs =
      '<div class="mock-section-tabs">' +
        '<button type="button" class="mode-tab-btn' + (ms.section === 'q1' ? ' active' : '') + '" data-mock-section="q1">第1問 (45点)</button>' +
        '<button type="button" class="mode-tab-btn' + (ms.section === 'q2' ? ' active' : '') + '" data-mock-section="q2">第2問 (20点)</button>' +
        '<button type="button" class="mode-tab-btn' + (ms.section === 'q3' ? ' active' : '') + '" data-mock-section="q3">第3問 (35点)</button>' +
      '</div>';

    var sectionBody = '';
    if (ms.section === 'q1') {
      var q1 = currentMockQ1();
      var entry = ms.q1Entries[q1.id] || createEmptyEntry();
      var dTot = grading.sumLines(entry.debit);
      var cTot = grading.sumLines(entry.credit);

      var pagerHtml = '<div class="mock-q1-pager">';
      for (var p = 0; p < mock.q1.length; p++) {
        var pe = ms.q1Entries[mock.q1[p].id];
        var filled = pe && pe.debit[0] && pe.debit[0].account && grading.parseAmount(pe.debit[0].amount) > 0;
        var pCls = (p === ms.q1Index ? ' active' : '') + (filled ? ' answered' : '');
        pagerHtml += '<button type="button" class="mock-q1-pill' + pCls + '" data-mock-q1-idx="' + p + '">' + (p + 1) + '</button>';
      }
      pagerHtml += '</div>';

      // 提出前はネタバレ防止のため title / hint / explanation / answer を完全非表示！
      var q1Heading = ms.submitted
        ? ('第1問 (' + (ms.q1Index + 1) + '/15)：' + q1.title)
        : ('第1問 (' + (ms.q1Index + 1) + ' / 15)　配点 ' + (q1.score || 3) + '点');

      var q1Feedback = '';
      if (ms.submitted && ms.lastGrade) {
        var r1 = ms.lastGrade.q1Results[ms.q1Index];
        q1Feedback = buildFeedbackHtml(q1, r1.userEntry, { isCorrect: r1.isCorrect, feedbackDetail: r1.detail + '（' + r1.earned + '/' + r1.max + '点）' }, null);
      }

      sectionBody =
        pagerHtml +
        '<section class="card question-card">' +
          '<div class="question-meta-row"><span class="tag tag--blue">' + escapeHtml(q1Heading) + '</span></div>' +
          '<p class="question-prompt">' + escapeHtml(q1.prompt) + '</p>' +
        '</section>' +
        buildJournalSideHtml('debit', '借方（左）', entry.debit, dTot, ms.submitted, 'mock') +
        buildJournalSideHtml('credit', '貸方（右）', entry.credit, cTot, ms.submitted, 'mock') +
        q1Feedback;
    } else if (ms.section === 'q2') {
      for (var i2 = 0; i2 < mock.q2.length; i2++) {
        var m2 = mock.q2[i2];
        var r2 = (ms.submitted && ms.lastGrade) ? ms.lastGrade.q2Results[i2].result : null;
        var h2 = ms.submitted ? ('第2問 (' + (i2 + 1) + ')：' + m2.title + '（' + r2.earnedScore + '/' + r2.maxScore + '点）') : ('第2問 (' + (i2 + 1) + ')　配点 ' + (m2.maxScore || 10) + '点');
        sectionBody +=
          '<section class="card">' +
            '<div class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(h2) + '</span></div>' +
            '<p class="scenario-text">' + escapeHtml(m2.scenario) + '</p>' +
          '</section>' +
          buildGenericTablesHtml(m2, ms.tableValues, ms.submitted, r2, 'mock') +
          (r2 ? buildTableFeedbackDetailsHtml(m2, r2) : '');
      }
    } else {
      for (var i3 = 0; i3 < q3Norm.length; i3++) {
        var m3 = q3Norm[i3];
        var r3 = (ms.submitted && ms.lastGrade) ? ms.lastGrade.q3Results[i3].result : null;
        var h3 = ms.submitted ? ('第3問：' + m3.title + '（' + r3.earnedScore + '/' + r3.maxScore + '点）') : ('第3問　配点 ' + (m3.maxScore || 35) + '点');
        sectionBody +=
          '<section class="card">' +
            '<div class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(h3) + '</span></div>' +
            '<p class="scenario-text">' + escapeHtml(m3.scenario) + '</p>' +
          '</section>' +
          (!ms.submitted ? '<div class="table-tools-bar"><span style="font-size:12px;color:var(--text-secondary);">※ 該当なしは 0</span><button type="button" class="copy-amount-btn" data-action="fill-mock-zeros">第3問の空欄に 0 を一括入力</button></div>' : '') +
          buildGenericTablesHtml(m3, ms.tableValues, ms.submitted, r3, 'mock') +
          (r3 ? buildTableFeedbackDetailsHtml(m3, r3) : '');
      }
    }

    els.main.innerHTML = timerBar + resultBanner + secTabs + sectionBody;

    if (!ms.submitted) {
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="submit-mock">模試を提出して採点する（100点満点）</button>';
    } else {
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="exit-mock">模試一覧へ戻る</button>';
    }
  }

  // ===== 通常仕訳演習・計算・暗記カード（既存Ver.0.4維持） =====
  function renderQuiz() {
    var quiz = uiState.quiz;
    var q = currentQuestion();
    if (!quiz || !q) return;

    var progressPct = Math.round(((quiz.currentIndex + (quiz.submitted ? 1 : 0)) / quiz.queue.length) * 100);
    var originalNum = getQuestionNumber(q.id);
    var debitTotal = grading.sumLines(quiz.entry.debit);
    var creditTotal = grading.sumLines(quiz.entry.credit);
    var hasAnyAmount = debitTotal > 0 || creditTotal > 0;
    var isBalanced = hasAnyAmount && debitTotal === creditTotal;

    var balanceHtml = !hasAnyAmount
      ? '<div class="balance-bar" id="balance-bar"><span>貸借バランス</span><span class="tabular-nums">金額を入力してください</span></div>'
      : (isBalanced
        ? '<div class="balance-bar balance-bar--matched" id="balance-bar"><span>✓ 貸借合計が一致しています</span><span class="tabular-nums">' + grading.formatAmount(debitTotal) + ' 円</span></div>'
        : '<div class="balance-bar balance-bar--mismatch" id="balance-bar"><span>貸借合計が不一致（差額 ' + grading.formatAmount(Math.abs(debitTotal - creditTotal)) + '円）</span><span class="tabular-nums">借 ' + grading.formatAmount(debitTotal) + ' / 貸 ' + grading.formatAmount(creditTotal) + '</span></div>');

    var hintHtml = q.hint
      ? '<button type="button" class="hint-toggle-btn" data-action="toggle-hint">' + (quiz.hintOpen ? 'ヒントを閉じる ▲' : 'ヒントを見る ▼') + '</button>' +
        (quiz.hintOpen ? '<div class="hint-box"><strong>ヒント：</strong>' + escapeHtml(q.hint) + '</div>' : '')
      : '';

    var validationHtml = quiz.validationError
      ? '<div class="validation-msg" id="validation-msg" role="alert">' + escapeHtml(quiz.validationError) + '</div>'
      : '<div class="validation-msg hidden" id="validation-msg" role="alert"></div>';

    var feedbackHtml = (quiz.submitted && quiz.lastGrade)
      ? buildFeedbackHtml(q, quiz.lastUserEntry, quiz.lastGrade, quiz.lastRecordInfo)
      : '';

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta"><span>第 ' + originalNum + ' 問（' + escapeHtml(q.id) + '）</span><span class="tabular-nums">' + (quiz.currentIndex + 1) + ' / ' + quiz.queue.length + '</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + progressPct + '%"></div></div>' +
      '</div>' +
      '<section class="card question-card">' +
        '<div class="question-meta-row">' +
          '<div class="question-meta-left">' +
            '<span class="tag tag--blue">' + escapeHtml(q.blockId + ' ' + q.category) + '</span>' +
            '<span class="difficulty-stars">' + renderDifficultyStars(q.difficulty) + '</span>' +
          '</div>' +
          (q.answer.debit.length > 1 || q.answer.credit.length > 1 ? '<span class="tag tag--warning">複合仕訳</span>' : '') +
        '</div>' +
        '<p class="question-prompt">' + escapeHtml(q.prompt) + '</p>' +
        hintHtml +
      '</section>' +
      buildJournalSideHtml('debit', '借方（左）', quiz.entry.debit, debitTotal, quiz.submitted, 'quiz') +
      buildJournalSideHtml('credit', '貸方（右）', quiz.entry.credit, creditTotal, quiz.submitted, 'quiz') +
      balanceHtml + validationHtml + feedbackHtml;

    if (!quiz.submitted) {
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="submit-answer">この仕訳で採点する</button>';
    } else {
      var isLast = quiz.currentIndex >= quiz.queue.length - 1;
      els.quizFooter.innerHTML = '<button type="button" class="btn btn-primary" data-action="next-question">' + (isLast ? '今回の結果を見る' : '次の問題へ進む →') + '</button>';
    }
  }

  function buildJournalSideHtml(side, label, rows, total, locked, ctx) {
    var rowsHtml = '';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var hasAccount = Boolean(row.account);
      var displayAmount = row.amount ? grading.formatAmount(row.amount) : '';
      rowsHtml +=
        '<div class="journal-row">' +
          '<div class="journal-row-top">' +
            '<button type="button" class="account-select-btn' + (hasAccount ? '' : ' is-placeholder') + '" data-open-picker="' + side + '" data-picker-ctx="' + ctx + '" data-row-index="' + i + '"' + (locked ? ' disabled' : '') + '>' +
              '<span>' + escapeHtml(hasAccount ? row.account : '勘定科目を選択') + '</span><span aria-hidden="true">▾</span>' +
            '</button>' +
            (rows.length > 1 && !locked ? '<button type="button" class="row-delete-btn" data-remove-row="' + side + '" data-row-ctx="' + ctx + '" data-row-index="' + i + '" aria-label="行削除">✕</button>' : '') +
          '</div>' +
          '<div class="amount-input-row">' +
            '<div class="amount-field-wrap">' +
              '<input type="text" inputmode="numeric" class="amount-input" data-amount-side="' + side + '" data-amount-ctx="' + ctx + '" data-row-index="' + i + '" placeholder="金額を入力" value="' + escapeHtml(displayAmount) + '"' + (locked ? ' disabled' : '') + '>' +
              '<span class="amount-unit">円</span>' +
            '</div>' +
            '<button type="button" class="quick-num-btn" data-append-zeros="' + side + '" data-row-ctx="' + ctx + '" data-row-index="' + i + '"' + (locked ? ' disabled' : '') + '>+000</button>' +
          '</div>' +
        '</div>';
    }
    var actionsHtml = !locked
      ? '<div class="journal-section-actions">' +
          '<button type="button" class="add-row-btn" data-add-row="' + side + '" data-row-ctx="' + ctx + '">＋ 行を追加</button>' +
          (side === 'credit' ? '<button type="button" class="copy-amount-btn" data-copy-debit="' + ctx + '">借方と同額を入力</button>' : '') +
        '</div>'
      : '';
    return (
      '<section class="journal-section journal-section--' + side + '">' +
        '<div class="journal-section-header">' +
          '<span class="side-badge side-badge--' + side + '">' + label + '</span>' +
          '<span class="side-total tabular-nums" id="total-' + ctx + '-' + side + '">合計：' + grading.formatAmount(total) + ' 円</span>' +
        '</div>' +
        '<div class="journal-rows">' + rowsHtml + '</div>' +
        actionsHtml +
      '</section>'
    );
  }

  function buildAnswerTableHtml(title, debitLines, creditLines) {
    function buildLines(lines) {
      return (lines || []).map(function (l) {
        return '<div class="answer-line"><span class="answer-line-account">' + escapeHtml(l.account) + '</span><span class="answer-line-amount">' + grading.formatAmount(l.amount) + ' 円</span></div>';
      }).join('');
    }
    return '<div class="answer-table-card"><div class="answer-table-title">' + escapeHtml(title) + '</div><div class="answer-grid"><div class="answer-col"><div class="answer-col-head answer-col-head--debit">借方（左）</div>' + buildLines(debitLines) + '</div><div class="answer-col"><div class="answer-col-head answer-col-head--credit">貸方（右）</div>' + buildLines(creditLines) + '</div></div></div>';
  }

  function buildFeedbackHtml(q, userEntry, result, recordInfo) {
    var cardCls = result.isCorrect ? 'feedback-card--correct' : 'feedback-card--incorrect';
    var title = result.isCorrect ? '正解です！' : '惜しい！不正解です';
    var subText = result.feedbackDetail;
    if (result.isCorrect && recordInfo) {
      if (recordInfo.status === 'checking') {
        title = '正解です！（1回正解・確認中）';
        subText = 'あと1回正解すると「定着済み」になります。';
      } else if (recordInfo.status === 'mastered') {
        title = '正解です！（定着済み・' + recordInfo.record.correctCount + '回正解）';
      }
    }
    var pointsHtml = (q.points && q.points.length > 0)
      ? '<div class="explanation-points">' + q.points.map(function (pt) {
          return '<div class="explanation-point"><span class="elem-pill elem-pill--' + escapeHtml(pt.element) + '">' + escapeHtml(pt.element) + '</span><span>' + escapeHtml(pt.text) + '</span></div>';
        }).join('') + '</div>'
      : '';
    return (
      '<section class="feedback-card ' + cardCls + '" id="feedback-card">' +
        '<div class="feedback-header">' +
          '<span class="feedback-icon">' + (result.isCorrect ? '✓' : '✕') + '</span>' +
          '<div><h3 class="feedback-title">' + escapeHtml(title) + '</h3><p class="feedback-sub">' + escapeHtml(subText) + '</p></div>' +
        '</div>' +
        buildAnswerTableHtml('正解の仕訳', q.answer.debit, q.answer.credit) +
        (!result.isCorrect && userEntry ? buildAnswerTableHtml('あなたの解答', userEntry.debit, userEntry.credit) : '') +
        '<div class="explanation-box">' +
          '<h4 class="explanation-heading">やさしい解説</h4>' + pointsHtml +
          '<p class="explanation-text">' + escapeHtml(q.explanation) + '</p>' +
          buildSourceRefsHtml(q.sourceRefs) +
        '</div>' +
      '</section>'
    );
  }

  function renderCalc() {
    var session = uiState.calcSession;
    var item = currentCalc();
    if (!session || !item) return;
    var pct = Math.round(((session.currentIndex + (session.submitted ? 1 : 0)) / session.queue.length) * 100);
    var hintHtml = item.hint
      ? '<button type="button" class="hint-toggle-btn" data-action="toggle-calc-hint">' + (session.hintOpen ? 'ヒントを閉じる ▲' : 'ヒントを見る ▼') + '</button>' +
        (session.hintOpen ? '<div class="hint-box"><strong>ヒント：</strong>' + escapeHtml(item.hint) + '</div>' : '')
      : '';
    var valHtml = session.validationError
      ? '<div class="validation-msg" id="calc-validation-msg">' + escapeHtml(session.validationError) + '</div>'
      : '<div class="validation-msg hidden" id="calc-validation-msg"></div>';

    var fbHtml = '';
    if (session.submitted && session.lastGrade) {
      var res = session.lastGrade;
      var recInfo = session.lastRecordInfo;
      var title = res.isCorrect ? '正解です！' : '惜しい！不正解です';
      var subText = res.message;
      if (res.isCorrect && recInfo) {
        if (recInfo.status === 'checking') { title = '正解です！（1回正解・確認中）'; subText = 'あと1回正解すると「定着済み」になります。'; }
        else if (recInfo.status === 'mastered') { title = '正解です！（定着済み・' + recInfo.record.correctCount + '回正解）'; }
      }
      var stepsHtml = (item.steps || []).map(function (st) { return '<li>' + escapeHtml(st) + '</li>'; }).join('');
      fbHtml =
        '<section class="feedback-card ' + (res.isCorrect ? 'feedback-card--correct' : 'feedback-card--incorrect') + '" id="calc-feedback-card">' +
          '<div class="feedback-header"><span class="feedback-icon">' + (res.isCorrect ? '✓' : '✕') + '</span><div><h3 class="feedback-title">' + escapeHtml(title) + '</h3><p class="feedback-sub">' + escapeHtml(subText) + '</p></div></div>' +
          '<div class="explanation-box">' +
            '<div style="font-size:15px;font-weight:800;margin-bottom:8px;">正解：' + grading.formatAmount(item.answer) + ' ' + escapeHtml(item.unit) + (!res.isCorrect ? '（あなた：' + grading.formatAmount(res.userValue) + '）' : '') + '</div>' +
            '<div class="calc-formula-box">公式：' + escapeHtml(item.formula) + '</div>' +
            '<ol class="calc-steps-list">' + stepsHtml + '</ol>' +
            buildSourceRefsHtml(item.sourceRefs) +
          '</div>' +
        '</section>';
    }

    var displayVal = session.inputValue ? grading.formatAmount(session.inputValue) : '';
    els.main.innerHTML =
      '<div class="quiz-progress-header"><div class="quiz-progress-meta"><span>' + escapeHtml(item.id + '：' + item.title) + '</span><span>' + (session.currentIndex + 1) + ' / ' + session.queue.length + '</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>' +
      '<section class="card question-card"><div class="question-meta-row"><div class="question-meta-left"><span class="tag tag--blue">' + escapeHtml(item.blockId) + '</span><span class="tag">' + escapeHtml(item.syllabusId) + '</span></div><span class="tag tag--warning">計算問題</span></div><p class="question-prompt">' + escapeHtml(item.prompt) + '</p>' + hintHtml + '</section>' +
      '<section class="card"><div class="amount-input-row"><div class="amount-field-wrap"><input type="text" inputmode="numeric" class="amount-input" id="calc-answer-input" data-calc-input="1" placeholder="数値を入力" value="' + escapeHtml(displayVal) + '"' + (session.submitted ? ' disabled' : '') + '><span class="amount-unit">' + escapeHtml(item.unit) + '</span></div><button type="button" class="quick-num-btn" data-action="calc-append-zeros"' + (session.submitted ? ' disabled' : '') + '>+000</button></div></section>' +
      valHtml + fbHtml;

    els.quizFooter.innerHTML = !session.submitted
      ? '<button type="button" class="btn btn-primary" data-action="submit-calc">この答えで採点する</button>'
      : '<button type="button" class="btn btn-primary" data-action="next-calc">' + (session.currentIndex >= session.queue.length - 1 ? '今回の結果を見る' : '次の計算問題へ →') + '</button>';
  }

  function renderFlashcard() {
    var session = uiState.fcSession;
    var card = currentCard();
    if (!session || !card) return;
    var pct = Math.round(((session.currentIndex + (session.revealed ? 1 : 0)) / session.queue.length) * 100);
    var answerHtml = session.revealed
      ? '<div class="flashcard-answer-box"><p class="flashcard-answer-main">' + escapeHtml(card.back) + '</p><p class="flashcard-answer-detail">' + escapeHtml(card.detail) + '</p>' + buildSourceRefsHtml(card.sourceRefs) + '</div>'
      : '<p class="explanation-text" style="text-align:center;padding:18px 0;color:var(--text-muted);">頭の中で答えを思い浮かべてから「答えを見る」をタップしてください</p>';

    els.main.innerHTML =
      '<div class="quiz-progress-header"><div class="quiz-progress-meta"><span>' + escapeHtml(session.modeLabel) + '</span><span>' + (session.currentIndex + 1) + ' / ' + session.queue.length + '</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>' +
      '<section class="flashcard-stage"><div class="q-item-meta"><span class="block-id-badge">' + escapeHtml(card.blockId) + '</span><span class="tag">' + escapeHtml(card.syllabusId) + '</span><span class="tag tag--blue">' + escapeHtml(card.id) + '</span></div><p class="flashcard-front-q">' + escapeHtml(card.front) + '</p>' + answerHtml + '</section>';

    els.quizFooter.innerHTML = !session.revealed
      ? '<button type="button" class="btn btn-primary" data-action="reveal-fc">答えを見る</button>'
      : '<div class="quiz-footer-dual"><button type="button" class="btn btn-review" data-fc-grade="again">もう一回</button><button type="button" class="btn btn-primary" data-fc-grade="ok">わかった ✓</button></div>';
  }

  function renderSummary() {
    var summary = uiState.summary;
    if (!summary) { uiState.view = 'home'; render(); return; }
    var total = summary.results.length;
    var correct = 0;
    for (var i = 0; i < total; i++) if (summary.results[i].isCorrect) correct += 1;
    var rate = total > 0 ? Math.round((correct / total) * 100) : 0;

    var rowsHtml = summary.results.map(function (r) {
      return '<div class="summary-row"><div class="summary-row-left"><span class="q-status-dot ' + (r.isCorrect ? 'q-status-dot--correct' : 'q-status-dot--review') + '">' + (r.isCorrect ? '○' : '✕') + '</span><span class="summary-row-title">' + escapeHtml(r.label) + '</span></div><span class="tag ' + (r.isCorrect ? 'tag--success' : 'tag--danger') + '">' + escapeHtml(r.badge || (r.isCorrect ? '正解' : '要復習')) + '</span></div>';
    }).join('');

    els.main.innerHTML =
      '<section class="card summary-hero"><span class="tag tag--blue">' + escapeHtml(summary.modeLabel) + ' 完了</span><div class="summary-score-big tabular-nums">' + correct + ' / ' + total + '</div><div class="summary-rate tabular-nums">結果：' + rate + '%</div></section>' +
      '<div class="action-stack"><button type="button" class="btn btn-primary" data-action="go-home">ホームへ戻る</button></div>' +
      '<section class="card"><div class="section-header"><h3 class="section-title">結果一覧</h3></div><div class="summary-list">' + rowsHtml + '</div></section>';
  }

  // ===== ボトムシート（勘定科目・設定） =====
  function getActiveJournalTarget(ctx) {
    if (ctx === 'mock' && uiState.mockSession) {
      var mq = currentMockQ1();
      return { question: mq, entry: uiState.mockSession.q1Entries[mq.id], locked: uiState.mockSession.submitted };
    }
    if (uiState.quiz) {
      return { question: currentQuestion(), entry: uiState.quiz.entry, locked: uiState.quiz.submitted };
    }
    return null;
  }

  function openAccountPicker(side, rowIndex, ctx) {
    var tgt = getActiveJournalTarget(ctx);
    if (!tgt || tgt.locked) return;
    uiState.picker = { open: true, context: ctx, side: side, rowIndex: rowIndex, tab: 'choices', query: '' };
    els.accountSearchInput.value = '';
    els.accountSubtitle.textContent = (side === 'debit' ? '借方（左）' : '貸方（右）') + 'の勘定科目を選んでください';
    renderAccountSheet();
    els.accountBackdrop.classList.remove('hidden');
  }

  function closeAccountPicker() {
    uiState.picker.open = false;
    els.accountBackdrop.classList.add('hidden');
  }

  function renderAccountSheet() {
    var tgt = getActiveJournalTarget(uiState.picker.context);
    if (!tgt || !tgt.question) return;
    var currentSelected = tgt.entry[uiState.picker.side][uiState.picker.rowIndex].account;

    for (var t = 0; t < els.sheetTabs.length; t++) {
      var isAct = els.sheetTabs[t].getAttribute('data-sheet-tab') === uiState.picker.tab;
      els.sheetTabs[t].classList.toggle('active', isAct);
      els.sheetTabs[t].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }

    if (uiState.picker.tab === 'choices') {
      els.sheetSearchWrap.classList.add('hidden');
      var choices = tgt.question.accountChoices || [];
      els.accountSheetBody.innerHTML = '<div class="account-grid">' + choices.map(function (name) {
        return '<button type="button" class="account-option-btn' + (name === currentSelected ? ' selected' : '') + '" data-pick-account="' + escapeHtml(name) + '"><span class="account-option-name">' + escapeHtml(name) + '</span><span class="account-option-group">' + escapeHtml(accounts.getElement(name)) + '</span></button>';
      }).join('') + '</div>';
    } else {
      els.sheetSearchWrap.classList.remove('hidden');
      var query = uiState.picker.query.trim();
      var sectionsHtml = '';
      for (var e = 0; e < accounts.elementOrder.length; e++) {
        var elemName = accounts.elementOrder[e];
        var matching = accounts.list.filter(function (item) {
          return item.element === elemName && (!query || item.name.indexOf(query) !== -1 || item.element.indexOf(query) !== -1);
        });
        if (matching.length === 0) continue;
        sectionsHtml += '<div><div class="account-group-heading"><span class="elem-pill elem-pill--' + escapeHtml(elemName) + '">' + escapeHtml(elemName) + '</span><span>' + escapeHtml(elemName) + '</span></div><div class="account-grid">' +
          matching.map(function (m) {
            return '<button type="button" class="account-option-btn' + (m.name === currentSelected ? ' selected' : '') + '" data-pick-account="' + escapeHtml(m.name) + '"><span class="account-option-name">' + escapeHtml(m.name) + '</span></button>';
          }).join('') + '</div></div>';
      }
      els.accountSheetBody.innerHTML = sectionsHtml || '<p class="explanation-text" style="text-align:center;padding:18px 0;">一致する科目がありません。</p>';
    }
  }

  function openSettingsSheet() { uiState.settingsOpen = true; uiState.confirmReset = false; renderSettingsSheet(); els.settingsBackdrop.classList.remove('hidden'); }
  function closeSettingsSheet() { uiState.settingsOpen = false; uiState.confirmReset = false; els.settingsBackdrop.classList.add('hidden'); }

  function renderSettingsSheet() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var pwaInfo = pwa ? pwa.getInfo() : null;
    var accText = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';
    var offlineBadge = '<span class="tag">確認中</span>';
    if (pwaInfo) {
      if (!pwaInfo.online) offlineBadge = '<span class="tag tag--warning">オフライン学習中</span>';
      else if (pwaInfo.swStatus === 'ready') offlineBadge = '<span class="tag tag--success">オフライン対応済み</span>';
      else if (pwaInfo.swStatus === 'local') offlineBadge = '<span class="tag tag--blue">ローカル起動</span>';
    }
    var resetArea = uiState.confirmReset
      ? '<div class="confirm-box"><p>学習履歴をすべて初期化します。よろしいですか？</p><div class="confirm-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="cancel-reset" style="width:100%">キャンセル</button><button type="button" class="btn btn-danger-outline btn-sm" data-action="execute-reset" style="width:100%">初期化する</button></div></div>'
      : '<button type="button" class="btn btn-danger-outline" data-action="ask-reset">学習データをリセットする</button>';

    els.settingsSheetBody.innerHTML =
      '<div class="setting-summary-grid">' +
        '<div class="setting-stat-card"><div class="setting-stat-label">通常仕訳（240問）</div><div class="setting-stat-val tabular-nums">' + stats.totalAttempts + '回 / ' + escapeHtml(accText) + '</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">公式62項目OK</div><div class="setting-stat-val tabular-nums">' + cur.syllabusOkCount + ' / ' + cur.syllabusTotal + '</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">暗記 / 計算</div><div class="setting-stat-val tabular-nums">' + cur.fcOkCount + '/' + cur.fcTotal + ' ・ ' + cur.calcMastered + '/' + cur.calcTotal + '</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">Q2 / Q3 / 模試</div><div class="setting-stat-val tabular-nums">' + cur.q2Solved + '/' + cur.q2Total + ' ・ ' + cur.q3Solved + '/' + cur.q3Total + ' ・ ' + cur.mockAttemptedUnique + '/' + cur.mockTotal + '</div></div>' +
      '</div>' +
      '<div class="pwa-status-row"><span>オフライン学習（Ver.' + (pwaInfo ? escapeHtml(pwaInfo.version) : '0.5.2') + '）</span>' + offlineBadge + '</div>' +
      '<div class="card" style="padding:12px;background:var(--bg-app);box-shadow:none;"><div style="font-size:12px;color:var(--text-secondary);line-height:1.6;">対象：2026年度適用（2022年度版）日商簿記3級／登録勘定科目：' + accounts.list.length + '件</div></div>' +
      resetArea;
  }

  function updateOfflineBanner() {
    if (!els.offlineBanner || !pwa) return;
    els.offlineBanner.classList.toggle('hidden', pwa.getInfo().online);
  }

  function updateTotalsOnly(ctx) {
    var tgt = getActiveJournalTarget(ctx);
    if (!tgt) return;
    var dTot = grading.sumLines(tgt.entry.debit);
    var cTot = grading.sumLines(tgt.entry.credit);
    var dEl = document.getElementById('total-' + ctx + '-debit');
    var cEl = document.getElementById('total-' + ctx + '-credit');
    if (dEl) dEl.textContent = '合計：' + grading.formatAmount(dTot) + ' 円';
    if (cEl) cEl.textContent = '合計：' + grading.formatAmount(cTot) + ' 円';
    if (ctx === 'quiz') {
      var balEl = document.getElementById('balance-bar');
      if (balEl) {
        balEl.className = 'balance-bar';
        if (dTot === 0 && cTot === 0) balEl.innerHTML = '<span>貸借バランス</span><span>金額を入力してください</span>';
        else if (dTot === cTot) { balEl.classList.add('balance-bar--matched'); balEl.innerHTML = '<span>✓ 貸借合計が一致しています</span><span>' + grading.formatAmount(dTot) + ' 円</span>'; }
        else { balEl.classList.add('balance-bar--mismatch'); balEl.innerHTML = '<span>貸借合計が不一致（差額 ' + grading.formatAmount(Math.abs(dTot - cTot)) + '円）</span><span>借 ' + grading.formatAmount(dTot) + ' / 貸 ' + grading.formatAmount(cTot) + '</span>'; }
      }
    }
  }

  // ===== 採点ハンドラ =====
  function handleSubmitAnswer() {
    var quiz = uiState.quiz;
    var q = currentQuestion();
    if (!quiz || !q || quiz.submitted) return;
    var validation = grading.validateEntry(quiz.entry.debit, quiz.entry.credit);
    if (!validation.valid) {
      quiz.validationError = validation.message;
      var valEl = document.getElementById('validation-msg');
      if (valEl) { valEl.textContent = validation.message; valEl.classList.remove('hidden'); }
      else render();
      return;
    }
    var userEntry = { debit: validation.debit, credit: validation.credit };
    var result = grading.grade(userEntry, q.answer);
    var recordInfo = storage.recordAnswer(q.id, result.isCorrect);
    quiz.validationError = '';
    quiz.submitted = true;
    quiz.lastGrade = result;
    quiz.lastUserEntry = userEntry;
    quiz.lastRecordInfo = recordInfo;
    quiz.results.push({ item: q, label: q.id + '：' + q.title, isCorrect: result.isCorrect });
    render();
    var fb = document.getElementById('feedback-card');
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleNextQuestion() {
    var quiz = uiState.quiz;
    if (!quiz) return;
    if (quiz.currentIndex >= quiz.queue.length - 1) {
      uiState.summary = { kind: 'quiz', modeLabel: quiz.modeLabel, returnView: quiz.returnView, results: quiz.results.slice() };
      uiState.quiz = null; uiState.view = 'summary'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    quiz.currentIndex += 1; quiz.entry = createEmptyEntry(); quiz.hintOpen = false; quiz.validationError = ''; quiz.submitted = false; quiz.lastGrade = null; quiz.lastUserEntry = null; quiz.lastRecordInfo = null;
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSubmitCalc() {
    var s = uiState.calcSession;
    var item = currentCalc();
    if (!s || !item || s.submitted) return;
    var res = grading.gradeCalculation(s.inputValue, item.answer);
    if (!res.valid) {
      s.validationError = res.message;
      var ve = document.getElementById('calc-validation-msg');
      if (ve) { ve.textContent = res.message; ve.classList.remove('hidden'); } else render();
      return;
    }
    var recInfo = storage.recordCalcAnswer(item.id, res.isCorrect);
    s.validationError = ''; s.submitted = true; s.lastGrade = res; s.lastRecordInfo = recInfo;
    s.results.push({ item: item, label: item.id + '：' + item.title, isCorrect: res.isCorrect });
    render();
    var fb = document.getElementById('calc-feedback-card');
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleNextCalc() {
    var s = uiState.calcSession;
    if (!s) return;
    if (s.currentIndex >= s.queue.length - 1) {
      uiState.summary = { kind: 'calc', modeLabel: s.modeLabel, returnView: s.returnView, results: s.results.slice() };
      uiState.calcSession = null; uiState.view = 'summary'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    s.currentIndex += 1; s.inputValue = ''; s.hintOpen = false; s.validationError = ''; s.submitted = false; s.lastGrade = null; s.lastRecordInfo = null;
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleGradeFlashcard(confidence) {
    var s = uiState.fcSession;
    var card = currentCard();
    if (!s || !card) return;
    storage.recordFlashcard(card.id, confidence);
    s.results.push({ item: card, label: card.blockId + '：' + card.front, isCorrect: confidence === 'ok', badge: confidence === 'ok' ? 'わかった' : 'もう一回' });
    if (s.currentIndex >= s.queue.length - 1) {
      uiState.summary = { kind: 'flashcard', modeLabel: s.modeLabel, returnView: s.returnView, results: s.results.slice() };
      uiState.fcSession = null; uiState.view = 'summary'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    s.currentIndex += 1; s.revealed = false; render(); window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSubmitTableQuiz() {
    var ts = uiState.tableSession;
    var ex = currentTableExercise();
    if (!ts || !ex || ts.submitted) return;
    var gr = grading.gradeTableExercise(ex, ts.values);
    storage.recordTableResult(ts.kind, ex.id, gr);
    ts.submitted = true;
    ts.lastGrade = gr;
    ts.results.push({ item: ex, label: ex.id + '：' + ex.title, isCorrect: gr.isPerfect, badge: gr.earnedScore + '/' + gr.maxScore + '点' });
    render();
    var fb = document.getElementById('table-feedback-card');
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleNextTableQuiz() {
    var ts = uiState.tableSession;
    if (!ts) return;
    if (ts.currentIndex >= ts.queue.length - 1) {
      uiState.summary = { kind: ts.kind, modeLabel: ts.modeLabel, returnView: ts.returnView, results: ts.results.slice() };
      uiState.tableSession = null; uiState.view = 'summary'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    ts.currentIndex += 1; ts.submitted = false; ts.lastGrade = null;
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSubmitMock() {
    var ms = uiState.mockSession;
    if (!ms || ms.submitted) return;
    stopMockTimer();
    var gr = grading.gradeMockExam(ms.mock, { q1Entries: ms.q1Entries, tableValues: ms.tableValues });
    var hist = storage.recordMockResult(ms.mock.id, gr.scores, ms.elapsedSec, gr.passed);
    ms.submitted = true;
    ms.lastGrade = gr;
    ms.historyEntry = hist;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function render() {
    updateChrome();
    if (uiState.view === 'home') renderHome();
    else if (uiState.view === 'blocks') renderBlocks();
    else if (uiState.view === 'block-detail') renderBlockDetail();
    else if (uiState.view === 'lecture') renderLecture();
    else if (uiState.view === 'list') renderList();
    else if (uiState.view === 'review') renderReview();
    else if (uiState.view === 'quiz') renderQuiz();
    else if (uiState.view === 'calc') renderCalc();
    else if (uiState.view === 'flashcard') renderFlashcard();
    else if (uiState.view === 'table-quiz') renderTableQuiz();
    else if (uiState.view === 'mock') renderMock();
    else if (uiState.view === 'summary') renderSummary();
  }

  // ===== アクション処理 =====
  function handleAction(action) {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    switch (action) {
      case 'start-all': startQuizSession(questions, '通常仕訳（全' + questions.length + '問）', 'home'); break;
      case 'start-unanswered': startQuizSession(stats.unansweredQuestions, '未回答の仕訳', 'home'); break;
      case 'start-checking': startQuizSession(stats.checkingQuestions, '1回正解の再確認', 'home'); break;
      case 'start-review': startQuizSession(stats.reviewQuestions, '仕訳の復習', 'review'); break;
      case 'start-calc-review': startCalcSession(cur.calcReviewList, '計算の復習', 'review'); break;
      case 'go-review': clearActiveSessions(); uiState.view = 'review'; render(); break;
      case 'start-random':
        var rnd = shuffleArray(questions).slice(0, Math.min(10, questions.length));
        startQuizSession(rnd, 'ランダム仕訳（' + rnd.length + '問）', 'home');
        break;
      case 'start-all-flashcards': startFlashcardSession(flashcards, '暗記カード（全' + flashcards.length + '枚）', 'home'); break;
      case 'start-all-calcs': startCalcSession(calculations, '計算ドリル（全' + calculations.length + '問）', 'home'); break;
      case 'start-filtered-list':
        var fqList = questions.filter(function (q) {
          var st = storage.getQuestionStatus(stats.records[q.id]);
          return (uiState.listFilter === 'all' || uiState.listFilter === st) && (uiState.listBlock === 'all' || uiState.listBlock === q.blockId);
        });
        startQuizSession(fqList, uiState.listBlock + ' 仕訳演習', 'list');
        break;
      case 'reset-list-filters': uiState.listFilter = 'all'; uiState.listBlock = 'all'; render(); break;
      case 'toggle-hint': if (uiState.quiz) { uiState.quiz.hintOpen = !uiState.quiz.hintOpen; render(); } break;
      case 'toggle-calc-hint': if (uiState.calcSession) { uiState.calcSession.hintOpen = !uiState.calcSession.hintOpen; render(); } break;
      case 'calc-append-zeros':
        if (uiState.calcSession && !uiState.calcSession.submitted) {
          var cv = grading.parseCalcNumber(uiState.calcSession.inputValue);
          uiState.calcSession.inputValue = (cv === null || cv === 0) ? '1000' : (Math.abs(cv) <= 9999999 ? String(cv * 1000) : String(cv));
          render();
        }
        break;
      case 'submit-answer': handleSubmitAnswer(); break;
      case 'next-question': handleNextQuestion(); break;
      case 'submit-calc': handleSubmitCalc(); break;
      case 'next-calc': handleNextCalc(); break;
      case 'reveal-fc': if (uiState.fcSession) { uiState.fcSession.revealed = true; render(); } break;
      case 'lecture-prev':
        if (uiState.lectureSession && uiState.lectureSession.stepIndex > 0) {
          uiState.lectureSession.stepIndex -= 1; render(); window.scrollTo({ top: 0, behavior: 'auto' });
        }
        break;
      case 'lecture-next':
        if (uiState.lectureSession) {
          var lec = uiState.lectureSession.lecture;
          var maxStep = lec.sections.length + (lec.checks && lec.checks.length > 0 ? 1 : 0) - 1;
          if (uiState.lectureSession.stepIndex >= maxStep) {
            var rv = uiState.lectureSession.returnView || 'block-detail';
            clearActiveSessions(); uiState.view = rv; render(); showToast(lec.blockId + ' の基礎講義を完了しました');
          } else {
            uiState.lectureSession.stepIndex += 1;
            var curSec = lec.sections[uiState.lectureSession.stepIndex];
            if (curSec) storage.markLectureSectionRead(lec.id, curSec.id, lec.sections.length);
            render(); window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }
        break;
      case 'fill-table-zeros':
        if (uiState.tableSession && !uiState.tableSession.submitted) {
          var ex = currentTableExercise();
          for (var i = 0; i < ex.cells.length; i++) {
            var c = ex.cells[i];
            if (c.inputType !== 'number') continue;
            var k = ex.id + ':' + c.id;
            if (!String(uiState.tableSession.values[k] || '').trim()) uiState.tableSession.values[k] = '0';
          }
          render(); showToast('空欄の数値セルに 0 を入力しました');
        }
        break;
      case 'fill-mock-zeros':
        if (uiState.mockSession && !uiState.mockSession.submitted) {
          var q3s = grading.normalizeMockQ3List(uiState.mockSession.mock);
          for (var q3i = 0; q3i < q3s.length; q3i++) {
            for (var ci = 0; ci < q3s[q3i].cells.length; ci++) {
              var cell = q3s[q3i].cells[ci];
              if (cell.inputType !== 'number') continue;
              var ck = q3s[q3i].id + ':' + cell.id;
              if (!String(uiState.mockSession.tableValues[ck] || '').trim()) uiState.mockSession.tableValues[ck] = '0';
            }
          }
          render(); showToast('第3問の空欄に 0 を入力しました');
        }
        break;
      case 'submit-table-quiz': handleSubmitTableQuiz(); break;
      case 'next-table-quiz': handleNextTableQuiz(); break;
      case 'pause-mock':
        if (uiState.mockSession && !uiState.mockSession.submitted) {
          stopMockTimer();
          storage.saveMockDraft({
            mockId: uiState.mockSession.mock.id,
            section: uiState.mockSession.section,
            q1Index: uiState.mockSession.q1Index,
            q1Entries: uiState.mockSession.q1Entries,
            tableValues: uiState.mockSession.tableValues,
            elapsedSec: uiState.mockSession.elapsedSec
          });
          clearActiveSessions();
          uiState.listTab = 'mock'; uiState.view = 'list';
          render(); showToast('模試を中断保存しました（後から再開できます）');
        }
        break;
      case 'submit-mock': handleSubmitMock(); break;
      case 'exit-mock': clearActiveSessions(); uiState.listTab = 'mock'; uiState.view = 'list'; render(); break;
      case 'go-home': clearActiveSessions(); uiState.view = 'home'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); break;
      case 'ask-reset': uiState.confirmReset = true; renderSettingsSheet(); break;
      case 'cancel-reset': uiState.confirmReset = false; renderSettingsSheet(); break;
      case 'execute-reset':
        storage.resetAll(); uiState.confirmReset = false; closeSettingsSheet(); clearActiveSessions();
        uiState.summary = null; uiState.view = 'home'; render(); showToast('学習データを初期化しました');
        break;
      case 'install-pwa':
        if (pwa) pwa.promptInstall().then(function (ch) { if (ch && ch.outcome === 'accepted') { showToast('ホーム画面追加を開始しました'); closeSettingsSheet(); } });
        break;
      case 'open-pwa-guide': openSettingsSheet(); break;
      case 'dismiss-pwa-tip': uiState.pwaTipDismissed = true; if (uiState.view === 'home') render(); break;
    }
  }

  // ===== イベント委譲 =====
  document.addEventListener('click', function (e) {
    var t = e.target;
    var navBtn = t.closest('.nav-item');
    if (navBtn) { clearActiveSessions(); uiState.view = navBtn.getAttribute('data-nav'); render(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    var openListTab = t.closest('[data-open-list-tab]');
    if (openListTab) { clearActiveSessions(); uiState.listTab = openListTab.getAttribute('data-open-list-tab'); uiState.view = 'list'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    var listTabBtn = t.closest('[data-list-tab]');
    if (listTabBtn) { uiState.listTab = listTabBtn.getAttribute('data-list-tab'); render(); return; }

    var blockFilterBtn = t.closest('[data-block-filter]');
    if (blockFilterBtn) { uiState.blockFilter = blockFilterBtn.getAttribute('data-block-filter'); render(); return; }

    var openBlockBtn = t.closest('[data-open-block]');
    if (openBlockBtn) { uiState.activeBlockId = openBlockBtn.getAttribute('data-open-block'); uiState.blockReturnView = openBlockBtn.getAttribute('data-block-source') || 'blocks'; uiState.view = 'block-detail'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    var startLecBtn = t.closest('[data-start-lecture]');
    if (startLecBtn) { startLectureSession(startLecBtn.getAttribute('data-start-lecture'), 'block-detail'); return; }

    var revLecChk = t.closest('[data-reveal-lec-check]');
    if (revLecChk && uiState.lectureSession) { uiState.lectureSession.revealedChecks[revLecChk.getAttribute('data-reveal-lec-check')] = true; render(); return; }

    var toggleSyl = t.closest('[data-toggle-syllabus]');
    if (toggleSyl) { var sid = toggleSyl.getAttribute('data-toggle-syllabus'); var ok = storage.toggleSyllabusOk(sid); render(); showToast(sid + (ok ? ' を「自力OK」にしました' : ' のチェックを外しました')); return; }

    var sbq = t.closest('[data-start-block-quiz]');
    if (sbq) { var bs1 = findBlockSummary(getCurriculum(), sbq.getAttribute('data-start-block-quiz')); if (bs1) startQuizSession(bs1.questions, bs1.block.id + ' 仕訳演習', 'block-detail'); return; }

    var sbc = t.closest('[data-start-block-calc]');
    if (sbc) { var bs2 = findBlockSummary(getCurriculum(), sbc.getAttribute('data-start-block-calc')); if (bs2) startCalcSession(bs2.calculations, bs2.block.id + ' 計算ドリル', 'block-detail'); return; }

    var sbf = t.closest('[data-start-block-fc]');
    if (sbf) { var bs3 = findBlockSummary(getCurriculum(), sbf.getAttribute('data-start-block-fc')); if (bs3) startFlashcardSession(bs3.flashcards, bs3.block.id + ' 暗記カード', 'block-detail'); return; }

    var sbq2 = t.closest('[data-start-block-q2]');
    if (sbq2) { var bs4 = findBlockSummary(getCurriculum(), sbq2.getAttribute('data-start-block-q2')); if (bs4) startTableSession('q2', bs4.q2List, bs4.block.id + ' 第2問', 'block-detail'); return; }

    var sbq3 = t.closest('[data-start-block-q3]');
    if (sbq3) { var bs5 = findBlockSummary(getCurriculum(), sbq3.getAttribute('data-start-block-q3')); if (bs5) startTableSession('q3', bs5.q3List, bs5.block.id + ' 第3問', 'block-detail'); return; }

    var openQ2 = t.closest('[data-open-q2]');
    if (openQ2) {
      var id2 = openQ2.getAttribute('data-open-q2');
      var hit2 = q2List.filter(function (x) { return x.id === id2; });
      if (hit2.length) startTableSession('q2', hit2, '第2問（' + id2 + '）', uiState.view);
      return;
    }

    var openQ3 = t.closest('[data-open-q3]');
    if (openQ3) {
      var id3 = openQ3.getAttribute('data-open-q3');
      var hit3 = q3List.filter(function (x) { return x.id === id3; });
      if (hit3.length) startTableSession('q3', hit3, '第3問（' + id3 + '）', uiState.view);
      return;
    }

    var startMockBtn = t.closest('[data-start-mock]');
    if (startMockBtn) { startMockSession(startMockBtn.getAttribute('data-start-mock'), false); return; }

    var resumeMockBtn = t.closest('[data-resume-mock]');
    if (resumeMockBtn) { startMockSession(resumeMockBtn.getAttribute('data-resume-mock'), true); return; }

    var mockSecBtn = t.closest('[data-mock-section]');
    if (mockSecBtn && uiState.mockSession) { uiState.mockSession.section = mockSecBtn.getAttribute('data-mock-section'); render(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    var mockQ1Pill = t.closest('[data-mock-q1-idx]');
    if (mockQ1Pill && uiState.mockSession) { uiState.mockSession.q1Index = parseInt(mockQ1Pill.getAttribute('data-mock-q1-idx'), 10); render(); return; }

    var fcGradeBtn = t.closest('[data-fc-grade]');
    if (fcGradeBtn) { handleGradeFlashcard(fcGradeBtn.getAttribute('data-fc-grade')); return; }

    var filterBtn = t.closest('[data-list-filter]');
    if (filterBtn) { uiState.listFilter = filterBtn.getAttribute('data-list-filter'); render(); return; }

    var listBlockBtn = t.closest('[data-list-block]');
    if (listBlockBtn) { uiState.listBlock = listBlockBtn.getAttribute('data-list-block'); render(); return; }

    var openQBtn = t.closest('[data-open-question]');
    if (openQBtn) {
      var qId = openQBtn.getAttribute('data-open-question');
      var sv = openQBtn.getAttribute('data-source-view') || 'list';
      for (var i = 0; i < questions.length; i++) if (questions[i].id === qId) { startQuizSession([questions[i]], '個別演習（' + qId + '）', sv); break; }
      return;
    }

    var openCalcBtn = t.closest('[data-open-calc]');
    if (openCalcBtn) {
      var cid = openCalcBtn.getAttribute('data-open-calc');
      var hitC = calculations.filter(function (x) { return x.id === cid; });
      if (hitC.length) startCalcSession(hitC, '計算復習（' + cid + '）', 'review');
      return;
    }

    var pickerBtn = t.closest('[data-open-picker]');
    if (pickerBtn) { openAccountPicker(pickerBtn.getAttribute('data-open-picker'), parseInt(pickerBtn.getAttribute('data-row-index'), 10), pickerBtn.getAttribute('data-picker-ctx') || 'quiz'); return; }

    var pickAccBtn = t.closest('[data-pick-account]');
    if (pickAccBtn && uiState.picker.open) {
      var tgt = getActiveJournalTarget(uiState.picker.context);
      if (tgt && !tgt.locked) {
        tgt.entry[uiState.picker.side][uiState.picker.rowIndex].account = pickAccBtn.getAttribute('data-pick-account');
        if (uiState.quiz) uiState.quiz.validationError = '';
      }
      closeAccountPicker(); render(); return;
    }

    var tabBtn = t.closest('[data-sheet-tab]');
    if (tabBtn) { uiState.picker.tab = tabBtn.getAttribute('data-sheet-tab'); renderAccountSheet(); return; }

    var addRowBtn = t.closest('[data-add-row]');
    if (addRowBtn) {
      var aCtx = addRowBtn.getAttribute('data-row-ctx') || 'quiz';
      var aTgt = getActiveJournalTarget(aCtx);
      var aSide = addRowBtn.getAttribute('data-add-row');
      if (aTgt && !aTgt.locked && aTgt.entry[aSide].length < 4) { aTgt.entry[aSide].push({ account: '', amount: '' }); render(); }
      return;
    }

    var delRowBtn = t.closest('[data-remove-row]');
    if (delRowBtn) {
      var dCtx = delRowBtn.getAttribute('data-row-ctx') || 'quiz';
      var dTgt = getActiveJournalTarget(dCtx);
      var dSide = delRowBtn.getAttribute('data-remove-row');
      var dIdx = parseInt(delRowBtn.getAttribute('data-row-index'), 10);
      if (dTgt && !dTgt.locked && dTgt.entry[dSide].length > 1) { dTgt.entry[dSide].splice(dIdx, 1); render(); }
      return;
    }

    var zeroBtn = t.closest('[data-append-zeros]');
    if (zeroBtn) {
      var zCtx = zeroBtn.getAttribute('data-row-ctx') || 'quiz';
      var zTgt = getActiveJournalTarget(zCtx);
      var zSide = zeroBtn.getAttribute('data-append-zeros');
      var zIdx = parseInt(zeroBtn.getAttribute('data-row-index'), 10);
      if (zTgt && !zTgt.locked) {
        var curV = grading.parseAmount(zTgt.entry[zSide][zIdx].amount);
        zTgt.entry[zSide][zIdx].amount = curV <= 0 ? '1000' : (curV <= 9999999 ? String(curV * 1000) : String(curV));
        render();
      }
      return;
    }

    var copyDebitBtn = t.closest('[data-copy-debit]');
    if (copyDebitBtn) {
      var cCtx = copyDebitBtn.getAttribute('data-copy-debit');
      var cTgt = getActiveJournalTarget(cCtx);
      if (cTgt && !cTgt.locked) {
        var ds = grading.sumLines(cTgt.entry.debit);
        if (ds <= 0) { showToast('先に借方の金額を入力してください'); return; }
        cTgt.entry.credit[0].amount = String(ds);
        render(); showToast('貸方に ' + grading.formatAmount(ds) + '円 をコピーしました');
      }
      return;
    }

    var actionBtn = t.closest('[data-action]');
    if (actionBtn) { handleAction(actionBtn.getAttribute('data-action')); return; }
  });

  // 入力イベント（フォーカス維持）
  els.main.addEventListener('input', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]')) {
      var ctx = input.getAttribute('data-amount-ctx') || 'quiz';
      var tgt = getActiveJournalTarget(ctx);
      if (!tgt || tgt.locked) return;
      var side = input.getAttribute('data-amount-side');
      var idx = parseInt(input.getAttribute('data-row-index'), 10);
      tgt.entry[side][idx].amount = grading.toHalfWidthDigits(input.value).replace(/[^\d]/g, '');
      updateTotalsOnly(ctx);
      return;
    }
    if (input.matches('[data-calc-input]') && uiState.calcSession && !uiState.calcSession.submitted) {
      uiState.calcSession.inputValue = grading.toHalfWidthDigits(input.value).replace(/[ー－−△▲]/g, '-').replace(/[^-\d]/g, '');
      return;
    }
    if (input.matches('[data-table-cell]')) {
      var key = input.getAttribute('data-table-cell');
      var tCtx = input.getAttribute('data-table-ctx');
      if (tCtx === 'table-quiz' && uiState.tableSession && !uiState.tableSession.submitted) {
        uiState.tableSession.values[key] = input.value;
      } else if (tCtx === 'mock' && uiState.mockSession && !uiState.mockSession.submitted) {
        uiState.mockSession.tableValues[key] = input.value;
      }
    }
  });

  els.main.addEventListener('focusout', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]')) {
      var ctx = input.getAttribute('data-amount-ctx') || 'quiz';
      var tgt = getActiveJournalTarget(ctx);
      if (!tgt) return;
      var parsed = grading.parseAmount(tgt.entry[input.getAttribute('data-amount-side')][parseInt(input.getAttribute('data-row-index'), 10)].amount);
      input.value = parsed > 0 ? grading.formatAmount(parsed) : '';
    }
  });

  els.main.addEventListener('focusin', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]')) {
      var ctx = input.getAttribute('data-amount-ctx') || 'quiz';
      var tgt = getActiveJournalTarget(ctx);
      if (!tgt || tgt.locked) return;
      var parsed = grading.parseAmount(tgt.entry[input.getAttribute('data-amount-side')][parseInt(input.getAttribute('data-row-index'), 10)].amount);
      input.value = parsed > 0 ? String(parsed) : '';
    }
  });

  els.headerBackBtn.addEventListener('click', function () {
    var dest = 'home';
    if (uiState.view === 'quiz' && uiState.quiz) dest = uiState.quiz.returnView || 'home';
    else if (uiState.view === 'calc' && uiState.calcSession) dest = uiState.calcSession.returnView || 'home';
    else if (uiState.view === 'flashcard' && uiState.fcSession) dest = uiState.fcSession.returnView || 'home';
    else if (uiState.view === 'lecture' && uiState.lectureSession) dest = uiState.lectureSession.returnView || 'block-detail';
    else if (uiState.view === 'table-quiz' && uiState.tableSession) dest = uiState.tableSession.returnView || 'list';
    else if (uiState.view === 'mock') { dest = 'list'; uiState.listTab = 'mock'; }
    else if (uiState.view === 'block-detail') dest = uiState.blockReturnView || 'blocks';
    else if (uiState.view === 'summary' && uiState.summary) dest = uiState.summary.returnView || 'home';
    clearActiveSessions();
    uiState.view = dest;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  els.openSettingsBtn.addEventListener('click', openSettingsSheet);
  els.closeSettingsBtn.addEventListener('click', closeSettingsSheet);
  els.settingsBackdrop.addEventListener('click', function (e) { if (e.target === els.settingsBackdrop) closeSettingsSheet(); });
  els.closeAccountBtn.addEventListener('click', closeAccountPicker);
  els.accountBackdrop.addEventListener('click', function (e) { if (e.target === els.accountBackdrop) closeAccountPicker(); });
  els.accountSearchInput.addEventListener('input', function (e) { uiState.picker.query = e.target.value; renderAccountSheet(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (uiState.picker.open) closeAccountPicker();
      if (uiState.settingsOpen) closeSettingsSheet();
    }
  });

  if (pwa) {
    pwa.onChange(function () {
      updateOfflineBanner();
      if (uiState.settingsOpen) renderSettingsSheet();
      else if (uiState.view === 'home') render();
    });
    pwa.init();
    updateOfflineBanner();
  }

  render();
})(window);

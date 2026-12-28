/**
 * 簿記3級 ステップ学習 - アプリケーション制御 (Ver.0.6.2 Staging)
 * ---------------------------------------------------------
 * ・参考書型基礎テキスト（16章・全95ページ：62基本＋33補足・例題）
 * ・暗記188枚（重要度S/A/B/Cメタ付与） / 通常仕訳240問 / 計算76問 / 第2問40問 / 第3問10問
 * ・未見模試5回（独立バンク：Q1 75問・Q2 10問・Q3 5問を通常プール・本文から完全隔離）
 * ・読書進捗は独立キー bokiReadingProgress:v1、既存学習履歴 boki3_step_learning_v1 と無損失共存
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
  var foundationCourse = app.foundationCourse || { chapters: [], allPages: [], totalPages: 0 };
  var q2List = app.q2 || [];
  var q3List = app.q3 || [];
  var mocksList = app.mocks || [];
  var storage = app.storage;
  var grading = app.grading;
  var pwa = app.pwa;

  var appShellEl = document.querySelector('.app-shell');

  var STAGE_GROUPS = [
    { id: 'S1', title: 'Stage 1：入門（簿記の仕組み・帳簿）', blockIds: ['K01', 'K02'] },
    { id: 'S2', title: 'Stage 2：日々の取引（現金・商品・債権債務・手形）', blockIds: ['K03', 'K04', 'K05', 'K06'] },
    { id: 'S3', title: 'Stage 3：個別処理（固定資産・給与・税金・株式会社）', blockIds: ['K07', 'K08', 'K09', 'K10'] },
    { id: 'S4', title: 'Stage 4：原価と見積り（商品有高帳・貸倒引当金）', blockIds: ['K11', 'K12'] },
    { id: 'S5', title: 'Stage 5：決算（試算表・決算整理・財務諸表・締切）', blockIds: ['K13', 'K14', 'K15', 'K16'] }
  ];

  function getStageForBlock(blockId) {
    for (var i = 0; i < STAGE_GROUPS.length; i++) {
      if (STAGE_GROUPS[i].blockIds.indexOf(blockId) !== -1) return STAGE_GROUPS[i];
    }
    return STAGE_GROUPS[0];
  }

  // ===== アプリ状態 =====
  var uiState = {
    view: 'home',              // 'home'|'blocks'|'block-detail'|'reader'|'lecture'|'list'|'review'|'quiz'|'calc'|'flashcard'|'table-quiz'|'mock'|'summary'
    blockFilter: 'all',
    activeBlockId: 'K01',
    blockReturnView: 'blocks',
    listTab: 'journal',        // 'journal' | 'cards' | 'q2' | 'q3' | 'mock'
    listFilter: 'all',
    listBlock: 'all',
    cardImpFilter: 'all',      // 'all' | 'S' | 'A' | 'B' | 'C'
    readerSession: null,       // { pageId, recallRevealed, returnView, returnSnapshot }
    quiz: null,
    calcSession: null,
    fcSession: null,
    lectureSession: null,      // { lecture, stepIndex, revealedChecks: {}, returnView }
    tableSession: null,        // { kind:'q2'|'q3', queue, currentIndex, values:{}, submitted, lastGrade, returnView }
    mockSession: null,         // { mock, section:'q1'|'q2'|'q3', q1Index, q1Entries:{}, tableValues:{}, baseElapsedSec, resumedAtMs, elapsedSec, submitted, lastGrade, historyEntry }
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
    pendingBackup: null,       // { rawText, fileName, summary }
    backupError: '',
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

  function getMockLimitSec(mock) {
    return grading.getMockLimitSec(mock);
  }

  function computeMockTimeState(session, nowMs) {
    return grading.computeMockTimeState(session, nowMs);
  }

  function stopMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  function syncMockTimer(nowMs, skipAutoSubmit) {
    var ms = uiState.mockSession;
    if (!ms || ms.submitted || uiState.view !== 'mock') {
      stopMockTimer();
      return null;
    }
    var ts = computeMockTimeState(ms, nowMs);
    ms.elapsedSec = ts.elapsedSec;
    var clockEl = document.getElementById('mock-timer-clock');
    if (clockEl) {
      clockEl.textContent = '残り ' + formatTimer(ts.remainingSec);
      clockEl.classList.toggle('is-low', ts.remainingSec <= 300);
    }
    if (ts.expired && !skipAutoSubmit) {
      stopMockTimer();
      showToast('制限時間（' + Math.round(ts.limitSec / 60) + '分）に達したため自動採点します');
      handleSubmitMock(true);
    }
    return ts;
  }

  function startMockTimer() {
    stopMockTimer();
    var initial = syncMockTimer();
    if (!initial || initial.expired) return;
    mockTimerId = setInterval(function () {
      syncMockTimer();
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
    uiState.readerSession = null;
  }

  function openReaderPage(pageId, returnView, preserveExercise) {
    if (!foundationCourse || typeof foundationCourse.getPage !== 'function') {
      showToast('基礎テキストが読み込まれていません');
      return;
    }
    var targetId = pageId || foundationCourse.getFirstPageId('K01');
    var ctx = foundationCourse.getPageContext(targetId);
    if (!ctx) {
      showToast('該当ページが見つかりません');
      return;
    }
    var savedReturnView = returnView || 'home';
    if (!preserveExercise) {
      clearActiveSessions();
    } else {
      stopMockTimer();
    }
    uiState.activeBlockId = ctx.chapter.id;
    storage.markPageVisited(targetId, ctx.chapter.id);
    uiState.readerSession = {
      pageId: targetId,
      recallRevealed: false,
      returnView: savedReturnView,
      preserveExercise: Boolean(preserveExercise)
    };
    uiState.view = 'reader';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function buildUnitTestQueue(blockId) {
    // 独立模試（mocksList）は絶対に混ぜない。通常バンクのみから最大5問を抽出。
    var bJournal = questions.filter(function (q) { return q.blockId === blockId; });
    if (bJournal.length > 0) {
      return { kind: 'quiz', items: shuffleArray(bJournal).slice(0, Math.min(5, bJournal.length)) };
    }
    var bCalc = calculations.filter(function (c) { return c.blockId === blockId; });
    if (bCalc.length > 0) {
      return { kind: 'calc', items: shuffleArray(bCalc).slice(0, Math.min(5, bCalc.length)) };
    }
    var bCards = flashcards.filter(function (fc) { return fc.blockId === blockId; });
    return { kind: 'flashcard', items: shuffleArray(bCards).slice(0, Math.min(5, bCards.length)) };
  }
  app.buildUnitTestQueue = buildUnitTestQueue;

  function startUnitTest(blockId, returnView) {
    var built = buildUnitTestQueue(blockId);
    if (!built.items || built.items.length === 0) {
      showToast('この単元の確認テスト問題がありません');
      return;
    }
    var rv = returnView || 'block-detail';
    if (built.kind === 'quiz') {
      startQuizSession(built.items, blockId + ' 単元確認テスト（' + built.items.length + '問）', rv, null, blockId);
    } else if (built.kind === 'calc') {
      startCalcSession(built.items, blockId + ' 単元確認テスト（' + built.items.length + '問）', rv, null, blockId);
    } else {
      startFlashcardSession(built.items, blockId + ' 単元確認チェック（' + built.items.length + '枚）', rv, null);
    }
  }

  function findByIds(list, idArr) {
    var map = {};
    for (var i = 0; i < list.length; i++) map[list[i].id] = list[i];
    var out = [];
    for (var j = 0; j < (idArr || []).length; j++) {
      if (map[idArr[j]]) out.push(map[idArr[j]]);
    }
    return out;
  }

  function buildReadBackBtnHtml(kind, matId, blockId, syllabusIds) {
    if (!foundationCourse || typeof foundationCourse.findBestPageForMaterial !== 'function') return '';
    var pageId = foundationCourse.findBestPageForMaterial(kind, matId, blockId, syllabusIds);
    if (!pageId) return '';
    var pg = foundationCourse.getPage(pageId);
    var ctx = foundationCourse.getPageContext(pageId);
    if (!pg || !ctx) return '';
    return (
      '<button type="button" class="read-back-btn" data-read-back-page="' + escapeHtml(pageId) + '">' +
        '📖 この説明を基礎テキストで読む（' + escapeHtml(ctx.chapter.id + '：' + pg.title) + '）' +
      '</button>'
    );
  }

  function startQuizSession(questionList, modeLabel, returnView, returnPageId, unitTestBlockId) {
    if (!questionList || questionList.length === 0) { showToast('対象の仕訳問題がありません'); return; }
    clearActiveSessions();
    uiState.quiz = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      returnPageId: returnPageId || null,
      unitTestBlockId: unitTestBlockId || null,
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

  function startCalcSession(calcList, modeLabel, returnView, returnPageId, unitTestBlockId) {
    if (!calcList || calcList.length === 0) { showToast('対象の計算問題がありません'); return; }
    clearActiveSessions();
    uiState.calcSession = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      returnPageId: returnPageId || null,
      unitTestBlockId: unitTestBlockId || null,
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

  function startFlashcardSession(cardList, modeLabel, returnView, returnPageId) {
    if (!cardList || cardList.length === 0) { showToast('対象の暗記カードがありません'); return; }
    clearActiveSessions();
    uiState.fcSession = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      returnPageId: returnPageId || null,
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
      stepIndex: 0,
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

  function startTableSession(kind, list, modeLabel, returnView, returnPageId) {
    if (!list || list.length === 0) { showToast('対象の問題がありません'); return; }
    clearActiveSessions();
    uiState.tableSession = {
      kind: kind,
      modeLabel: modeLabel,
      returnView: returnView || 'list',
      returnPageId: returnPageId || null,
      queue: list.slice(),
      currentIndex: 0,
      values: {},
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

    var nowMs = Date.now();
    var session = {
      mock: mock,
      section: 'q1',
      q1Index: 0,
      q1Entries: q1Entries,
      tableValues: {},
      baseElapsedSec: 0,
      resumedAtMs: nowMs,
      elapsedSec: 0,
      submitted: false,
      lastGrade: null,
      historyEntry: null
    };

    if (resumeDraft) {
      var st = storage.loadState();
      if (st.mockDraft && st.mockDraft.mockId === mockId) {
        var limitSec = getMockLimitSec(mock);
        var savedElapsed = Math.min(limitSec, Math.max(0, Math.floor(Number(st.mockDraft.elapsedSec) || 0)));
        session.section = st.mockDraft.section || 'q1';
        session.q1Index = Number(st.mockDraft.q1Index) || 0;
        session.q1Entries = st.mockDraft.q1Entries || q1Entries;
        session.tableValues = st.mockDraft.tableValues || {};
        session.baseElapsedSec = savedElapsed;
        session.elapsedSec = savedElapsed;
        session.resumedAtMs = nowMs;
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
    var rStats = storage.getReadingStats(foundationCourse);
    var totalReview = stats.reviewCount + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length + rStats.reviewPages.length;

    if (totalReview > 0) {
      els.navReviewBadge.textContent = String(totalReview);
      els.navReviewBadge.classList.remove('hidden');
    } else {
      els.navReviewBadge.classList.add('hidden');
    }

    var isWide = uiState.view === 'table-quiz' || uiState.view === 'mock';
    if (appShellEl) appShellEl.classList.toggle('is-wide-view', isWide);

    var activeTab = (uiState.view === 'block-detail' || uiState.view === 'lecture' || uiState.view === 'reader') ? 'blocks' : uiState.view;
    for (var i = 0; i < els.navItems.length; i++) {
      els.navItems[i].classList.toggle('active', els.navItems[i].getAttribute('data-nav') === activeTab);
    }

    var isSessionView = uiState.view === 'quiz' || uiState.view === 'calc' || uiState.view === 'flashcard' ||
      uiState.view === 'lecture' || uiState.view === 'reader' || uiState.view === 'table-quiz' || uiState.view === 'mock';

    if (isSessionView) {
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.add('hidden');
      els.quizFooter.classList.remove('hidden');
      els.main.classList.add('has-quiz-footer');

      if (uiState.view === 'reader' && uiState.readerSession) {
        var rCtx = foundationCourse.getPageContext(uiState.readerSession.pageId);
        els.headerTitle.textContent = rCtx ? rCtx.chapter.title : '基礎テキスト';
        els.headerSubtitle.textContent = rCtx
          ? ('基礎テキスト ' + (rCtx.pageIndex + 1) + ' / ' + rCtx.chapter.pages.length + ' ページ')
          : '基礎テキスト';
      } else if (uiState.view === 'lecture' && uiState.lectureSession) {
        var lec = uiState.lectureSession.lecture;
        var totalSteps = lec.sections.length + (lec.checks && lec.checks.length > 0 ? 1 : 0);
        els.headerTitle.textContent = lec.title;
        els.headerSubtitle.textContent = '要点講義 ' + (uiState.lectureSession.stepIndex + 1) + ' / ' + totalSteps;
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
      var chInfo = foundationCourse.getChapter(uiState.activeBlockId);
      els.headerTitle.textContent = blk ? (blk.id + ' ' + blk.title) : '単元詳細';
      els.headerSubtitle.textContent = chInfo ? ('基礎テキスト ' + chInfo.pages.length + 'P・目安 ' + chInfo.estimatedReadMinutes + '分') : '';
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
        els.headerSubtitle.textContent = '読む→覚える→確認→演習（基礎テキスト95P）';
      } else if (uiState.view === 'blocks') {
        els.headerTitle.textContent = '学習ロードマップ（16章）';
        els.headerSubtitle.textContent = '読了 ' + rStats.readCount + '/' + rStats.totalPages + 'P ・ 確認 ' + rStats.rememberedCount + '/' + rStats.totalPages;
      } else if (uiState.view === 'list') {
        els.headerTitle.textContent = '演習問題・暗記・模試';
        els.headerSubtitle.textContent = '通常プールと未見模試を分離管理';
      } else if (uiState.view === 'review') {
        els.headerTitle.textContent = '復習・苦手対策';
        els.headerSubtitle.textContent = totalReview > 0 ? ('要復習・確認 ' + totalReview + ' 件') : 'すべての復習をクリアしています';
      }
    }
  }

  // ===== ホーム画面（参考書型「今日の学習」ファースト＋詳細統計折りたたみ） =====
  function renderHome() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var rStats = storage.getReadingStats(foundationCourse);
    var weakBlocks = storage.getWeakBlocks(syllabus, questions, calculations);
    var spaced = storage.getSpacedReviewItems(questions, calculations, flashcards);
    var totalQ = stats.totalQuestions;
    var randomCount = Math.min(10, totalQ);
    var totalReview = stats.reviewCount + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length + rStats.reviewPages.length;

    var target = rStats.resumeTarget;
    var curChapter = target ? target.chapter : foundationCourse.chapters[0];
    var curPage = target ? target.page : (curChapter && curChapter.pages ? curChapter.pages[0] : null);
    var curPageIdx = target ? target.pageIndex : 0;
    var curChStat = curChapter ? rStats.chapterStats[curChapter.id] : null;
    var curStage = curChapter ? getStageForBlock(curChapter.id) : STAGE_GROUPS[0];

    var coverCtaLabel = '最初から学習する（K01 1ページ目） →';
    var coverSubText = curPage ? ('まずは「' + curPage.title + '」から1テーマずつ進めます。') : '基礎テキストから順番に学びましょう。';
    if (!rStats.isFirstTime && curChapter && curPage) {
      if (rStats.allRead) {
        coverCtaLabel = '基礎テキストを振り返る（' + curChapter.id + '） →';
        coverSubText = '全95ページの通読を完了しました！弱点ページの復習や演習へ進めます。';
      } else {
        coverCtaLabel = '続きから学習する（' + curChapter.id + '：' + (curPageIdx + 1) + '/' + curChapter.pages.length + 'P） →';
        coverSubText = '次のテーマ：' + curPage.title + '（目安 ' + (curPage.estimatedMinutes || 3) + '分）';
      }
    }

    // 現在の章の縦ステップルート（最大4ページ＋章の演習）
    var routeRowsHtml = '';
    if (curChapter && curChapter.pages) {
      var startP = Math.max(0, Math.min(curPageIdx, Math.max(0, curChapter.pages.length - 4)));
      var endP = Math.min(curChapter.pages.length, startP + 4);
      for (var rp = startP; rp < endP; rp++) {
        var rPage = curChapter.pages[rp];
        var pRec = rStats.state.pages[rPage.id];
        var isRead = Boolean(pRec && pRec.readAt);
        var isNow = curPage && curPage.id === rPage.id && !rStats.allRead;
        var rowCls = isNow ? ' is-now' : (isRead ? ' is-done' : '');
        var subLabel = (pRec && pRec.selfCheck === 'remembered') ? '読了・確認OK' :
          ((pRec && pRec.selfCheck === 'review') ? '読了・まだ不安' : (isRead ? '読了' : '目安 ' + (rPage.estimatedMinutes || 3) + '分'));
        routeRowsHtml +=
          '<button type="button" class="route-item-btn' + rowCls + '" data-open-reader="' + escapeHtml(rPage.id) + '" data-reader-return="home">' +
            '<span class="route-badge">' + (isRead ? '✓' : (rp + 1)) + '</span>' +
            '<span class="route-text">' + escapeHtml(rPage.title) + '<span class="route-sub">' + escapeHtml(subLabel) + '</span></span>' +
            '<span class="route-chevron" aria-hidden="true">›</span>' +
          '</button>';
      }
      routeRowsHtml +=
        '<button type="button" class="route-item-btn' + (curChStat && curChStat.isCompleted ? ' is-now' : '') + '" data-open-block="' + escapeHtml(curChapter.id) + '" data-block-source="home">' +
          '<span class="route-badge">演</span>' +
          '<span class="route-text">' + escapeHtml(curChapter.id) + ' の暗記・演習・単元確認テストへ<span class="route-sub">全' + curChapter.pages.length + 'ページ目次とこの章の練習</span></span>' +
          '<span class="route-chevron" aria-hidden="true">›</span>' +
        '</button>';
    }

    // おすすめ復習・弱点提案カード（該当がある時のみ表示）
    var recommendHtml = '';
    if (totalReview > 0 || spaced.totalDue > 0 || weakBlocks.length > 0) {
      var recDesc = [];
      if (totalReview > 0) recDesc.push('要復習・確認 ' + totalReview + '件');
      if (spaced.totalDue > 0) recDesc.push('間隔復習おすすめ ' + spaced.totalDue + '件');
      if (weakBlocks.length > 0) recDesc.push('苦手単元：' + weakBlocks[0].block.id + ' ' + weakBlocks[0].block.shortTitle);
      recommendHtml =
        '<button type="button" class="action-card-btn action-card-btn--review" data-action="go-review">' +
          '<span class="action-card-icon" aria-hidden="true">↺</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">おすすめの復習・弱点対策 <span class="pill-count">' + Math.max(totalReview, spaced.totalDue) + '</span></span>' +
            '<span class="action-card-desc">' + escapeHtml(recDesc.join(' ／ ')) + '</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }

    // 詳細統計（折りたたみ内）
    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var dashOffset = circumference * (1 - stats.progressRate / 100);
    var accuracyDisplay = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';

    var blocksHtml = '';
    for (var i = 0; i < cur.blockSummaries.length; i++) {
      var bs = cur.blockSummaries[i];
      var chS = rStats.chapterStats[bs.block.id];
      var qTotal = bs.questions.length;
      var masteredPct = qTotal > 0 ? Math.round((bs.qMastered / qTotal) * 100) : Math.round(((chS ? chS.readCount : 0) / Math.max(1, chS ? chS.totalPages : 1)) * 100);
      var checkingPct = qTotal > 0 ? Math.round((bs.qChecking / qTotal) * 100) : 0;
      var metaText = '読了 ' + (chS ? chS.readCount + '/' + chS.totalPages : '0/0') + 'P' + (qTotal > 0 ? '・仕訳 ' + bs.qMastered + '/' + qTotal : '') + ' ›';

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
      '<div class="exam-scope-pill">' +
        '<span>2027年1月受験（2026年度版）対応：手形・小切手は対象／定率法は対象外／45・20・35配点</span>' +
      '</div>' +

      '<div class="section-row-head">' +
        '<h2 class="section-row-title">今日の学習</h2>' +
        '<span class="section-row-meta tabular-nums">読了 ' + rStats.readCount + ' / ' + rStats.totalPages + ' ページ</span>' +
      '</div>' +

      '<section class="today-cover" aria-label="今日の学習">' +
        '<div class="today-cover-top">' +
          '<div class="today-cover-copy">' +
            '<span class="today-cover-badge">' + escapeHtml(curStage.title.split('：')[0] + '・第' + (curChapter ? curChapter.order : 1) + '章 / 全16章') + '</span>' +
            '<h3 class="today-cover-title">' + escapeHtml(curChapter ? curChapter.title : 'K01 簿記の基本・借貸') + '</h3>' +
            '<p class="today-cover-sub">' + escapeHtml(coverSubText) + '</p>' +
          '</div>' +
          '<svg class="today-cover-art" viewBox="0 0 110 110" aria-hidden="true">' +
            '<circle cx="55" cy="55" r="49" fill="#ffffff18"/>' +
            '<g transform="rotate(10 55 55)">' +
              '<rect x="22" y="18" width="66" height="80" rx="8" fill="#123986"/>' +
              '<rect x="22" y="14" width="66" height="80" rx="7" fill="#fff"/>' +
              '<rect x="22" y="11" width="66" height="78" rx="7" fill="#c6f6ec"/>' +
              '<path d="M34 11V89M43 52H76M43 62H76M43 72H64" stroke="#59bcb3" stroke-width="3"/>' +
              '<path d="M64 11v27l7-5 7 5V11" fill="#ffac4d"/>' +
            '</g>' +
            '<path fill="#ffdb74" d="M16 10l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>' +
          '</svg>' +
        '</div>' +
        '<button type="button" class="today-cover-cta" data-open-reader="' + escapeHtml(curPage ? curPage.id : 'read-K01-01') + '" data-reader-return="home">' +
          escapeHtml(coverCtaLabel) +
        '</button>' +
      '</section>' +

      '<div class="tri-progress-grid" aria-label="3指標別の学習進捗">' +
        '<div class="tri-stat-card"><div class="tri-stat-val tabular-nums">' + rStats.readCount + ' / ' + rStats.totalPages + '</div><div class="tri-stat-label">テキスト読了</div></div>' +
        '<div class="tri-stat-card"><div class="tri-stat-val tabular-nums">' + rStats.rememberedCount + ' / ' + rStats.totalPages + '</div><div class="tri-stat-label">確認チェックOK</div></div>' +
        '<div class="tri-stat-card"><div class="tri-stat-val tabular-nums">' + stats.masteredCount + ' / ' + totalQ + '</div><div class="tri-stat-label">仕訳定着(2回+)</div></div>' +
      '</div>' +

      '<div class="section-row-head">' +
        '<h3 class="section-row-title">この単元の進め方</h3>' +
        '<button type="button" class="section-row-link" data-nav-jump="blocks">全16章を見る ›</button>' +
      '</div>' +
      '<div class="route-list">' + routeRowsHtml + '</div>' +

      recommendHtml +

      '<div class="section-row-head">' +
        '<h3 class="section-row-title">自由に練習する</h3>' +
        '<span class="section-row-meta">好きな問題へすぐ移動</span>' +
      '</div>' +
      '<div class="quick-grid">' +
        '<button type="button" class="quick-card-btn" data-open-list-tab="cards"><span>暗記カード</span><span class="quick-card-count tabular-nums">' + cur.fcTotal + '枚</span></button>' +
        '<button type="button" class="quick-card-btn" data-action="start-all-calcs"><span>計算ドリル</span><span class="quick-card-count tabular-nums">' + cur.calcTotal + '問</span></button>' +
        '<button type="button" class="quick-card-btn" data-action="start-random"><span>ランダム仕訳</span><span class="quick-card-count tabular-nums">' + randomCount + '問</span></button>' +
        '<button type="button" class="quick-card-btn" data-open-list-tab="mock"><span>Q2・Q3・模試</span><span class="quick-card-count tabular-nums">模試' + cur.mockTotal + '回</span></button>' +
      '</div>' +

      '<details class="stats-details">' +
        '<summary>詳細な学習成績・16単元別進捗</summary>' +
        '<div class="stats-details-body">' +
          '<section class="card hero-card" aria-label="詳細成績サマリー">' +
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
                '<div class="hero-greeting">Ver.0.6 Reading Staging（通常仕訳 ' + totalQ + '問）</div>' +
                '<div class="hero-headline" style="font-size:15px;margin-bottom:4px;">累計 ' + stats.totalAttempts + ' 回解答・正答率 ' + escapeHtml(accuracyDisplay) + '</div>' +
                '<p class="hero-mastery-note">※ 読了・自己確認・演習定着(2回+正解)は別指標で管理</p>' +
              '</div>' +
            '</div>' +
            '<div class="hero-sub-strip">' +
              '<span class="hero-mini-pill tabular-nums">読了 ' + rStats.readCount + '/' + rStats.totalPages + 'P</span>' +
              '<span class="hero-mini-pill tabular-nums">62項目OK ' + cur.syllabusOkCount + '/' + cur.syllabusTotal + '</span>' +
              '<span class="hero-mini-pill tabular-nums">暗記 ' + cur.fcOkCount + '/' + cur.fcTotal + '</span>' +
              '<span class="hero-mini-pill tabular-nums">計算 ' + cur.calcMastered + '/' + cur.calcTotal + '</span>' +
              '<span class="hero-mini-pill tabular-nums">Q2 ' + cur.q2Solved + '/' + cur.q2Total + '</span>' +
              '<span class="hero-mini-pill tabular-nums">Q3 ' + cur.q3Solved + '/' + cur.q3Total + '</span>' +
              '<span class="hero-mini-pill tabular-nums">模試 ' + cur.mockAttemptedUnique + '/' + cur.mockTotal + '</span>' +
            '</div>' +
          '</section>' +
          '<div class="category-list">' + blocksHtml + '</div>' +
          buildPwaTipCardHtml() +
        '</div>' +
      '</details>';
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
          '<p class="pwa-tip-desc">基礎テキスト95P・240仕訳・76計算・Q2/Q3・模試5回をオフライン対応</p>' +
        '</div>' +
        '<div class="pwa-tip-actions">' + actionBtnHtml +
          '<button type="button" class="icon-btn" data-action="dismiss-pwa-tip" aria-label="閉じる" style="width:32px;height:32px;">✕</button>' +
        '</div>' +
      '</section>'
    );
  }

  // ===== 学習ロードマップ（5ステージ・16章＋Stage 6 試験対策） =====
  function renderBlocks() {
    var cur = getCurriculum();
    var rStats = storage.getReadingStats(foundationCourse);
    var filters = [
      { key: 'all', label: 'すべて (16)' },
      { key: 'A', label: '優先A (14)' },
      { key: 'B', label: '優先B (2)' }
    ];
    var filterHtml = '';
    for (var f = 0; f < filters.length; f++) {
      filterHtml += '<button type="button" class="chip-btn' + (uiState.blockFilter === filters[f].key ? ' active' : '') + '" data-block-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var bsMap = {};
    for (var m = 0; m < cur.blockSummaries.length; m++) {
      bsMap[cur.blockSummaries[m].block.id] = cur.blockSummaries[m];
    }

    var stageSectionsHtml = '';
    for (var sg = 0; sg < STAGE_GROUPS.length; sg++) {
      var group = STAGE_GROUPS[sg];
      var groupCards = '';
      for (var bi = 0; bi < group.blockIds.length; bi++) {
        var bs = bsMap[group.blockIds[bi]];
        if (!bs) continue;
        if (uiState.blockFilter !== 'all' && bs.block.priority !== uiState.blockFilter) continue;
        var chStat = rStats.chapterStats[bs.block.id];
        var chObj = foundationCourse.getChapter(bs.block.id);
        var prioCls = bs.block.priority === 'A' ? 'block-priority-a' : 'block-priority-b';
        var readPct = chStat ? Math.round((chStat.readCount / Math.max(1, chStat.totalPages)) * 100) : 0;
        var qTotal = bs.questions.length;

        groupCards +=
          '<button type="button" class="block-card-btn" data-open-block="' + escapeHtml(bs.block.id) + '" data-block-source="blocks">' +
            '<div class="block-card-head">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                '<span class="block-id-badge">' + escapeHtml(bs.block.id) + '</span>' +
                '<span class="tag ' + prioCls + '">優先' + escapeHtml(bs.block.priority) + '</span>' +
                '<span class="tag tabular-nums">目安 ' + (chObj ? chObj.estimatedReadMinutes : 25) + '分</span>' +
                (chStat && chStat.isCompleted ? '<span class="tag tag--success">読了済</span>' : '') +
              '</div>' +
              '<span class="category-meta">読む・演習 ›</span>' +
            '</div>' +
            '<h3 class="block-card-title">' + escapeHtml(bs.block.title) + '</h3>' +
            '<div class="block-card-counts tabular-nums">' +
              '<span>読了 ' + (chStat ? chStat.readCount + '/' + chStat.totalPages : '0/0') + 'P</span>' +
              '<span>・確認 ' + (chStat ? chStat.rememberedCount + '/' + chStat.totalPages : '0/0') + '</span>' +
              (qTotal > 0 ? '<span>・仕訳定着 ' + bs.qMastered + '/' + qTotal + '</span>' : '') +
              (bs.calculations.length > 0 ? '<span>・計算 ' + bs.calcMastered + '/' + bs.calculations.length + '</span>' : '') +
            '</div>' +
            '<div class="bar-track">' +
              '<div class="bar-fill bar-fill--success" style="width: ' + readPct + '%"></div>' +
            '</div>' +
          '</button>';
      }
      if (groupCards) {
        stageSectionsHtml +=
          '<div class="stage-group-heading"><span>' + escapeHtml(group.title) + '</span></div>' +
          '<div class="question-list">' + groupCards + '</div>';
      }
    }

    var stage6Html =
      '<div class="stage-group-heading"><span>Stage 6：試験対策（K16通読後に推奨・自由アクセス可）</span></div>' +
      '<div class="question-list">' +
        '<button type="button" class="block-card-btn" data-open-list-tab="q2">' +
          '<div class="block-card-head"><span class="block-id-badge">第2問</span><span class="category-meta">40問 ›</span></div>' +
          '<h3 class="block-card-title">第2問 帳簿・伝票・勘定・台帳 演習</h3>' +
          '<div class="block-card-counts tabular-nums"><span>満点済 ' + cur.q2Solved + '/' + cur.q2Total + '問</span></div>' +
        '</button>' +
        '<button type="button" class="block-card-btn" data-open-list-tab="q3">' +
          '<div class="block-card-head"><span class="block-id-badge">第3問</span><span class="category-meta">10問 ›</span></div>' +
          '<h3 class="block-card-title">第3問 整理後試算表・精算表・B/S・P/L</h3>' +
          '<div class="block-card-counts tabular-nums"><span>満点済 ' + cur.q3Solved + '/' + cur.q3Total + '問</span></div>' +
        '</button>' +
        '<button type="button" class="block-card-btn" data-open-list-tab="mock">' +
          '<div class="block-card-head"><span class="block-id-badge">模試</span><span class="tag tag--warning">独立バンク</span></div>' +
          '<h3 class="block-card-title">未見模擬試験（60分・100点満点・全5回）</h3>' +
          '<div class="block-card-counts tabular-nums"><span>受験済 ' + cur.mockAttemptedUnique + '/' + cur.mockTotal + '回（通常演習とは完全分離）</span></div>' +
        '</button>' +
      '</div>';

    els.main.innerHTML =
      '<section class="card">' +
        '<div class="section-header">' +
          '<h2 class="section-title">参考書型 基礎テキスト進捗（全95ページ）</h2>' +
          '<span class="tag tag--success tabular-nums">読了 ' + rStats.readCount + ' / ' + rStats.totalPages + 'P（' + rStats.readRate + '%）</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill bar-fill--success" style="width: ' + rStats.readRate + '%"></div></div>' +
        '<p class="explanation-text" style="margin-top:8px;font-size:12px;">※ 読了・確認チェック・演習定着は別指標です。通読目安は約7時間35分（455分）、順番は推奨でどの章からも自由に学べます。</p>' +
      '</section>' +
      '<div class="filter-chips">' + filterHtml + '</div>' +
      stageSectionsHtml +
      stage6Html;
  }

  // ===== 単元詳細（章目次95P連携＋読了後の推奨演習＋単元確認テスト＋62項目チェック） =====
  function renderBlockDetail() {
    var cur = getCurriculum();
    var bs = findBlockSummary(cur, uiState.activeBlockId);
    if (!bs) { uiState.view = 'blocks'; render(); return; }
    var state = storage.loadState();
    var rStats = storage.getReadingStats(foundationCourse);
    var blk = bs.block;
    var ch = foundationCourse.getChapter(blk.id);
    var chStat = rStats.chapterStats[blk.id];
    var lec = lectures.getByBlock(blk.id);

    var startPageId = (chStat && chStat.firstUnread) ? chStat.firstUnread.page.id : (ch && ch.pages[0] ? ch.pages[0].id : null);
    var readBtnTitle = (chStat && chStat.readCount > 0 && !chStat.isCompleted)
      ? ('基礎テキストの続きを読む（' + (chStat.firstUnread.pageIndex + 1) + ' / ' + chStat.totalPages + 'P）')
      : ('基礎テキストを1ページ目から読む（全' + (ch ? ch.pages.length : 0) + 'P）');

    // 章内ページ目次
    var tocHtml = '';
    if (ch && ch.pages) {
      for (var p = 0; p < ch.pages.length; p++) {
        var pg = ch.pages[p];
        var pRec = rStats.state.pages[pg.id];
        var isRead = Boolean(pRec && pRec.readAt);
        var isNext = chStat && chStat.firstUnread && chStat.firstUnread.page.id === pg.id;
        var stText = (pRec && pRec.selfCheck === 'remembered') ? '確認OK' :
          ((pRec && pRec.selfCheck === 'review') ? 'まだ不安' : (isRead ? '読了' : (pg.type === 'worked' ? '補足・例題' : '基本')));
        tocHtml +=
          '<button type="button" class="route-item-btn' + (isNext ? ' is-now' : (isRead ? ' is-done' : '')) + '" data-open-reader="' + escapeHtml(pg.id) + '" data-reader-return="block-detail">' +
            '<span class="route-badge">' + (isRead ? '✓' : (p + 1)) + '</span>' +
            '<span class="route-text">' + escapeHtml(pg.title) + '<span class="route-sub">' + escapeHtml(stText + ' ・ 約' + (pg.estimatedMinutes || 3) + '分') + '</span></span>' +
            '<span class="route-chevron" aria-hidden="true">›</span>' +
          '</button>';
      }
    }

    // 読了後の推奨演習導線（暗記→基本仕訳→計算→Q2→単元確認テスト）
    var launchHtml = '';
    if (startPageId) {
      launchHtml +=
        '<button type="button" class="action-card-btn action-card-btn--primary" data-open-reader="' + escapeHtml(startPageId) + '" data-reader-return="block-detail">' +
          '<span class="action-card-icon" aria-hidden="true">📖</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">' + escapeHtml(readBtnTitle) + '</span>' +
            '<span class="action-card-desc">読了 ' + (chStat ? chStat.readCount + '/' + chStat.totalPages : '0/0') + 'P・確認OK ' + (chStat ? chStat.rememberedCount + '/' + chStat.totalPages : '0/0') + '（目安 ' + (ch ? ch.estimatedReadMinutes : 25) + '分）</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.flashcards.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-fc="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">🃏</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">① 暗記カード（' + bs.flashcards.length + '枚）</span>' +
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
            '<span class="action-card-title">② 通常仕訳演習（' + bs.questions.length + '問）</span>' +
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
            '<span class="action-card-title">③ 計算ドリル（' + bs.calculations.length + '問）</span>' +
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
            '<span class="action-card-title">④ 第2問 帳簿・台帳演習（' + bs.q2List.length + '問）</span>' +
            '<span class="action-card-desc">セル別採点・解説付き</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    var ut = chStat ? chStat.unitTest : null;
    var utDesc = ut ? ('最高 ' + ut.bestRate + '%（受験 ' + ut.attempts + '回）※通常問題から抽出・模試除外') : 'この章の通常問題から最大5問をランダム出題（模試除外）';
    launchHtml +=
      '<button type="button" class="action-card-btn" data-start-unit-test="' + escapeHtml(blk.id) + '">' +
        '<span class="action-card-icon" aria-hidden="true">🎯</span>' +
        '<span class="action-card-text">' +
          '<span class="action-card-title">⑤ 単元確認テスト（最大5問）</span>' +
          '<span class="action-card-desc">' + escapeHtml(utDesc) + '</span>' +
        '</span>' +
        '<span class="action-card-arrow" aria-hidden="true">›</span>' +
      '</button>';

    if (bs.q3List.length > 0) {
      launchHtml +=
        '<button type="button" class="action-card-btn" data-start-block-q3="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">📊</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">第3問 総合演習（' + bs.q3List.length + '問・任意）</span>' +
            '<span class="action-card-desc">※初回の全範囲総合はK16通読後を推奨</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (lec) {
      launchHtml +=
        '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-start-lecture="' + escapeHtml(blk.id) + '">要点まとめ講義を見る（旧' + lec.sections.length + '概念）</button>';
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

    var nextChapterBtn = (ch && ch.nextBlockId)
      ? '<button type="button" class="btn btn-secondary" data-open-block="' + escapeHtml(ch.nextBlockId) + '" data-block-source="blocks">次の章へ進む（' + escapeHtml(ch.nextBlockId) + '） →</button>'
      : '';

    els.main.innerHTML =
      '<section class="card">' +
        '<div class="q-item-meta">' +
          '<span class="block-id-badge">' + escapeHtml(blk.id) + '</span>' +
          '<span class="tag ' + (blk.priority === 'A' ? 'block-priority-a' : 'block-priority-b') + '">優先' + escapeHtml(blk.priority) + '</span>' +
          '<span class="tag tabular-nums">通読目安 ' + (ch ? ch.estimatedReadMinutes : 25) + '分</span>' +
        '</div>' +
        '<h2 style="margin:6px 0;font-size:17px;font-weight:800;">' + escapeHtml(blk.title) + '</h2>' +
        '<div class="hint-box" style="margin-top:4px;"><strong>到達ゴール：</strong>' + escapeHtml(ch ? ch.goal : blk.goal) + '</div>' +
      '</section>' +
      '<section class="action-stack">' + launchHtml + '</section>' +
      '<div class="section-row-head"><h3 class="section-row-title">この章の基礎テキスト目次（全' + (ch ? ch.pages.length : 0) + 'ページ）</h3></div>' +
      '<div class="route-list">' + tocHtml + '</div>' +
      nextChapterBtn +
      '<details class="stats-details">' +
        '<summary>独自62項目 自力OKチェック（' + bs.syllabusOk + ' / ' + bs.syllabusItems.length + '）</summary>' +
        '<div class="stats-details-body"><div class="syllabus-check-list">' + syllabusListHtml + '</div></div>' +
      '</details>';
  }

  // ===== 軽量インラインSVG図解（K01・K14） =====
  function buildDiagramSvg(pageId) {
    if (pageId === 'read-K01-01' || pageId === 'read-K01-03') {
      return (
        '<div class="svg-diagram-box" aria-label="貸借対照表と損益計算書の構造図">' +
          '<svg viewBox="0 0 360 130" role="img">' +
            '<text x="90" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">貸借対照表（B/S：ある時点）</text>' +
            '<rect x="10" y="24" width="78" height="94" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>' +
            '<text x="49" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1E40AF">資産</text>' +
            '<text x="49" y="86" text-anchor="middle" font-size="9.5" fill="#1E40AF">(財産・権利)</text>' +
            '<rect x="92" y="24" width="78" height="44" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
            '<text x="131" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">負債</text>' +
            '<text x="131" y="60" text-anchor="middle" font-size="9" fill="#92400E">(支払義務)</text>' +
            '<rect x="92" y="72" width="78" height="46" rx="6" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.5"/>' +
            '<text x="131" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5B21B6">純資産</text>' +
            '<text x="131" y="109" text-anchor="middle" font-size="9" fill="#5B21B6">(資産−負債)</text>' +
            '<text x="270" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">損益計算書（P/L：一定期間）</text>' +
            '<rect x="190" y="24" width="78" height="62" rx="6" fill="#FFE4E6" stroke="#E11D48" stroke-width="1.5"/>' +
            '<text x="229" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#9F1239">費用</text>' +
            '<rect x="190" y="90" width="78" height="28" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>' +
            '<text x="229" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">当期純利益</text>' +
            '<rect x="272" y="24" width="78" height="94" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>' +
            '<text x="311" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">収益</text>' +
            '<text x="311" y="86" text-anchor="middle" font-size="9.5" fill="#166534">(売上など)</text>' +
          '</svg>' +
        '</div>'
      );
    }
    if (pageId === 'read-K01-07') {
      return (
        '<div class="svg-diagram-box" aria-label="借方と貸方のホームポジション図">' +
          '<svg viewBox="0 0 360 116" role="img">' +
            '<rect x="10" y="10" width="165" height="96" rx="8" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.8"/>' +
            '<text x="92" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">借方（左）が増える</text>' +
            '<text x="92" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">資産 ＋ ・ 費用 ＋</text>' +
            '<text x="92" y="82" text-anchor="middle" font-size="10.5" fill="#475569">負債 − / 純資産 − / 収益 −</text>' +
            '<rect x="185" y="10" width="165" height="96" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.8"/>' +
            '<text x="267" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#6D28D9">貸方（右）が増える</text>' +
            '<text x="267" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">負債＋ ・ 純資産＋ ・ 収益＋</text>' +
            '<text x="267" y="82" text-anchor="middle" font-size="10.5" fill="#475569">資産 − / 費用 −</text>' +
          '</svg>' +
        '</div>'
      );
    }
    if (pageId === 'read-K14-01' || pageId === 'read-K14-01-x06' || pageId === 'read-K14-01-x07' || pageId === 'read-K14-01-x08' || pageId === 'read-K14-01-x09') {
      return (
        '<div class="svg-diagram-box" aria-label="経過勘定の12か月タイムライン図">' +
          '<svg viewBox="0 0 360 112" role="img">' +
            '<line x1="20" y1="54" x2="340" y2="54" stroke="#334155" stroke-width="2"/>' +
            '<line x1="20" y1="42" x2="20" y2="66" stroke="#334155" stroke-width="2"/>' +
            '<line x1="210" y1="36" x2="210" y2="72" stroke="#DC2626" stroke-width="2.5"/>' +
            '<line x1="340" y1="42" x2="340" y2="66" stroke="#334155" stroke-width="2"/>' +
            '<rect x="24" y="24" width="182" height="22" rx="5" fill="#DBEAFE"/>' +
            '<text x="115" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#1E40AF">当期（12か月）</text>' +
            '<rect x="214" y="24" width="122" height="22" rx="5" fill="#FEF3C7"/>' +
            '<text x="275" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">翌期</text>' +
            '<text x="210" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#DC2626">決算日</text>' +
            '<text x="115" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">未払・未収 → 当期分を足す（見越）</text>' +
            '<text x="275" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">前払・前受 → 翌期分を除く（繰延）</text>' +
          '</svg>' +
        '</div>'
      );
    }
    return '';
  }

  // ===== 1ページ1テーマ 基礎テキスト読書画面 =====
  function renderReader() {
    var rs = uiState.readerSession;
    if (!rs) return;
    var pg = foundationCourse.getPage(rs.pageId);
    var ctx = foundationCourse.getPageContext(rs.pageId);
    if (!pg || !ctx) { uiState.view = 'home'; render(); return; }

    var ch = ctx.chapter;
    var pIdx = ctx.pageIndex;
    var pTotal = ch.pages.length;
    var pct = Math.round(((pIdx + 1) / pTotal) * 100);
    var rState = storage.loadReadingState();
    var pRec = rState.pages[pg.id] || { readAt: null, selfCheck: 'unanswered' };

    var sylTagsHtml = (pg.syllabusIds || []).map(function (s) {
      return '<span class="tag tag--blue">' + escapeHtml(s) + '</span>';
    }).join('');

    var expParasHtml = String(pg.explanation || '').split(/\n+/).map(function (para) {
      return '<p>' + escapeHtml(para) + '</p>';
    }).join('');

    var mustHtml = (pg.mustMemorize && pg.mustMemorize.length > 0)
      ? '<div><h3 class="reader-block-heading">📌 ここを覚える（必須ルール）</h3><div class="memorize-list">' +
          pg.mustMemorize.map(function (m) { return '<div class="memorize-item">' + escapeHtml(m) + '</div>'; }).join('') +
        '</div></div>'
      : '';

    var stepsHtml = (pg.solvingSteps && pg.solvingSteps.length > 0)
      ? '<ol class="solving-steps-list">' + pg.solvingSteps.map(function (st) { return '<li>' + escapeHtml(st) + '</li>'; }).join('') + '</ol>'
      : '';

    var miniTablesHtml = '';
    if (Array.isArray(pg.miniTables) && pg.miniTables.length > 0) {
      for (var t = 0; t < pg.miniTables.length; t++) {
        var mt = pg.miniTables[t];
        var ths = (mt.columns || []).map(function (col) { return '<th>' + escapeHtml(col) + '</th>'; }).join('');
        var trs = (mt.rows || []).map(function (row) {
          return '<tr>' + row.map(function (cell) {
            return '<td>' + escapeHtml(cell == null ? '—' : String(cell)) + '</td>';
          }).join('') + '</tr>';
        }).join('');
        miniTablesHtml +=
          '<div class="reader-mini-table-wrap">' +
            (mt.title ? '<div style="padding:7px 10px;font-size:12px;font-weight:800;background:#F1F5F9;border-bottom:1px solid #E2E8F0;">' + escapeHtml(mt.title) + '</div>' : '') +
            '<table class="reader-mini-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table>' +
          '</div>';
      }
    }

    var workedHtml = pg.workedExample
      ? '<div class="worked-example-box">' +
          '<h3 class="reader-block-heading" style="color:#114B46;">✏ 例題と解き方</h3>' +
          '<p class="worked-example-text">' + escapeHtml(pg.workedExample) + '</p>' +
          stepsHtml +
          miniTablesHtml +
        '</div>'
      : miniTablesHtml;

    var mistakesHtml = (pg.commonMistakes && pg.commonMistakes.length > 0)
      ? '<div class="mistake-card"><strong>⚠ 間違いやすいポイント</strong><ul>' +
          pg.commonMistakes.map(function (cm) { return '<li>' + escapeHtml(cm) + '</li>'; }).join('') +
        '</ul></div>'
      : '';

    var detailHtml = pg.detailNote
      ? '<details class="detail-note-box"><summary>詳細補足を見る（必要なときだけ開く）</summary><p class="detail-note-body">' + escapeHtml(pg.detailNote) + '</p></details>'
      : '';

    // ページ内ミニ確認（答えを見るまで答え・解説非表示）
    var recallHtml = '';
    if (pg.recall) {
      var selfCheckArea = rs.recallRevealed
        ? '<div class="flashcard-answer-box" style="margin-top:4px;">' +
            '<p class="flashcard-answer-main">' + escapeHtml(pg.recall.answer) + '</p>' +
            '<p class="flashcard-answer-detail">' + escapeHtml(pg.recall.explanation) + '</p>' +
          '</div>' +
          '<div style="font-size:11.5px;color:#78350F;font-weight:700;">自己評価（本試験の成績とは別に記録します）</div>' +
          '<div class="self-check-row">' +
            '<button type="button" class="self-check-btn' + (pRec.selfCheck === 'remembered' ? ' is-remembered' : '') + '" data-reader-check="remembered">覚えた ✓</button>' +
            '<button type="button" class="self-check-btn' + (pRec.selfCheck === 'review' ? ' is-review' : '') + '" data-reader-check="review">まだ不安</button>' +
          '</div>'
        : '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="reveal-reader-recall">答えと解説を見る</button>';

      recallHtml =
        '<div class="recall-card">' +
          '<div class="q-item-meta"><span class="tag tag--warning">自分で答えてみる（確認1問）</span>' +
            (pRec.selfCheck === 'remembered' ? '<span class="tag tag--success">覚えた済</span>' : (pRec.selfCheck === 'review' ? '<span class="tag tag--danger">まだ不安</span>' : '')) +
          '</div>' +
          '<p class="recall-prompt">' + escapeHtml(pg.recall.prompt) + '</p>' +
          selfCheckArea +
        '</div>';
    }

    // このページの範囲の演習リンク（suggestedMaterialIdsのみ・空は非表示・模試除外）
    var sug = pg.suggestedMaterialIds || {};
    var pracBtns = '';
    if (sug.cards && sug.cards.length > 0) pracBtns += '<button type="button" class="reader-practice-btn" data-reader-prac="cards">🃏 暗記カード (' + sug.cards.length + ')</button>';
    if (sug.journal && sug.journal.length > 0) pracBtns += '<button type="button" class="reader-practice-btn" data-reader-prac="journal">✎ 基本仕訳 (' + sug.journal.length + ')</button>';
    if (sug.calculation && sug.calculation.length > 0) pracBtns += '<button type="button" class="reader-practice-btn" data-reader-prac="calculation">🧮 計算 (' + sug.calculation.length + ')</button>';
    if (sug.q2 && sug.q2.length > 0) pracBtns += '<button type="button" class="reader-practice-btn" data-reader-prac="q2">📋 第2問 (' + sug.q2.length + ')</button>';
    if (sug.q3 && sug.q3.length > 0) pracBtns += '<button type="button" class="reader-practice-btn" data-reader-prac="q3">📊 第3問 (' + sug.q3.length + ')</button>';

    var practiceBoxHtml = pracBtns
      ? '<div class="reader-practice-card">' +
          '<div style="font-size:12.5px;font-weight:800;color:#1E3A8A;">このページの範囲をすぐ練習する（終わったらこのページへ戻れます）</div>' +
          '<div class="reader-practice-btns">' + pracBtns + '</div>' +
          (ch.id === 'K15' && sug.q3 && sug.q3.length > 0 ? '<div style="font-size:11.5px;color:var(--text-secondary);">※ 第3問の全範囲総合はK16通読後の挑戦を推奨します。</div>' : '') +
        '</div>'
      : '';

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<button type="button" class="section-row-link" style="padding:0;" data-open-block="' + escapeHtml(ch.id) + '" data-block-source="blocks">☰ ' + escapeHtml(ch.id) + ' 目次</button>' +
          '<span class="tabular-nums">' + (pIdx + 1) + ' / ' + pTotal + ' ページ（約' + (pg.estimatedMinutes || 3) + '分）</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +

      '<article class="reader-article">' +
        '<div class="q-item-meta">' +
          '<span class="block-id-badge">' + escapeHtml(ch.id) + '</span>' +
          '<span class="tag">' + (pg.type === 'worked' ? '補足・例題' : '基本ページ') + '</span>' +
          sylTagsHtml +
          (pRec.readAt ? '<span class="tag tag--success">読了済</span>' : '') +
        '</div>' +
        '<h2 class="reader-page-title">' + escapeHtml(pg.title) + '</h2>' +
        '<div class="reader-explanation">' + expParasHtml + '</div>' +
        buildDiagramSvg(pg.id) +
        mustHtml +
        workedHtml +
        mistakesHtml +
        detailHtml +
        recallHtml +
        practiceBoxHtml +
        buildSourceRefsHtml(pg.sourceRefs) +
      '</article>';

    var prevBtnLabel = pIdx > 0 ? '← 前のページ' : '← 章目次へ';
    var isLastPageInChapter = pIdx >= pTotal - 1;
    var nextBtnLabel = isLastPageInChapter ? '読了して章の演習へ ✓' : '読了して次へ →';
    els.quizFooter.innerHTML =
      '<div class="quiz-footer-dual">' +
        '<button type="button" class="btn btn-secondary" data-action="reader-prev">' + prevBtnLabel + '</button>' +
        '<button type="button" class="btn btn-primary" data-action="reader-next">' + nextBtnLabel + '</button>' +
      '</div>';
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

  // ===== 演習・模試タブ（仕訳240 / 暗記188 / 第2問40 / 第3問10 / 未見模試5） =====
  function renderList() {
    var modeTabsHtml =
      '<div class="mode-tabs" role="tablist" aria-label="演習種別">' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'journal' ? ' active' : '') + '" data-list-tab="journal">仕訳(' + questions.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'cards' ? ' active' : '') + '" data-list-tab="cards">暗記(' + flashcards.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'q2' ? ' active' : '') + '" data-list-tab="q2">第2問(' + q2List.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'q3' ? ' active' : '') + '" data-list-tab="q3">第3問(' + q3List.length + ')</button>' +
        '<button type="button" class="mode-tab-btn' + (uiState.listTab === 'mock' ? ' active' : '') + '" data-list-tab="mock">模試(' + mocksList.length + ')</button>' +
      '</div>';

    if (uiState.listTab === 'cards') { renderCardsList(modeTabsHtml); return; }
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

  function renderCardsList(modeTabsHtml) {
    var st = storage.loadState();
    var tiers = { S: 0, A: 0, B: 0, C: 0 };
    for (var i = 0; i < flashcards.length; i++) {
      var imp = flashcards[i].importance || 'B';
      if (tiers[imp] !== undefined) tiers[imp] += 1;
    }
    var filters = [
      { key: 'all', label: 'すべて (' + flashcards.length + ')' },
      { key: 'S', label: '重要度S (' + tiers.S + ')' },
      { key: 'A', label: '重要度A (' + tiers.A + ')' },
      { key: 'B', label: '重要度B (' + tiers.B + ')' },
      { key: 'C', label: '重要度C (' + tiers.C + ')' }
    ];
    var chipsHtml = filters.map(function (fl) {
      return '<button type="button" class="chip-btn' + (uiState.cardImpFilter === fl.key ? ' active' : '') + '" data-card-imp-filter="' + fl.key + '">' + escapeHtml(fl.label) + '</button>';
    }).join('');

    var filtered = flashcards.filter(function (c) {
      return uiState.cardImpFilter === 'all' || (c.importance || 'B') === uiState.cardImpFilter;
    });

    var previewHtml = filtered.slice(0, 40).map(function (c) {
      var rec = st.flashcardRecords[c.id];
      var isOk = rec && rec.confidence === 'ok';
      var imp = c.importance || 'B';
      return (
        '<button type="button" class="question-list-item" data-open-single-card="' + escapeHtml(c.id) + '">' +
          '<span class="q-status-dot ' + (isOk ? 'q-status-dot--correct' : 'q-status-dot--unanswered') + '">' + (isOk ? '✓' : escapeHtml(imp)) + '</span>' +
          '<span class="q-item-body">' +
            '<span class="q-item-meta">' +
              '<span class="imp-badge imp-badge--' + escapeHtml(imp) + '">重要度' + escapeHtml(imp) + '</span>' +
              '<span class="tag tag--blue">' + escapeHtml(c.blockId + ' ' + c.syllabusId) + '</span>' +
              '<span class="tag">' + escapeHtml(c.id) + '</span>' +
            '</span>' +
            '<span class="q-item-title">' + escapeHtml(c.front) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    els.main.innerHTML = modeTabsHtml +
      '<div class="filter-chips">' + chipsHtml + '</div>' +
      '<button type="button" class="btn btn-primary" data-action="start-filtered-cards">選択中（' + filtered.length + '枚）を暗記カード演習</button>' +
      '<div class="question-list">' + previewHtml + '</div>' +
      (filtered.length > 40 ? '<div class="card" style="padding:10px;text-align:center;font-size:12px;color:var(--text-secondary);">ほか ' + (filtered.length - 40) + ' 枚は上の「暗記カード演習」ボタンで全件学習できます。</div>' : '');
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
      '<div class="card" style="padding:12px;"><div style="font-size:12.5px;color:var(--text-secondary);line-height:1.6;"><strong>独立バンク保証：</strong>模試5回の全問題（第1問75仕訳・第2問10題・第3問5題）は通常の練習問題と完全隔離されています。提出まで答案・解説・正答ヒントタイトルは非表示です。<br><strong>タイマー仕様：</strong>受験中の残り時間は実経過時間（端末時刻）で計測し、バックグラウンド復帰時にも自動再計算します。「中断保存」すると経過時間をその時点で停止・保存し、再開時に続きから計測します。制限時間（60分）到達時は自動採点します。</div></div>' +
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

  // ===== 復習画面（苦手単元・間隔復習・読書まだ不安・仕訳・計算・第2問・第3問） =====
  function renderReview() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var rStats = storage.getReadingStats(foundationCourse);
    var weakBlocks = storage.getWeakBlocks(syllabus, questions, calculations);
    var spaced = storage.getSpacedReviewItems(questions, calculations, flashcards);
    var totalReview = stats.reviewQuestions.length + cur.calcReviewList.length + cur.q2ReviewList.length + cur.q3ReviewList.length + rStats.reviewPages.length;

    if (totalReview === 0 && spaced.totalDue === 0 && weakBlocks.length === 0) {
      els.main.innerHTML =
        '<div class="card empty-state">' +
          '<div class="empty-state-icon" aria-hidden="true">✓</div>' +
          '<h2 class="empty-state-title">要復習の項目はありません！</h2>' +
          '<p class="empty-state-desc">基礎テキストで「まだ不安」にしたページや、間違えた仕訳・計算・第2問・第3問が自動で集まります。</p>' +
          '<button type="button" class="btn btn-primary" data-action="go-home">今日の学習へ戻る</button>' +
        '</div>';
      return;
    }

    var html = '';

    if (weakBlocks.length > 0) {
      var weakRows = weakBlocks.slice(0, 3).map(function (wb) {
        var firstP = foundationCourse.getFirstPageId(wb.block.id);
        return (
          '<div class="summary-row" style="flex-direction:column;align-items:stretch;gap:6px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
              '<strong style="font-size:13.5px;">' + escapeHtml(wb.block.id + ' ' + wb.block.title) + '</strong>' +
              '<span class="tag tag--danger tabular-nums">正答率 ' + wb.accuracy + '%（要復習 ' + wb.wrongCount + '）</span>' +
            '</div>' +
            '<div style="display:flex;gap:6px;">' +
              (firstP ? '<button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-open-reader="' + escapeHtml(firstP) + '" data-reader-return="review">📖 基礎テキスト</button>' : '') +
              '<button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-open-block="' + escapeHtml(wb.block.id) + '" data-block-source="review">単元演習へ</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      html += '<section class="card"><div class="section-header"><h2 class="section-title">苦手単元（自動抽出）</h2><span class="tag tag--warning">優先対策</span></div><div class="summary-list">' + weakRows + '</div></section>';
    }

    if (spaced.totalDue > 0) {
      html +=
        '<section class="card">' +
          '<div class="section-header"><h2 class="section-title">間隔復習のおすすめ（当日・1日・3日・7日）</h2><span class="tag tag--blue tabular-nums">' + spaced.totalDue + '件</span></div>' +
          '<div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:10px;">仕訳 ' + spaced.dueJournal.length + '問 ・ 計算 ' + spaced.dueCalc.length + '問 ・ 暗記カード ' + spaced.dueCards.length + '枚</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            (spaced.dueJournal.length > 0 ? '<button type="button" class="btn btn-primary btn-sm" data-action="start-spaced-journal">仕訳を復習(' + spaced.dueJournal.length + ')</button>' : '') +
            (spaced.dueCalc.length > 0 ? '<button type="button" class="btn btn-secondary btn-sm" data-action="start-spaced-calc">計算を復習(' + spaced.dueCalc.length + ')</button>' : '') +
            (spaced.dueCards.length > 0 ? '<button type="button" class="btn btn-secondary btn-sm" data-action="start-spaced-cards">カードを復習(' + spaced.dueCards.length + ')</button>' : '') +
          '</div>' +
        '</section>';
    }

    if (rStats.reviewPages.length > 0) {
      var rpHtml = rStats.reviewPages.map(function (entry) {
        return '<button type="button" class="question-list-item" data-open-reader="' + escapeHtml(entry.page.id) + '" data-reader-return="review"><span class="q-status-dot q-status-dot--review">読</span><span class="q-item-body"><span class="q-item-meta"><span class="tag tag--blue">' + escapeHtml(entry.chapter.id) + ' 基礎テキスト</span><span class="tag tag--warning">まだ不安</span></span><span class="q-item-title">' + escapeHtml(entry.page.title) + '</span></span></button>';
      }).join('');
      html += '<div class="card"><div class="section-header"><h2 class="section-title">基礎テキスト「まだ不安」ページ</h2><span class="tag tag--warning">' + rStats.reviewPages.length + 'P</span></div></div><div class="question-list">' + rpHtml + '</div>';
    }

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

    var readBackTbl = (uiState.view === 'table-quiz' && exercise.kind)
      ? buildReadBackBtnHtml(exercise.kind, exercise.id, (exercise.blockIds && exercise.blockIds[0]) || 'K01', exercise.syllabusIds)
      : '';

    return (
      '<div class="explanation-box">' +
        '<h4 class="explanation-heading">セル別採点・解説（' + gradeResult.correctCells + ' / ' + gradeResult.totalCells + ' セル正解）</h4>' +
        '<div class="cell-explain-list">' + rows + '</div>' +
        readBackTbl +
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

    var scoredCount = 0;
    var sbMap = ex.scoreByCell || {};
    for (var sci = 0; sci < (ex.cells || []).length; sci++) {
      if ((Number(sbMap[ex.cells[sci].id]) || 0) > 0) scoredCount += 1;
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
          '<span class="tag tabular-nums">採点対象 ' + scoredCount + 'セル</span>' +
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
    var ts = ms.submitted
      ? { limitSec: getMockLimitSec(mock), elapsedSec: ms.elapsedSec, remainingSec: Math.max(0, getMockLimitSec(mock) - ms.elapsedSec) }
      : computeMockTimeState(ms);
    if (!ms.submitted) ms.elapsedSec = ts.elapsedSec;
    var rem = ts.remainingSec;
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
    var readBackJournal = uiState.view === 'quiz'
      ? buildReadBackBtnHtml('journal', q.id, q.blockId, q.syllabusIds)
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
          readBackJournal +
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
            buildReadBackBtnHtml('calculation', item.id, item.blockId, [item.syllabusId]) +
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
    var imp = card.importance || 'B';
    var metaHtml = '';
    if (session.revealed) {
      var relBtns = '';
      if (card.relatedJournal && card.relatedJournal.length > 0) {
        relBtns += '<button type="button" class="reader-practice-btn" data-open-question="' + escapeHtml(card.relatedJournal[0]) + '" data-source-view="list">✎ 関連仕訳（' + escapeHtml(card.relatedJournal[0]) + '）</button>';
      }
      if (card.relatedCalc && card.relatedCalc.length > 0) {
        relBtns += '<button type="button" class="reader-practice-btn" data-open-calc="' + escapeHtml(card.relatedCalc[0]) + '">🧮 関連計算（' + escapeHtml(card.relatedCalc[0]) + '）</button>';
      }
      metaHtml =
        '<div class="card-meta-panel">' +
          (card.whyMemorize ? '<div><strong>覚える理由：</strong>' + escapeHtml(card.whyMemorize) + '</div>' : '') +
          (card.examTrap ? '<div><strong>混同・試験での注意：</strong>' + escapeHtml(card.examTrap) + '</div>' : '') +
          (relBtns ? '<div class="reader-practice-btns" style="margin-top:4px;">' + relBtns + '</div>' : '') +
          buildReadBackBtnHtml('cards', card.id, card.blockId, [card.syllabusId]) +
        '</div>';
    }
    var answerHtml = session.revealed
      ? '<div class="flashcard-answer-box"><p class="flashcard-answer-main">' + escapeHtml(card.back) + '</p><p class="flashcard-answer-detail">' + escapeHtml(card.detail) + '</p>' + metaHtml + buildSourceRefsHtml(card.sourceRefs) + '</div>'
      : '<p class="explanation-text" style="text-align:center;padding:18px 0;color:var(--text-muted);">頭の中で答えを思い浮かべてから「答えを見る」をタップしてください</p>';

    els.main.innerHTML =
      '<div class="quiz-progress-header"><div class="quiz-progress-meta"><span>' + escapeHtml(session.modeLabel) + '</span><span>' + (session.currentIndex + 1) + ' / ' + session.queue.length + '</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>' +
      '<section class="flashcard-stage"><div class="q-item-meta"><span class="imp-badge imp-badge--' + escapeHtml(imp) + '">重要度' + escapeHtml(imp) + '</span><span class="block-id-badge">' + escapeHtml(card.blockId) + '</span><span class="tag">' + escapeHtml(card.syllabusId) + '</span><span class="tag tag--blue">' + escapeHtml(card.id) + '</span></div><p class="flashcard-front-q">' + escapeHtml(card.front) + '</p>' + answerHtml + '</section>';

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

    var returnReaderBtn = summary.returnPageId
      ? '<button type="button" class="btn btn-primary" data-open-reader="' + escapeHtml(summary.returnPageId) + '" data-reader-return="home">📖 基礎テキストのページへ戻る</button>'
      : '';

    els.main.innerHTML =
      '<section class="card summary-hero"><span class="tag tag--blue">' + escapeHtml(summary.modeLabel) + ' 完了</span><div class="summary-score-big tabular-nums">' + correct + ' / ' + total + '</div><div class="summary-rate tabular-nums">結果：' + rate + '%</div></section>' +
      '<div class="action-stack">' + returnReaderBtn + '<button type="button" class="btn ' + (returnReaderBtn ? 'btn-secondary' : 'btn-primary') + '" data-action="go-home">ホームへ戻る</button></div>' +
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
  function closeSettingsSheet() { uiState.settingsOpen = false; uiState.confirmReset = false; uiState.pendingBackup = null; uiState.backupError = ''; els.settingsBackdrop.classList.add('hidden'); }

  function renderSettingsSheet() {
    var stats = storage.getStats(questions);
    var cur = getCurriculum();
    var rStats = storage.getReadingStats(foundationCourse);
    var pwaInfo = pwa ? pwa.getInfo() : null;
    var accText = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';
    var offlineBadge = '<span class="tag">確認中</span>';
    if (pwaInfo) {
      if (!pwaInfo.online) offlineBadge = '<span class="tag tag--warning">オフライン学習中</span>';
      else if (pwaInfo.swStatus === 'ready') offlineBadge = '<span class="tag tag--success">オフライン対応済み</span>';
      else if (pwaInfo.swStatus === 'local') offlineBadge = '<span class="tag tag--blue">ローカル起動</span>';
    }
    var resetArea = uiState.confirmReset
      ? '<div class="confirm-box"><p>このステージング環境の学習履歴・読書進捗をすべて初期化します。よろしいですか？</p><div class="confirm-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="cancel-reset" style="width:100%">キャンセル</button><button type="button" class="btn btn-danger-outline btn-sm" data-action="execute-reset" style="width:100%">初期化する</button></div></div>'
      : '<button type="button" class="btn btn-danger-outline" data-action="ask-reset">学習データをリセットする</button>';

    var backupConfirmHtml = '';
    if (uiState.backupError) {
      backupConfirmHtml = '<div class="confirm-box" id="backup-error-box" style="margin-top:8px;border-color:#fca5a5;background:#fef2f2;"><p style="color:#b91c1c;margin:0;font-size:12px;">復元できませんでした：' + escapeHtml(uiState.backupError) + '<br>既存の学習データは変更されていません。</p></div>';
    } else if (uiState.pendingBackup) {
      var bs = uiState.pendingBackup.summary;
      var expTime = bs.exportedAt ? bs.exportedAt.replace('T', ' ').slice(0, 19) : '日時なし';
      var curLearnState = storage.loadState();
      var curJournalCnt = Object.keys(curLearnState.records || {}).length;
      var curCalcCnt = Object.keys(curLearnState.calcRecords || {}).length;
      var curCardCnt = Object.keys(curLearnState.flashcardRecords || {}).length;
      var curQ2Cnt = Object.keys(curLearnState.q2Records || {}).length;
      var curQ3Cnt = Object.keys(curLearnState.q3Records || {}).length;
      var curMockCnt = (curLearnState.mockHistory || []).length;
      var hasDecrease =
        bs.readPageCount < rStats.readCount ||
        bs.journalCount < curJournalCnt ||
        bs.totalAttempts < curLearnState.totalAttempts ||
        bs.calcCount < curCalcCnt ||
        bs.cardCount < curCardCnt ||
        bs.q2Count < curQ2Cnt ||
        bs.q3Count < curQ3Cnt ||
        bs.mockCount < curMockCnt;
      var rescueNotice = (bs.rescuedQ3Ids && bs.rescuedQ3Ids.length > 0)
        ? '<div style="margin-top:4px;color:#1d4ed8;">※ 旧採点履歴（第3問 ' + bs.rescuedQ3Ids.length + '問）を新旧採点基準へ安全に分離して取り込みます。</div>'
        : '';
      var decreaseNotice = hasDecrease
        ? '<div style="margin-top:4px;color:#b45309;font-weight:700;">※ 現在の件数より減少する項目があります。内容をよく確認してください。</div>'
        : '';
      backupConfirmHtml =
        '<div class="confirm-box" id="backup-confirm-box" style="margin-top:8px;">' +
          '<p style="margin:0 0 6px;font-size:12.5px;font-weight:800;">復元前の確認（現在の履歴は上書きされます）</p>' +
          '<div style="font-size:11.5px;color:var(--text-secondary);line-height:1.6;margin-bottom:8px;">' +
            'ファイル：' + escapeHtml(uiState.pendingBackup.fileName) + '（形式 v' + escapeHtml(String(bs.backupVersion || 1)) + '）<br>' +
            '作成日時：' + escapeHtml(expTime) + '<br>' +
            '<strong>変更前（現在） → 復元後（バックアップ）</strong><br>' +
            '・基礎テキスト読了：' + rStats.readCount + 'P → <strong>' + bs.readPageCount + 'P</strong><br>' +
            '・仕訳履歴：' + curJournalCnt + '問（累計' + curLearnState.totalAttempts + '回） → <strong>' + bs.journalCount + '問（累計' + bs.totalAttempts + '回）</strong><br>' +
            '・計算 / 暗記：' + curCalcCnt + '問 / ' + curCardCnt + '枚 → <strong>' + bs.calcCount + '問 / ' + bs.cardCount + '枚</strong><br>' +
            '・第2問 / 第3問 / 模試：' + curQ2Cnt + ' / ' + curQ3Cnt + ' / ' + curMockCnt + ' → <strong>' + bs.q2Count + ' / ' + bs.q3Count + ' / ' + bs.mockCount + '</strong>' +
            rescueNotice +
            decreaseNotice +
          '</div>' +
          '<div class="confirm-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-backup-restore" style="width:100%">キャンセル</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="execute-backup-restore" style="width:100%">この内容で復元する</button>' +
          '</div>' +
        '</div>';
    }

    els.settingsSheetBody.innerHTML =
      '<div class="setting-summary-grid">' +
        '<div class="setting-stat-card"><div class="setting-stat-label">基礎テキスト読了 / 確認</div><div class="setting-stat-val tabular-nums">' + rStats.readCount + '/' + rStats.totalPages + 'P ・ ' + rStats.rememberedCount + 'OK</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">通常仕訳（240問）</div><div class="setting-stat-val tabular-nums">' + stats.totalAttempts + '回 / ' + escapeHtml(accText) + '</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">暗記 / 計算</div><div class="setting-stat-val tabular-nums">' + cur.fcOkCount + '/' + cur.fcTotal + ' ・ ' + cur.calcMastered + '/' + cur.calcTotal + '</div></div>' +
        '<div class="setting-stat-card"><div class="setting-stat-label">Q2 / Q3 / 模試</div><div class="setting-stat-val tabular-nums">' + cur.q2Solved + '/' + cur.q2Total + ' ・ ' + cur.q3Solved + '/' + cur.q3Total + ' ・ ' + cur.mockAttemptedUnique + '/' + cur.mockTotal + '</div></div>' +
      '</div>' +
      '<div class="backup-box">' +
        '<div style="font-size:13px;font-weight:800;">学習データのバックアップ（JSON）</div>' +
        '<div style="font-size:11.5px;color:var(--text-secondary);">端末変更やキャッシュ削除前に学習履歴と読書進捗を保存・復元できます（外部送信なし／不正データは自動拒否）。</div>' +
        '<div class="backup-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="export-backup">JSONを保存</button>' +
          '<label class="btn btn-secondary btn-sm" style="width:100%;cursor:pointer;">JSONから復元<input type="file" id="backup-import-input" accept="application/json,.json" style="display:none;"></label>' +
        '</div>' +
        backupConfirmHtml +
      '</div>' +
      '<div class="pwa-status-row"><span>オフライン学習（Ver.' + (pwaInfo ? escapeHtml(pwaInfo.version) : '0.6.2-staging') + '）</span>' + offlineBadge + '</div>' +
      '<div class="card" style="padding:12px;background:var(--bg-app);box-shadow:none;"><div style="font-size:12px;color:var(--text-secondary);line-height:1.6;">対象：2026年度適用（2022年度版）日商簿記3級／登録勘定科目：' + accounts.list.length + '件／基礎テキスト95P統合 Ver.0.6.2 ステージング版。</div></div>' +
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
      if (quiz.unitTestBlockId) {
        var okCnt = quiz.results.filter(function (r) { return r.isCorrect; }).length;
        storage.recordUnitTest(quiz.unitTestBlockId, okCnt, quiz.results.length);
      }
      uiState.summary = { kind: 'quiz', modeLabel: quiz.modeLabel, returnView: quiz.returnView, returnPageId: quiz.returnPageId, results: quiz.results.slice() };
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
      if (s.unitTestBlockId) {
        var okCnt = s.results.filter(function (r) { return r.isCorrect; }).length;
        storage.recordUnitTest(s.unitTestBlockId, okCnt, s.results.length);
      }
      uiState.summary = { kind: 'calc', modeLabel: s.modeLabel, returnView: s.returnView, returnPageId: s.returnPageId, results: s.results.slice() };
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
      uiState.summary = { kind: 'flashcard', modeLabel: s.modeLabel, returnView: s.returnView, returnPageId: s.returnPageId, results: s.results.slice() };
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
      uiState.summary = { kind: ts.kind, modeLabel: ts.modeLabel, returnView: ts.returnView, returnPageId: ts.returnPageId, results: ts.results.slice() };
      uiState.tableSession = null; uiState.view = 'summary'; render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    ts.currentIndex += 1; ts.submitted = false; ts.lastGrade = null;
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSubmitMock(alreadySynced) {
    var ms = uiState.mockSession;
    if (!ms || ms.submitted) return;
    if (!alreadySynced) {
      syncMockTimer(Date.now(), true);
    }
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
    else if (uiState.view === 'reader') renderReader();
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
      case 'reveal-reader-recall':
        if (uiState.readerSession) { uiState.readerSession.recallRevealed = true; render(); }
        break;
      case 'reader-prev':
        if (uiState.readerSession) {
          var prevCtx = foundationCourse.getPageContext(uiState.readerSession.pageId);
          if (prevCtx && prevCtx.pageIndex > 0) {
            openReaderPage(prevCtx.chapter.pages[prevCtx.pageIndex - 1].id, uiState.readerSession.returnView, uiState.readerSession.preserveExercise);
          } else if (prevCtx) {
            uiState.activeBlockId = prevCtx.chapter.id;
            uiState.blockReturnView = 'blocks';
            clearActiveSessions();
            uiState.view = 'block-detail';
            render();
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }
        break;
      case 'reader-next':
        if (uiState.readerSession) {
          var nextCtx = foundationCourse.getPageContext(uiState.readerSession.pageId);
          if (nextCtx) {
            storage.markPageRead(uiState.readerSession.pageId, nextCtx.chapter.id);
            if (nextCtx.pageIndex < nextCtx.chapter.pages.length - 1) {
              openReaderPage(nextCtx.chapter.pages[nextCtx.pageIndex + 1].id, uiState.readerSession.returnView, uiState.readerSession.preserveExercise);
            } else {
              uiState.activeBlockId = nextCtx.chapter.id;
              uiState.blockReturnView = 'blocks';
              clearActiveSessions();
              uiState.view = 'block-detail';
              render();
              showToast(nextCtx.chapter.id + ' の基礎テキストを読了しました！演習へ進めます');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }
          }
        }
        break;
      case 'start-filtered-cards':
        var fcQueue = flashcards.filter(function (c) {
          return uiState.cardImpFilter === 'all' || (c.importance || 'B') === uiState.cardImpFilter;
        });
        var impLabel = uiState.cardImpFilter === 'all' ? '全' + fcQueue.length + '枚' : ('重要度' + uiState.cardImpFilter + ' ' + fcQueue.length + '枚');
        startFlashcardSession(fcQueue, '暗記カード（' + impLabel + '）', 'list');
        break;
      case 'start-spaced-journal':
        var spJ = storage.getSpacedReviewItems(questions, calculations, flashcards).dueJournal.map(function (x) { return x.item; });
        startQuizSession(spJ, '間隔復習・仕訳（' + spJ.length + '問）', 'review');
        break;
      case 'start-spaced-calc':
        var spC = storage.getSpacedReviewItems(questions, calculations, flashcards).dueCalc.map(function (x) { return x.item; });
        startCalcSession(spC, '間隔復習・計算（' + spC.length + '問）', 'review');
        break;
      case 'start-spaced-cards':
        var spF = storage.getSpacedReviewItems(questions, calculations, flashcards).dueCards.map(function (x) { return x.item; });
        startFlashcardSession(spF, '間隔復習・暗記（' + spF.length + '枚）', 'review');
        break;
      case 'export-backup':
        try {
          var jsonStr = storage.exportBackupJson();
          var blob = new Blob([jsonStr], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var aEl = document.createElement('a');
          var dt = new Date();
          var ymd = String(dt.getFullYear()) + String(dt.getMonth() + 1).padStart(2, '0') + String(dt.getDate()).padStart(2, '0');
          aEl.href = url;
          aEl.download = 'boki3-backup-' + ymd + '.json';
          document.body.appendChild(aEl);
          aEl.click();
          document.body.removeChild(aEl);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          showToast('学習データのバックアップJSONを保存しました');
        } catch (err) {
          showToast('バックアップ保存に失敗しました');
        }
        break;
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
          var exScoreMap = ex.scoreByCell || {};
          for (var i = 0; i < ex.cells.length; i++) {
            var c = ex.cells[i];
            if (c.inputType !== 'number' || (Number(exScoreMap[c.id]) || 0) <= 0) continue;
            var k = ex.id + ':' + c.id;
            if (!String(uiState.tableSession.values[k] || '').trim()) uiState.tableSession.values[k] = '0';
          }
          render(); showToast('採点対象の空欄セルに 0 を入力しました');
        }
        break;
      case 'fill-mock-zeros':
        if (uiState.mockSession && !uiState.mockSession.submitted) {
          var q3s = grading.normalizeMockQ3List(uiState.mockSession.mock);
          for (var q3i = 0; q3i < q3s.length; q3i++) {
            var mq3ScoreMap = q3s[q3i].scoreByCell || {};
            for (var ci = 0; ci < q3s[q3i].cells.length; ci++) {
              var cell = q3s[q3i].cells[ci];
              if (cell.inputType !== 'number' || (Number(mq3ScoreMap[cell.id]) || 0) <= 0) continue;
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
          syncMockTimer(Date.now(), true);
          stopMockTimer();
          storage.saveMockDraft({
            mockId: uiState.mockSession.mock.id,
            section: uiState.mockSession.section,
            q1Index: uiState.mockSession.q1Index,
            q1Entries: uiState.mockSession.q1Entries,
            tableValues: uiState.mockSession.tableValues,
            elapsedSec: uiState.mockSession.elapsedSec,
            pausedAt: new Date().toISOString()
          });
          clearActiveSessions();
          uiState.listTab = 'mock'; uiState.view = 'list';
          render(); showToast('模試を中断保存しました（経過時間を一時停止・再開可）');
        }
        break;
      case 'cancel-backup-restore':
        uiState.pendingBackup = null;
        uiState.backupError = '';
        renderSettingsSheet();
        showToast('バックアップ復元をキャンセルしました');
        break;
      case 'execute-backup-restore':
        if (uiState.pendingBackup) {
          var impRes = storage.importBackupJson(uiState.pendingBackup.rawText);
          uiState.pendingBackup = null;
          if (impRes.ok) {
            uiState.backupError = '';
            showToast(impRes.message);
            renderSettingsSheet();
            render();
          } else {
            uiState.backupError = impRes.message;
            showToast(impRes.message);
            renderSettingsSheet();
          }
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

    var navJump = t.closest('[data-nav-jump]');
    if (navJump) { clearActiveSessions(); uiState.view = navJump.getAttribute('data-nav-jump'); render(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    var openReaderBtn = t.closest('[data-open-reader]');
    if (openReaderBtn) {
      openReaderPage(openReaderBtn.getAttribute('data-open-reader'), openReaderBtn.getAttribute('data-reader-return') || uiState.view, false);
      return;
    }

    var readBackBtn = t.closest('[data-read-back-page]');
    if (readBackBtn) {
      openReaderPage(readBackBtn.getAttribute('data-read-back-page'), uiState.view, true);
      return;
    }

    var readerChkBtn = t.closest('[data-reader-check]');
    if (readerChkBtn && uiState.readerSession) {
      var rCtx2 = foundationCourse.getPageContext(uiState.readerSession.pageId);
      var statusVal = readerChkBtn.getAttribute('data-reader-check');
      storage.setPageSelfCheck(uiState.readerSession.pageId, rCtx2 ? rCtx2.chapter.id : 'K01', statusVal);
      render();
      showToast(statusVal === 'remembered' ? '「覚えた ✓」を記録しました' : '「まだ不安」として復習リストへ登録しました');
      return;
    }

    var readerPracBtn = t.closest('[data-reader-prac]');
    if (readerPracBtn && uiState.readerSession) {
      var pKind = readerPracBtn.getAttribute('data-reader-prac');
      var curPg = foundationCourse.getPage(uiState.readerSession.pageId);
      var sugIds = (curPg && curPg.suggestedMaterialIds) || {};
      if (pKind === 'cards') startFlashcardSession(findByIds(flashcards, sugIds.cards), curPg.title + '・暗記', 'reader', curPg.id);
      else if (pKind === 'journal') startQuizSession(findByIds(questions, sugIds.journal), curPg.title + '・基本仕訳', 'reader', curPg.id);
      else if (pKind === 'calculation') startCalcSession(findByIds(calculations, sugIds.calculation), curPg.title + '・計算', 'reader', curPg.id);
      else if (pKind === 'q2') startTableSession('q2', findByIds(q2List, sugIds.q2), curPg.title + '・第2問', 'reader', curPg.id);
      else if (pKind === 'q3') startTableSession('q3', findByIds(q3List, sugIds.q3), curPg.title + '・第3問', 'reader', curPg.id);
      return;
    }

    var unitTestBtn = t.closest('[data-start-unit-test]');
    if (unitTestBtn) { startUnitTest(unitTestBtn.getAttribute('data-start-unit-test'), 'block-detail'); return; }

    var cardImpBtn = t.closest('[data-card-imp-filter]');
    if (cardImpBtn) { uiState.cardImpFilter = cardImpBtn.getAttribute('data-card-imp-filter'); render(); return; }

    var singleCardBtn = t.closest('[data-open-single-card]');
    if (singleCardBtn) {
      var scId = singleCardBtn.getAttribute('data-open-single-card');
      var scHit = flashcards.filter(function (x) { return x.id === scId; });
      if (scHit.length) startFlashcardSession(scHit, '暗記カード（' + scId + '）', 'list');
      return;
    }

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
    if (uiState.view === 'reader' && uiState.readerSession) {
      var rDest = uiState.readerSession.returnView || 'home';
      var keepEx = uiState.readerSession.preserveExercise;
      uiState.readerSession = null;
      if (!keepEx) clearActiveSessions();
      uiState.view = rDest;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    var backPageId = null;
    var dest = 'home';
    if (uiState.view === 'quiz' && uiState.quiz) { dest = uiState.quiz.returnView || 'home'; backPageId = uiState.quiz.returnPageId; }
    else if (uiState.view === 'calc' && uiState.calcSession) { dest = uiState.calcSession.returnView || 'home'; backPageId = uiState.calcSession.returnPageId; }
    else if (uiState.view === 'flashcard' && uiState.fcSession) { dest = uiState.fcSession.returnView || 'home'; backPageId = uiState.fcSession.returnPageId; }
    else if (uiState.view === 'lecture' && uiState.lectureSession) dest = uiState.lectureSession.returnView || 'block-detail';
    else if (uiState.view === 'table-quiz' && uiState.tableSession) { dest = uiState.tableSession.returnView || 'list'; backPageId = uiState.tableSession.returnPageId; }
    else if (uiState.view === 'mock') { dest = 'list'; uiState.listTab = 'mock'; }
    else if (uiState.view === 'block-detail') dest = uiState.blockReturnView || 'blocks';
    else if (uiState.view === 'summary' && uiState.summary) { dest = uiState.summary.returnView || 'home'; backPageId = uiState.summary.returnPageId; }

    if (dest === 'reader' && backPageId) {
      openReaderPage(backPageId, 'home', false);
      return;
    }
    clearActiveSessions();
    uiState.view = dest;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'backup-import-input' && e.target.files && e.target.files[0]) {
      var file = e.target.files[0];
      var reader = new FileReader();
      reader.onload = function () {
        var check = storage.validateBackupJson(String(reader.result || ''));
        if (!check.ok) {
          uiState.pendingBackup = null;
          uiState.backupError = check.message;
          showToast(check.message);
          renderSettingsSheet();
        } else {
          uiState.backupError = '';
          uiState.pendingBackup = {
            rawText: String(reader.result || ''),
            fileName: file.name || 'backup.json',
            summary: check.summary
          };
          renderSettingsSheet();
          showToast('バックアップ内容を確認してください');
        }
      };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    }
  });

  // バックグラウンド復帰時の模試タイマー即時再計算
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && uiState.mockSession && !uiState.mockSession.submitted && uiState.view === 'mock') {
      syncMockTimer();
    }
  });
  window.addEventListener('focus', function () {
    if (uiState.mockSession && !uiState.mockSession.submitted && uiState.view === 'mock') {
      syncMockTimer();
    }
  });
  window.addEventListener('pageshow', function () {
    if (uiState.mockSession && !uiState.mockSession.submitted && uiState.view === 'mock') {
      syncMockTimer();
    }
  });

  // テスト・検証用の模試タイマー純粋計算ユーティリティ公開
  app.mockTimer = {
    getMockLimitSec: getMockLimitSec,
    computeMockTimeState: computeMockTimeState,
    syncNow: syncMockTimer
  };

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

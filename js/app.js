/**
 * 簿記3級 ステップ学習 - アプリケーション制御 (Ver.0.4)
 * ---------------------------------------------------------
 * 16学習ブロック（K01〜K16）・公式62項目チェック・基礎講義・
 * 暗記カード32枚・仕訳演習70問・計算ドリル20問・復習・PWAを統合管理します。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp;
  var syllabus = app.syllabus;
  var questions = app.questions;
  var accounts = app.accounts;
  var flashcards = app.flashcards || [];
  var calculations = app.calculations || [];
  var storage = app.storage;
  var grading = app.grading;
  var pwa = app.pwa;

  // ===== アプリ状態 =====
  var uiState = {
    view: 'home',              // 'home' | 'blocks' | 'block-detail' | 'list' | 'review' | 'quiz' | 'calc' | 'flashcard' | 'summary'
    blockFilter: 'all',        // 'all' | 'A' | 'B'
    activeBlockId: 'K01',
    blockReturnView: 'blocks',
    listFilter: 'all',         // 'all' | 'unanswered' | 'review' | 'checking' | 'mastered'
    listBlock: 'all',          // 'all' | 'K03' .. 'K16'
    quiz: null,                // 仕訳演習セッション
    calcSession: null,         // 計算演習セッション
    fcSession: null,           // 暗記カードセッション
    summary: null,             // セッション完了サマリー
    picker: {
      open: false,
      side: null,
      rowIndex: 0,
      tab: 'choices',
      query: ''
    },
    settingsOpen: false,
    confirmReset: false,
    pwaTipDismissed: false
  };

  // ===== DOM参照 =====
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
    // 勘定科目ボトムシート
    accountBackdrop: document.getElementById('account-sheet-backdrop'),
    accountTitle: document.getElementById('account-sheet-title'),
    accountSubtitle: document.getElementById('account-sheet-subtitle'),
    closeAccountBtn: document.getElementById('close-account-sheet-btn'),
    sheetTabs: document.querySelectorAll('.sheet-tab'),
    sheetSearchWrap: document.getElementById('sheet-search-wrap'),
    accountSearchInput: document.getElementById('account-search-input'),
    accountSheetBody: document.getElementById('account-sheet-body'),
    // 設定ボトムシート
    settingsBackdrop: document.getElementById('settings-sheet-backdrop'),
    closeSettingsBtn: document.getElementById('close-settings-sheet-btn'),
    settingsSheetBody: document.getElementById('settings-sheet-body'),
    // トースト
    toast: document.getElementById('toast')
  };

  var toastTimer = null;

  // ===== ユーティリティ =====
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
    toastTimer = setTimeout(function () {
      els.toast.classList.add('hidden');
    }, 2400);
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
    for (var i = 0; i < 3; i++) {
      stars += i < count ? '★' : '☆';
    }
    return stars;
  }

  function createEmptyEntry() {
    return {
      debit: [{ account: '', amount: '' }],
      credit: [{ account: '', amount: '' }]
    };
  }

  function findBlockSummary(curStats, blockId) {
    for (var i = 0; i < curStats.blockSummaries.length; i++) {
      if (curStats.blockSummaries[i].block.id === blockId) {
        return curStats.blockSummaries[i];
      }
    }
    return null;
  }

  // ===== セッション開始（仕訳・計算・暗記） =====
  function startQuizSession(questionList, modeLabel, returnView) {
    if (!questionList || questionList.length === 0) {
      showToast('対象の仕訳問題がありません');
      return;
    }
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
    uiState.calcSession = null;
    uiState.fcSession = null;
    uiState.view = 'quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startCalcSession(calcList, modeLabel, returnView) {
    if (!calcList || calcList.length === 0) {
      showToast('対象の計算問題がありません');
      return;
    }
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
    uiState.quiz = null;
    uiState.fcSession = null;
    uiState.view = 'calc';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startFlashcardSession(cardList, modeLabel, returnView) {
    if (!cardList || cardList.length === 0) {
      showToast('対象の暗記カードがありません');
      return;
    }
    uiState.fcSession = {
      modeLabel: modeLabel,
      returnView: returnView || 'home',
      queue: cardList.slice(),
      currentIndex: 0,
      revealed: false,
      results: []
    };
    uiState.quiz = null;
    uiState.calcSession = null;
    uiState.view = 'flashcard';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function currentQuestion() {
    if (!uiState.quiz) return null;
    return uiState.quiz.queue[uiState.quiz.currentIndex] || null;
  }

  function currentCalc() {
    if (!uiState.calcSession) return null;
    return uiState.calcSession.queue[uiState.calcSession.currentIndex] || null;
  }

  function currentCard() {
    if (!uiState.fcSession) return null;
    return uiState.fcSession.queue[uiState.fcSession.currentIndex] || null;
  }

  // ===== ナビゲーション・ヘッダー更新 =====
  function updateChrome() {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
    var totalReview = stats.reviewCount + curStats.calcReviewList.length;

    if (totalReview > 0) {
      els.navReviewBadge.textContent = String(totalReview);
      els.navReviewBadge.classList.remove('hidden');
    } else {
      els.navReviewBadge.classList.add('hidden');
    }

    var activeTab = uiState.view === 'block-detail' ? 'blocks' : uiState.view;
    for (var i = 0; i < els.navItems.length; i++) {
      var navKey = els.navItems[i].getAttribute('data-nav');
      els.navItems[i].classList.toggle('active', navKey === activeTab);
    }

    var isSessionView = uiState.view === 'quiz' || uiState.view === 'calc' || uiState.view === 'flashcard';

    if (isSessionView) {
      var session = uiState.quiz || uiState.calcSession || uiState.fcSession;
      var num = session ? (session.currentIndex + 1) : 1;
      var total = session ? session.queue.length : 1;
      var unitWord = uiState.view === 'flashcard' ? 'カード ' : '問題 ';
      els.headerTitle.textContent = session ? session.modeLabel : '演習';
      els.headerSubtitle.textContent = unitWord + num + ' / ' + total;
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.add('hidden');
      els.quizFooter.classList.remove('hidden');
      els.main.classList.add('has-quiz-footer');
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
      els.headerSubtitle.textContent = uiState.summary ? uiState.summary.modeLabel : 'セッション完了';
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
        els.headerSubtitle.textContent = '16単元・仕訳' + questions.length + '問・計算' + calculations.length + '問';
      } else if (uiState.view === 'blocks') {
        els.headerTitle.textContent = '16学習ブロック';
        els.headerSubtitle.textContent = '公式62項目 自力OK：' + curStats.syllabusOkCount + ' / ' + curStats.syllabusTotal;
      } else if (uiState.view === 'list') {
        els.headerTitle.textContent = '仕訳問題一覧';
        els.headerSubtitle.textContent = '全 ' + questions.length + ' 問から選んで演習';
      } else if (uiState.view === 'review') {
        els.headerTitle.textContent = '間違えた問題の復習';
        els.headerSubtitle.textContent = totalReview > 0
          ? '要復習 ' + totalReview + ' 問（仕訳' + stats.reviewCount + '・計算' + curStats.calcReviewList.length + '）'
          : 'すべての問題をクリアしています';
      }
    }
  }

  // ===== 画面描画：ホーム =====
  function renderHome() {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
    var totalQ = stats.totalQuestions;
    var randomCount = Math.min(10, totalQ);
    var totalReview = stats.reviewCount + curStats.calcReviewList.length;

    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var dashOffset = circumference * (1 - stats.progressRate / 100);

    var headline = 'まずは1問、仕訳や暗記から始めよう！';
    if (stats.masteredCount === totalQ && totalQ > 0) {
      headline = '全' + totalQ + '問の定着を達成しました！';
    } else if (totalReview > 0) {
      headline = '間違えた ' + totalReview + ' 問を復習しましょう';
    } else if (stats.checkingCount > 0 && stats.unansweredQuestions.length === 0) {
      headline = '1回正解の ' + stats.checkingCount + ' 問を再確認して定着させよう';
    } else if (stats.answeredCount > 0) {
      headline = '未回答あと ' + stats.unansweredQuestions.length + ' 問！コツコツ進めよう';
    }

    var primaryActionTitle = '全' + totalQ + '問にチャレンジ';
    var primaryActionDesc = '基礎から決算整理まで順番に仕訳演習します';
    var primaryActionType = 'start-all';
    if (stats.unansweredQuestions.length > 0 && stats.answeredCount > 0) {
      primaryActionTitle = '未回答の仕訳から再開（残り' + stats.unansweredQuestions.length + '問）';
      primaryActionDesc = 'まだ解いていない仕訳問題から続けて学習します';
      primaryActionType = 'start-unanswered';
    } else if (stats.checkingCount > 0 && stats.unansweredQuestions.length === 0) {
      primaryActionTitle = '1回正解の仕訳を再確認（' + stats.checkingCount + '問）';
      primaryActionDesc = '2回以上正解すると「定着済み」になります';
      primaryActionType = 'start-checking';
    } else if (stats.masteredCount === totalQ && totalQ > 0) {
      primaryActionTitle = '全' + totalQ + '問をもう一度解く';
      primaryActionDesc = '記憶の維持のため最初から演習します';
      primaryActionType = 'start-all';
    }

    var accuracyDisplay = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';

    var reviewActionHtml = '';
    if (stats.reviewCount > 0) {
      reviewActionHtml =
        '<button type="button" class="action-card-btn action-card-btn--review" data-action="start-review">' +
          '<span class="action-card-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path>' +
            '</svg>' +
          '</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">間違えた仕訳を復習 <span class="pill-count">' + stats.reviewCount + '問</span></span>' +
            '<span class="action-card-desc">正解すると復習リストから自動で外れます</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }

    // 16学習ブロック一覧（タップで各単元の基礎講義・暗記・仕訳・計算へ）
    var blocksHtml = '';
    for (var i = 0; i < curStats.blockSummaries.length; i++) {
      var bs = curStats.blockSummaries[i];
      var qTotal = bs.questions.length;
      var masteredPct = qTotal > 0 ? Math.round((bs.qMastered / qTotal) * 100) : Math.round((bs.syllabusOk / Math.max(1, bs.syllabusItems.length)) * 100);
      var checkingPct = qTotal > 0 ? Math.round((bs.qChecking / qTotal) * 100) : 0;
      var metaText = qTotal > 0
        ? ('仕訳 定着' + bs.qMastered + '/確認' + bs.qChecking + '/全' + qTotal + ' ›')
        : ('範囲自力OK ' + bs.syllabusOk + '/' + bs.syllabusItems.length + ' ›');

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
            '<div class="hero-greeting">現在の学習ステータス（全' + totalQ + '問）</div>' +
            '<h2 class="hero-headline">' + escapeHtml(headline) + '</h2>' +
            '<p class="hero-mastery-note">※ 2回以上正解で「定着」になります（1回正解は確認中）</p>' +
          '</div>' +
        '</div>' +
        '<div class="hero-stats-grid">' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + escapeHtml(accuracyDisplay) + '</div>' +
            '<div class="hero-stat-label">累計正答率</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.masteredCount + ' / ' + totalQ + '</div>' +
            '<div class="hero-stat-label">定着（2回以上正解）</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.checkingCount + '問</div>' +
            '<div class="hero-stat-label">1回正解（確認中）</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + totalReview + '問</div>' +
            '<div class="hero-stat-label">要復習（仕訳+計算）</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-sub-strip">' +
          '<span class="hero-mini-pill tabular-nums">62項目OK ' + curStats.syllabusOkCount + '/' + curStats.syllabusTotal + '</span>' +
          '<span class="hero-mini-pill tabular-nums">暗記 ' + curStats.fcOkCount + '/' + curStats.fcTotal + '</span>' +
          '<span class="hero-mini-pill tabular-nums">計算定着 ' + curStats.calcMastered + '/' + curStats.calcTotal + '</span>' +
        '</div>' +
      '</section>' +

      '<section class="action-stack" aria-label="学習メニュー">' +
        '<button type="button" class="action-card-btn action-card-btn--primary" data-action="' + primaryActionType + '">' +
          '<span class="action-card-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
              '<polygon points="6 4 20 12 6 20 6 4"></polygon>' +
            '</svg>' +
          '</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">' + escapeHtml(primaryActionTitle) + '</span>' +
            '<span class="action-card-desc">' + escapeHtml(primaryActionDesc) + '</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>' +

        reviewActionHtml +

        '<button type="button" class="action-card-btn" data-action="start-random">' +
          '<span class="action-card-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line>' +
              '<polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line>' +
              '<line x1="4" y1="4" x2="9" y2="9"></line>' +
            '</svg>' +
          '</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">ランダムに出題（' + randomCount + '問）</span>' +
            '<span class="action-card-desc">全' + totalQ + '問からランダムに' + randomCount + '問を抽出して実力チェック</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>' +

        '<div class="mini-action-grid">' +
          '<button type="button" class="mini-action-card" data-action="start-all-flashcards">' +
            '<div class="mini-action-top">' +
              '<span class="mini-action-title">暗記カード</span>' +
              '<span class="tag tag--blue tabular-nums">' + curStats.fcTotal + '枚</span>' +
            '</div>' +
            '<span class="mini-action-desc">用語・5分類ルール確認（済 ' + curStats.fcOkCount + '枚）</span>' +
          '</button>' +
          '<button type="button" class="mini-action-card" data-action="start-all-calcs">' +
            '<div class="mini-action-top">' +
              '<span class="mini-action-title">計算ドリル</span>' +
              '<span class="tag tag--blue tabular-nums">' + curStats.calcTotal + '問</span>' +
            '</div>' +
            '<span class="mini-action-desc">定額法・先入先出等（定着 ' + curStats.calcMastered + '問）</span>' +
          '</button>' +
        '</div>' +
      '</section>' +

      '<section class="card" aria-label="16学習ブロック別の進捗">' +
        '<div class="section-header">' +
          '<h3 class="section-title">16学習ブロック（タップで講義・演習）</h3>' +
          '<span class="tag tag--blue tabular-nums">累計 ' + stats.totalAttempts + ' 回</span>' +
        '</div>' +
        '<div class="category-legend">' +
          '<span class="legend-item"><span class="legend-dot legend-dot--mastered"></span>定着（2回+）</span>' +
          '<span class="legend-item"><span class="legend-dot legend-dot--checking"></span>1回正解（確認中）</span>' +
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
      '<section class="pwa-tip-card" aria-label="ホーム画面への追加案内">' +
        '<div class="pwa-tip-icon">' +
          '<img src="./icons/icon-192.png" alt="簿記3級 ステップ学習アイコン" width="38" height="38">' +
        '</div>' +
        '<div class="pwa-tip-body">' +
          '<p class="pwa-tip-title">ホーム画面に追加して毎日すぐ学習</p>' +
          '<p class="pwa-tip-desc">アプリのように起動でき、オフライン学習にも対応します</p>' +
        '</div>' +
        '<div class="pwa-tip-actions">' +
          actionBtnHtml +
          '<button type="button" class="icon-btn" data-action="dismiss-pwa-tip" aria-label="案内を閉じる" style="width:32px;height:32px;">✕</button>' +
        '</div>' +
      '</section>'
    );
  }

  // ===== 画面描画：16学習ブロック一覧 =====
  function renderBlocks() {
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);

    var filters = [
      { key: 'all', label: 'すべて (16)' },
      { key: 'A', label: '優先A (14)' },
      { key: 'B', label: '優先B (2)' }
    ];
    var filterHtml = '';
    for (var f = 0; f < filters.length; f++) {
      var act = uiState.blockFilter === filters[f].key ? ' active' : '';
      filterHtml += '<button type="button" class="chip-btn' + act + '" data-block-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var cardsHtml = '';
    for (var i = 0; i < curStats.blockSummaries.length; i++) {
      var bs = curStats.blockSummaries[i];
      if (uiState.blockFilter !== 'all' && bs.block.priority !== uiState.blockFilter) continue;

      var prioCls = bs.block.priority === 'A' ? 'block-priority-a' : 'block-priority-b';
      var qTotal = bs.questions.length;
      var masteredPct = qTotal > 0 ? Math.round((bs.qMastered / qTotal) * 100) : Math.round((bs.syllabusOk / Math.max(1, bs.syllabusItems.length)) * 100);
      var checkingPct = qTotal > 0 ? Math.round((bs.qChecking / qTotal) * 100) : 0;

      cardsHtml +=
        '<button type="button" class="block-card-btn" data-open-block="' + escapeHtml(bs.block.id) + '" data-block-source="blocks">' +
          '<div class="block-card-head">' +
            '<div style="display:flex;align-items:center;gap:6px;">' +
              '<span class="block-id-badge">' + escapeHtml(bs.block.id) + '</span>' +
              '<span class="tag ' + prioCls + '">優先' + escapeHtml(bs.block.priority) + '</span>' +
              '<span class="tag tabular-nums">目安 ' + bs.block.plannedHours + 'h</span>' +
            '</div>' +
            '<span class="category-meta">講義・演習 ›</span>' +
          '</div>' +
          '<h3 class="block-card-title">' + escapeHtml(bs.block.title) + '</h3>' +
          '<div class="block-card-counts tabular-nums">' +
            '<span>範囲 ' + bs.syllabusOk + '/' + bs.syllabusItems.length + '</span>' +
            '<span>・暗記 ' + bs.cardsOk + '/' + bs.flashcards.length + '</span>' +
            (qTotal > 0 ? '<span>・仕訳 定着' + bs.qMastered + '/' + qTotal + '</span>' : '') +
            (bs.calculations.length > 0 ? '<span>・計算 ' + bs.calcMastered + '/' + bs.calculations.length + '</span>' : '') +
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
          '<span class="tag tag--success tabular-nums">' + curStats.syllabusOkCount + ' / ' + curStats.syllabusTotal + ' 自力OK（' + curStats.syllabusRate + '%）</span>' +
        '</div>' +
        '<div class="bar-track">' +
          '<div class="bar-fill bar-fill--success" style="width: ' + curStats.syllabusRate + '%"></div>' +
        '</div>' +
        '<p class="explanation-text" style="margin-top:8px;font-size:12.5px;">各単元をタップすると、基礎講義・公式項目の自力OKチェック・暗記カード・仕訳演習・計算ドリルをまとめて進められます。</p>' +
      '</section>' +
      '<div class="filter-chips" role="tablist" aria-label="優先度フィルタ">' + filterHtml + '</div>' +
      '<div class="question-list">' + cardsHtml + '</div>';
  }

  // ===== 画面描画：単元詳細・基礎講義 =====
  function renderBlockDetail() {
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
    var bs = findBlockSummary(curStats, uiState.activeBlockId);
    if (!bs) {
      uiState.view = 'blocks';
      render();
      return;
    }

    var state = storage.loadState();
    var blk = bs.block;
    var prioCls = blk.priority === 'A' ? 'block-priority-a' : 'block-priority-b';

    var kwHtml = '';
    for (var k = 0; k < blk.keywords.length; k++) {
      kwHtml += '<span class="tag tag--blue">' + escapeHtml(blk.keywords[k]) + '</span>';
    }

    var launchButtons = '';
    if (bs.flashcards.length > 0) {
      launchButtons +=
        '<button type="button" class="action-card-btn" data-start-block-fc="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">🃏</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">この単元の暗記カード（' + bs.flashcards.length + '枚）</span>' +
            '<span class="action-card-desc">わかった済み ' + bs.cardsOk + ' / ' + bs.flashcards.length + '枚</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.questions.length > 0) {
      launchButtons +=
        '<button type="button" class="action-card-btn action-card-btn--primary" data-start-block-quiz="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">✎</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">この単元の仕訳演習（' + bs.questions.length + '問）</span>' +
            '<span class="action-card-desc">定着 ' + bs.qMastered + '問 / 1回正解 ' + bs.qChecking + '問 / 要復習 ' + bs.qReview + '問</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }
    if (bs.calculations.length > 0) {
      launchButtons +=
        '<button type="button" class="action-card-btn" data-start-block-calc="' + escapeHtml(blk.id) + '">' +
          '<span class="action-card-icon" aria-hidden="true">🧮</span>' +
          '<span class="action-card-text">' +
            '<span class="action-card-title">この単元の計算ドリル（' + bs.calculations.length + '問）</span>' +
            '<span class="action-card-desc">定着 ' + bs.calcMastered + ' / ' + bs.calculations.length + '問</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }

    var syllabusListHtml = '';
    for (var s = 0; s < bs.syllabusItems.length; s++) {
      var item = bs.syllabusItems[s];
      var isOk = state.syllabusChecks[item.id] === 'ok';
      syllabusListHtml +=
        '<button type="button" class="syllabus-check-item' + (isOk ? ' is-ok' : '') + '" data-toggle-syllabus="' + escapeHtml(item.id) + '" aria-pressed="' + (isOk ? 'true' : 'false') + '">' +
          '<span class="syllabus-check-box" aria-hidden="true">' + (isOk ? '✓' : '') + '</span>' +
          '<span>' +
            '<span class="q-item-meta">' +
              '<span class="tag tag--blue">' + escapeHtml(item.id) + '</span>' +
              '<span class="tag ' + (isOk ? 'tag--success' : '') + '">' + (isOk ? '自力OK' : '未チェック') + '</span>' +
            '</span>' +
            '<div class="syllabus-item-title">' + escapeHtml(item.title) + '</div>' +
            '<div class="syllabus-item-criterion">' + escapeHtml(item.criterion) + '</div>' +
          '</span>' +
        '</button>';
    }

    // K14 は決算整理10内訳も参考表示
    var adjHtml = '';
    if (blk.id === 'K14' && syllabus.adjustments) {
      var adjRows = '';
      for (var a = 0; a < syllabus.adjustments.length; a++) {
        var adj = syllabus.adjustments[a];
        adjRows +=
          '<div class="summary-row" style="align-items:flex-start;">' +
            '<div>' +
              '<div style="font-size:13px;font-weight:700;">' + (a + 1) + '. ' + escapeHtml(adj.theme) + '</div>' +
              '<div style="font-size:12px;color:var(--text-secondary);">' + escapeHtml(adj.criterion) + '</div>' +
            '</div>' +
          '</div>';
      }
      adjHtml =
        '<section class="card">' +
          '<div class="section-header">' +
            '<h3 class="section-title">決算整理 10テーマ内訳（第三3）</h3>' +
            '<span class="tag tag--blue">全10項目</span>' +
          '</div>' +
          '<div class="summary-list">' + adjRows + '</div>' +
        '</section>';
    }

    els.main.innerHTML =
      '<section class="card">' +
        '<div class="q-item-meta">' +
          '<span class="block-id-badge">' + escapeHtml(blk.id) + '</span>' +
          '<span class="tag ' + prioCls + '">優先' + escapeHtml(blk.priority) + '</span>' +
          '<span class="tag tabular-nums">目安 ' + blk.plannedHours + '時間</span>' +
        '</div>' +
        '<h2 style="margin:6px 0;font-size:17px;font-weight:800;">' + escapeHtml(blk.title) + '</h2>' +
        '<p class="explanation-text" style="margin-bottom:8px;">' + escapeHtml(blk.summary) + '</p>' +
        '<div class="hint-box" style="margin-top:0;"><strong>到達ゴール：</strong>' + escapeHtml(blk.goal) + '</div>' +
        '<div class="keyword-chips">' + kwHtml + '</div>' +
      '</section>' +

      '<section class="action-stack" aria-label="単元内の演習">' +
        launchButtons +
      '</section>' +

      '<section class="card" aria-label="基礎講義と公式範囲チェック">' +
        '<div class="section-header">' +
          '<h3 class="section-title">公式出題範囲チェック（タップで自力OK）</h3>' +
          '<span class="tag tag--success tabular-nums">' + bs.syllabusOk + ' / ' + bs.syllabusItems.length + '</span>' +
        '</div>' +
        '<div class="syllabus-check-list">' + syllabusListHtml + '</div>' +
      '</section>' +
      adjHtml;
  }

  // ===== 画面描画：問題一覧 =====
  function renderList() {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);

    var filters = [
      { key: 'all', label: 'すべて (' + stats.totalQuestions + ')' },
      { key: 'unanswered', label: '未回答 (' + stats.unansweredQuestions.length + ')' },
      { key: 'review', label: '要復習 (' + stats.reviewCount + ')' },
      { key: 'checking', label: '1回正解 (' + stats.checkingCount + ')' },
      { key: 'mastered', label: '定着 (' + stats.masteredCount + ')' }
    ];

    var chipsHtml = '';
    for (var f = 0; f < filters.length; f++) {
      var activeCls = uiState.listFilter === filters[f].key ? ' active' : '';
      chipsHtml += '<button type="button" class="chip-btn' + activeCls + '" data-list-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var blockChipsHtml = '<button type="button" class="chip-btn' + (uiState.listBlock === 'all' ? ' active' : '') + '" data-list-block="all">全単元</button>';
    for (var b = 0; b < curStats.blockSummaries.length; b++) {
      var bs = curStats.blockSummaries[b];
      if (bs.questions.length === 0) continue;
      var bAct = uiState.listBlock === bs.block.id ? ' active' : '';
      blockChipsHtml += '<button type="button" class="chip-btn' + bAct + '" data-list-block="' + escapeHtml(bs.block.id) + '">' + escapeHtml(bs.block.id + ' ' + bs.block.shortTitle) + ' (' + bs.questions.length + ')</button>';
    }

    var filtered = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var rec = stats.records[q.id];
      var status = storage.getQuestionStatus(rec);
      var matchStatus = uiState.listFilter === 'all' || uiState.listFilter === status;
      var matchBlock = uiState.listBlock === 'all' || uiState.listBlock === q.blockId;
      if (matchStatus && matchBlock) {
        filtered.push({ question: q, index: i, record: rec, status: status });
      }
    }

    var batchStartHtml = '';
    if (uiState.listBlock !== 'all' && filtered.length > 0) {
      var selBlk = syllabus.getBlock(uiState.listBlock);
      var blkLabel = selBlk ? (selBlk.id + ' ' + selBlk.shortTitle) : uiState.listBlock;
      batchStartHtml =
        '<button type="button" class="btn btn-primary" data-action="start-filtered-list">' +
          escapeHtml(blkLabel) + 'をまとめて演習（' + filtered.length + '問）' +
        '</button>';
    }

    var itemsHtml = '';
    if (filtered.length === 0) {
      itemsHtml =
        '<div class="card empty-state">' +
          '<h3 class="empty-state-title">該当する問題はありません</h3>' +
          '<p class="empty-state-desc">フィルタ条件を変更して表示してください。</p>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="reset-list-filters">フィルタを解除</button>' +
        '</div>';
    } else {
      for (var k = 0; k < filtered.length; k++) {
        itemsHtml += buildQuestionListItemHtml(filtered[k].question, filtered[k].index, filtered[k].record, filtered[k].status, 'list');
      }
    }

    els.main.innerHTML =
      '<div class="filter-chips" role="tablist" aria-label="学習状態フィルタ">' + chipsHtml + '</div>' +
      '<div class="filter-chips" role="tablist" aria-label="学習ブロックフィルタ">' + blockChipsHtml + '</div>' +
      batchStartHtml +
      '<div class="question-list">' + itemsHtml + '</div>';
  }

  function buildQuestionListItemHtml(q, idx, rec, status, sourceView) {
    var dotClass = 'q-status-dot--unanswered';
    var dotText = 'Q' + (idx + 1);
    var statusTag = '<span class="tag">未回答</span>';

    if (status === 'mastered') {
      dotClass = 'q-status-dot--correct';
      dotText = '◎';
      statusTag = '<span class="tag tag--success">定着（' + rec.correctCount + '回正解）</span>';
    } else if (status === 'checking') {
      dotClass = 'q-status-dot--checking';
      dotText = '○';
      statusTag = '<span class="tag tag--checking">1回正解（確認中）</span>';
    } else if (status === 'review') {
      dotClass = 'q-status-dot--review';
      dotText = '!';
      statusTag = '<span class="tag tag--danger">要復習</span>';
    }

    var rateText = '';
    if (rec && rec.attempts > 0) {
      var rate = Math.round((rec.correctCount / rec.attempts) * 100);
      rateText = '<span class="tag tabular-nums">正答率 ' + rate + '%</span>';
    }

    return (
      '<button type="button" class="question-list-item" data-open-question="' + escapeHtml(q.id) + '" data-source-view="' + sourceView + '">' +
        '<span class="q-status-dot ' + dotClass + '">' + escapeHtml(dotText) + '</span>' +
        '<span class="q-item-body">' +
          '<span class="q-item-meta">' +
            '<span class="tag tag--blue">' + escapeHtml(q.blockId + ' ' + q.category) + '</span>' +
            statusTag +
            rateText +
          '</span>' +
          '<span class="q-item-title">第' + (idx + 1) + '問：' + escapeHtml(q.title) + '</span>' +
          '<span class="q-item-preview">' + escapeHtml(q.prompt) + '</span>' +
        '</span>' +
      '</button>'
    );
  }

  // ===== 画面描画：復習（仕訳＋計算） =====
  function renderReview() {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
    var totalReview = stats.reviewQuestions.length + curStats.calcReviewList.length;

    if (totalReview === 0) {
      els.main.innerHTML =
        '<div class="card empty-state">' +
          '<div class="empty-state-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="20 6 9 17 4 12"></polyline>' +
            '</svg>' +
          '</div>' +
          '<h2 class="empty-state-title">要復習の問題はありません！</h2>' +
          '<p class="empty-state-desc">間違えた仕訳・計算問題が出るとここに自動で集まります。引き続き演習を進めましょう。</p>' +
          '<button type="button" class="btn btn-primary" data-action="start-all">全' + stats.totalQuestions + '問にチャレンジ</button>' +
        '</div>';
      return;
    }

    var html = '';
    if (stats.reviewQuestions.length > 0) {
      var listHtml = '';
      for (var i = 0; i < stats.reviewQuestions.length; i++) {
        var q = stats.reviewQuestions[i];
        var idx = getQuestionNumber(q.id) - 1;
        var rec = stats.records[q.id];
        listHtml += buildQuestionListItemHtml(q, idx, rec, 'review', 'review');
      }
      html +=
        '<div class="card">' +
          '<div class="section-header">' +
            '<h2 class="section-title">間違えた仕訳問題</h2>' +
            '<span class="tag tag--danger tabular-nums">残り ' + stats.reviewQuestions.length + ' 問</span>' +
          '</div>' +
          '<p class="explanation-text" style="margin-bottom: 12px;">正解すると復習リストから自動で卒業します。</p>' +
          '<button type="button" class="btn btn-primary" data-action="start-review">仕訳をまとめて復習（' + stats.reviewQuestions.length + '問）</button>' +
        '</div>' +
        '<div class="question-list">' + listHtml + '</div>';
    }

    if (curStats.calcReviewList.length > 0) {
      var calcListHtml = '';
      for (var c = 0; c < curStats.calcReviewList.length; c++) {
        var cq = curStats.calcReviewList[c];
        calcListHtml +=
          '<button type="button" class="question-list-item" data-open-calc="' + escapeHtml(cq.id) + '">' +
            '<span class="q-status-dot q-status-dot--review">!</span>' +
            '<span class="q-item-body">' +
              '<span class="q-item-meta">' +
                '<span class="tag tag--blue">' + escapeHtml(cq.blockId) + ' 計算</span>' +
                '<span class="tag tag--danger">要復習</span>' +
              '</span>' +
              '<span class="q-item-title">' + escapeHtml(cq.title) + '</span>' +
              '<span class="q-item-preview">' + escapeHtml(cq.prompt) + '</span>' +
            '</span>' +
          '</button>';
      }
      html +=
        '<div class="card">' +
          '<div class="section-header">' +
            '<h2 class="section-title">間違えた計算問題</h2>' +
            '<span class="tag tag--danger tabular-nums">残り ' + curStats.calcReviewList.length + ' 問</span>' +
          '</div>' +
          '<button type="button" class="btn btn-review" data-action="start-calc-review">計算をまとめて復習（' + curStats.calcReviewList.length + '問）</button>' +
        '</div>' +
        '<div class="question-list">' + calcListHtml + '</div>';
    }

    els.main.innerHTML = html;
  }

  // ===== 画面描画：仕訳演習 =====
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

    var balanceHtml = '';
    if (!hasAnyAmount) {
      balanceHtml =
        '<div class="balance-bar" id="balance-bar">' +
          '<span>貸借バランス</span>' +
          '<span class="tabular-nums">金額を入力してください</span>' +
        '</div>';
    } else if (isBalanced) {
      balanceHtml =
        '<div class="balance-bar balance-bar--matched" id="balance-bar">' +
          '<span>✓ 貸借合計が一致しています</span>' +
          '<span class="tabular-nums">' + grading.formatAmount(debitTotal) + ' 円</span>' +
        '</div>';
    } else {
      var diff = Math.abs(debitTotal - creditTotal);
      balanceHtml =
        '<div class="balance-bar balance-bar--mismatch" id="balance-bar">' +
          '<span>貸借合計が不一致（差額 ' + grading.formatAmount(diff) + '円）</span>' +
          '<span class="tabular-nums">借 ' + grading.formatAmount(debitTotal) + ' / 貸 ' + grading.formatAmount(creditTotal) + '</span>' +
        '</div>';
    }

    var hintHtml = '';
    if (q.hint) {
      hintHtml =
        '<button type="button" class="hint-toggle-btn" data-action="toggle-hint" aria-expanded="' + (quiz.hintOpen ? 'true' : 'false') + '">' +
          (quiz.hintOpen ? 'ヒントを閉じる ▲' : 'ヒントを見る ▼') +
        '</button>' +
        (quiz.hintOpen ? '<div class="hint-box"><strong>ヒント：</strong>' + escapeHtml(q.hint) + '</div>' : '');
    }

    var validationHtml = quiz.validationError
      ? '<div class="validation-msg" id="validation-msg" role="alert">' + escapeHtml(quiz.validationError) + '</div>'
      : '<div class="validation-msg hidden" id="validation-msg" role="alert"></div>';

    var feedbackHtml = '';
    if (quiz.submitted && quiz.lastGrade) {
      feedbackHtml = buildFeedbackHtml(q, quiz.lastUserEntry, quiz.lastGrade, quiz.lastRecordInfo);
    }

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<span>第 ' + originalNum + ' 問：' + escapeHtml(q.title) + '</span>' +
          '<span class="tabular-nums">' + (quiz.currentIndex + 1) + ' / ' + quiz.queue.length + '</span>' +
        '</div>' +
        '<div class="bar-track">' +
          '<div class="bar-fill" style="width: ' + progressPct + '%"></div>' +
        '</div>' +
      '</div>' +

      '<section class="card question-card" aria-label="問題文">' +
        '<div class="question-meta-row">' +
          '<div class="question-meta-left">' +
            '<span class="tag tag--blue">' + escapeHtml(q.blockId + ' ' + q.category) + '</span>' +
            '<span class="difficulty-stars" aria-label="難易度 ' + q.difficulty + '">' + renderDifficultyStars(q.difficulty) + '</span>' +
          '</div>' +
          (q.answer.debit.length > 1 || q.answer.credit.length > 1
            ? '<span class="tag tag--warning">複合仕訳</span>'
            : '') +
        '</div>' +
        '<p class="question-prompt">' + escapeHtml(q.prompt) + '</p>' +
        hintHtml +
      '</section>' +

      buildJournalSideHtml('debit', '借方（左）', quiz.entry.debit, debitTotal, quiz.submitted) +
      buildJournalSideHtml('credit', '貸方（右）', quiz.entry.credit, creditTotal, quiz.submitted) +

      balanceHtml +
      validationHtml +
      feedbackHtml;

    if (!quiz.submitted) {
      els.quizFooter.innerHTML =
        '<button type="button" class="btn btn-primary" data-action="submit-answer">この仕訳で採点する</button>';
    } else {
      var isLast = quiz.currentIndex >= quiz.queue.length - 1;
      els.quizFooter.innerHTML =
        '<button type="button" class="btn btn-primary" data-action="next-question">' +
          (isLast ? '今回の結果を見る' : '次の問題へ進む →') +
        '</button>';
    }
  }

  function buildJournalSideHtml(side, label, rows, total, locked) {
    var rowsHtml = '';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var hasAccount = Boolean(row.account);
      var displayAmount = row.amount ? grading.formatAmount(row.amount) : '';

      rowsHtml +=
        '<div class="journal-row">' +
          '<div class="journal-row-top">' +
            '<button type="button" class="account-select-btn' + (hasAccount ? '' : ' is-placeholder') + '" data-open-picker="' + side + '" data-row-index="' + i + '"' + (locked ? ' disabled' : '') + '>' +
              '<span>' + escapeHtml(hasAccount ? row.account : '勘定科目を選択') + '</span>' +
              '<span aria-hidden="true">▾</span>' +
            '</button>' +
            (rows.length > 1 && !locked
              ? '<button type="button" class="row-delete-btn" data-remove-row="' + side + '" data-row-index="' + i + '" aria-label="この行を削除">✕</button>'
              : '') +
          '</div>' +
          '<div class="amount-input-row">' +
            '<div class="amount-field-wrap">' +
              '<input type="text" inputmode="numeric" class="amount-input" data-amount-side="' + side + '" data-row-index="' + i + '" placeholder="金額を入力" value="' + escapeHtml(displayAmount) + '" aria-label="' + label + (i + 1) + '行目の金額"' + (locked ? ' disabled' : '') + '>' +
              '<span class="amount-unit">円</span>' +
            '</div>' +
            '<button type="button" class="quick-num-btn" data-append-zeros="' + side + '" data-row-index="' + i + '"' + (locked ? ' disabled' : '') + '>+000</button>' +
          '</div>' +
        '</div>';
    }

    var actionsHtml = '';
    if (!locked) {
      var copyBtnHtml = side === 'credit'
        ? '<button type="button" class="copy-amount-btn" data-action="copy-debit-amount">借方と同額を入力</button>'
        : '';
      actionsHtml =
        '<div class="journal-section-actions">' +
          '<button type="button" class="add-row-btn" data-add-row="' + side + '">＋ 行を追加</button>' +
          copyBtnHtml +
        '</div>';
    }

    return (
      '<section class="journal-section journal-section--' + side + '" aria-label="' + label + 'の入力">' +
        '<div class="journal-section-header">' +
          '<span class="side-badge side-badge--' + side + '">' + label + '</span>' +
          '<span class="side-total tabular-nums" id="total-' + side + '">合計：' + grading.formatAmount(total) + ' 円</span>' +
        '</div>' +
        '<div class="journal-rows">' + rowsHtml + '</div>' +
        actionsHtml +
      '</section>'
    );
  }

  function buildAnswerTableHtml(title, debitLines, creditLines) {
    function buildLines(lines) {
      var out = '';
      for (var i = 0; i < lines.length; i++) {
        out +=
          '<div class="answer-line">' +
            '<span class="answer-line-account">' + escapeHtml(lines[i].account) + '</span>' +
            '<span class="answer-line-amount">' + grading.formatAmount(lines[i].amount) + ' 円</span>' +
          '</div>';
      }
      return out;
    }

    return (
      '<div class="answer-table-card">' +
        '<div class="answer-table-title">' + escapeHtml(title) + '</div>' +
        '<div class="answer-grid">' +
          '<div class="answer-col">' +
            '<div class="answer-col-head answer-col-head--debit">借方（左）</div>' +
            buildLines(debitLines) +
          '</div>' +
          '<div class="answer-col">' +
            '<div class="answer-col-head answer-col-head--credit">貸方（右）</div>' +
            buildLines(creditLines) +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function buildFeedbackHtml(q, userEntry, result, recordInfo) {
    var cardCls = result.isCorrect ? 'feedback-card--correct' : 'feedback-card--incorrect';
    var icon = result.isCorrect ? '✓' : '✕';
    var title = result.isCorrect ? '正解です！' : '惜しい！不正解です';
    var subText = result.feedbackDetail;

    if (result.isCorrect && recordInfo) {
      if (recordInfo.status === 'checking') {
        title = '正解です！（1回正解・確認中）';
        subText = 'あと1回正解すると「定着済み」になります。時間をおいて再挑戦しましょう。';
      } else if (recordInfo.status === 'mastered') {
        title = '正解です！（定着済み・' + recordInfo.record.correctCount + '回正解）';
      }
    }

    var pointsHtml = '';
    if (q.points && q.points.length > 0) {
      pointsHtml = '<div class="explanation-points">';
      for (var i = 0; i < q.points.length; i++) {
        var pt = q.points[i];
        pointsHtml +=
          '<div class="explanation-point">' +
            '<span class="elem-pill elem-pill--' + escapeHtml(pt.element) + '">' + escapeHtml(pt.element) + '</span>' +
            '<span>' + escapeHtml(pt.text) + '</span>' +
          '</div>';
      }
      pointsHtml += '</div>';
    }

    return (
      '<section class="feedback-card ' + cardCls + '" id="feedback-card" aria-label="採点結果と解説">' +
        '<div class="feedback-header">' +
          '<span class="feedback-icon" aria-hidden="true">' + icon + '</span>' +
          '<div>' +
            '<h3 class="feedback-title">' + escapeHtml(title) + '</h3>' +
            '<p class="feedback-sub">' + escapeHtml(subText) + '</p>' +
          '</div>' +
        '</div>' +
        buildAnswerTableHtml('正解の仕訳', q.answer.debit, q.answer.credit) +
        (!result.isCorrect && userEntry
          ? buildAnswerTableHtml('あなたの解答', userEntry.debit, userEntry.credit)
          : '') +
        '<div class="explanation-box">' +
          '<h4 class="explanation-heading">やさしい解説</h4>' +
          pointsHtml +
          '<p class="explanation-text">' + escapeHtml(q.explanation) + '</p>' +
        '</div>' +
      '</section>'
    );
  }

  // ===== 画面描画：計算トレーニング =====
  function renderCalc() {
    var session = uiState.calcSession;
    var item = currentCalc();
    if (!session || !item) return;

    var progressPct = Math.round(((session.currentIndex + (session.submitted ? 1 : 0)) / session.queue.length) * 100);
    var hintHtml = item.hint
      ? '<button type="button" class="hint-toggle-btn" data-action="toggle-calc-hint">' +
          (session.hintOpen ? 'ヒントを閉じる ▲' : 'ヒントを見る ▼') +
        '</button>' +
        (session.hintOpen ? '<div class="hint-box"><strong>ヒント：</strong>' + escapeHtml(item.hint) + '</div>' : '')
      : '';

    var valHtml = session.validationError
      ? '<div class="validation-msg" id="calc-validation-msg" role="alert">' + escapeHtml(session.validationError) + '</div>'
      : '<div class="validation-msg hidden" id="calc-validation-msg" role="alert"></div>';

    var feedbackHtml = '';
    if (session.submitted && session.lastGrade) {
      var res = session.lastGrade;
      var recInfo = session.lastRecordInfo;
      var cardCls = res.isCorrect ? 'feedback-card--correct' : 'feedback-card--incorrect';
      var title = res.isCorrect ? '正解です！' : '惜しい！不正解です';
      var subText = res.message;
      if (res.isCorrect && recInfo) {
        if (recInfo.status === 'checking') {
          title = '正解です！（1回正解・確認中）';
          subText = 'あと1回正解すると「定着済み」になります。';
        } else if (recInfo.status === 'mastered') {
          title = '正解です！（定着済み・' + recInfo.record.correctCount + '回正解）';
        }
      }
      var stepsHtml = '';
      for (var s = 0; s < item.steps.length; s++) {
        stepsHtml += '<li>' + escapeHtml(item.steps[s]) + '</li>';
      }
      feedbackHtml =
        '<section class="feedback-card ' + cardCls + '" id="calc-feedback-card">' +
          '<div class="feedback-header">' +
            '<span class="feedback-icon" aria-hidden="true">' + (res.isCorrect ? '✓' : '✕') + '</span>' +
            '<div>' +
              '<h3 class="feedback-title">' + escapeHtml(title) + '</h3>' +
              '<p class="feedback-sub">' + escapeHtml(subText) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="explanation-box">' +
            '<div style="font-size:15px;font-weight:800;margin-bottom:8px;">正解：<span class="tabular-nums">' + grading.formatAmount(item.answer) + ' ' + escapeHtml(item.unit) + '</span>' +
              (!res.isCorrect ? '（あなたの解答：' + grading.formatAmount(res.userValue) + ' ' + escapeHtml(item.unit) + '）' : '') +
            '</div>' +
            '<div class="calc-formula-box">公式：' + escapeHtml(item.formula) + '</div>' +
            '<ol class="calc-steps-list">' + stepsHtml + '</ol>' +
          '</div>' +
        '</section>';
    }

    var displayVal = session.inputValue ? grading.formatAmount(session.inputValue) : '';
    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<span>' + escapeHtml(item.title) + '</span>' +
          '<span class="tabular-nums">' + (session.currentIndex + 1) + ' / ' + session.queue.length + '</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width: ' + progressPct + '%"></div></div>' +
      '</div>' +

      '<section class="card question-card">' +
        '<div class="question-meta-row">' +
          '<div class="question-meta-left">' +
            '<span class="tag tag--blue">' + escapeHtml(item.blockId) + '</span>' +
            '<span class="tag">' + escapeHtml(item.syllabusId) + '</span>' +
          '</div>' +
          '<span class="tag tag--warning">計算問題</span>' +
        '</div>' +
        '<p class="question-prompt">' + escapeHtml(item.prompt) + '</p>' +
        hintHtml +
      '</section>' +

      '<section class="card">' +
        '<div class="section-header" style="margin-bottom:8px;">' +
          '<span class="section-title">計算結果を入力</span>' +
        '</div>' +
        '<div class="amount-input-row">' +
          '<div class="amount-field-wrap">' +
            '<input type="text" inputmode="numeric" class="amount-input" id="calc-answer-input" data-calc-input="1" placeholder="数値を入力" value="' + escapeHtml(displayVal) + '" aria-label="計算結果"' + (session.submitted ? ' disabled' : '') + '>' +
            '<span class="amount-unit">' + escapeHtml(item.unit) + '</span>' +
          '</div>' +
          '<button type="button" class="quick-num-btn" data-action="calc-append-zeros"' + (session.submitted ? ' disabled' : '') + '>+000</button>' +
        '</div>' +
      '</section>' +
      valHtml +
      feedbackHtml;

    if (!session.submitted) {
      els.quizFooter.innerHTML =
        '<button type="button" class="btn btn-primary" data-action="submit-calc">この答えで採点する</button>';
    } else {
      var isLast = session.currentIndex >= session.queue.length - 1;
      els.quizFooter.innerHTML =
        '<button type="button" class="btn btn-primary" data-action="next-calc">' +
          (isLast ? '今回の結果を見る' : '次の計算問題へ →') +
        '</button>';
    }
  }

  // ===== 画面描画：暗記カード =====
  function renderFlashcard() {
    var session = uiState.fcSession;
    var card = currentCard();
    if (!session || !card) return;

    var progressPct = Math.round(((session.currentIndex + (session.revealed ? 1 : 0)) / session.queue.length) * 100);
    var typeLabel = card.type === 'element' ? '5分類チェック' : '重要語・ルール';

    var answerHtml = session.revealed
      ? '<div class="flashcard-answer-box">' +
          '<p class="flashcard-answer-main">' + escapeHtml(card.back) + '</p>' +
          '<p class="flashcard-answer-detail">' + escapeHtml(card.detail) + '</p>' +
        '</div>'
      : '<p class="explanation-text" style="text-align:center;padding:18px 0;color:var(--text-muted);">頭の中で答えを思い浮かべてから、下の「答えを見る」をタップしてください</p>';

    els.main.innerHTML =
      '<div class="quiz-progress-header">' +
        '<div class="quiz-progress-meta">' +
          '<span>' + escapeHtml(session.modeLabel) + '</span>' +
          '<span class="tabular-nums">' + (session.currentIndex + 1) + ' / ' + session.queue.length + '</span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width: ' + progressPct + '%"></div></div>' +
      '</div>' +

      '<section class="flashcard-stage">' +
        '<div class="q-item-meta">' +
          '<span class="block-id-badge">' + escapeHtml(card.blockId) + '</span>' +
          '<span class="tag">' + escapeHtml(card.syllabusId) + '</span>' +
          '<span class="tag tag--blue">' + escapeHtml(typeLabel) + '</span>' +
        '</div>' +
        '<p class="flashcard-front-q">' + escapeHtml(card.front) + '</p>' +
        answerHtml +
      '</section>';

    if (!session.revealed) {
      els.quizFooter.innerHTML =
        '<button type="button" class="btn btn-primary" data-action="reveal-fc">答えを見る</button>';
    } else {
      els.quizFooter.innerHTML =
        '<div class="quiz-footer-dual">' +
          '<button type="button" class="btn btn-review" data-fc-grade="again">もう一回</button>' +
          '<button type="button" class="btn btn-primary" data-fc-grade="ok">わかった ✓</button>' +
        '</div>';
    }
  }

  // ===== 画面描画：セッション結果サマリー =====
  function renderSummary() {
    var summary = uiState.summary;
    if (!summary) {
      uiState.view = 'home';
      render();
      return;
    }

    var total = summary.results.length;
    var correct = 0;
    var wrongItems = [];
    for (var i = 0; i < total; i++) {
      if (summary.results[i].isCorrect) {
        correct += 1;
      } else {
        wrongItems.push(summary.results[i].item);
      }
    }
    var rate = total > 0 ? Math.round((correct / total) * 100) : 0;

    var msg = 'コツコツ続ければ必ず身につきます。間違えた問題・確認が必要な項目をもう一度解いてみましょう！';
    if (rate === 100) {
      msg = '全問クリア！素晴らしい理解度です。時間をおいて再確認するとさらに定着します。';
    } else if (rate >= 80) {
      msg = 'あと少しで満点！惜しかった項目だけ復習しておきましょう。';
    }

    var rowsHtml = '';
    for (var j = 0; j < summary.results.length; j++) {
      var r = summary.results[j];
      var label = r.label;
      var okTag = summary.kind === 'flashcard' ? 'わかった' : '正解';
      var ngTag = summary.kind === 'flashcard' ? 'もう一回' : '要復習';
      rowsHtml +=
        '<div class="summary-row">' +
          '<div class="summary-row-left">' +
            '<span class="q-status-dot ' + (r.isCorrect ? 'q-status-dot--correct' : 'q-status-dot--review') + '">' +
              (r.isCorrect ? '○' : '✕') +
            '</span>' +
            '<span class="summary-row-title">' + escapeHtml(label) + '</span>' +
          '</div>' +
          '<span class="tag ' + (r.isCorrect ? 'tag--success' : 'tag--danger') + '">' +
            (r.isCorrect ? okTag : ngTag) +
          '</span>' +
        '</div>';
    }

    var retryWrongBtn = wrongItems.length > 0
      ? '<button type="button" class="btn btn-review" data-action="retry-summary-wrong">今回間違えた・要確認の ' + wrongItems.length + ' 件を今すぐ復習</button>'
      : '';

    els.main.innerHTML =
      '<section class="card summary-hero">' +
        '<span class="tag tag--blue">' + escapeHtml(summary.modeLabel) + ' 完了</span>' +
        '<div class="summary-score-big tabular-nums">' + correct + ' / ' + total + '</div>' +
        '<div class="summary-rate tabular-nums">今回の結果：' + rate + '%</div>' +
        '<p class="summary-message">' + escapeHtml(msg) + '</p>' +
      '</section>' +

      '<div class="action-stack">' +
        retryWrongBtn +
        '<button type="button" class="btn btn-primary" data-action="go-home">ホームへ戻る</button>' +
      '</div>' +

      '<section class="card">' +
        '<div class="section-header">' +
          '<h3 class="section-title">結果の一覧</h3>' +
        '</div>' +
        '<div class="summary-list">' + rowsHtml + '</div>' +
      '</section>';
  }

  // ===== 金額入力時の部分更新（フォーカスを維持） =====
  function updateTotalsOnly() {
    if (!uiState.quiz) return;
    var debitTotal = grading.sumLines(uiState.quiz.entry.debit);
    var creditTotal = grading.sumLines(uiState.quiz.entry.credit);
    var debitEl = document.getElementById('total-debit');
    var creditEl = document.getElementById('total-credit');
    var balanceEl = document.getElementById('balance-bar');
    var valEl = document.getElementById('validation-msg');

    if (debitEl) debitEl.textContent = '合計：' + grading.formatAmount(debitTotal) + ' 円';
    if (creditEl) creditEl.textContent = '合計：' + grading.formatAmount(creditTotal) + ' 円';
    if (balanceEl) {
      var hasAny = debitTotal > 0 || creditTotal > 0;
      balanceEl.className = 'balance-bar';
      if (!hasAny) {
        balanceEl.innerHTML = '<span>貸借バランス</span><span class="tabular-nums">金額を入力してください</span>';
      } else if (debitTotal === creditTotal) {
        balanceEl.classList.add('balance-bar--matched');
        balanceEl.innerHTML = '<span>✓ 貸借合計が一致しています</span><span class="tabular-nums">' + grading.formatAmount(debitTotal) + ' 円</span>';
      } else {
        var diff = Math.abs(debitTotal - creditTotal);
        balanceEl.classList.add('balance-bar--mismatch');
        balanceEl.innerHTML =
          '<span>貸借合計が不一致（差額 ' + grading.formatAmount(diff) + '円）</span>' +
          '<span class="tabular-nums">借 ' + grading.formatAmount(debitTotal) + ' / 貸 ' + grading.formatAmount(creditTotal) + '</span>';
      }
    }
    if (valEl && uiState.quiz.validationError) {
      uiState.quiz.validationError = '';
      valEl.textContent = '';
      valEl.classList.add('hidden');
    }
  }

  // ===== 勘定科目ボトムシート =====
  function openAccountPicker(side, rowIndex) {
    if (!uiState.quiz || uiState.quiz.submitted) return;
    uiState.picker.open = true;
    uiState.picker.side = side;
    uiState.picker.rowIndex = rowIndex;
    uiState.picker.tab = 'choices';
    uiState.picker.query = '';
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
    var q = currentQuestion();
    if (!q || !uiState.quiz) return;

    var currentSelected = uiState.quiz.entry[uiState.picker.side][uiState.picker.rowIndex].account;

    for (var t = 0; t < els.sheetTabs.length; t++) {
      var tabKey = els.sheetTabs[t].getAttribute('data-sheet-tab');
      var isAct = tabKey === uiState.picker.tab;
      els.sheetTabs[t].classList.toggle('active', isAct);
      els.sheetTabs[t].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }

    if (uiState.picker.tab === 'choices') {
      els.sheetSearchWrap.classList.add('hidden');
      var choices = q.accountChoices || [];
      var html = '<div class="account-grid">';
      for (var i = 0; i < choices.length; i++) {
        var name = choices[i];
        var elem = accounts.getElement(name);
        var selCls = name === currentSelected ? ' selected' : '';
        html +=
          '<button type="button" class="account-option-btn' + selCls + '" data-pick-account="' + escapeHtml(name) + '">' +
            '<span class="account-option-name">' + escapeHtml(name) + '</span>' +
            '<span class="account-option-group">' + escapeHtml(elem) + '</span>' +
          '</button>';
      }
      html += '</div>';
      els.accountSheetBody.innerHTML = html;
    } else {
      els.sheetSearchWrap.classList.remove('hidden');
      var query = uiState.picker.query.trim();
      var sectionsHtml = '';

      for (var e = 0; e < accounts.elementOrder.length; e++) {
        var elemName = accounts.elementOrder[e];
        var matching = [];
        for (var a = 0; a < accounts.list.length; a++) {
          var item = accounts.list[a];
          if (item.element !== elemName) continue;
          if (query && item.name.indexOf(query) === -1 && item.element.indexOf(query) === -1) continue;
          matching.push(item);
        }
        if (matching.length === 0) continue;

        sectionsHtml +=
          '<div>' +
            '<div class="account-group-heading">' +
              '<span class="elem-pill elem-pill--' + escapeHtml(elemName) + '">' + escapeHtml(elemName) + '</span>' +
              '<span>' + escapeHtml(elemName) + '</span>' +
            '</div>' +
            '<div class="account-grid">';
        for (var m = 0; m < matching.length; m++) {
          var sel = matching[m].name === currentSelected ? ' selected' : '';
          sectionsHtml +=
            '<button type="button" class="account-option-btn' + sel + '" data-pick-account="' + escapeHtml(matching[m].name) + '">' +
              '<span class="account-option-name">' + escapeHtml(matching[m].name) + '</span>' +
            '</button>';
        }
        sectionsHtml += '</div></div>';
      }

      if (!sectionsHtml) {
        sectionsHtml = '<p class="explanation-text" style="text-align:center; padding: 18px 0;">一致する勘定科目が見つかりません。</p>';
      }
      els.accountSheetBody.innerHTML = sectionsHtml;
    }
  }

  // ===== 設定ボトムシート =====
  function openSettingsSheet() {
    uiState.settingsOpen = true;
    uiState.confirmReset = false;
    renderSettingsSheet();
    els.settingsBackdrop.classList.remove('hidden');
  }

  function closeSettingsSheet() {
    uiState.settingsOpen = false;
    uiState.confirmReset = false;
    els.settingsBackdrop.classList.add('hidden');
  }

  function renderSettingsSheet() {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
    var accText = stats.accuracyRate !== null ? stats.accuracyRate + '%' : '—';
    var pwaInfo = pwa ? pwa.getInfo() : null;

    var offlineBadgeHtml = '<span class="tag">確認中</span>';
    if (pwaInfo) {
      if (!pwaInfo.online) {
        offlineBadgeHtml = '<span class="tag tag--warning">オフライン学習中</span>';
      } else if (pwaInfo.swStatus === 'ready') {
        offlineBadgeHtml = '<span class="tag tag--success">オフライン対応済み</span>';
      } else if (pwaInfo.swStatus === 'local') {
        offlineBadgeHtml = '<span class="tag tag--blue">ローカルファイル起動</span>';
      } else {
        offlineBadgeHtml = '<span class="tag">オンライン</span>';
      }
    }

    var pwaInstallAreaHtml = '';
    if (pwaInfo && !pwaInfo.standalone) {
      if (pwaInfo.canInstallPrompt) {
        pwaInstallAreaHtml =
          '<button type="button" class="btn btn-primary" data-action="install-pwa">ホーム画面に追加（アプリ化）</button>';
      } else {
        pwaInstallAreaHtml =
          '<div class="pwa-guide-box">' +
            '<strong>スマホのホーム画面に追加する方法</strong>' +
            '<ol>' +
              '<li><strong>iPhone (Safari)：</strong>画面下の共有ボタン（□↑）→「ホーム画面に追加」をタップ</li>' +
              '<li><strong>Android (Chrome)：</strong>右上のメニュー（⋮）→「ホーム画面に追加」または「アプリをインストール」をタップ</li>' +
            '</ol>' +
          '</div>';
      }
    } else if (pwaInfo && pwaInfo.standalone) {
      pwaInstallAreaHtml =
        '<div class="pwa-status-row">' +
          '<span>起動モード</span>' +
          '<span class="tag tag--success">ホーム画面アプリとして起動中</span>' +
        '</div>';
    }

    var resetArea = uiState.confirmReset
      ? '<div class="confirm-box">' +
          '<p>すべての学習履歴（仕訳・計算・暗記・62項目チェック）を削除します。よろしいですか？</p>' +
          '<div class="confirm-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-reset" style="width:100%">キャンセル</button>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" data-action="execute-reset" style="width:100%">初期化する</button>' +
          '</div>' +
        '</div>'
      : '<button type="button" class="btn btn-danger-outline" data-action="ask-reset">学習データをリセットする</button>';

    els.settingsSheetBody.innerHTML =
      '<div class="setting-summary-grid">' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">仕訳累計解答</div>' +
          '<div class="setting-stat-val tabular-nums">' + stats.totalAttempts + ' 回（' + escapeHtml(accText) + '）</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">公式62項目OK</div>' +
          '<div class="setting-stat-val tabular-nums">' + curStats.syllabusOkCount + ' / ' + curStats.syllabusTotal + '</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">暗記カード</div>' +
          '<div class="setting-stat-val tabular-nums">' + curStats.fcOkCount + ' / ' + curStats.fcTotal + ' 枚</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">計算ドリル定着</div>' +
          '<div class="setting-stat-val tabular-nums">' + curStats.calcMastered + ' / ' + curStats.calcTotal + ' 問</div>' +
        '</div>' +
      '</div>' +
      '<div class="pwa-status-row">' +
        '<span>オフライン学習（Ver.' + (pwaInfo ? escapeHtml(pwaInfo.version) : '0.4') + '）</span>' +
        offlineBadgeHtml +
      '</div>' +
      pwaInstallAreaHtml +
      '<div class="card" style="padding: 12px; background: var(--bg-app); box-shadow: none;">' +
        '<div style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">' +
          '<strong>データ保存先：</strong>ブラウザの localStorage（外部送信なし・オフライン対応）<br>' +
          '<strong>対象範囲：</strong>日商簿記3級（2026年度適用・2022年度版商業簿記区分）' +
        '</div>' +
      '</div>' +
      resetArea;
  }

  function updateOfflineBanner() {
    if (!els.offlineBanner || !pwa) return;
    var info = pwa.getInfo();
    els.offlineBanner.classList.toggle('hidden', info.online);
  }

  // ===== メイン描画ディスパッチ =====
  function render() {
    updateChrome();
    if (uiState.view === 'home') renderHome();
    else if (uiState.view === 'blocks') renderBlocks();
    else if (uiState.view === 'block-detail') renderBlockDetail();
    else if (uiState.view === 'list') renderList();
    else if (uiState.view === 'review') renderReview();
    else if (uiState.view === 'quiz') renderQuiz();
    else if (uiState.view === 'calc') renderCalc();
    else if (uiState.view === 'flashcard') renderFlashcard();
    else if (uiState.view === 'summary') renderSummary();
  }

  // ===== 採点・次へ（仕訳） =====
  function handleSubmitAnswer() {
    var quiz = uiState.quiz;
    var q = currentQuestion();
    if (!quiz || !q || quiz.submitted) return;

    var validation = grading.validateEntry(quiz.entry.debit, quiz.entry.credit);
    if (!validation.valid) {
      quiz.validationError = validation.message;
      var valEl = document.getElementById('validation-msg');
      if (valEl) {
        valEl.textContent = validation.message;
        valEl.classList.remove('hidden');
        valEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        render();
      }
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
    quiz.results.push({
      item: q,
      label: '第' + getQuestionNumber(q.id) + '問：' + q.title,
      isCorrect: result.isCorrect
    });

    render();
    var feedbackEl = document.getElementById('feedback-card');
    if (feedbackEl) feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleNextQuestion() {
    var quiz = uiState.quiz;
    if (!quiz) return;

    if (quiz.currentIndex >= quiz.queue.length - 1) {
      uiState.summary = {
        kind: 'quiz',
        modeLabel: quiz.modeLabel,
        returnView: quiz.returnView,
        results: quiz.results.slice()
      };
      uiState.quiz = null;
      uiState.view = 'summary';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    quiz.currentIndex += 1;
    quiz.entry = createEmptyEntry();
    quiz.hintOpen = false;
    quiz.validationError = '';
    quiz.submitted = false;
    quiz.lastGrade = null;
    quiz.lastUserEntry = null;
    quiz.lastRecordInfo = null;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ===== 採点・次へ（計算問題） =====
  function handleSubmitCalc() {
    var session = uiState.calcSession;
    var item = currentCalc();
    if (!session || !item || session.submitted) return;

    var res = grading.gradeCalculation(session.inputValue, item.answer);
    if (!res.valid) {
      session.validationError = res.message;
      var valEl = document.getElementById('calc-validation-msg');
      if (valEl) {
        valEl.textContent = res.message;
        valEl.classList.remove('hidden');
      } else {
        render();
      }
      return;
    }

    var recInfo = storage.recordCalcAnswer(item.id, res.isCorrect);
    session.validationError = '';
    session.submitted = true;
    session.lastGrade = res;
    session.lastRecordInfo = recInfo;
    session.results.push({
      item: item,
      label: item.blockId + '：' + item.title,
      isCorrect: res.isCorrect
    });
    render();
    var fb = document.getElementById('calc-feedback-card');
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleNextCalc() {
    var session = uiState.calcSession;
    if (!session) return;

    if (session.currentIndex >= session.queue.length - 1) {
      uiState.summary = {
        kind: 'calc',
        modeLabel: session.modeLabel,
        returnView: session.returnView,
        results: session.results.slice()
      };
      uiState.calcSession = null;
      uiState.view = 'summary';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    session.currentIndex += 1;
    session.inputValue = '';
    session.hintOpen = false;
    session.validationError = '';
    session.submitted = false;
    session.lastGrade = null;
    session.lastRecordInfo = null;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ===== 暗記カード進行 =====
  function handleGradeFlashcard(confidence) {
    var session = uiState.fcSession;
    var card = currentCard();
    if (!session || !card) return;

    storage.recordFlashcard(card.id, confidence);
    session.results.push({
      item: card,
      label: card.blockId + '：' + card.front,
      isCorrect: confidence === 'ok'
    });

    if (session.currentIndex >= session.queue.length - 1) {
      uiState.summary = {
        kind: 'flashcard',
        modeLabel: session.modeLabel,
        returnView: session.returnView,
        results: session.results.slice()
      };
      uiState.fcSession = null;
      uiState.view = 'summary';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    session.currentIndex += 1;
    session.revealed = false;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ===== 汎用アクション =====
  function handleAction(action) {
    var stats = storage.getStats(questions);
    var curStats = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);

    switch (action) {
      case 'start-all':
        startQuizSession(questions, '全' + questions.length + '問チャレンジ', 'home');
        break;
      case 'start-unanswered':
        startQuizSession(stats.unansweredQuestions, '未回答の仕訳', 'home');
        break;
      case 'start-checking':
        startQuizSession(stats.checkingQuestions, '1回正解の再確認', 'home');
        break;
      case 'start-review':
        startQuizSession(stats.reviewQuestions, '仕訳の復習モード', uiState.view);
        break;
      case 'start-calc-review':
        startCalcSession(curStats.calcReviewList, '計算の復習モード', uiState.view);
        break;
      case 'start-random':
        var randomList = shuffleArray(questions).slice(0, Math.min(10, questions.length));
        startQuizSession(randomList, 'ランダム出題（' + randomList.length + '問）', 'home');
        break;
      case 'start-all-flashcards':
        startFlashcardSession(flashcards, '暗記カード（全' + flashcards.length + '枚）', 'home');
        break;
      case 'start-all-calcs':
        startCalcSession(calculations, '計算ドリル（全' + calculations.length + '問）', 'home');
        break;
      case 'start-filtered-list':
        var filteredQueue = [];
        for (var fi = 0; fi < questions.length; fi++) {
          var fq = questions[fi];
          var fStatus = storage.getQuestionStatus(stats.records[fq.id]);
          var okStatus = uiState.listFilter === 'all' || uiState.listFilter === fStatus;
          var okBlock = uiState.listBlock === 'all' || uiState.listBlock === fq.blockId;
          if (okStatus && okBlock) filteredQueue.push(fq);
        }
        var blkObj = syllabus.getBlock(uiState.listBlock);
        var modeName = blkObj ? (blkObj.id + ' ' + blkObj.shortTitle) : '絞り込み演習';
        startQuizSession(filteredQueue, modeName, 'list');
        break;
      case 'reset-list-filters':
        uiState.listFilter = 'all';
        uiState.listBlock = 'all';
        render();
        break;
      case 'toggle-hint':
        if (uiState.quiz) {
          uiState.quiz.hintOpen = !uiState.quiz.hintOpen;
          render();
        }
        break;
      case 'toggle-calc-hint':
        if (uiState.calcSession) {
          uiState.calcSession.hintOpen = !uiState.calcSession.hintOpen;
          render();
        }
        break;
      case 'copy-debit-amount':
        if (uiState.quiz && !uiState.quiz.submitted) {
          var debitSum = grading.sumLines(uiState.quiz.entry.debit);
          if (debitSum <= 0) {
            showToast('先に借方の金額を入力してください');
            return;
          }
          uiState.quiz.entry.credit[0].amount = String(debitSum);
          render();
          showToast('貸方に ' + grading.formatAmount(debitSum) + '円 をコピーしました');
        }
        break;
      case 'calc-append-zeros':
        if (uiState.calcSession && !uiState.calcSession.submitted) {
          var cv = grading.parseCalcNumber(uiState.calcSession.inputValue);
          if (cv === null || cv === 0) {
            uiState.calcSession.inputValue = '1000';
          } else if (Math.abs(cv) <= 9999999) {
            uiState.calcSession.inputValue = String(cv * 1000);
          }
          render();
        }
        break;
      case 'submit-answer':
        handleSubmitAnswer();
        break;
      case 'next-question':
        handleNextQuestion();
        break;
      case 'submit-calc':
        handleSubmitCalc();
        break;
      case 'next-calc':
        handleNextCalc();
        break;
      case 'reveal-fc':
        if (uiState.fcSession) {
          uiState.fcSession.revealed = true;
          render();
        }
        break;
      case 'go-home':
        uiState.quiz = null;
        uiState.calcSession = null;
        uiState.fcSession = null;
        uiState.view = 'home';
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;
      case 'retry-summary-wrong':
        if (uiState.summary) {
          var wrong = [];
          for (var i = 0; i < uiState.summary.results.length; i++) {
            if (!uiState.summary.results[i].isCorrect) {
              wrong.push(uiState.summary.results[i].item);
            }
          }
          if (uiState.summary.kind === 'calc') {
            startCalcSession(wrong, '間違えた計算の復習', 'home');
          } else if (uiState.summary.kind === 'flashcard') {
            startFlashcardSession(wrong, '暗記カードの再確認', 'home');
          } else {
            startQuizSession(wrong, '間違えた仕訳の復習', 'home');
          }
        }
        break;
      case 'ask-reset':
        uiState.confirmReset = true;
        renderSettingsSheet();
        break;
      case 'cancel-reset':
        uiState.confirmReset = false;
        renderSettingsSheet();
        break;
      case 'execute-reset':
        storage.resetAll();
        uiState.confirmReset = false;
        closeSettingsSheet();
        uiState.quiz = null;
        uiState.calcSession = null;
        uiState.fcSession = null;
        uiState.summary = null;
        uiState.view = 'home';
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
        showToast('学習データを初期化しました');
        break;
      case 'install-pwa':
        if (pwa) {
          pwa.promptInstall().then(function (choice) {
            if (choice && choice.outcome === 'accepted') {
              showToast('ホーム画面への追加を開始しました');
              closeSettingsSheet();
            }
          });
        }
        break;
      case 'open-pwa-guide':
        openSettingsSheet();
        break;
      case 'dismiss-pwa-tip':
        uiState.pwaTipDismissed = true;
        if (uiState.view === 'home') render();
        break;
    }
  }

  // ===== イベントリスナー（クリック委譲） =====
  document.addEventListener('click', function (e) {
    var target = e.target;

    var navBtn = target.closest('.nav-item');
    if (navBtn) {
      uiState.quiz = null;
      uiState.calcSession = null;
      uiState.fcSession = null;
      uiState.view = navBtn.getAttribute('data-nav');
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    var blockFilterBtn = target.closest('[data-block-filter]');
    if (blockFilterBtn) {
      uiState.blockFilter = blockFilterBtn.getAttribute('data-block-filter');
      render();
      return;
    }

    var openBlockBtn = target.closest('[data-open-block]');
    if (openBlockBtn) {
      uiState.activeBlockId = openBlockBtn.getAttribute('data-open-block');
      uiState.blockReturnView = openBlockBtn.getAttribute('data-block-source') || 'blocks';
      uiState.view = 'block-detail';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    var toggleSylBtn = target.closest('[data-toggle-syllabus]');
    if (toggleSylBtn) {
      var sid = toggleSylBtn.getAttribute('data-toggle-syllabus');
      var nowOk = storage.toggleSyllabusOk(sid);
      render();
      showToast(sid + (nowOk ? ' を「自力OK」にしました' : ' のチェックを外しました'));
      return;
    }

    var startBlkQuizBtn = target.closest('[data-start-block-quiz]');
    if (startBlkQuizBtn) {
      var bqId = startBlkQuizBtn.getAttribute('data-start-block-quiz');
      var curS = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
      var bSum = findBlockSummary(curS, bqId);
      if (bSum) startQuizSession(bSum.questions, bSum.block.id + ' ' + bSum.block.shortTitle, 'block-detail');
      return;
    }

    var startBlkCalcBtn = target.closest('[data-start-block-calc]');
    if (startBlkCalcBtn) {
      var bcId = startBlkCalcBtn.getAttribute('data-start-block-calc');
      var curSC = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
      var bSumC = findBlockSummary(curSC, bcId);
      if (bSumC) startCalcSession(bSumC.calculations, bSumC.block.id + ' 計算ドリル', 'block-detail');
      return;
    }

    var startBlkFcBtn = target.closest('[data-start-block-fc]');
    if (startBlkFcBtn) {
      var bfId = startBlkFcBtn.getAttribute('data-start-block-fc');
      var curSF = storage.getCurriculumStats(syllabus, questions, calculations, flashcards);
      var bSumF = findBlockSummary(curSF, bfId);
      if (bSumF) startFlashcardSession(bSumF.flashcards, bSumF.block.id + ' 暗記カード', 'block-detail');
      return;
    }

    var fcGradeBtn = target.closest('[data-fc-grade]');
    if (fcGradeBtn) {
      handleGradeFlashcard(fcGradeBtn.getAttribute('data-fc-grade'));
      return;
    }

    var filterBtn = target.closest('[data-list-filter]');
    if (filterBtn) {
      uiState.listFilter = filterBtn.getAttribute('data-list-filter');
      render();
      return;
    }

    var listBlockBtn = target.closest('[data-list-block]');
    if (listBlockBtn) {
      uiState.listBlock = listBlockBtn.getAttribute('data-list-block');
      render();
      return;
    }

    var openQBtn = target.closest('[data-open-question]');
    if (openQBtn) {
      var qId = openQBtn.getAttribute('data-open-question');
      var sourceView = openQBtn.getAttribute('data-source-view') || 'list';
      for (var i = 0; i < questions.length; i++) {
        if (questions[i].id === qId) {
          startQuizSession([questions[i]], '個別演習（第' + (i + 1) + '問）', sourceView);
          break;
        }
      }
      return;
    }

    var openCalcBtn = target.closest('[data-open-calc]');
    if (openCalcBtn) {
      var cid = openCalcBtn.getAttribute('data-open-calc');
      for (var ci = 0; ci < calculations.length; ci++) {
        if (calculations[ci].id === cid) {
          startCalcSession([calculations[ci]], '計算復習：' + calculations[ci].title, 'review');
          break;
        }
      }
      return;
    }

    var pickerBtn = target.closest('[data-open-picker]');
    if (pickerBtn) {
      openAccountPicker(pickerBtn.getAttribute('data-open-picker'), parseInt(pickerBtn.getAttribute('data-row-index'), 10));
      return;
    }

    var pickAccBtn = target.closest('[data-pick-account]');
    if (pickAccBtn && uiState.quiz && uiState.picker.open) {
      uiState.quiz.entry[uiState.picker.side][uiState.picker.rowIndex].account = pickAccBtn.getAttribute('data-pick-account');
      uiState.quiz.validationError = '';
      closeAccountPicker();
      render();
      return;
    }

    var tabBtn = target.closest('[data-sheet-tab]');
    if (tabBtn) {
      uiState.picker.tab = tabBtn.getAttribute('data-sheet-tab');
      renderAccountSheet();
      return;
    }

    var addRowBtn = target.closest('[data-add-row]');
    if (addRowBtn && uiState.quiz && !uiState.quiz.submitted) {
      var addSide = addRowBtn.getAttribute('data-add-row');
      if (uiState.quiz.entry[addSide].length >= 4) {
        showToast('行は最大4行まで追加できます');
        return;
      }
      uiState.quiz.entry[addSide].push({ account: '', amount: '' });
      render();
      return;
    }

    var delRowBtn = target.closest('[data-remove-row]');
    if (delRowBtn && uiState.quiz && !uiState.quiz.submitted) {
      var delSide = delRowBtn.getAttribute('data-remove-row');
      var delIdx = parseInt(delRowBtn.getAttribute('data-row-index'), 10);
      if (uiState.quiz.entry[delSide].length > 1) {
        uiState.quiz.entry[delSide].splice(delIdx, 1);
        render();
      }
      return;
    }

    var zeroBtn = target.closest('[data-append-zeros]');
    if (zeroBtn && uiState.quiz && !uiState.quiz.submitted) {
      var zSide = zeroBtn.getAttribute('data-append-zeros');
      var zIdx = parseInt(zeroBtn.getAttribute('data-row-index'), 10);
      var currentVal = grading.parseAmount(uiState.quiz.entry[zSide][zIdx].amount);
      if (currentVal <= 0) uiState.quiz.entry[zSide][zIdx].amount = '1000';
      else if (currentVal <= 9999999) uiState.quiz.entry[zSide][zIdx].amount = String(currentVal * 1000);
      render();
      return;
    }

    var actionBtn = target.closest('[data-action]');
    if (actionBtn) {
      handleAction(actionBtn.getAttribute('data-action'));
      return;
    }
  });

  // 入力イベント（仕訳金額・計算数値ともにフォーカスを維持）
  els.main.addEventListener('input', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]') && uiState.quiz && !uiState.quiz.submitted) {
      var side = input.getAttribute('data-amount-side');
      var idx = parseInt(input.getAttribute('data-row-index'), 10);
      var cleaned = grading.toHalfWidthDigits(input.value).replace(/[^\d]/g, '');
      uiState.quiz.entry[side][idx].amount = cleaned;
      updateTotalsOnly();
      return;
    }
    if (input.matches('[data-calc-input]') && uiState.calcSession && !uiState.calcSession.submitted) {
      uiState.calcSession.inputValue = grading.toHalfWidthDigits(input.value).replace(/[ー－−]/g, '-').replace(/[^-\d]/g, '');
      var cValEl = document.getElementById('calc-validation-msg');
      if (cValEl && uiState.calcSession.validationError) {
        uiState.calcSession.validationError = '';
        cValEl.textContent = '';
        cValEl.classList.add('hidden');
      }
    }
  });

  els.main.addEventListener('focusout', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]') && uiState.quiz) {
      var side = input.getAttribute('data-amount-side');
      var idx = parseInt(input.getAttribute('data-row-index'), 10);
      var parsed = grading.parseAmount(uiState.quiz.entry[side][idx].amount);
      input.value = parsed > 0 ? grading.formatAmount(parsed) : '';
    } else if (input.matches('[data-calc-input]') && uiState.calcSession) {
      var cp = grading.parseCalcNumber(uiState.calcSession.inputValue);
      input.value = cp !== null ? grading.formatAmount(cp) : '';
    }
  });

  els.main.addEventListener('focusin', function (e) {
    var input = e.target;
    if (input.matches('[data-amount-side]') && uiState.quiz && !uiState.quiz.submitted) {
      var side = input.getAttribute('data-amount-side');
      var idx = parseInt(input.getAttribute('data-row-index'), 10);
      var parsed = grading.parseAmount(uiState.quiz.entry[side][idx].amount);
      input.value = parsed > 0 ? String(parsed) : '';
    } else if (input.matches('[data-calc-input]') && uiState.calcSession && !uiState.calcSession.submitted) {
      var cp = grading.parseCalcNumber(uiState.calcSession.inputValue);
      input.value = cp !== null ? String(cp) : '';
    }
  });

  // ヘッダー戻るボタン
  els.headerBackBtn.addEventListener('click', function () {
    var dest = 'home';
    if (uiState.view === 'quiz' && uiState.quiz) dest = uiState.quiz.returnView || 'home';
    else if (uiState.view === 'calc' && uiState.calcSession) dest = uiState.calcSession.returnView || 'home';
    else if (uiState.view === 'flashcard' && uiState.fcSession) dest = uiState.fcSession.returnView || 'home';
    else if (uiState.view === 'block-detail') dest = uiState.blockReturnView || 'blocks';
    else if (uiState.view === 'summary' && uiState.summary) dest = uiState.summary.returnView || 'home';

    uiState.quiz = null;
    uiState.calcSession = null;
    uiState.fcSession = null;
    uiState.view = dest;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  // 設定シート開閉
  els.openSettingsBtn.addEventListener('click', openSettingsSheet);
  els.closeSettingsBtn.addEventListener('click', closeSettingsSheet);
  els.settingsBackdrop.addEventListener('click', function (e) {
    if (e.target === els.settingsBackdrop) closeSettingsSheet();
  });

  // 勘定科目シート開閉・検索
  els.closeAccountBtn.addEventListener('click', closeAccountPicker);
  els.accountBackdrop.addEventListener('click', function (e) {
    if (e.target === els.accountBackdrop) closeAccountPicker();
  });
  els.accountSearchInput.addEventListener('input', function (e) {
    uiState.picker.query = e.target.value;
    renderAccountSheet();
  });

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

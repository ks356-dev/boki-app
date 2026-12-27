/**
 * 簿記3級 ステップ学習 - アプリケーション制御（UI / 状態 / 画面遷移）
 */
(function (global) {
  'use strict';

  var app = global.BokiApp;
  var questions = app.questions;
  var accounts = app.accounts;
  var storage = app.storage;
  var grading = app.grading;
  var pwa = app.pwa;

  // ===== アプリ状態 =====
  var uiState = {
    view: 'home',            // 'home' | 'list' | 'review' | 'quiz' | 'summary'
    listFilter: 'all',       // 'all' | 'unanswered' | 'review' | 'mastered'
    quiz: null,              // 演習セッション状態
    summary: null,           // セッション完了サマリー
    picker: {
      open: false,
      side: null,            // 'debit' | 'credit'
      rowIndex: 0,
      tab: 'choices',        // 'choices' | 'all'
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
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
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
      if (questions[i].id === questionId) {
        return i + 1;
      }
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

  // ===== セッション開始 =====
  function startQuizSession(questionList, modeLabel, returnView) {
    if (!questionList || questionList.length === 0) {
      showToast('対象の問題がありません');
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
      results: []
    };
    uiState.view = 'quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function currentQuestion() {
    if (!uiState.quiz) return null;
    return uiState.quiz.queue[uiState.quiz.currentIndex] || null;
  }

  // ===== ナビゲーション・ヘッダー更新 =====
  function updateChrome() {
    var stats = storage.getStats(questions);

    // 復習バッジ更新
    if (stats.reviewCount > 0) {
      els.navReviewBadge.textContent = String(stats.reviewCount);
      els.navReviewBadge.classList.remove('hidden');
    } else {
      els.navReviewBadge.classList.add('hidden');
    }

    // タブのアクティブ状態
    for (var i = 0; i < els.navItems.length; i++) {
      var navKey = els.navItems[i].getAttribute('data-nav');
      els.navItems[i].classList.toggle('active', navKey === uiState.view);
    }

    if (uiState.view === 'quiz' && uiState.quiz) {
      var qNum = uiState.quiz.currentIndex + 1;
      var qTotal = uiState.quiz.queue.length;
      els.headerTitle.textContent = uiState.quiz.modeLabel;
      els.headerSubtitle.textContent = '問題 ' + qNum + ' / ' + qTotal;
      els.headerBackBtn.classList.remove('hidden');
      els.bottomNav.classList.add('hidden');
      els.quizFooter.classList.remove('hidden');
      els.main.classList.add('has-quiz-footer');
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
        els.headerSubtitle.textContent = '日商簿記3級 仕訳トレーニング';
      } else if (uiState.view === 'list') {
        els.headerTitle.textContent = '問題一覧';
        els.headerSubtitle.textContent = '全 ' + questions.length + ' 問から選んで演習';
      } else if (uiState.view === 'review') {
        els.headerTitle.textContent = '間違えた問題の復習';
        els.headerSubtitle.textContent = stats.reviewCount > 0
          ? '要復習 ' + stats.reviewCount + ' 問'
          : 'すべての問題をクリアしています';
      }
    }
  }

  // ===== 画面描画：ホーム =====
  function renderHome() {
    var stats = storage.getStats(questions);
    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var dashOffset = circumference * (1 - stats.progressRate / 100);

    var headline = 'まずは1問、仕訳にチャレンジ！';
    if (stats.masteredCount === stats.totalQuestions && stats.totalQuestions > 0) {
      headline = '全10問マスター達成！おめでとうございます';
    } else if (stats.reviewCount > 0) {
      headline = 'あと少し！間違えた ' + stats.reviewCount + ' 問を復習しよう';
    } else if (stats.answeredCount > 0) {
      headline = 'いい調子です！残り ' + (stats.totalQuestions - stats.masteredCount) + ' 問に挑戦しよう';
    }

    var primaryActionTitle = '全10問にチャレンジ';
    var primaryActionDesc = '第1問から順番に基本仕訳を学習します';
    var primaryActionType = 'start-all';
    if (stats.unansweredQuestions.length > 0 && stats.answeredCount > 0) {
      primaryActionTitle = '未回答の問題から再開（残り' + stats.unansweredQuestions.length + '問）';
      primaryActionDesc = 'まだ解いていない問題から続けて学習します';
      primaryActionType = 'start-unanswered';
    } else if (stats.masteredCount === stats.totalQuestions && stats.totalQuestions > 0) {
      primaryActionTitle = '全10問をもう一度解く';
      primaryActionDesc = '定着度アップのため最初から復習します';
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
            '<span class="action-card-title">間違えた問題を復習 <span class="pill-count">' + stats.reviewCount + '問</span></span>' +
            '<span class="action-card-desc">正解すると復習リストから自動でクリアされます</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>';
    }

    var categoryHtml = '';
    for (var i = 0; i < stats.categories.length; i++) {
      var cat = stats.categories[i];
      var pct = cat.total > 0 ? Math.round((cat.mastered / cat.total) * 100) : 0;
      categoryHtml +=
        '<div class="category-row">' +
          '<div class="category-row-top">' +
            '<span class="category-name">' + escapeHtml(cat.name) + '</span>' +
            '<span class="category-meta tabular-nums">習得 ' + cat.mastered + ' / ' + cat.total + '問</span>' +
          '</div>' +
          '<div class="bar-track">' +
            '<div class="bar-fill ' + (pct === 100 ? 'bar-fill--success' : '') + '" style="width: ' + pct + '%"></div>' +
          '</div>' +
        '</div>';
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
              '<span class="progress-ring-label">習得率</span>' +
            '</div>' +
          '</div>' +
          '<div class="hero-info">' +
            '<div class="hero-greeting">現在の学習ステータス</div>' +
            '<h2 class="hero-headline">' + escapeHtml(headline) + '</h2>' +
          '</div>' +
        '</div>' +
        '<div class="hero-stats-grid">' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + escapeHtml(accuracyDisplay) + '</div>' +
            '<div class="hero-stat-label">累計正答率</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.masteredCount + ' / ' + stats.totalQuestions + '</div>' +
            '<div class="hero-stat-label">正解済み</div>' +
          '</div>' +
          '<div class="hero-stat-box">' +
            '<div class="hero-stat-num tabular-nums">' + stats.reviewCount + '問</div>' +
            '<div class="hero-stat-label">要復習</div>' +
          '</div>' +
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
            '<span class="action-card-title">ランダムに出題（全10問）</span>' +
            '<span class="action-card-desc">順番をシャッフルして実力チェック</span>' +
          '</span>' +
          '<span class="action-card-arrow" aria-hidden="true">›</span>' +
        '</button>' +
      '</section>' +

      '<section class="card" aria-label="分野別進捗">' +
        '<div class="section-header">' +
          '<h3 class="section-title">分野別の進捗</h3>' +
          '<span class="tag tag--blue tabular-nums">累計 ' + stats.totalAttempts + ' 回解答</span>' +
        '</div>' +
        '<div class="category-list">' + categoryHtml + '</div>' +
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

  // ===== 画面描画：問題一覧 =====
  function renderList() {
    var stats = storage.getStats(questions);
    var filters = [
      { key: 'all', label: 'すべて (' + stats.totalQuestions + ')' },
      { key: 'unanswered', label: '未回答 (' + stats.unansweredQuestions.length + ')' },
      { key: 'review', label: '要復習 (' + stats.reviewCount + ')' },
      { key: 'mastered', label: '正解済み (' + stats.masteredCount + ')' }
    ];

    var chipsHtml = '';
    for (var f = 0; f < filters.length; f++) {
      var activeCls = uiState.listFilter === filters[f].key ? ' active' : '';
      chipsHtml += '<button type="button" class="chip-btn' + activeCls + '" data-list-filter="' + filters[f].key + '">' + escapeHtml(filters[f].label) + '</button>';
    }

    var filtered = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var rec = stats.records[q.id];
      var status = 'unanswered';
      if (rec && rec.attempts > 0) {
        status = rec.needsReview ? 'review' : 'mastered';
      }
      if (uiState.listFilter === 'all' || uiState.listFilter === status) {
        filtered.push({ question: q, index: i, record: rec, status: status });
      }
    }

    var itemsHtml = '';
    if (filtered.length === 0) {
      itemsHtml =
        '<div class="card empty-state">' +
          '<h3 class="empty-state-title">該当する問題はありません</h3>' +
          '<p class="empty-state-desc">別のフィルタを選ぶか、すべての問題を表示してください。</p>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-list-filter="all">すべて表示する</button>' +
        '</div>';
    } else {
      for (var k = 0; k < filtered.length; k++) {
        itemsHtml += buildQuestionListItemHtml(filtered[k].question, filtered[k].index, filtered[k].record, filtered[k].status, 'list');
      }
    }

    els.main.innerHTML =
      '<div class="filter-chips" role="tablist" aria-label="問題フィルタ">' + chipsHtml + '</div>' +
      '<div class="question-list">' + itemsHtml + '</div>';
  }

  function buildQuestionListItemHtml(q, idx, rec, status, sourceView) {
    var dotClass = 'q-status-dot--unanswered';
    var dotText = 'Q' + (idx + 1);
    var statusTag = '<span class="tag">未回答</span>';

    if (status === 'mastered') {
      dotClass = 'q-status-dot--correct';
      dotText = '○';
      statusTag = '<span class="tag tag--success">正解済み</span>';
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
            '<span class="tag tag--blue">' + escapeHtml(q.category) + '</span>' +
            statusTag +
            rateText +
          '</span>' +
          '<span class="q-item-title">第' + (idx + 1) + '問：' + escapeHtml(q.title) + '</span>' +
          '<span class="q-item-preview">' + escapeHtml(q.prompt) + '</span>' +
        '</span>' +
      '</button>'
    );
  }

  // ===== 画面描画：復習 =====
  function renderReview() {
    var stats = storage.getStats(questions);

    if (stats.reviewQuestions.length === 0) {
      els.main.innerHTML =
        '<div class="card empty-state">' +
          '<div class="empty-state-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="20 6 9 17 4 12"></polyline>' +
            '</svg>' +
          '</div>' +
          '<h2 class="empty-state-title">要復習の問題はありません！</h2>' +
          '<p class="empty-state-desc">間違えた問題が出るとここに自動で集まります。引き続き演習を進めましょう。</p>' +
          '<button type="button" class="btn btn-primary" data-action="start-all">全10問にチャレンジ</button>' +
        '</div>';
      return;
    }

    var listHtml = '';
    for (var i = 0; i < stats.reviewQuestions.length; i++) {
      var q = stats.reviewQuestions[i];
      var idx = getQuestionNumber(q.id) - 1;
      var rec = stats.records[q.id];
      listHtml += buildQuestionListItemHtml(q, idx, rec, 'review', 'review');
    }

    els.main.innerHTML =
      '<div class="card">' +
        '<div class="section-header">' +
          '<h2 class="section-title">苦手克服モード</h2>' +
          '<span class="tag tag--danger tabular-nums">残り ' + stats.reviewQuestions.length + ' 問</span>' +
        '</div>' +
        '<p class="explanation-text" style="margin-bottom: 12px;">最後に間違えた問題だけを集めています。正解するとこのリストから自動的に卒業します。</p>' +
        '<button type="button" class="btn btn-primary" data-action="start-review">まとめて復習をはじめる（' + stats.reviewQuestions.length + '問）</button>' +
      '</div>' +
      '<div class="question-list">' + listHtml + '</div>';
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
      feedbackHtml = buildFeedbackHtml(q, quiz.lastUserEntry, quiz.lastGrade);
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
            '<span class="tag tag--blue">' + escapeHtml(q.category) + '</span>' +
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

    // 下部アクションバー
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

  function buildFeedbackHtml(q, userEntry, result) {
    var cardCls = result.isCorrect ? 'feedback-card--correct' : 'feedback-card--incorrect';
    var icon = result.isCorrect ? '✓' : '✕';
    var title = result.isCorrect ? '正解です！' : '惜しい！不正解です';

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
            '<h3 class="feedback-title">' + title + '</h3>' +
            '<p class="feedback-sub">' + escapeHtml(result.feedbackDetail) + '</p>' +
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
    var wrongQuestions = [];
    for (var i = 0; i < total; i++) {
      if (summary.results[i].isCorrect) {
        correct += 1;
      } else {
        wrongQuestions.push(summary.results[i].question);
      }
    }
    var rate = total > 0 ? Math.round((correct / total) * 100) : 0;

    var msg = 'コツコツ続ければ必ず身につきます。間違えた問題をもう一度解いてみましょう！';
    if (rate === 100) {
      msg = '全問正解！素晴らしい理解度です。この調子で進めましょう！';
    } else if (rate >= 80) {
      msg = 'あと少しで満点！惜しかった問題だけ復習しておきましょう。';
    }

    var rowsHtml = '';
    for (var j = 0; j < summary.results.length; j++) {
      var item = summary.results[j];
      var num = getQuestionNumber(item.question.id);
      rowsHtml +=
        '<div class="summary-row">' +
          '<div class="summary-row-left">' +
            '<span class="q-status-dot ' + (item.isCorrect ? 'q-status-dot--correct' : 'q-status-dot--review') + '">' +
              (item.isCorrect ? '○' : '✕') +
            '</span>' +
            '<span class="summary-row-title">第' + num + '問：' + escapeHtml(item.question.title) + '</span>' +
          '</div>' +
          '<span class="tag ' + (item.isCorrect ? 'tag--success' : 'tag--danger') + '">' +
            (item.isCorrect ? '正解' : '要復習') +
          '</span>' +
        '</div>';
    }

    var retryWrongBtn = wrongQuestions.length > 0
      ? '<button type="button" class="btn btn-review" data-action="retry-summary-wrong">今回間違えた ' + wrongQuestions.length + ' 問を今すぐ復習</button>'
      : '';

    els.main.innerHTML =
      '<section class="card summary-hero">' +
        '<span class="tag tag--blue">' + escapeHtml(summary.modeLabel) + ' 完了</span>' +
        '<div class="summary-score-big tabular-nums">' + correct + ' / ' + total + '</div>' +
        '<div class="summary-rate tabular-nums">今回の正答率：' + rate + '%</div>' +
        '<p class="summary-message">' + escapeHtml(msg) + '</p>' +
      '</section>' +

      '<div class="action-stack">' +
        retryWrongBtn +
        '<button type="button" class="btn btn-primary" data-action="go-home">ホームへ戻る</button>' +
      '</div>' +

      '<section class="card">' +
        '<div class="section-header">' +
          '<h3 class="section-title">解答結果の一覧</h3>' +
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

    if (debitEl) {
      debitEl.textContent = '合計：' + grading.formatAmount(debitTotal) + ' 円';
    }
    if (creditEl) {
      creditEl.textContent = '合計：' + grading.formatAmount(creditTotal) + ' 円';
    }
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
              '<span>' + escapeHtml(elemName) + 'の科目</span>' +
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
          '<p>すべての学習履歴・正答率・復習リストを削除します。よろしいですか？</p>' +
          '<div class="confirm-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-reset" style="width:100%">キャンセル</button>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" data-action="execute-reset" style="width:100%">初期化する</button>' +
          '</div>' +
        '</div>'
      : '<button type="button" class="btn btn-danger-outline" data-action="ask-reset">学習データをリセットする</button>';

    els.settingsSheetBody.innerHTML =
      '<div class="setting-summary-grid">' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">累計解答数</div>' +
          '<div class="setting-stat-val tabular-nums">' + stats.totalAttempts + ' 回</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">累計正答率</div>' +
          '<div class="setting-stat-val tabular-nums">' + escapeHtml(accText) + '</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">現在の連続正解</div>' +
          '<div class="setting-stat-val tabular-nums">' + stats.streak + ' 問</div>' +
        '</div>' +
        '<div class="setting-stat-card">' +
          '<div class="setting-stat-label">最高連続正解</div>' +
          '<div class="setting-stat-val tabular-nums">' + stats.bestStreak + ' 問</div>' +
        '</div>' +
      '</div>' +
      '<div class="pwa-status-row">' +
        '<span>オフライン学習（Ver.' + (pwaInfo ? escapeHtml(pwaInfo.version) : '0.2') + '）</span>' +
        offlineBadgeHtml +
      '</div>' +
      pwaInstallAreaHtml +
      '<div class="card" style="padding: 12px; background: var(--bg-app); box-shadow: none;">' +
        '<div style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">' +
          '<strong>データ保存先：</strong>ブラウザの localStorage（外部送信なし・オフライン対応）<br>' +
          '<strong>問題データ：</strong><code>js/data/questions.js</code> を編集することで後から問題の差し替えや追加ができます。' +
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
    if (uiState.view === 'home') {
      renderHome();
    } else if (uiState.view === 'list') {
      renderList();
    } else if (uiState.view === 'review') {
      renderReview();
    } else if (uiState.view === 'quiz') {
      renderQuiz();
    } else if (uiState.view === 'summary') {
      renderSummary();
    }
  }

  // ===== 採点・次へ =====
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

    var userEntry = {
      debit: validation.debit,
      credit: validation.credit
    };
    var result = grading.grade(userEntry, q.answer);

    storage.recordAnswer(q.id, result.isCorrect);

    quiz.validationError = '';
    quiz.submitted = true;
    quiz.lastGrade = result;
    quiz.lastUserEntry = userEntry;
    quiz.results.push({
      question: q,
      isCorrect: result.isCorrect
    });

    render();

    var feedbackEl = document.getElementById('feedback-card');
    if (feedbackEl) {
      feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleNextQuestion() {
    var quiz = uiState.quiz;
    if (!quiz) return;

    if (quiz.currentIndex >= quiz.queue.length - 1) {
      uiState.summary = {
        modeLabel: quiz.modeLabel,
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
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ===== イベントハンドリング（イベント委譲） =====
  function handleAction(action) {
    var stats = storage.getStats(questions);
    switch (action) {
      case 'start-all':
        startQuizSession(questions, '全10問チャレンジ', 'home');
        break;
      case 'start-unanswered':
        startQuizSession(stats.unansweredQuestions, '未回答の問題', 'home');
        break;
      case 'start-review':
        startQuizSession(stats.reviewQuestions, '復習モード', uiState.view);
        break;
      case 'start-random':
        startQuizSession(shuffleArray(questions), 'ランダム出題', 'home');
        break;
      case 'toggle-hint':
        if (uiState.quiz) {
          uiState.quiz.hintOpen = !uiState.quiz.hintOpen;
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
      case 'submit-answer':
        handleSubmitAnswer();
        break;
      case 'next-question':
        handleNextQuestion();
        break;
      case 'go-home':
        uiState.quiz = null;
        uiState.view = 'home';
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;
      case 'retry-summary-wrong':
        if (uiState.summary) {
          var wrong = [];
          for (var i = 0; i < uiState.summary.results.length; i++) {
            if (!uiState.summary.results[i].isCorrect) {
              wrong.push(uiState.summary.results[i].question);
            }
          }
          startQuizSession(wrong, '間違えた問題の復習', 'home');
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
        if (uiState.view === 'home') {
          render();
        }
        break;
    }
  }

  document.addEventListener('click', function (e) {
    var target = e.target;

    // ボトムナビゲーション
    var navBtn = target.closest('.nav-item');
    if (navBtn) {
      var navTarget = navBtn.getAttribute('data-nav');
      uiState.quiz = null;
      uiState.view = navTarget;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // 問題一覧フィルタ
    var filterBtn = target.closest('[data-list-filter]');
    if (filterBtn) {
      uiState.listFilter = filterBtn.getAttribute('data-list-filter');
      render();
      return;
    }

    // 問題一覧/復習一覧から個別問題を開く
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

    // 勘定科目ピッカーを開く
    var pickerBtn = target.closest('[data-open-picker]');
    if (pickerBtn) {
      var side = pickerBtn.getAttribute('data-open-picker');
      var rowIdx = parseInt(pickerBtn.getAttribute('data-row-index'), 10);
      openAccountPicker(side, rowIdx);
      return;
    }

    // 勘定科目を選択
    var pickAccBtn = target.closest('[data-pick-account]');
    if (pickAccBtn && uiState.quiz && uiState.picker.open) {
      var accName = pickAccBtn.getAttribute('data-pick-account');
      uiState.quiz.entry[uiState.picker.side][uiState.picker.rowIndex].account = accName;
      uiState.quiz.validationError = '';
      closeAccountPicker();
      render();
      return;
    }

    // ボトムシートのタブ切替
    var tabBtn = target.closest('[data-sheet-tab]');
    if (tabBtn) {
      uiState.picker.tab = tabBtn.getAttribute('data-sheet-tab');
      renderAccountSheet();
      return;
    }

    // 行追加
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

    // 行削除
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

    // +000 補助ボタン
    var zeroBtn = target.closest('[data-append-zeros]');
    if (zeroBtn && uiState.quiz && !uiState.quiz.submitted) {
      var zSide = zeroBtn.getAttribute('data-append-zeros');
      var zIdx = parseInt(zeroBtn.getAttribute('data-row-index'), 10);
      var currentVal = grading.parseAmount(uiState.quiz.entry[zSide][zIdx].amount);
      if (currentVal <= 0) {
        uiState.quiz.entry[zSide][zIdx].amount = '1000';
      } else if (currentVal <= 9999999) {
        uiState.quiz.entry[zSide][zIdx].amount = String(currentVal * 1000);
      }
      render();
      return;
    }

    // 汎用アクション
    var actionBtn = target.closest('[data-action]');
    if (actionBtn) {
      handleAction(actionBtn.getAttribute('data-action'));
      return;
    }
  });

  // 金額入力イベント（入力中は再描画せず合計のみリアルタイム更新）
  els.main.addEventListener('input', function (e) {
    var input = e.target;
    if (!input.matches('[data-amount-side]') || !uiState.quiz || uiState.quiz.submitted) return;
    var side = input.getAttribute('data-amount-side');
    var idx = parseInt(input.getAttribute('data-row-index'), 10);
    var cleaned = grading.toHalfWidthDigits(input.value).replace(/[^\d]/g, '');
    uiState.quiz.entry[side][idx].amount = cleaned;
    updateTotalsOnly();
  });

  // 金額欄からフォーカスが外れたら3桁カンマ整形
  els.main.addEventListener('focusout', function (e) {
    var input = e.target;
    if (!input.matches('[data-amount-side]') || !uiState.quiz) return;
    var side = input.getAttribute('data-amount-side');
    var idx = parseInt(input.getAttribute('data-row-index'), 10);
    var parsed = grading.parseAmount(uiState.quiz.entry[side][idx].amount);
    input.value = parsed > 0 ? grading.formatAmount(parsed) : '';
  });

  // 金額欄にフォーカスしたときはカンマを外して編集しやすくする
  els.main.addEventListener('focusin', function (e) {
    var input = e.target;
    if (!input.matches('[data-amount-side]') || !uiState.quiz || uiState.quiz.submitted) return;
    var side = input.getAttribute('data-amount-side');
    var idx = parseInt(input.getAttribute('data-row-index'), 10);
    var parsed = grading.parseAmount(uiState.quiz.entry[side][idx].amount);
    input.value = parsed > 0 ? String(parsed) : '';
  });

  // ヘッダー戻るボタン
  els.headerBackBtn.addEventListener('click', function () {
    var dest = (uiState.quiz && uiState.quiz.returnView) ? uiState.quiz.returnView : 'home';
    uiState.quiz = null;
    uiState.view = dest;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  // 設定シート開閉
  els.openSettingsBtn.addEventListener('click', openSettingsSheet);
  els.closeSettingsBtn.addEventListener('click', closeSettingsSheet);
  els.settingsBackdrop.addEventListener('click', function (e) {
    if (e.target === els.settingsBackdrop) {
      closeSettingsSheet();
    }
  });

  // 勘定科目シート開閉・検索
  els.closeAccountBtn.addEventListener('click', closeAccountPicker);
  els.accountBackdrop.addEventListener('click', function (e) {
    if (e.target === els.accountBackdrop) {
      closeAccountPicker();
    }
  });
  els.accountSearchInput.addEventListener('input', function (e) {
    uiState.picker.query = e.target.value;
    renderAccountSheet();
  });

  // Escキーでシートを閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (uiState.picker.open) closeAccountPicker();
      if (uiState.settingsOpen) closeSettingsSheet();
    }
  });

  // PWA初期化と状態変更監視
  if (pwa) {
    pwa.onChange(function () {
      updateOfflineBanner();
      if (uiState.settingsOpen) {
        renderSettingsSheet();
      } else if (uiState.view === 'home') {
        render();
      }
    });
    pwa.init();
    updateOfflineBanner();
  }

  // 初期描画
  render();
})(window);

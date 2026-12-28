/**
 * 簿記3級 ステップ学習 Ver.0.6.2 Staging - 自動品質検査スイート (T01〜T30)
 * ---------------------------------------------------------
 * 注意：本テストは「実数・ID不変性・データ構造・セル/仕訳/計算/模試採点・
 * 模試独立バンク・既存履歴互換」の機械検証です。
 * 会計上の妥当性検証（Museによる独立会計検収）とは明確に区別します。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp;

  function runAllTests() {
    var syllabus = app && app.syllabus;
    var questions = (app && app.questions) || [];
    var accounts = app && app.accounts;
    var flashcards = (app && app.flashcards) || [];
    var calculations = (app && app.calculations) || [];
    var lectures = (app && app.lectures && app.lectures.list) || [];
    var q2List = (app && app.q2) || [];
    var q3List = (app && app.q3) || [];
    var mocks = (app && app.mocks) || [];
    var foundationCourse = (app && app.foundationCourse) || null;
    var grading = app && app.grading;
    var storage = app && app.storage;
    var results = [];

    function hasAccountSafe(name) {
      return Boolean(accounts && typeof accounts.hasAccount === 'function' && accounts.hasAccount(name));
    }

    function addResult(id, name, passed, detail, failures) {
      results.push({ id: id, name: name, passed: Boolean(passed), detail: detail, failures: failures || [] });
    }

    // T01: 全教材の実数確認
    var countErrs = [];
    if (flashcards.length !== 188) countErrs.push('暗記カード数: ' + flashcards.length + ' (期待188)');
    if (questions.length !== 240) countErrs.push('通常仕訳数: ' + questions.length + ' (期待240)');
    if (calculations.length !== 76) countErrs.push('計算問題数: ' + calculations.length + ' (期待76)');
    if (q2List.length !== 40) countErrs.push('第2問数: ' + q2List.length + ' (期待40)');
    if (q3List.length !== 10) countErrs.push('第3問数: ' + q3List.length + ' (期待10)');
    if (lectures.length !== 16) countErrs.push('講義数: ' + lectures.length + ' (期待16)');
    if (mocks.length !== 5) countErrs.push('未見模試数: ' + mocks.length + ' (期待5)');
    if (!accounts || accounts.list.length !== 89) countErrs.push('勘定科目数: ' + (accounts ? accounts.list.length : 0) + ' (期待89)');
    addResult(
      'T01',
      '全教材の実数が目標値と完全一致すること',
      countErrs.length === 0,
      '暗記' + flashcards.length + ' / 通常仕訳' + questions.length + ' / 計算' + calculations.length + ' / Q2:' + q2List.length + ' / Q3:' + q3List.length + ' / 講義' + lectures.length + ' / 模試' + mocks.length + ' / 科目' + (accounts ? accounts.list.length : 0),
      countErrs
    );

    // T02: 全IDの一意性および既存・新規ID不変チェック
    var idErrs = [];
    function checkUniqueIds(label, arr) {
      var map = {};
      for (var i = 0; i < arr.length; i++) {
        var id = arr[i] && arr[i].id;
        if (!id) idErrs.push(label + '[' + i + ']: ID欠落');
        else if (map[id]) idErrs.push(label + ': 重複ID ' + id);
        else map[id] = true;
      }
      return map;
    }
    var qMap = checkUniqueIds('journal', questions);
    var cMap = checkUniqueIds('calc', calculations);
    var fcMap = checkUniqueIds('cards', flashcards);
    checkUniqueIds('lectures', lectures);
    var q2Map = checkUniqueIds('q2', q2List);
    var q3Map = checkUniqueIds('q3', q3List);
    checkUniqueIds('mocks', mocks);

    // 既存ID & Dot新規IDの代表サンプル不変確認
    if (!qMap['q01'] || !qMap['q70'] || !qMap['q071'] || !qMap['q240']) idErrs.push('仕訳ID境界(q01,q70,q071,q240)に欠損');
    if (!cMap['c01'] || !cMap['c20'] || !cMap['c021'] || !cMap['c076']) idErrs.push('計算ID境界(c01,c20,c021,c076)に欠損');
    if (!fcMap['fc01'] || !fcMap['fc32'] || !fcMap['fc033'] || !fcMap['fc188']) idErrs.push('暗記ID境界(fc01,fc32,fc033,fc188)に欠損');
    addResult(
      'T02',
      '全種別でID重複がなく既存ID・新規IDともに改番されていないこと',
      idErrs.length === 0,
      '検査対象ID総数: ' + (questions.length + calculations.length + flashcards.length + lectures.length + q2List.length + q3List.length + mocks.length) + '件 / エラー: ' + idErrs.length + '件',
      idErrs
    );

    // T03: 通常仕訳240問の必須項目・紐付け
    var missingErrors = [];
    for (var m = 0; m < questions.length; m++) {
      var q = questions[m];
      if (!q.blockId || !syllabus.hasBlock(q.blockId)) missingErrors.push(q.id + ': blockId不正');
      if (!Array.isArray(q.syllabusIds) || q.syllabusIds.length === 0) missingErrors.push(q.id + ': syllabusIds欠落');
      else {
        for (var si = 0; si < q.syllabusIds.length; si++) {
          if (!syllabus.hasItem(q.syllabusIds[si])) missingErrors.push(q.id + ': 不正syllabusId ' + q.syllabusIds[si]);
        }
      }
      if (!q.title || !q.prompt || !q.explanation || !Array.isArray(q.accountChoices) || q.accountChoices.length < 2) {
        missingErrors.push(q.id + ': 必須項目欠落');
      }
    }
    addResult(
      'T03',
      '通常仕訳240問の必須項目と16ブロック・62項目紐付けに欠落がないこと',
      missingErrors.length === 0,
      '検査対象: ' + questions.length + '問 / エラー: ' + missingErrors.length + '件',
      missingErrors.slice(0, 20)
    );

    // T04: 通常仕訳240問＋模試Q1 75問の貸借金額一致
    var allJournalForCheck = questions.slice();
    for (var mk = 0; mk < mocks.length; mk++) {
      allJournalForCheck = allJournalForCheck.concat(mocks[mk].q1 || []);
    }
    var balanceErrors = [];
    for (var b = 0; b < allJournalForCheck.length; b++) {
      var bq = allJournalForCheck[b];
      var dSum = 0, cSum = 0;
      (bq.answer.debit || []).forEach(function (l) { dSum += l.amount; });
      (bq.answer.credit || []).forEach(function (l) { cSum += l.amount; });
      if (dSum <= 0 || dSum !== cSum) balanceErrors.push(bq.id + ': 貸借不一致(' + dSum + '/' + cSum + ')');
    }
    addResult(
      'T04',
      '全仕訳（通常240問＋模試75問＝315問）で借方・貸方の合計金額が一致すること',
      balanceErrors.length === 0,
      '検査対象: ' + allJournalForCheck.length + '問 / 不一致: ' + balanceErrors.length + '件',
      balanceErrors.slice(0, 20)
    );

    // T05: 勘定科目マスタ整合（315仕訳）
    var masterErrors = [];
    for (var a = 0; a < allJournalForCheck.length; a++) {
      var aq = allJournalForCheck[a];
      var cSet = {};
      for (var ch = 0; ch < aq.accountChoices.length; ch++) {
        cSet[aq.accountChoices[ch]] = true;
        if (!hasAccountSafe(aq.accountChoices[ch])) masterErrors.push(aq.id + ': 未登録選択肢 ' + aq.accountChoices[ch]);
      }
      var allL = aq.answer.debit.concat(aq.answer.credit);
      for (var al = 0; al < allL.length; al++) {
        if (!hasAccountSafe(allL[al].account)) masterErrors.push(aq.id + ': 未登録正答科目 ' + allL[al].account);
        if (!cSet[allL[al].account]) masterErrors.push(aq.id + ': 正答科目が選択肢外 ' + allL[al].account);
      }
    }
    addResult(
      'T05',
      '全315仕訳の使用勘定科目がマスタ89科目に登録され選択肢と整合すること',
      masterErrors.length === 0,
      '登録科目数: ' + (accounts ? accounts.list.length : 0) + '科目 / 不整合: ' + masterErrors.length + '件',
      masterErrors.slice(0, 20)
    );

    // T06: 全315仕訳の正解データが採点エンジンで正解判定
    var correctGradeErrors = [];
    for (var g = 0; g < allJournalForCheck.length; g++) {
      var gq = allJournalForCheck[g];
      var dIn = gq.answer.debit.map(function (r) { return { account: r.account, amount: String(r.amount) }; });
      var cIn = gq.answer.credit.map(function (r) { return { account: r.account, amount: String(r.amount) }; });
      var val = grading.validateEntry(dIn, cIn);
      if (!val.valid || !grading.grade({ debit: val.debit, credit: val.credit }, gq.answer).isCorrect) {
        correctGradeErrors.push(gq.id + ': 正解データが不正解判定');
      }
    }
    addResult(
      'T06',
      '全315仕訳の正解データが採点エンジンで正解判定されること',
      correctGradeErrors.length === 0,
      '正解判定成功: ' + (allJournalForCheck.length - correctGradeErrors.length) + ' / ' + allJournalForCheck.length + '問',
      correctGradeErrors.slice(0, 20)
    );

    // T07: 複合仕訳の行順入れ替え採点
    var compoundChecked = 0, compoundErrors = [];
    for (var cp = 0; cp < allJournalForCheck.length; cp++) {
      var cq = allJournalForCheck[cp];
      if (cq.answer.debit.length > 1 || cq.answer.credit.length > 1) {
        compoundChecked += 1;
        if (!grading.grade({ debit: cq.answer.debit.slice().reverse(), credit: cq.answer.credit.slice().reverse() }, cq.answer).isCorrect) {
          compoundErrors.push(cq.id + ': 行順入れ替え失敗');
        }
      }
    }
    addResult(
      'T07',
      '複合仕訳の行順入れ替えでも正解判定されること',
      compoundChecked > 0 && compoundErrors.length === 0,
      '複合仕訳対象: ' + compoundChecked + '問 / エラー: ' + compoundErrors.length + '件',
      compoundErrors.slice(0, 20)
    );

    // T08: 意図的誤答（通常240問×3種＝720ケース）
    var wrongTestCount = 0, wrongErrors = [];
    for (var w = 0; w < questions.length; w++) {
      var wq = questions[w];
      wrongTestCount += 1;
      var wAmtD = wq.answer.debit.map(function (r, idx) { return { account: r.account, amount: idx === 0 ? r.amount + 1000 : r.amount }; });
      var wAmtC = wq.answer.credit.map(function (r, idx) { return { account: r.account, amount: idx === 0 ? r.amount + 1000 : r.amount }; });
      if (grading.grade({ debit: wAmtD, credit: wAmtC }, wq.answer).isCorrect) wrongErrors.push(wq.id + ': 金額誤りが正解');

      var dNames = {};
      wq.answer.debit.forEach(function (r) { dNames[r.account] = true; });
      var alt = null;
      for (var ac = 0; ac < wq.accountChoices.length; ac++) { if (!dNames[wq.accountChoices[ac]]) { alt = wq.accountChoices[ac]; break; } }
      if (alt) {
        wrongTestCount += 1;
        var wAccD = wq.answer.debit.map(function (r, idx) { return { account: idx === 0 ? alt : r.account, amount: r.amount }; });
        if (grading.grade({ debit: wAccD, credit: wq.answer.credit }, wq.answer).isCorrect) wrongErrors.push(wq.id + ': 科目誤りが正解');
      }

      wrongTestCount += 1;
      if (grading.grade({ debit: wq.answer.credit, credit: wq.answer.debit }, wq.answer).isCorrect) wrongErrors.push(wq.id + ': 借貸逆転が正解');
    }
    addResult(
      'T08',
      '通常仕訳240問の意図的誤答（金額・科目・借貸逆転）が不正解判定されること',
      wrongErrors.length === 0,
      '誤答テスト総数: ' + wrongTestCount + 'ケース / 誤判定: ' + wrongErrors.length + '件',
      wrongErrors.slice(0, 20)
    );

    // T09: 16ブロック・公式62項目カバレッジ（講義62/62 & 演習62/62）
    var lecCov = {}, exCov = {}, sylErrs = [];
    lectures.forEach(function (l) { (l.syllabusIds || []).forEach(function (s) { lecCov[s] = true; }); });
    questions.forEach(function (x) { (x.syllabusIds || []).forEach(function (s) { exCov[s] = true; }); });
    calculations.forEach(function (x) { if (x.syllabusId) exCov[x.syllabusId] = true; });
    flashcards.forEach(function (x) { if (x.syllabusId) exCov[x.syllabusId] = true; });
    q2List.forEach(function (x) { (x.syllabusIds || []).forEach(function (s) { exCov[s] = true; }); });
    q3List.forEach(function (x) { (x.syllabusIds || []).forEach(function (s) { exCov[s] = true; }); });
    syllabus.items.forEach(function (it) {
      if (!lecCov[it.id]) sylErrs.push('講義未カバー: ' + it.id);
      if (!exCov[it.id]) sylErrs.push('演習未カバー: ' + it.id);
    });
    addResult(
      'T09',
      '公式出題範囲62項目すべてが講義と演習の両方で100%カバーされていること',
      sylErrs.length === 0 && syllabus.blocks.length === 16 && syllabus.items.length === 62,
      '講義カバー: ' + Object.keys(lecCov).length + '/62 ・ 演習カバー: ' + Object.keys(exCov).length + '/62',
      sylErrs
    );

    // T10: 暗記188枚の整合性
    var fcErrs = [];
    flashcards.forEach(function (fc) {
      if (!syllabus.hasBlock(fc.blockId) || !syllabus.hasItem(fc.syllabusId) || !fc.front || !fc.back) {
        fcErrs.push(fc.id + ': 必須項目不正');
      }
    });
    addResult('T10', '暗記カード188枚の必須項目・ブロック/範囲紐付け整合性', fcErrs.length === 0, '総数: ' + flashcards.length + '枚 / エラー: ' + fcErrs.length + '件', fcErrs.slice(0, 20));

    // T11: 計算76問の正誤自動採点
    var calcErrs = [];
    calculations.forEach(function (c) {
      if (!syllabus.hasBlock(c.blockId) || !syllabus.hasItem(c.syllabusId)) calcErrs.push(c.id + ': 紐付け不正');
      var okR = grading.gradeCalculation(String(c.answer), c.answer);
      var ngR = grading.gradeCalculation(String(c.answer + 100), c.answer);
      if (!okR.valid || !okR.isCorrect || !ngR.valid || ngR.isCorrect) calcErrs.push(c.id + ': 計算採点不正');
    });
    addResult('T11', '計算問題76問の整合性および正解・誤答（152ケース）自動採点', calcErrs.length === 0, '総数: ' + calculations.length + '問 / エラー: ' + calcErrs.length + '件', calcErrs.slice(0, 20));

    // T12: 講義16単元の構造・sourceRefs
    var lecErrs = [];
    lectures.forEach(function (l) {
      if (!syllabus.hasBlock(l.blockId) || !Array.isArray(l.sections) || l.sections.length === 0 || !Array.isArray(l.sourceRefs) || l.sourceRefs.length === 0) {
        lecErrs.push(l.id + ': 講義構造/出典不足');
      }
    });
    addResult('T12', '基礎講義16単元のセクション構造・出典（sourceRefs）整合性', lecErrs.length === 0, '総数: ' + lectures.length + '単元 / エラー: ' + lecErrs.length + '件', lecErrs);

    // T13: 第2問40問＆第3問10問の汎用セル採点検証
    var tableErrs = [];
    var allTables = q2List.concat(q3List);
    var totalCellsChecked = 0;
    allTables.forEach(function (ex) {
      var perfectIn = {};
      var wrongIn = {};
      ex.cells.forEach(function (cell) {
        totalCellsChecked += 1;
        var ans = ex.answerKey[cell.id];
        perfectIn[ex.id + ':' + cell.id] = String(ans);
        wrongIn[ex.id + ':' + cell.id] = cell.inputType === 'number' ? String(Number(ans) + 99999) : '__WRONG__';
      });
      var okG = grading.gradeTableExercise(ex, perfectIn);
      var ngG = grading.gradeTableExercise(ex, wrongIn);
      if (!okG.isPerfect || okG.earnedScore !== okG.maxScore) tableErrs.push(ex.id + ': 全正解入力で満点にならず');
      if (ngG.earnedScore !== 0) tableErrs.push(ex.id + ': 全誤答入力で0点にならず (' + ngG.earnedScore + ')');
    });
    addResult(
      'T13',
      '第2問40問・第3問10問の汎用セル採点（全正解満点・全誤答0点）',
      tableErrs.length === 0,
      '対象: Q2 ' + q2List.length + '問 + Q3 ' + q3List.length + '問（計' + totalCellsChecked + 'セル検証） / エラー: ' + tableErrs.length + '件',
      tableErrs.slice(0, 20)
    );

    // T14: 未見模試5回の独立バンク・各回100点満点・自動採点検証
    var mockErrs = [];
    var mockInternalIds = {};
    mocks.forEach(function (m) {
      var q1In = {}, tblIn = {};
      (m.q1 || []).forEach(function (q) {
        if (qMap[q.id]) mockErrs.push(m.id + ': 模試Q1 IDが通常仕訳と衝突 (' + q.id + ')');
        if (mockInternalIds[q.id]) mockErrs.push(m.id + ': 模試間ID重複 (' + q.id + ')');
        mockInternalIds[q.id] = true;
        q1In[q.id] = {
          debit: q.answer.debit.map(function (r) { return { account: r.account, amount: String(r.amount) }; }),
          credit: q.answer.credit.map(function (r) { return { account: r.account, amount: String(r.amount) }; })
        };
      });
      (m.q2 || []).forEach(function (ex) {
        if (q2Map[ex.id]) mockErrs.push(m.id + ': 模試Q2 IDが通常Q2と衝突 (' + ex.id + ')');
        ex.cells.forEach(function (c) { tblIn[ex.id + ':' + c.id] = String(ex.answerKey[c.id]); });
      });
      grading.normalizeMockQ3List(m).forEach(function (ex) {
        if (q3Map[ex.id]) mockErrs.push(m.id + ': 模試Q3 IDが通常Q3と衝突 (' + ex.id + ')');
        ex.cells.forEach(function (c) { tblIn[ex.id + ':' + c.id] = String(ex.answerKey[c.id]); });
      });
      var fullRes = grading.gradeMockExam(m, { q1Entries: q1In, tableValues: tblIn });
      var emptyRes = grading.gradeMockExam(m, { q1Entries: {}, tableValues: {} });
      if (fullRes.scores.q1Max !== 45 || fullRes.scores.q2Max !== 20 || fullRes.scores.q3Max !== 35 || fullRes.scores.totalMax !== 100) {
        mockErrs.push(m.id + ': 配点不正 (' + fullRes.scores.q1Max + '/' + fullRes.scores.q2Max + '/' + fullRes.scores.q3Max + ')');
      }
      if (fullRes.scores.total !== 100 || !fullRes.passed) mockErrs.push(m.id + ': 全問正解で100点にならず (' + fullRes.scores.total + ')');
      if (emptyRes.scores.total !== 0 || emptyRes.passed) mockErrs.push(m.id + ': 空解答で0点にならず (' + emptyRes.scores.total + ')');
    });
    addResult(
      'T14',
      '未見模試5回の通常プール隔離・45/20/35(100点)配点・全問正解100点/空解答0点検証',
      mockErrs.length === 0,
      '模試5回（独立Q1 75問・Q2 10問・Q3 5問） / エラー: ' + mockErrs.length + '件',
      mockErrs.slice(0, 20)
    );

    // T15: 既存 Ver.0.4 localStorage 互換テスト（実ユーザーの保存データは破壊せず一時退避して復元）
    var migErrs = [];
    try {
      var prevRaw = global.localStorage.getItem('boki3_step_learning_v1');
      var sampleV04 = JSON.stringify({
        version: 1,
        totalAttempts: 3,
        totalCorrect: 2,
        streak: 1,
        bestStreak: 2,
        records: { q01: { attempts: 2, correctCount: 2, lastResult: 'correct', needsReview: false } },
        calcRecords: { c01: { attempts: 1, correctCount: 1, lastResult: 'correct', needsReview: false } },
        flashcardRecords: { fc01: { reviewedCount: 1, confidence: 'ok' } },
        syllabusChecks: { '第一1ア': 'ok' }
      });
      global.localStorage.setItem('boki3_step_learning_v1', sampleV04);
      var loaded = storage.loadState();
      if (!loaded.records.q01 || loaded.records.q01.correctCount !== 2) migErrs.push('q01履歴が欠損');
      if (!loaded.calcRecords.c01 || loaded.calcRecords.c01.correctCount !== 1) migErrs.push('c01履歴が欠損');
      if (!loaded.flashcardRecords.fc01 || loaded.flashcardRecords.fc01.confidence !== 'ok') migErrs.push('fc01履歴が欠損');
      if (loaded.syllabusChecks['第一1ア'] !== 'ok') migErrs.push('syllabusChecksが欠損');
      if (typeof loaded.q2Records !== 'object' || typeof loaded.q3Records !== 'object' || !Array.isArray(loaded.mockHistory)) {
        migErrs.push('Ver.0.5新規フィールドの安全初期化失敗');
      }
      if (prevRaw === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevRaw);
    } catch (e) {
      migErrs.push('互換テスト例外: ' + e.message);
    }
    addResult('T15', '既存 Ver.0.4 localStorage 学習履歴の無損失移行互換性', migErrs.length === 0, '旧履歴保持＋新フィールド補完 / エラー: ' + migErrs.length + '件', migErrs);

    // T16: 参考書型基礎テキスト（16章・全95ページ・62基本＋33補足・62項目網羅・前後連結）
    var fcReadErrs = [];
    var fcChapters = (foundationCourse && foundationCourse.chapters) || [];
    var fcAllPages = (foundationCourse && foundationCourse.allPages) || [];
    var readPageIdMap = {};
    var coreCount = 0, workedCount = 0;
    var readSylCov = {};
    if (fcChapters.length !== 16) fcReadErrs.push('章数不正: ' + fcChapters.length + ' (期待16)');
    if (fcAllPages.length !== 95) fcReadErrs.push('総ページ数不正: ' + fcAllPages.length + ' (期待95)');
    for (var rc = 0; rc < fcChapters.length; rc++) {
      var ch = fcChapters[rc];
      if (!syllabus.hasBlock(ch.id)) fcReadErrs.push('不正章ID: ' + ch.id);
      var pgs = ch.pages || [];
      for (var rp = 0; rp < pgs.length; rp++) {
        var pg = pgs[rp];
        if (!pg.id) fcReadErrs.push(ch.id + '[' + rp + ']: page.id欠落');
        else if (readPageIdMap[pg.id]) fcReadErrs.push('重複page.id: ' + pg.id);
        else readPageIdMap[pg.id] = true;
        if (pg.type === 'core') coreCount += 1;
        else if (pg.type === 'worked') workedCount += 1;
        else fcReadErrs.push(pg.id + ': 不正type ' + pg.type);
        if (!pg.title || !pg.explanation || !Array.isArray(pg.mustMemorize) || pg.mustMemorize.length === 0 || !pg.recall || !pg.recall.prompt || !pg.recall.answer) {
          fcReadErrs.push(pg.id + ': 必須フィールド欠落');
        }
        if (rp < pgs.length - 1 && pg.nextPageId !== pgs[rp + 1].id) {
          fcReadErrs.push(pg.id + ': nextPageId不整合');
        }
        (pg.syllabusIds || []).forEach(function (s) { readSylCov[s] = true; });
      }
    }
    if (coreCount !== 62 || workedCount !== 33) fcReadErrs.push('基本/補足内訳不正: core=' + coreCount + ', worked=' + workedCount);
    syllabus.items.forEach(function (it) { if (!readSylCov[it.id]) fcReadErrs.push('基礎テキスト未網羅: ' + it.id); });
    addResult(
      'T16',
      '参考書型基礎テキスト（16章・95P：62基本＋33補足・62項目網羅・前後連結）整合性',
      fcReadErrs.length === 0,
      '章:' + fcChapters.length + ' / 総ページ:' + fcAllPages.length + '（基本' + coreCount + '+補足' + workedCount + '） / 網羅:' + Object.keys(readSylCov).length + '/62 / エラー:' + fcReadErrs.length + '件',
      fcReadErrs.slice(0, 20)
    );

    // T17: 全95ページの参照ID整合性＆模試ID非混入検証
    var refErrs = [];
    var checkedLinks = 0;
    for (var rl = 0; rl < fcAllPages.length; rl++) {
      var lpg = fcAllPages[rl].page;
      if (lpg.recall && lpg.recall.relatedCardId) {
        checkedLinks += 1;
        if (!fcMap[lpg.recall.relatedCardId]) refErrs.push(lpg.id + ': recall.relatedCardId欠損 ' + lpg.recall.relatedCardId);
      }
      var buckets = [lpg.suggestedMaterialIds || {}, lpg.relatedMaterialIds || {}];
      for (var bk = 0; bk < buckets.length; bk++) {
        var bObj = buckets[bk];
        var pairs = [
          { k: 'cards', map: fcMap },
          { k: 'journal', map: qMap },
          { k: 'calculation', map: cMap },
          { k: 'q2', map: q2Map },
          { k: 'q3', map: q3Map }
        ];
        for (var pk = 0; pk < pairs.length; pk++) {
          var arr = bObj[pairs[pk].k] || [];
          for (var ai = 0; ai < arr.length; ai++) {
            checkedLinks += 1;
            var rid = arr[ai];
            if (String(rid).indexOf('mock-') === 0) refErrs.push(lpg.id + ': 模試ID混入 ' + rid);
            if (!pairs[pk].map[rid]) refErrs.push(lpg.id + '.' + pairs[pk].k + ': 未存在ID ' + rid);
          }
        }
      }
    }
    addResult(
      'T17',
      '全95ページの関連教材IDが実データへ100%解決し、模試ID混入が0件であること',
      refErrs.length === 0,
      '検査リンク総数: ' + checkedLinks + '件 / 欠損・模試混入エラー: ' + refErrs.length + '件',
      refErrs.slice(0, 20)
    );

    // T18: 暗記カード188枚の拡張メタ情報（S/A/B/C・関連問題・模試非混入）
    var metaErrs = [];
    var validImp = { S: true, A: true, B: true, C: true };
    for (var cm = 0; cm < flashcards.length; cm++) {
      var fcard = flashcards[cm];
      if (!validImp[fcard.importance]) metaErrs.push(fcard.id + ': importance不正');
      if (!fcard.readingPageId || !readPageIdMap[fcard.readingPageId]) metaErrs.push(fcard.id + ': readingPageId不正');
      if (!fcard.whyMemorize || !fcard.examTrap) metaErrs.push(fcard.id + ': whyMemorize/examTrap欠落');
      (fcard.relatedJournal || []).forEach(function (jid) {
        if (String(jid).indexOf('mock-') === 0 || !qMap[jid]) metaErrs.push(fcard.id + ': 不正relatedJournal ' + jid);
      });
      (fcard.relatedCalc || []).forEach(function (cid) {
        if (!cMap[cid]) metaErrs.push(fcard.id + ': 不正relatedCalc ' + cid);
      });
    }
    addResult(
      'T18',
      '暗記カード188枚の拡張メタ情報（重要度S/A/B/C・読書ページ・関連問題）整合性',
      metaErrs.length === 0,
      '対象カード: ' + flashcards.length + '枚 / エラー: ' + metaErrs.length + '件',
      metaErrs.slice(0, 20)
    );

    // T19: 独立読書進捗キー（bokiReadingProgress:v1）＆JSONバックアップ往復検証
    var bakErrs = [];
    try {
      var prevLearn = global.localStorage.getItem('boki3_step_learning_v1');
      var prevRead = global.localStorage.getItem('bokiReadingProgress:v1');

      storage.markPageRead('read-K01-01', 'K01');
      storage.setPageSelfCheck('read-K01-01', 'K01', 'remembered');
      var exported = storage.exportBackupJson();
      global.localStorage.removeItem('bokiReadingProgress:v1');
      var impRes = storage.importBackupJson(exported);
      var restoredRead = storage.loadReadingState();
      if (!impRes.ok) bakErrs.push('バックアップ復元失敗: ' + impRes.message);
      if (!restoredRead.pages['read-K01-01'] || restoredRead.pages['read-K01-01'].selfCheck !== 'remembered') {
        bakErrs.push('復元後の読書進捗が一致しない');
      }
      var badImp = storage.importBackupJson('{"invalid":true}');
      if (badImp.ok) bakErrs.push('不正JSONがエラーにならなかった');

      if (prevLearn === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevLearn);
      if (prevRead === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevRead);
    } catch (e2) {
      bakErrs.push('バックアップテスト例外: ' + e2.message);
    }
    addResult(
      'T19',
      '独立読書進捗キー保存・JSONバックアップ往復復元・不正JSON拒否の検証',
      bakErrs.length === 0,
      '独立キー bokiReadingProgress:v1 ＋ バックアップ往復 / エラー: ' + bakErrs.length + '件',
      bakErrs
    );

    // T20: 弱点逆導線マッピング（全240仕訳・76計算・40 Q2・10 Q3が有効な基礎ページへ解決）＆模試隔離
    var revLinkErrs = [];
    var revChecked = 0;
    if (foundationCourse && typeof foundationCourse.findBestPageForMaterial === 'function') {
      questions.forEach(function (q) {
        revChecked += 1;
        var pid = foundationCourse.findBestPageForMaterial('journal', q.id, q.blockId, q.syllabusIds);
        if (!pid || !readPageIdMap[pid]) revLinkErrs.push('journal:' + q.id + ' 逆導線失敗');
      });
      calculations.forEach(function (c) {
        revChecked += 1;
        var pid = foundationCourse.findBestPageForMaterial('calculation', c.id, c.blockId, [c.syllabusId]);
        if (!pid || !readPageIdMap[pid]) revLinkErrs.push('calc:' + c.id + ' 逆導線失敗');
      });
      q2List.forEach(function (ex) {
        revChecked += 1;
        var pid = foundationCourse.findBestPageForMaterial('q2', ex.id, (ex.blockIds && ex.blockIds[0]) || 'K01', ex.syllabusIds);
        if (!pid || !readPageIdMap[pid]) revLinkErrs.push('q2:' + ex.id + ' 逆導線失敗');
      });
      q3List.forEach(function (ex) {
        revChecked += 1;
        var pid = foundationCourse.findBestPageForMaterial('q3', ex.id, (ex.blockIds && ex.blockIds[0]) || 'K15', ex.syllabusIds);
        if (!pid || !readPageIdMap[pid]) revLinkErrs.push('q3:' + ex.id + ' 逆導線失敗');
      });
    } else {
      revLinkErrs.push('findBestPageForMaterial 未実装');
    }
    addResult(
      'T20',
      '弱点解説からの基礎テキスト逆導線（全366演習問題が有効な読書ページへ解決）',
      revLinkErrs.length === 0,
      '検査対象: ' + revChecked + '問（仕訳240+計算76+Q2:40+Q3:10） / エラー: ' + revLinkErrs.length + '件',
      revLinkErrs.slice(0, 20)
    );

    // T21: バックアップ復元の厳格検証（異常・不完全JSONの拒否と既存データ不変）
    var bakNegErrs = [];
    var badCases = [
      { label: 'records:null（報告不具合ケース）', raw: '{"app":"boki3-step","learningState":{"records":null}}' },
      { label: 'backupVersionあり＋records:null', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":null},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'backupVersion欠落', raw: '{"app":"boki3-step","learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":{}},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'backupVersion未対応', raw: '{"app":"boki3-step","backupVersion":99,"learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":{}},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'records配列型', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":[]},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'totalCorrect>totalAttempts矛盾', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":1,"totalCorrect":2,"streak":0,"bestStreak":0,"records":{}},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'streak>bestStreak矛盾', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":2,"totalCorrect":2,"streak":3,"bestStreak":1,"records":{}},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{}}}' },
      { label: 'readingState:null', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":{}},"readingState":null}' },
      { label: '不正selfCheck値', raw: '{"app":"boki3-step","backupVersion":1,"learningState":{"totalAttempts":0,"totalCorrect":0,"streak":0,"bestStreak":0,"records":{}},"readingState":{"lastPageId":null,"lastChapterId":"K01","pages":{"read-K01-01":{"readAt":null,"selfCheck":"INVALID","checkedAt":null}}}}' },
      { label: 'JSON構文破損', raw: '{not-valid-json' }
    ];
    try {
      var prevL21 = global.localStorage.getItem('boki3_step_learning_v1');
      var prevR21 = global.localStorage.getItem('bokiReadingProgress:v1');

      storage.recordAnswer('q01', true);
      storage.setPageSelfCheck('read-K01-01', 'K01', 'remembered');
      var snapL21 = global.localStorage.getItem('boki3_step_learning_v1');
      var snapR21 = global.localStorage.getItem('bokiReadingProgress:v1');

      for (var bc = 0; bc < badCases.length; bc++) {
        var r21 = storage.importBackupJson(badCases[bc].raw);
        if (r21.ok) bakNegErrs.push(badCases[bc].label + ': 不正JSONが復元成功扱いになった');
        if (global.localStorage.getItem('boki3_step_learning_v1') !== snapL21) {
          bakNegErrs.push(badCases[bc].label + ': 失敗時にlearningStateが改変された');
        }
        if (global.localStorage.getItem('bokiReadingProgress:v1') !== snapR21) {
          bakNegErrs.push(badCases[bc].label + ': 失敗時にreadingStateが改変された');
        }
      }

      if (prevL21 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL21);
      if (prevR21 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR21);
    } catch (e21) {
      bakNegErrs.push('異常系テスト例外: ' + e21.message);
    }
    addResult(
      'T21',
      'バックアップ復元の異常系検査（records:null・型不整合・矛盾データ全10種を拒否し既存履歴を無改変維持）',
      bakNegErrs.length === 0,
      '検査異常ケース: ' + badCases.length + '件 / 失敗: ' + bakNegErrs.length + '件',
      bakNegErrs
    );

    // T22: localStorage書き込み失敗時の失敗返却および両キー完全ロールバック
    var rbErrs = [];
    var origSetItem = global.Storage && global.Storage.prototype && global.Storage.prototype.setItem;
    var prevL22 = null, prevR22 = null;
    try {
      prevL22 = global.localStorage.getItem('boki3_step_learning_v1');
      prevR22 = global.localStorage.getItem('bokiReadingProgress:v1');

      // 復元先候補の有効バックアップを作成
      storage.resetAll();
      storage.recordAnswer('q02', true);
      storage.setPageSelfCheck('read-K01-02', 'K01', 'review');
      var candidateBackup = storage.exportBackupJson();

      // 復元前の既存データを準備
      storage.resetAll();
      storage.recordAnswer('q01', true);
      storage.setPageSelfCheck('read-K01-01', 'K01', 'remembered');
      var beforeL22 = global.localStorage.getItem('boki3_step_learning_v1');
      var beforeR22 = global.localStorage.getItem('bokiReadingProgress:v1');

      if (typeof origSetItem === 'function') {
        // ケース1: learningState書き込み失敗
        global.Storage.prototype.setItem = function (k, v) {
          if (k === 'boki3_step_learning_v1') throw new Error('SimulatedQuotaExceeded1');
          return origSetItem.call(this, k, v);
        };
        var failRes1 = storage.importBackupJson(candidateBackup);
        global.Storage.prototype.setItem = origSetItem;
        if (failRes1.ok) rbErrs.push('1キー目書込失敗なのにok:trueを返した');
        if (global.localStorage.getItem('boki3_step_learning_v1') !== beforeL22 ||
            global.localStorage.getItem('bokiReadingProgress:v1') !== beforeR22) {
          rbErrs.push('1キー目書込失敗後に既存データが復元前と不一致');
        }

        // ケース2: 1キー目成功後に2キー目（readingState）書き込み失敗 → 1キー目も含めロールバック
        global.Storage.prototype.setItem = function (k, v) {
          if (k === 'bokiReadingProgress:v1') throw new Error('SimulatedQuotaExceeded2');
          return origSetItem.call(this, k, v);
        };
        var failRes2 = storage.importBackupJson(candidateBackup);
        global.Storage.prototype.setItem = origSetItem;
        if (failRes2.ok) rbErrs.push('2キー目書込失敗なのにok:trueを返した');
        if (global.localStorage.getItem('boki3_step_learning_v1') !== beforeL22) {
          rbErrs.push('2キー目失敗後にlearningStateがロールバックされなかった');
        }
        if (global.localStorage.getItem('bokiReadingProgress:v1') !== beforeR22) {
          rbErrs.push('2キー目失敗後にreadingStateが復元前と不一致');
        }
      } else {
        rbErrs.push('Storage.prototype.setItem が利用不可');
      }
    } catch (e22) {
      rbErrs.push('ロールバックテスト例外: ' + e22.message);
    } finally {
      if (typeof origSetItem === 'function') {
        global.Storage.prototype.setItem = origSetItem;
      }
      if (prevL22 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL22);
      if (prevR22 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR22);
    }
    addResult(
      'T22',
      'localStorage書き込み失敗時のエラー返却と両キー完全ロールバック検証',
      rbErrs.length === 0,
      '1キー目失敗＋2キー目部分失敗ロールバック検証 / エラー: ' + rbErrs.length + '件',
      rbErrs
    );

    // T23: 第3問通常演習の全0入力高得点防止・判断ゼロ保持・模試第3問非影響検証
    var q3ZeroErrs = [];
    var q3MaxZeroPct = 0;
    q3List.forEach(function (ex) {
      var zeroIn = {};
      ex.cells.forEach(function (c) {
        if (c.inputType === 'number') zeroIn[ex.id + ':' + c.id] = '0';
      });
      var zRes = grading.gradeTableExercise(ex, zeroIn);
      var pct = zRes.maxScore > 0 ? Math.round((zRes.earnedScore / zRes.maxScore) * 1000) / 10 : 100;
      if (pct > q3MaxZeroPct) q3MaxZeroPct = pct;
      if (pct >= 15) q3ZeroErrs.push(ex.id + ': 全0入力得点率が高すぎる (' + zRes.earnedScore + '/' + zRes.maxScore + ' = ' + pct + '%)');

      if (ex.id === 'q3-004') {
        if ((Number(ex.scoreByCell['worksheet_r01_da']) || 0) !== 0) q3ZeroErrs.push('q3-004: 構造上不要ゼロ(worksheet_r01_da)が除外されていない');
        if ((Number(ex.scoreByCell['worksheet_r20_db']) || 0) <= 0) q3ZeroErrs.push('q3-004: 判断ゼロ(仮払金 worksheet_r20_db)が採点対象から欠落');
        if ((Number(ex.scoreByCell['worksheet_r30_cp']) || 0) <= 0) q3ZeroErrs.push('q3-004: 判断ゼロ(当期純利益 worksheet_r30_cp)が採点対象から欠落');
      }
      if (ex.id === 'q3-002') {
        if ((Number(ex.scoreByCell['tb1_r20_debit']) || 0) <= 0 || (Number(ex.scoreByCell['tb1_r21_credit']) || 0) <= 0) {
          q3ZeroErrs.push('q3-002: 相殺消去後の判断ゼロ(仮払/仮受消費税)が採点対象から欠落');
        }
      }
    });
    // 模試第3問（5回分）が35点満点のまま非影響かつ全0低得点であることを確認
    mocks.forEach(function (m) {
      var mq3List = grading.normalizeMockQ3List(m);
      var mq3Max = 0, mq3Zero = 0;
      mq3List.forEach(function (ex) {
        var zIn = {};
        ex.cells.forEach(function (c) { if (c.inputType === 'number') zIn[ex.id + ':' + c.id] = '0'; });
        var zr = grading.gradeTableExercise(ex, zIn);
        mq3Max += zr.maxScore;
        mq3Zero += zr.earnedScore;
      });
      if (mq3Max !== 35) q3ZeroErrs.push(m.id + ': 模試Q3満点が35点でない (' + mq3Max + ')');
      if (mq3Zero > 4) q3ZeroErrs.push(m.id + ': 模試Q3全0得点が高すぎる (' + mq3Zero + '/35)');
    });
    addResult(
      'T23',
      '第3問通常演習10問の全0入力高得点防止（15%未満）・判断ゼロ区別・模試Q3（35点）非影響検証',
      q3ZeroErrs.length === 0,
      '通常Q3 10問の全0最高得点率: ' + q3MaxZeroPct + '%（基準15%未満） / 模試Q3 5回とも35点維持 / エラー: ' + q3ZeroErrs.length + '件',
      q3ZeroErrs
    );

    // T24: 模擬試験タイマー実経過時間計算・バックグラウンド復帰再計算・中断再開・時間切れ判定
    var timerErrs = [];
    if (!grading || typeof grading.computeMockTimeState !== 'function') {
      timerErrs.push('grading.computeMockTimeState 未実装');
    } else {
      var mockRef = { durationMinutes: 60 };
      var t0 = 1700000000000;
      var s0 = { mock: mockRef, baseElapsedSec: 0, resumedAtMs: t0 };
      var rStart = grading.computeMockTimeState(s0, t0);
      if (rStart.elapsedSec !== 0 || rStart.remainingSec !== 3600 || rStart.expired) {
        timerErrs.push('開始直後の計算不正: ' + JSON.stringify(rStart));
      }
      // バックグラウンドで15分経過した復帰時
      var rBg = grading.computeMockTimeState(s0, t0 + 15 * 60 * 1000);
      if (rBg.elapsedSec !== 900 || rBg.remainingSec !== 2700 || rBg.expired) {
        timerErrs.push('バックグラウンド復帰15分後の計算不正: ' + JSON.stringify(rBg));
      }
      // 15分で中断保存 → 2時間後に再開して10分経過（中断中の2時間は消費しない）
      var tResume = t0 + 135 * 60 * 1000;
      var sResumed = { mock: mockRef, baseElapsedSec: 900, resumedAtMs: tResume };
      var rAfterResume = grading.computeMockTimeState(sResumed, tResume + 10 * 60 * 1000);
      if (rAfterResume.elapsedSec !== 1500 || rAfterResume.remainingSec !== 2100 || rAfterResume.expired) {
        timerErrs.push('中断再開後の計算不正: ' + JSON.stringify(rAfterResume));
      }
      // 制限時間超過（残45分を超えて50分経過）→ 3600秒で上限クランプ＆expired:true
      var rExp = grading.computeMockTimeState(sResumed, tResume + 50 * 60 * 1000);
      if (rExp.elapsedSec !== 3600 || rExp.remainingSec !== 0 || !rExp.expired) {
        timerErrs.push('時間切れ判定不正: ' + JSON.stringify(rExp));
      }
    }
    addResult(
      'T24',
      '模擬試験の実経過時間タイマー計算（バックグラウンド復帰再計算・中断再開・時間切れ判定）',
      timerErrs.length === 0,
      '開始・15分BG復帰・中断再開・60分到達クランプの全4シナリオ検証 / エラー: ' + timerErrs.length + '件',
      timerErrs
    );

    // ヘルパー: テスト用バックアップ前後退避（T25〜T30共通）
    function makeValidV1BackupObj(q3RecordsMap, extras) {
      var ex = extras || {};
      return {
        app: 'boki3-step',
        backupVersion: 1,
        exportedAt: '2026-12-28T10:00:00.000Z',
        learningState: {
          version: 1,
          updatedAt: '2026-12-28T10:00:00.000Z',
          totalAttempts: typeof ex.totalAttempts === 'number' ? ex.totalAttempts : 1,
          totalCorrect: typeof ex.totalCorrect === 'number' ? ex.totalCorrect : 1,
          streak: typeof ex.streak === 'number' ? ex.streak : 1,
          bestStreak: typeof ex.bestStreak === 'number' ? ex.bestStreak : 1,
          records: ex.records || {
            q01: { attempts: 1, correctCount: 1, lastResult: 'correct', needsReview: false, lastAnsweredAt: '2026-12-28T10:00:00.000Z' }
          },
          calcRecords: ex.calcRecords || {
            c01: { attempts: 1, correctCount: 1, lastResult: 'correct', needsReview: false, lastAnsweredAt: '2026-12-28T10:00:00.000Z' }
          },
          flashcardRecords: ex.flashcardRecords || {},
          syllabusChecks: ex.syllabusChecks || {},
          lectureRecords: ex.lectureRecords || {},
          q2Records: ex.q2Records || {},
          q3Records: q3RecordsMap || {},
          mockHistory: ex.mockHistory || [],
          mockDraft: null
        },
        readingState: {
          version: 1,
          updatedAt: '2026-12-28T10:00:00.000Z',
          lastPageId: 'read-K01-01',
          lastChapterId: 'K01',
          pages: {
            'read-K01-01': { readAt: '2026-12-28T10:00:00.000Z', selfCheck: 'remembered', checkedAt: '2026-12-28T10:00:00.000Z' }
          },
          unitTests: {}
        }
      };
    }

    var v1MaxMap = (storage && storage.LEGACY_Q3_MAX_SCORES_V1) || {
      'q3-001': 52, 'q3-002': 64, 'q3-003': 154, 'q3-004': 184, 'q3-005': 184,
      'q3-006': 34, 'q3-007': 32, 'q3-008': 37, 'q3-009': 32, 'q3-010': 38
    };
    var v2MaxMap = (storage && storage.CURRENT_Q3_MAX_SCORES_V2) || {
      'q3-001': 41, 'q3-002': 52, 'q3-003': 82, 'q3-004': 98, 'q3-005': 106,
      'q3-006': 53, 'q3-007': 50, 'q3-008': 58, 'q3-009': 51, 'q3-010': 59
    };

    // T25〜T27: 旧版Ver.0.6第3問全10問満点履歴からの移行 → 新版再解答 → エクスポート＆再復元
    var t25Errs = [], t26Errs = [], t27Errs = [];
    var prevL25 = null, prevR25 = null;
    try {
      prevL25 = global.localStorage.getItem('boki3_step_learning_v1');
      prevR25 = global.localStorage.getItem('bokiReadingProgress:v1');

      // T25: 旧版第3問全10問の満点履歴（backupVersion: 1）をインポート
      var legacyQ3All = {};
      q3List.forEach(function (ex) {
        var oldMax = v1MaxMap[ex.id];
        legacyQ3All[ex.id] = {
          attempts: 1,
          perfectCount: 1,
          bestScore: oldMax,
          maxScore: oldMax,
          lastScore: oldMax,
          needsReview: false,
          lastAnsweredAt: '2026-12-28T09:00:00.000Z'
        };
      });
      var v1BackupJson = JSON.stringify(makeValidV1BackupObj(legacyQ3All));
      storage.resetAll();
      var imp25 = storage.importBackupJson(v1BackupJson);
      if (!imp25.ok) {
        t25Errs.push('旧版v1第3問全10問満点JSONの移行に失敗: ' + imp25.message);
      } else {
        var st25 = storage.loadState();
        q3List.forEach(function (ex) {
          var rec = st25.q3Records[ex.id];
          var oldMax = v1MaxMap[ex.id];
          if (!rec) t25Errs.push(ex.id + ': 移行後レコード欠落');
          else if (rec.scoringVersion !== 1 || rec.bestScore !== oldMax || rec.maxScore !== oldMax || rec.perfectCount !== 1) {
            t25Errs.push(ex.id + ': 旧満点保持不正 (' + JSON.stringify(rec) + ')');
          }
        });
      }

      // T26: 移行後に第3問全10問を新版採点基準で満点再解答し、新旧分離を確認
      q3List.forEach(function (ex) {
        var perfectIn = {};
        ex.cells.forEach(function (c) {
          perfectIn[ex.id + ':' + c.id] = String(ex.answerKey[c.id]);
        });
        var gr = grading.gradeTableExercise(ex, perfectIn);
        var updated = storage.recordTableResult('q3', ex.id, gr);
        var oldMax = v1MaxMap[ex.id];
        var newMax = v2MaxMap[ex.id];
        if (updated.scoringVersion !== 2) t26Errs.push(ex.id + ': scoringVersionが2でない (' + updated.scoringVersion + ')');
        if (updated.maxScore !== newMax || updated.bestScore !== newMax || updated.lastScore !== newMax) {
          t26Errs.push(ex.id + ': 新版スコア不正 (' + updated.bestScore + '/' + updated.maxScore + ', 期待' + newMax + ')');
        }
        if (updated.bestScore > updated.maxScore) t26Errs.push(ex.id + ': bestScoreがmaxScoreを超過');
        if (updated.attempts !== 1 || updated.perfectCount !== 1) {
          t26Errs.push(ex.id + ': 新旧の解答数・満点回数が混在 (attempts=' + updated.attempts + ', perfect=' + updated.perfectCount + ')');
        }
        if (!updated.legacyRecords || !updated.legacyRecords.v1) {
          t26Errs.push(ex.id + ': legacyRecords.v1 が保存されていない');
        } else if (updated.legacyRecords.v1.bestScore !== oldMax || updated.legacyRecords.v1.maxScore !== oldMax || updated.legacyRecords.v1.perfectCount !== 1) {
          t26Errs.push(ex.id + ': legacyRecords.v1 の旧満点が破損');
        }
      });

      // T27: 移行＋再解答後の状態をJSON出力（v2）し、初期化後に再復元できることを確認
      var exported27 = storage.exportBackupJson();
      var parsed27 = JSON.parse(exported27);
      if (parsed27.backupVersion !== 2) t27Errs.push('出力backupVersionが2でない (' + parsed27.backupVersion + ')');
      storage.resetAll();
      var imp27 = storage.importBackupJson(exported27);
      if (!imp27.ok) {
        t27Errs.push('移行・再解答後の出力JSONが再復元に失敗: ' + imp27.message);
      } else {
        var st27 = storage.loadState();
        q3List.forEach(function (ex) {
          var r = st27.q3Records[ex.id];
          if (!r || r.scoringVersion !== 2 || r.bestScore !== v2MaxMap[ex.id] || r.maxScore !== v2MaxMap[ex.id] ||
              !r.legacyRecords || !r.legacyRecords.v1 || r.legacyRecords.v1.bestScore !== v1MaxMap[ex.id]) {
            t27Errs.push(ex.id + ': 再復元後の新旧採点履歴が一致しない');
          }
        });
      }
    } catch (e25) {
      t25Errs.push('T25-T27例外: ' + e25.message);
    } finally {
      if (prevL25 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL25);
      if (prevR25 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR25);
    }
    addResult('T25', '旧版(Ver.0.6)第3問全10問の満点履歴から新版への無損失移行', t25Errs.length === 0, '旧版v1満点10問すべてをscoringVersion:1で保持 / エラー: ' + t25Errs.length + '件', t25Errs);
    addResult('T26', '旧版移行後の第3問全10問再解答（新旧採点基準分離・満点混在防止）', t26Errs.length === 0, '全10問で新版v2(best<=max)とlegacyRecords.v1(旧満点)を分離 / エラー: ' + t26Errs.length + '件', t26Errs);
    addResult('T27', '移行・再解答後のJSONエクスポート（v2）と再復元の往復検証', t27Errs.length === 0, '全10問の新旧履歴を含むv2 JSONの自己検証・再復元一致 / エラー: ' + t27Errs.length + '件', t27Errs);

    // T28: 既にbestScore > maxScoreとなったVer.0.6.1破損履歴（q3-001〜005）の救済＆真正不正値の厳格拒否
    var t28Errs = [];
    var prevL28 = null, prevR28 = null;
    try {
      prevL28 = global.localStorage.getItem('boki3_step_learning_v1');
      prevR28 = global.localStorage.getItem('bokiReadingProgress:v1');

      var brokenIds = ['q3-001', 'q3-002', 'q3-003', 'q3-004', 'q3-005'];
      var brokenQ3Map = {};
      brokenIds.forEach(function (bid) {
        brokenQ3Map[bid] = {
          attempts: 2,
          perfectCount: 2,
          bestScore: v1MaxMap[bid],
          maxScore: v2MaxMap[bid],
          lastScore: v2MaxMap[bid],
          needsReview: false,
          lastAnsweredAt: '2026-12-28T12:00:00.000Z'
        };
      });

      // (1) localStorage上の既破損履歴の自動救済
      var rawBrokenState = makeValidV1BackupObj(brokenQ3Map).learningState;
      global.localStorage.setItem('boki3_step_learning_v1', JSON.stringify(rawBrokenState));
      var rescuedState = storage.loadState();
      brokenIds.forEach(function (bid) {
        var rr = rescuedState.q3Records[bid];
        if (!rr || rr.scoringVersion !== 2 || rr.bestScore !== v2MaxMap[bid] || rr.maxScore !== v2MaxMap[bid] ||
            !rr.legacyRecords || !rr.legacyRecords.v1 || rr.legacyRecords.v1.bestScore !== v1MaxMap[bid] ||
            rr.legacyRecords.v1.maxScore !== v1MaxMap[bid]) {
          t28Errs.push('localStorage救済失敗(' + bid + ')');
        }
      });

      // (2) Ver.0.6.1から出力された既破損v1バックアップJSONの救済インポート＆再エクスポート往復
      storage.resetAll();
      var impBrokenV1 = storage.importBackupJson(JSON.stringify(makeValidV1BackupObj(brokenQ3Map)));
      if (!impBrokenV1.ok) {
        t28Errs.push('Ver.0.6.1既破損v1 JSONの救済インポート失敗: ' + impBrokenV1.message);
      } else {
        var reExport = storage.exportBackupJson();
        var reImp = storage.importBackupJson(reExport);
        if (!reImp.ok) t28Errs.push('救済後の再エクスポートJSONが再復元に失敗: ' + reImp.message);
      }

      // (3) バリデーション非緩和の確認：真正不正な bestScore > maxScore は必ず拒否
      var forgedV1 = makeValidV1BackupObj({
        'q3-004': { attempts: 2, perfectCount: 1, bestScore: 999, maxScore: 98, lastScore: 98, needsReview: false, lastAnsweredAt: '2026-12-28T12:00:00.000Z' }
      });
      if (storage.validateBackupJson(JSON.stringify(forgedV1)).ok) {
        t28Errs.push('真正不正値(q3-004 bestScore=999)が救済扱いになってしまった');
      }
      var forgedQ2 = makeValidV1BackupObj({}, {
        q2Records: {
          'q2-001': { attempts: 1, perfectCount: 1, bestScore: 50, maxScore: 10, lastScore: 10, needsReview: false, lastAnsweredAt: '2026-12-28T12:00:00.000Z' }
        }
      });
      if (storage.validateBackupJson(JSON.stringify(forgedQ2)).ok) {
        t28Errs.push('q2-001の不正bestScore(50/10)が拒否されなかった');
      }
      var forgedV2 = JSON.parse(storage.exportBackupJson());
      forgedV2.learningState.q3Records['q3-004'].bestScore = 184;
      forgedV2.learningState.q3Records['q3-004'].maxScore = 98;
      if (storage.validateBackupJson(JSON.stringify(forgedV2)).ok) {
        t28Errs.push('v2形式でのbestScore>maxScoreが拒否されなかった');
      }
    } catch (e28) {
      t28Errs.push('T28例外: ' + e28.message);
    } finally {
      if (prevL28 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL28);
      if (prevR28 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR28);
    }
    addResult('T28', '既破損履歴（q3-001〜005 bestScore>maxScore）の自動救済と真正不正値の厳格拒否', t28Errs.length === 0, 'q3-001〜005救済＋不正bestScore3種の厳格拒否を確認 / エラー: ' + t28Errs.length + '件', t28Errs);

    // T29: 履歴欠落JSONの拒否（報告再現ケース：records={}＋calcRecords削除ほか全8種）＆既存データ不変
    var t29Errs = [];
    var prevL29 = null, prevR29 = null;
    try {
      prevL29 = global.localStorage.getItem('boki3_step_learning_v1');
      prevR29 = global.localStorage.getItem('bokiReadingProgress:v1');

      storage.resetAll();
      storage.recordAnswer('q01', true);
      storage.recordAnswer('q02', false);
      storage.recordCalcAnswer('c01', true);
      storage.setPageSelfCheck('read-K01-01', 'K01', 'remembered');
      var baseExport = storage.exportBackupJson();
      var snapL29 = global.localStorage.getItem('boki3_step_learning_v1');
      var snapR29 = global.localStorage.getItem('bokiReadingProgress:v1');

      var missingCases = [
        { name: '報告再現(records空+calcRecords削除)', mutate: function (o) { o.learningState.records = {}; delete o.learningState.calcRecords; } },
        { name: 'calcRecords削除(単体)', mutate: function (o) { delete o.learningState.calcRecords; } },
        { name: 'flashcardRecords削除', mutate: function (o) { delete o.learningState.flashcardRecords; } },
        { name: 'q3Records削除', mutate: function (o) { delete o.learningState.q3Records; } },
        { name: 'mockHistory削除', mutate: function (o) { delete o.learningState.mockHistory; } },
        { name: 'mockDraft削除', mutate: function (o) { delete o.learningState.mockDraft; } },
        { name: 'readingState.unitTests削除', mutate: function (o) { delete o.readingState.unitTests; } },
        { name: 'exportedAt削除', mutate: function (o) { delete o.exportedAt; } }
      ];
      missingCases.forEach(function (mc) {
        var obj = JSON.parse(baseExport);
        mc.mutate(obj);
        var res = storage.importBackupJson(JSON.stringify(obj));
        if (res.ok) t29Errs.push(mc.name + ': 欠落JSONが復元成功になった');
        if (global.localStorage.getItem('boki3_step_learning_v1') !== snapL29 ||
            global.localStorage.getItem('bokiReadingProgress:v1') !== snapR29) {
          t29Errs.push(mc.name + ': 拒否後に既存データが改変された');
        }
      });
    } catch (e29) {
      t29Errs.push('T29例外: ' + e29.message);
    } finally {
      if (prevL29 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL29);
      if (prevR29 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR29);
    }
    addResult('T29', '必須履歴欠落JSON（calcRecords削除・records空化など8種）の拒否と既存履歴保護', t29Errs.length === 0, '欠落ケース8種すべて拒否・両キー無改変 / エラー: ' + t29Errs.length + '件', t29Errs);

    // T30: 集計値と個別履歴が矛盾するJSONの拒否（全5種）＆既存データ不変
    var t30Errs = [];
    var prevL30 = null, prevR30 = null;
    try {
      prevL30 = global.localStorage.getItem('boki3_step_learning_v1');
      prevR30 = global.localStorage.getItem('bokiReadingProgress:v1');

      storage.resetAll();
      storage.recordAnswer('q01', true);
      storage.recordAnswer('q02', false);
      storage.setPageSelfCheck('read-K01-01', 'K01', 'remembered');
      var baseExport30 = storage.exportBackupJson();
      var snapL30 = global.localStorage.getItem('boki3_step_learning_v1');
      var snapR30 = global.localStorage.getItem('bokiReadingProgress:v1');

      var mismatchCases = [
        { name: 'records空化(totalAttempts=2と矛盾)', mutate: function (o) { o.learningState.records = {}; } },
        { name: 'totalAttempts改ざん(合計と不一致)', mutate: function (o) { o.learningState.totalAttempts = 9; } },
        { name: 'totalCorrect改ざん(合計と不一致)', mutate: function (o) { o.learningState.totalCorrect = 2; } },
        { name: 'bestStreak>totalCorrect矛盾', mutate: function (o) { o.learningState.bestStreak = 2; } },
        { name: '個別履歴内矛盾(attempts=1,lastResult=null)', mutate: function (o) { o.learningState.records.q01.lastResult = null; } }
      ];
      mismatchCases.forEach(function (mm) {
        var obj = JSON.parse(baseExport30);
        mm.mutate(obj);
        var res = storage.importBackupJson(JSON.stringify(obj));
        if (res.ok) t30Errs.push(mm.name + ': 矛盾JSONが復元成功になった');
        if (global.localStorage.getItem('boki3_step_learning_v1') !== snapL30 ||
            global.localStorage.getItem('bokiReadingProgress:v1') !== snapR30) {
          t30Errs.push(mm.name + ': 拒否後に既存データが改変された');
        }
      });
    } catch (e30) {
      t30Errs.push('T30例外: ' + e30.message);
    } finally {
      if (prevL30 === null) global.localStorage.removeItem('boki3_step_learning_v1');
      else global.localStorage.setItem('boki3_step_learning_v1', prevL30);
      if (prevR30 === null) global.localStorage.removeItem('bokiReadingProgress:v1');
      else global.localStorage.setItem('bokiReadingProgress:v1', prevR30);
    }
    addResult('T30', '集計値と個別履歴が矛盾するJSON（records空化・合計不一致など5種）の拒否と既存履歴保護', t30Errs.length === 0, '矛盾ケース5種すべて拒否・両キー無改変 / エラー: ' + t30Errs.length + '件', t30Errs);

    var passedCount = 0;
    for (var p = 0; p < results.length; p++) if (results[p].passed) passedCount += 1;

    return {
      executedAt: new Date().toISOString(),
      allPassed: passedCount === results.length,
      passedCount: passedCount,
      totalTests: results.length,
      counts: {
        cards: flashcards.length,
        journal: questions.length,
        calc: calculations.length,
        q2: q2List.length,
        q3: q3List.length,
        lectures: lectures.length,
        readingPages: fcAllPages.length,
        mocks: mocks.length,
        accounts: accounts ? accounts.list.length : 0
      },
      results: results
    };
  }

  app.testSuite = { runAllTests: runAllTests };
})(window);

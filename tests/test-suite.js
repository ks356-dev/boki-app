/**
 * 簿記3級 ステップ学習 - 自動品質検査スイート (Ver.0.4 / T01〜T11)
 * ---------------------------------------------------------
 * 注意：本テストは「データ構造・整合性・採点ロジック」の自動検査です。
 * 会計処理そのものの妥当性・出題範囲適合性の検証は別途会計レビューとして
 * 区別して管理します（TEST_REPORT.md 参照）。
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
    var grading = app && app.grading;
    var results = [];

    function hasAccountSafe(name) {
      if (!accounts) return false;
      if (typeof accounts.hasAccount === 'function') return accounts.hasAccount(name);
      for (var i = 0; i < (accounts.list || []).length; i++) {
        if (accounts.list[i].name === name) return true;
      }
      return false;
    }

    function addResult(id, name, passed, detail, failures) {
      results.push({
        id: id,
        name: name,
        passed: Boolean(passed),
        detail: detail,
        failures: failures || []
      });
    }

    // T01: 仕訳問題総数が70問であること
    var expectedQuestions = 70;
    addResult(
      'T01',
      '仕訳問題総数が70問であること',
      questions.length === expectedQuestions,
      '実際の問題数: ' + questions.length + '問（期待値: ' + expectedQuestions + '問）',
      questions.length === expectedQuestions ? [] : ['問題数が ' + expectedQuestions + ' 問ではありません']
    );

    // T02: 問題IDに重複がないこと
    var idMap = {};
    var duplicateIds = [];
    for (var i = 0; i < questions.length; i++) {
      var qid = questions[i] && questions[i].id;
      if (!qid || typeof qid !== 'string') {
        duplicateIds.push('index ' + i + ': IDが不正');
      } else if (idMap[qid]) {
        duplicateIds.push('重複ID: ' + qid);
      } else {
        idMap[qid] = true;
      }
    }
    addResult(
      'T02',
      '仕訳問題IDに重複がないこと',
      duplicateIds.length === 0,
      '一意ID数: ' + Object.keys(idMap).length + '件 / 重複: ' + duplicateIds.length + '件',
      duplicateIds
    );

    // T03: 全問題の必須項目と blockId / syllabusIds 紐付け
    var missingErrors = [];
    for (var m = 0; m < questions.length; m++) {
      var q = questions[m];
      var label = (q && q.id) ? q.id : ('index ' + m);
      if (!q.id || typeof q.id !== 'string' || !q.id.trim()) missingErrors.push(label + ': id欠落');
      if (!q.blockId || !syllabus || !syllabus.hasBlock(q.blockId)) missingErrors.push(label + ': blockId不正 (' + q.blockId + ')');
      if (!Array.isArray(q.syllabusIds) || q.syllabusIds.length === 0) {
        missingErrors.push(label + ': syllabusIds欠落');
      } else {
        for (var si = 0; si < q.syllabusIds.length; si++) {
          if (!syllabus || !syllabus.hasItem(q.syllabusIds[si])) {
            missingErrors.push(label + ': 存在しないsyllabusId (' + q.syllabusIds[si] + ')');
          }
        }
      }
      if (!q.title || typeof q.title !== 'string' || !q.title.trim()) missingErrors.push(label + ': title欠落');
      if (!q.category || typeof q.category !== 'string' || !q.category.trim()) missingErrors.push(label + ': category欠落');
      if (typeof q.difficulty !== 'number' || q.difficulty < 1 || q.difficulty > 3) missingErrors.push(label + ': difficulty不正');
      if (!q.prompt || typeof q.prompt !== 'string' || !q.prompt.trim()) missingErrors.push(label + ': prompt欠落');
      if (!q.hint || typeof q.hint !== 'string' || !q.hint.trim()) missingErrors.push(label + ': hint欠落');
      if (!q.explanation || typeof q.explanation !== 'string' || !q.explanation.trim()) missingErrors.push(label + ': explanation欠落');
      if (!Array.isArray(q.accountChoices) || q.accountChoices.length < 2) missingErrors.push(label + ': accountChoices不足');
      if (!Array.isArray(q.points) || q.points.length === 0) missingErrors.push(label + ': points欠落');
      if (!q.answer || !Array.isArray(q.answer.debit) || q.answer.debit.length === 0) missingErrors.push(label + ': answer.debit欠落');
      if (!q.answer || !Array.isArray(q.answer.credit) || q.answer.credit.length === 0) missingErrors.push(label + ': answer.credit欠落');
    }
    addResult(
      'T03',
      '全70問の必須項目および16ブロック・62項目紐付けに欠落がないこと',
      missingErrors.length === 0,
      '検査対象: ' + questions.length + '問 / 欠落エラー: ' + missingErrors.length + '件',
      missingErrors
    );

    // T04: 借方・貸方の合計金額一致
    var balanceErrors = [];
    for (var b = 0; b < questions.length; b++) {
      var bq = questions[b];
      var dLines = (bq.answer && bq.answer.debit) || [];
      var cLines = (bq.answer && bq.answer.credit) || [];
      var dSum = 0;
      var cSum = 0;
      for (var di = 0; di < dLines.length; di++) {
        var da = dLines[di].amount;
        if (typeof da !== 'number' || !Number.isInteger(da) || da <= 0) balanceErrors.push(bq.id + ': 借方金額不正 (' + da + ')');
        else dSum += da;
      }
      for (var ci = 0; ci < cLines.length; ci++) {
        var ca = cLines[ci].amount;
        if (typeof ca !== 'number' || !Number.isInteger(ca) || ca <= 0) balanceErrors.push(bq.id + ': 貸方金額不正 (' + ca + ')');
        else cSum += ca;
      }
      if (dSum <= 0 || dSum !== cSum) {
        balanceErrors.push(bq.id + ': 貸借不一致 (借方 ' + dSum + ' / 貸方 ' + cSum + ')');
      }
    }
    addResult(
      'T04',
      '全70問で借方・貸方の合計金額が一致すること',
      balanceErrors.length === 0,
      '検査対象: ' + questions.length + '問 / 不一致・不正金額: ' + balanceErrors.length + '件',
      balanceErrors
    );

    // T05: 勘定科目マスタ整合性
    var masterErrors = [];
    for (var a = 0; a < questions.length; a++) {
      var aq = questions[a];
      var choiceSet = {};
      for (var ch = 0; ch < aq.accountChoices.length; ch++) {
        var chName = aq.accountChoices[ch];
        choiceSet[chName] = true;
        if (!hasAccountSafe(chName)) {
          masterErrors.push(aq.id + ': 選択肢の科目がマスタ未登録 (' + chName + ')');
        }
      }
      var allAnswerLines = aq.answer.debit.concat(aq.answer.credit);
      for (var al = 0; al < allAnswerLines.length; al++) {
        var accName = allAnswerLines[al].account;
        if (!hasAccountSafe(accName)) masterErrors.push(aq.id + ': 正解仕訳の科目がマスタ未登録 (' + accName + ')');
        if (!choiceSet[accName]) masterErrors.push(aq.id + ': 正解仕訳の科目が accountChoices に未収録 (' + accName + ')');
      }
    }
    addResult(
      'T05',
      '使用する全勘定科目がマスタに登録され選択肢と整合すること',
      masterErrors.length === 0,
      '登録科目数: ' + (accounts ? accounts.list.length : 0) + '科目 / 不整合: ' + masterErrors.length + '件',
      masterErrors
    );

    // T06: 全70問の正解データが採点エンジンで正解判定
    var correctGradeErrors = [];
    for (var g = 0; g < questions.length; g++) {
      var gq = questions[g];
      var debitInput = gq.answer.debit.map(function (row) { return { account: row.account, amount: String(row.amount) }; });
      var creditInput = gq.answer.credit.map(function (row) { return { account: row.account, amount: String(row.amount) }; });
      var val = grading.validateEntry(debitInput, creditInput);
      if (!val.valid) {
        correctGradeErrors.push(gq.id + ': バリデーション失敗 (' + val.message + ')');
        continue;
      }
      var res = grading.grade({ debit: val.debit, credit: val.credit }, gq.answer);
      if (!res.isCorrect) correctGradeErrors.push(gq.id + ': 正解データが不正解判定');
    }
    addResult(
      'T06',
      '全70問の正解データが採点エンジンで正解判定されること',
      correctGradeErrors.length === 0,
      '正解判定成功: ' + (questions.length - correctGradeErrors.length) + ' / ' + questions.length + '問',
      correctGradeErrors
    );

    // T07: 複合仕訳の順不同採点
    var compoundChecked = 0;
    var compoundErrors = [];
    for (var cp = 0; cp < questions.length; cp++) {
      var cq = questions[cp];
      if (cq.answer.debit.length > 1 || cq.answer.credit.length > 1) {
        compoundChecked += 1;
        var cres = grading.grade({
          debit: cq.answer.debit.slice().reverse(),
          credit: cq.answer.credit.slice().reverse()
        }, cq.answer);
        if (!cres.isCorrect) compoundErrors.push(cq.id + ': 行順入れ替えで不正解判定');
      }
    }
    addResult(
      'T07',
      '複合仕訳の行順入れ替えでも正解判定されること',
      compoundChecked > 0 && compoundErrors.length === 0,
      '複合仕訳対象: ' + compoundChecked + '問 / エラー: ' + compoundErrors.length + '件',
      compoundErrors
    );

    // T08: 意図的誤答の不正解判定（全70問×3種＝210ケース）
    var wrongTestCount = 0;
    var wrongGradeErrors = [];
    for (var w = 0; w < questions.length; w++) {
      var wq = questions[w];
      var wrongAmtDebit = wq.answer.debit.map(function (r, idx) { return { account: r.account, amount: idx === 0 ? r.amount + 1000 : r.amount }; });
      var wrongAmtCredit = wq.answer.credit.map(function (r, idx) { return { account: r.account, amount: idx === 0 ? r.amount + 1000 : r.amount }; });
      wrongTestCount += 1;
      if (grading.grade({ debit: wrongAmtDebit, credit: wrongAmtCredit }, wq.answer).isCorrect) {
        wrongGradeErrors.push(wq.id + ': 金額誤りが正解判定');
      }

      var debitNames = {};
      for (var dn = 0; dn < wq.answer.debit.length; dn++) debitNames[wq.answer.debit[dn].account] = true;
      var altAccount = null;
      for (var ac = 0; ac < wq.accountChoices.length; ac++) {
        if (!debitNames[wq.accountChoices[ac]]) { altAccount = wq.accountChoices[ac]; break; }
      }
      if (altAccount) {
        var wrongAccDebit = wq.answer.debit.map(function (r, idx) { return { account: idx === 0 ? altAccount : r.account, amount: r.amount }; });
        wrongTestCount += 1;
        if (grading.grade({ debit: wrongAccDebit, credit: wq.answer.credit }, wq.answer).isCorrect) {
          wrongGradeErrors.push(wq.id + ': 科目誤りが正解判定');
        }
      }

      wrongTestCount += 1;
      if (grading.grade({ debit: wq.answer.credit, credit: wq.answer.debit }, wq.answer).isCorrect) {
        wrongGradeErrors.push(wq.id + ': 借貸逆転が正解判定');
      }
    }
    addResult(
      'T08',
      '意図的な誤答（金額誤り・科目誤り・借貸逆転）が不正解判定されること',
      wrongGradeErrors.length === 0,
      '誤答テスト総数: ' + wrongTestCount + 'ケース（全' + questions.length + '問×3種） / 誤判定: ' + wrongGradeErrors.length + '件',
      wrongGradeErrors
    );

    // T09: 16学習ブロック・公式62項目・決算整理10内訳の整合性
    var sylErrors = [];
    if (!syllabus) {
      sylErrors.push('syllabus モジュール未読込');
    } else {
      if (syllabus.blocks.length !== 16) sylErrors.push('ブロック数が16ではない: ' + syllabus.blocks.length);
      if (syllabus.items.length !== 62) sylErrors.push('公式範囲項目数が62ではない: ' + syllabus.items.length);
      if (syllabus.adjustments.length !== 10) sylErrors.push('決算整理内訳数が10ではない: ' + syllabus.adjustments.length);
      var sIdMap = {};
      for (var k = 0; k < syllabus.items.length; k++) {
        var it = syllabus.items[k];
        if (sIdMap[it.id]) sylErrors.push('重複syllabusId: ' + it.id);
        sIdMap[it.id] = true;
        if (!syllabus.hasBlock(it.blockId)) sylErrors.push(it.id + ': 存在しないblockId (' + it.blockId + ')');
      }
    }
    addResult(
      'T09',
      '16学習ブロック・公式62項目・決算整理10内訳の整合性',
      sylErrors.length === 0,
      'ブロック: ' + (syllabus ? syllabus.blocks.length : 0) + ' / 公式項目: ' + (syllabus ? syllabus.items.length : 0) + ' / 決算整理内訳: ' + (syllabus ? syllabus.adjustments.length : 0),
      sylErrors
    );

    // T10: 暗記カード32枚の整合性
    var fcErrors = [];
    var fcIdMap = {};
    if (flashcards.length !== 32) fcErrors.push('暗記カード枚数が32ではない: ' + flashcards.length);
    for (var fi = 0; fi < flashcards.length; fi++) {
      var fc = flashcards[fi];
      if (!fc.id || fcIdMap[fc.id]) fcErrors.push('暗記カードID不正/重複: ' + fc.id);
      fcIdMap[fc.id] = true;
      if (!syllabus || !syllabus.hasBlock(fc.blockId)) fcErrors.push(fc.id + ': blockId不正');
      if (!syllabus || !syllabus.hasItem(fc.syllabusId)) fcErrors.push(fc.id + ': syllabusId不正');
      if (!fc.front || !fc.back || !fc.detail) fcErrors.push(fc.id + ': テキスト欠落');
    }
    addResult(
      'T10',
      '暗記カード32枚の必須項目・ID一意性・ブロック紐付け整合性',
      fcErrors.length === 0,
      '暗記カード総数: ' + flashcards.length + '枚 / エラー: ' + fcErrors.length + '件',
      fcErrors
    );

    // T11: 計算問題20問の整合性および自動採点（正解・誤答）
    var calcErrors = [];
    var calcIdMap = {};
    if (calculations.length !== 20) calcErrors.push('計算問題数が20ではない: ' + calculations.length);
    for (var ck = 0; ck < calculations.length; ck++) {
      var calc = calculations[ck];
      if (!calc.id || calcIdMap[calc.id]) calcErrors.push('計算ID不正/重複: ' + calc.id);
      calcIdMap[calc.id] = true;
      if (!syllabus || !syllabus.hasBlock(calc.blockId)) calcErrors.push(calc.id + ': blockId不正');
      if (!syllabus || !syllabus.hasItem(calc.syllabusId)) calcErrors.push(calc.id + ': syllabusId不正');
      if (!calc.prompt || !calc.formula || !Array.isArray(calc.steps) || calc.steps.length === 0) {
        calcErrors.push(calc.id + ': 必須項目欠落');
      }
      var okRes = grading.gradeCalculation(String(calc.answer), calc.answer);
      if (!okRes.valid || !okRes.isCorrect) calcErrors.push(calc.id + ': 正解値が正解判定されない');
      var ngRes = grading.gradeCalculation(String(calc.answer + 100), calc.answer);
      if (!ngRes.valid || ngRes.isCorrect) calcErrors.push(calc.id + ': 誤答(+100)が不正解判定されない');
    }
    addResult(
      'T11',
      '計算問題20問の整合性および正解・誤答の自動採点検証',
      calcErrors.length === 0,
      '計算問題総数: ' + calculations.length + '問（正誤40ケース検証） / エラー: ' + calcErrors.length + '件',
      calcErrors
    );

    // ブロック別集計
    var blockCounts = {};
    var idList = [];
    for (var s = 0; s < questions.length; s++) {
      idList.push(questions[s].id);
      var bid = questions[s].blockId;
      blockCounts[bid] = (blockCounts[bid] || 0) + 1;
    }

    var passedCount = 0;
    for (var p = 0; p < results.length; p++) {
      if (results[p].passed) passedCount += 1;
    }

    return {
      executedAt: new Date().toISOString(),
      allPassed: passedCount === results.length,
      passedCount: passedCount,
      totalTests: results.length,
      questionCount: questions.length,
      accountCount: accounts ? accounts.list.length : 0,
      flashcardCount: flashcards.length,
      calculationCount: calculations.length,
      idList: idList,
      blockCounts: blockCounts,
      results: results
    };
  }

  app.testSuite = {
    runAllTests: runAllTests
  };
})(window);

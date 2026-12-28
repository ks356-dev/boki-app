/**
 * 簿記3級 ステップ学習 - 統合採点エンジン (Ver.0.5 Staging)
 * ---------------------------------------------------------
 * ・仕訳（単一・複合・順不同・同一科目合算）
 * ・計算問題（全角・カンマ・負号正規化）
 * ・第2問／第3問 汎用セル採点（number / text / 負数 / 0 / cellId別配点）
 * ・模擬試験（第1問45点・第2問20点・第3問35点＝100点）
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};

  function toHalfWidthDigits(str) {
    return String(str == null ? '' : str).replace(/[０-９]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    });
  }

  function normalizeTextAnswer(str) {
    return toHalfWidthDigits(str)
      .replace(/[Ａ-Ｚａ-ｚ]/g, function (ch) {
        return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
      })
      .replace(/[\u3000\s]+/g, '')
      .trim();
  }

  function parseAmount(rawValue) {
    if (typeof rawValue === 'number') {
      return Number.isFinite(rawValue) && rawValue > 0 ? Math.floor(rawValue) : 0;
    }
    var cleaned = toHalfWidthDigits(rawValue).replace(/[,，円\s]/g, '');
    if (!/^\d+$/.test(cleaned)) {
      return 0;
    }
    var parsed = parseInt(cleaned, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  function formatAmount(value) {
    var num = typeof value === 'number' ? value : parseCalcNumber(value);
    if (num === null || !Number.isFinite(num)) {
      return '0';
    }
    return num.toLocaleString('ja-JP');
  }

  function sumLines(lines) {
    var total = 0;
    for (var i = 0; i < lines.length; i++) {
      total += parseAmount(lines[i].amount);
    }
    return total;
  }

  function validateEntry(debitRows, creditRows) {
    var cleanedDebit = [];
    var cleanedCredit = [];

    function processRows(rows, sideLabel, out) {
      for (var i = 0; i < rows.length; i++) {
        var account = (rows[i].account || '').trim();
        var rawAmt = String(rows[i].amount == null ? '' : rows[i].amount).trim();
        var amt = parseAmount(rawAmt);

        if (!account && !rawAmt) {
          continue;
        }
        if (!account) {
          return sideLabel + 'の勘定科目を選択してください。';
        }
        if (amt <= 0) {
          return sideLabel + '（' + account + '）の金額を1円以上で入力してください。';
        }
        out.push({ account: account, amount: amt });
      }
      return null;
    }

    var debitErr = processRows(debitRows, '借方', cleanedDebit);
    if (debitErr) return { valid: false, message: debitErr };

    var creditErr = processRows(creditRows, '貸方', cleanedCredit);
    if (creditErr) return { valid: false, message: creditErr };

    if (cleanedDebit.length === 0) {
      return { valid: false, message: '借方の勘定科目と金額を入力してください。' };
    }
    if (cleanedCredit.length === 0) {
      return { valid: false, message: '貸方の勘定科目と金額を入力してください。' };
    }

    return {
      valid: true,
      debit: cleanedDebit,
      credit: cleanedCredit
    };
  }

  function aggregateByAccount(lines) {
    var map = {};
    for (var i = 0; i < lines.length; i++) {
      var acc = lines[i].account;
      var amt = parseAmount(lines[i].amount);
      map[acc] = (map[acc] || 0) + amt;
    }
    return map;
  }

  function compareSide(userLines, answerLines) {
    var uMap = aggregateByAccount(userLines);
    var aMap = aggregateByAccount(answerLines);
    var uKeys = Object.keys(uMap);
    var aKeys = Object.keys(aMap);

    if (uKeys.length !== aKeys.length) return false;
    for (var i = 0; i < aKeys.length; i++) {
      var k = aKeys[i];
      if (uMap[k] !== aMap[k]) return false;
    }
    return true;
  }

  function grade(userEntry, correctAnswer) {
    var debitCorrect = compareSide(userEntry.debit, correctAnswer.debit);
    var creditCorrect = compareSide(userEntry.credit, correctAnswer.credit);
    var isCorrect = debitCorrect && creditCorrect;

    var userDebitTotal = sumLines(userEntry.debit);
    var userCreditTotal = sumLines(userEntry.credit);
    var balanceMatched = userDebitTotal === userCreditTotal;

    var feedbackDetail = '';
    if (isCorrect) {
      feedbackDetail = '借方・貸方ともに勘定科目・金額が正確に一致しました！';
    } else if (!balanceMatched) {
      feedbackDetail = '借方合計と貸方合計の金額が一致していません。正解の仕訳を確認しましょう。';
    } else if (!debitCorrect && !creditCorrect) {
      feedbackDetail = '借方・貸方の勘定科目または金額を見直しましょう。';
    } else if (!debitCorrect) {
      feedbackDetail = '貸方は合っています！借方の勘定科目または金額を確認しましょう。';
    } else {
      feedbackDetail = '借方は合っています！貸方の勘定科目または金額を確認しましょう。';
    }

    return {
      isCorrect: isCorrect,
      debitCorrect: debitCorrect,
      creditCorrect: creditCorrect,
      balanceMatched: balanceMatched,
      feedbackDetail: feedbackDetail
    };
  }

  /**
   * 符号付き整数パース（計算問題・Q2/Q3数値セル共通）
   * ・全角数字、カンマ、円、空白を正規化
   * ・- / − / ー / △ / ▲ をマイナス符号として解釈
   */
  function parseCalcNumber(rawValue) {
    if (typeof rawValue === 'number') {
      return Number.isFinite(rawValue) ? Math.round(rawValue) : null;
    }
    if (rawValue == null) return null;
    var str = String(rawValue).trim();
    if (!str) return null;
    var cleaned = toHalfWidthDigits(str)
      .replace(/[ー－−△▲]/g, '-')
      .replace(/[,，円個枚回\s]/g, '');
    if (!/^-?\d+$/.test(cleaned)) {
      return null;
    }
    var parsed = parseInt(cleaned, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function gradeCalculation(rawInput, expectedAnswer) {
    var parsed = parseCalcNumber(rawInput);
    if (parsed === null) {
      return {
        valid: false,
        isCorrect: false,
        userValue: null,
        message: '数値を半角数字（例：12000）で入力してください。'
      };
    }
    var isCorrect = parsed === expectedAnswer;
    return {
      valid: true,
      isCorrect: isCorrect,
      userValue: parsed,
      message: isCorrect ? '計算結果が正確に一致しました！' : '計算式と手順を確認してもう一度解いてみましょう。'
    };
  }

  /**
   * 第2問・第3問 汎用テーブルセル採点
   * userValues は { [cellId]: rawString } または { [exerciseId + ':' + cellId]: rawString } の両方を許容
   */
  function gradeTableExercise(exercise, userValues) {
    var cells = exercise.cells || [];
    var answerKey = exercise.answerKey || {};
    var scoreByCell = exercise.scoreByCell || {};
    var explanation = exercise.explanation || {};
    var cellResults = {};
    var earnedScore = 0;
    var maxScore = 0;
    var correctCells = 0;
    var scoredCells = 0;

    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      var cid = cell.id;
      var sc = Number(scoreByCell[cid]) || 0;
      if (sc <= 0) {
        continue; // 採点対象外セル
      }
      scoredCells += 1;
      maxScore += sc;

      var compositeKey = exercise.id + ':' + cid;
      var raw = (userValues && Object.prototype.hasOwnProperty.call(userValues, compositeKey))
        ? userValues[compositeKey]
        : (userValues ? userValues[cid] : '');
      var expected = answerKey[cid];
      var isCorrect = false;
      var userDisplay = '';

      if (cell.inputType === 'number') {
        var parsed = parseCalcNumber(raw);
        isCorrect = parsed !== null && parsed === expected;
        userDisplay = parsed !== null ? formatAmount(parsed) : (String(raw || '').trim() || '未入力');
      } else {
        var normUser = normalizeTextAnswer(raw);
        var normExp = normalizeTextAnswer(expected);
        isCorrect = normUser.length > 0 && normUser === normExp;
        userDisplay = String(raw || '').trim() || '未入力';
      }

      if (isCorrect) {
        earnedScore += sc;
        correctCells += 1;
      }

      cellResults[cid] = {
        cellId: cid,
        inputType: cell.inputType,
        isCorrect: isCorrect,
        userDisplay: userDisplay,
        expected: expected,
        expectedDisplay: cell.inputType === 'number' ? formatAmount(expected) : String(expected),
        score: sc,
        earned: isCorrect ? sc : 0,
        explanation: typeof explanation === 'object' ? (explanation[cid] || '') : String(explanation || '')
      };
    }

    var scoringVersion = (exercise && Number(exercise.scoringVersion)) || (exercise && exercise.kind === 'q3' ? 2 : 1);

    return {
      scoringVersion: scoringVersion,
      earnedScore: earnedScore,
      maxScore: maxScore,
      correctCells: correctCells,
      totalCells: scoredCells,
      isPerfect: scoredCells > 0 && correctCells === scoredCells,
      cellResults: cellResults
    };
  }

  /**
   * 模試（第1問45点・第2問20点・第3問35点＝100点）一括採点
   */
  function normalizeMockQ3List(mock) {
    if (!mock || !mock.q3) return [];
    return Array.isArray(mock.q3) ? mock.q3 : [mock.q3];
  }

  function gradeMockExam(mock, state) {
    var q1List = mock.q1 || [];
    var q2List = mock.q2 || [];
    var q3List = normalizeMockQ3List(mock);

    var q1Earned = 0;
    var q1Max = 0;
    var q1Results = [];
    for (var i = 0; i < q1List.length; i++) {
      var q = q1List[i];
      var qScore = Number(q.score) || 3;
      q1Max += qScore;
      var entry = (state.q1Entries && state.q1Entries[q.id]) || { debit: [], credit: [] };
      var val = validateEntry(entry.debit || [], entry.credit || []);
      var isOk = false;
      var detail = '未入力または入力不完全です。';
      var userEntry = null;
      if (val.valid) {
        userEntry = { debit: val.debit, credit: val.credit };
        var gr = grade(userEntry, q.answer);
        isOk = gr.isCorrect;
        detail = gr.feedbackDetail;
      } else if (val.message) {
        detail = val.message;
      }
      if (isOk) q1Earned += qScore;
      q1Results.push({
        question: q,
        isCorrect: isOk,
        earned: isOk ? qScore : 0,
        max: qScore,
        detail: detail,
        userEntry: userEntry
      });
    }

    var q2Earned = 0;
    var q2Max = 0;
    var q2Results = [];
    for (var j = 0; j < q2List.length; j++) {
      var item2 = q2List[j];
      var res2 = gradeTableExercise(item2, state.tableValues || {});
      q2Earned += res2.earnedScore;
      q2Max += res2.maxScore;
      q2Results.push({ exercise: item2, result: res2 });
    }

    var q3Earned = 0;
    var q3Max = 0;
    var q3Results = [];
    for (var k = 0; k < q3List.length; k++) {
      var item3 = q3List[k];
      var res3 = gradeTableExercise(item3, state.tableValues || {});
      q3Earned += res3.earnedScore;
      q3Max += res3.maxScore;
      q3Results.push({ exercise: item3, result: res3 });
    }

    var totalEarned = q1Earned + q2Earned + q3Earned;
    var totalMax = q1Max + q2Max + q3Max;

    return {
      scores: {
        q1: q1Earned,
        q1Max: q1Max,
        q2: q2Earned,
        q2Max: q2Max,
        q3: q3Earned,
        q3Max: q3Max,
        total: totalEarned,
        totalMax: totalMax
      },
      passed: totalEarned >= 70,
      q1Results: q1Results,
      q2Results: q2Results,
      q3Results: q3Results
    };
  }

  function getMockLimitSec(mock) {
    return (Number(mock && mock.durationMinutes) || 60) * 60;
  }

  /**
   * 模擬試験の実経過時間・残り時間を端末時刻（wall-clock）基準で算出する
   * @param {{ mock: object, baseElapsedSec: number, resumedAtMs: number }} session
   * @param {number} [nowMs]
   */
  function computeMockTimeState(session, nowMs) {
    var limitSec = getMockLimitSec(session && session.mock);
    var base = Math.max(0, Math.floor(Number(session && session.baseElapsedSec) || 0));
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var resumedAt = (session && typeof session.resumedAtMs === 'number') ? session.resumedAtMs : now;
    var deltaSec = Math.max(0, Math.floor((now - resumedAt) / 1000));
    var elapsedSec = Math.min(limitSec, base + deltaSec);
    var remainingSec = Math.max(0, limitSec - elapsedSec);
    return {
      limitSec: limitSec,
      elapsedSec: elapsedSec,
      remainingSec: remainingSec,
      expired: remainingSec <= 0
    };
  }

  var TABLE_SCORING_VERSIONS = { q2: 1, q3: 2 };

  app.grading = {
    TABLE_SCORING_VERSIONS: TABLE_SCORING_VERSIONS,
    toHalfWidthDigits: toHalfWidthDigits,
    normalizeTextAnswer: normalizeTextAnswer,
    parseAmount: parseAmount,
    formatAmount: formatAmount,
    sumLines: sumLines,
    validateEntry: validateEntry,
    grade: grade,
    parseCalcNumber: parseCalcNumber,
    gradeCalculation: gradeCalculation,
    gradeTableExercise: gradeTableExercise,
    normalizeMockQ3List: normalizeMockQ3List,
    gradeMockExam: gradeMockExam,
    getMockLimitSec: getMockLimitSec,
    computeMockTimeState: computeMockTimeState
  };
})(window);

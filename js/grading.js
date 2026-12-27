/**
 * 仕訳自動採点エンジン
 * ---------------------------------------------------------
 * ・借方・貸方の複数行仕訳（複合仕訳）に対応
 * ・行の順番が入れ替わっていても正しく判定
 * ・同じ勘定科目を複数行に分けて入力した場合も合算して比較
 * ・全角数字やカンマ入力の正規化に対応
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};

  function toHalfWidthDigits(str) {
    return String(str || '').replace(/[０-９]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    });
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
    var num = typeof value === 'number' ? value : parseAmount(value);
    if (!num) {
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

  /**
   * 入力バリデーション
   * 空行（科目も金額も未入力）は無視し、入力途中の行があればエラーメッセージを返す
   */
  function validateEntry(debitRows, creditRows) {
    var cleanedDebit = [];
    var cleanedCredit = [];

    function processRows(rows, sideLabel, out) {
      for (var i = 0; i < rows.length; i++) {
        var account = (rows[i].account || '').trim();
        var rawAmt = String(rows[i].amount || '').trim();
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
    if (debitErr) {
      return { valid: false, message: debitErr };
    }

    var creditErr = processRows(creditRows, '貸方', cleanedCredit);
    if (creditErr) {
      return { valid: false, message: creditErr };
    }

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

    if (uKeys.length !== aKeys.length) {
      return false;
    }
    for (var i = 0; i < aKeys.length; i++) {
      var k = aKeys[i];
      if (uMap[k] !== aMap[k]) {
        return false;
      }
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
   * 計算問題用の数値パース・採点（全角数字・カンマ・円・空白を正規化）
   */
  function parseCalcNumber(rawValue) {
    if (typeof rawValue === 'number') {
      return Number.isFinite(rawValue) ? Math.round(rawValue) : null;
    }
    var cleaned = toHalfWidthDigits(rawValue)
      .replace(/[ー－−]/g, '-')
      .replace(/[,，円個\s]/g, '');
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

  app.grading = {
    toHalfWidthDigits: toHalfWidthDigits,
    parseAmount: parseAmount,
    formatAmount: formatAmount,
    sumLines: sumLines,
    validateEntry: validateEntry,
    grade: grade,
    parseCalcNumber: parseCalcNumber,
    gradeCalculation: gradeCalculation
  };
})(window);

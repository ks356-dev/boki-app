/**
 * 日商簿記3級 勘定科目マスタ (Ver.0.4 / 全78科目)
 * ---------------------------------------------------------
 * ・日商簿記3級（2026年度適用範囲）の主要勘定科目を網羅しています。
 * ・標準・許容勘定科目表に従い、減価償却累計額／備品減価償却累計額や
 *   具体的な経過勘定科目（前払家賃・未払利息など）も併せて登録しています。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};

  var ACCOUNTS = [
    // 資産
    { name: '現金', element: '資産' },
    { name: '小口現金', element: '資産' },
    { name: '普通預金', element: '資産' },
    { name: '当座預金', element: '資産' },
    { name: '売掛金', element: '資産' },
    { name: 'クレジット売掛金', element: '資産' },
    { name: '受取手形', element: '資産' },
    { name: '電子記録債権', element: '資産' },
    { name: '前払金', element: '資産' },
    { name: '未収入金', element: '資産' },
    { name: '貸付金', element: '資産' },
    { name: '手形貸付金', element: '資産' },
    { name: '立替金', element: '資産' },
    { name: '仮払金', element: '資産' },
    { name: '受取商品券', element: '資産' },
    { name: '差入保証金', element: '資産' },
    { name: '仮払消費税', element: '資産' },
    { name: '仮払法人税等', element: '資産' },
    { name: '繰越商品', element: '資産' },
    { name: '貯蔵品', element: '資産' },
    { name: '消耗品', element: '資産' },
    { name: '前払費用', element: '資産' },
    { name: '前払家賃', element: '資産' },
    { name: '未収家賃', element: '資産' },
    { name: '備品', element: '資産' },
    { name: '車両運搬具', element: '資産' },
    { name: '建物', element: '資産' },
    { name: '土地', element: '資産' },

    // 負債
    { name: '買掛金', element: '負債' },
    { name: '支払手形', element: '負債' },
    { name: '電子記録債務', element: '負債' },
    { name: '前受金', element: '負債' },
    { name: '未払金', element: '負債' },
    { name: '借入金', element: '負債' },
    { name: '手形借入金', element: '負債' },
    { name: '当座借越', element: '負債' },
    { name: '仮受金', element: '負債' },
    { name: '預り金', element: '負債' },
    { name: '所得税預り金', element: '負債' },
    { name: '社会保険料預り金', element: '負債' },
    { name: '仮受消費税', element: '負債' },
    { name: '未払消費税', element: '負債' },
    { name: '未払法人税等', element: '負債' },
    { name: '未払配当金', element: '負債' },
    { name: '未払費用', element: '負債' },
    { name: '未払利息', element: '負債' },
    { name: '前受家賃', element: '負債' },

    // 純資産
    { name: '資本金', element: '純資産' },
    { name: '利益準備金', element: '純資産' },
    { name: '繰越利益剰余金', element: '純資産' },

    // 収益
    { name: '売上', element: '収益' },
    { name: '受取利息', element: '収益' },
    { name: '受取手数料', element: '収益' },
    { name: '受取家賃', element: '収益' },
    { name: '償却債権取立益', element: '収益' },
    { name: '固定資産売却益', element: '収益' },
    { name: '雑益', element: '収益' },

    // 費用
    { name: '仕入', element: '費用' },
    { name: '給料', element: '費用' },
    { name: '法定福利費', element: '費用' },
    { name: '支払家賃', element: '費用' },
    { name: '水道光熱費', element: '費用' },
    { name: '通信費', element: '費用' },
    { name: '旅費交通費', element: '費用' },
    { name: '消耗品費', element: '費用' },
    { name: '修繕費', element: '費用' },
    { name: '支払手数料', element: '費用' },
    { name: '発送費', element: '費用' },
    { name: '支払利息', element: '費用' },
    { name: '広告宣伝費', element: '費用' },
    { name: '租税公課', element: '費用' },
    { name: '法人税等', element: '費用' },
    { name: '減価償却費', element: '費用' },
    { name: '貸倒損失', element: '費用' },
    { name: '貸倒引当金繰入', element: '費用' },
    { name: '固定資産売却損', element: '費用' },
    { name: '雑費', element: '費用' },
    { name: '雑損', element: '費用' },

    // 評価勘定（資産の控除項目）
    { name: '減価償却累計額', element: '評価勘定' },
    { name: '備品減価償却累計額', element: '評価勘定' },
    { name: '貸倒引当金', element: '評価勘定' },

    // 仮勘定・決算勘定
    { name: '現金過不足', element: '仮勘定' },
    { name: '損益', element: '決算勘定' }
  ];

  var ELEMENT_ORDER = ['資産', '負債', '純資産', '収益', '費用', '評価勘定', '仮勘定', '決算勘定'];

  var accountMap = {};
  for (var i = 0; i < ACCOUNTS.length; i++) {
    accountMap[ACCOUNTS[i].name] = ACCOUNTS[i];
  }

  app.accounts = {
    list: ACCOUNTS,
    elementOrder: ELEMENT_ORDER,
    addAccounts: function (items) {
      if (!Array.isArray(items)) return;
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (!it || !it.name || accountMap[it.name]) continue;
        var entry = { name: it.name, element: it.element || 'その他', sourceRefs: it.sourceRefs || [] };
        ACCOUNTS.push(entry);
        accountMap[entry.name] = entry;
      }
    },
    hasAccount: function (accountName) {
      return Boolean(accountMap[accountName]);
    },
    getElement: function (accountName) {
      return accountMap[accountName] ? accountMap[accountName].element : 'その他';
    }
  };
})(window);

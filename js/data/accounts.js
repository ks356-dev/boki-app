/**
 * 日商簿記3級 勘定科目マスタ
 * ---------------------------------------------------------
 * 将来的に問題を追加・差し替える際に新しい勘定科目が必要になった場合は、
 * この配列に { name: '科目名', element: '資産' } の形式で追加してください。
 * element は「資産」「負債」「純資産」「収益」「費用」の5要素です。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};

  var ACCOUNTS = [
    // 資産
    { name: '現金', element: '資産' },
    { name: '普通預金', element: '資産' },
    { name: '当座預金', element: '資産' },
    { name: '売掛金', element: '資産' },
    { name: '受取手形', element: '資産' },
    { name: '前払金', element: '資産' },
    { name: '貸付金', element: '資産' },
    { name: '備品', element: '資産' },
    { name: '建物', element: '資産' },
    { name: '土地', element: '資産' },

    // 負債
    { name: '買掛金', element: '負債' },
    { name: '支払手形', element: '負債' },
    { name: '前受金', element: '負債' },
    { name: '借入金', element: '負債' },
    { name: '未払金', element: '負債' },
    { name: '預り金', element: '負債' },

    // 純資産
    { name: '資本金', element: '純資産' },

    // 収益
    { name: '売上', element: '収益' },
    { name: '受取利息', element: '収益' },
    { name: '受取手数料', element: '収益' },

    // 費用
    { name: '仕入', element: '費用' },
    { name: '給料', element: '費用' },
    { name: '支払家賃', element: '費用' },
    { name: '水道光熱費', element: '費用' },
    { name: '通信費', element: '費用' },
    { name: '旅費交通費', element: '費用' },
    { name: '消耗品費', element: '費用' },
    { name: '支払利息', element: '費用' }
  ];

  var ELEMENT_ORDER = ['資産', '負債', '純資産', '収益', '費用'];

  var accountMap = {};
  for (var i = 0; i < ACCOUNTS.length; i++) {
    accountMap[ACCOUNTS[i].name] = ACCOUNTS[i];
  }

  app.accounts = {
    list: ACCOUNTS,
    elementOrder: ELEMENT_ORDER,
    getElement: function (accountName) {
      return accountMap[accountName] ? accountMap[accountName].element : 'その他';
    }
  };
})(window);

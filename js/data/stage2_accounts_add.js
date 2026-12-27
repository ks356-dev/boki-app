/**
 * Stage 2 追加勘定科目（Dot制作 6科目：既存83科目へ重複なしで追加）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  var added = [
  {
    "name": "住民税預り金",
    "element": "負債",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  },
  {
    "name": "受取地代",
    "element": "収益",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  },
  {
    "name": "定期預金",
    "element": "資産",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  },
  {
    "name": "支払地代",
    "element": "費用",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  },
  {
    "name": "未収収益",
    "element": "資産",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  },
  {
    "name": "貸倒引当金戻入",
    "element": "収益",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "2026年度適用の標準・許容勘定科目表。問題指定優先。"
      }
    ]
  }
];
  if (app.accounts && typeof app.accounts.addAccounts === 'function') {
    app.accounts.addAccounts(added);
  }
  app.stage2AccountsAdded = added;
})(window);
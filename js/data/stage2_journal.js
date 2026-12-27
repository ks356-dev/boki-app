/**
 * Stage 2 追加通常仕訳問題（Dot制作 170問：q071〜q240）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  var added = [
  {
    "id": "q071",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一2イ",
      "第一3イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "預金への預入",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "手元の現金18,000円を普通預金口座に預けた。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "売掛金",
      "売上",
      "買掛金",
      "現金",
      "普通預金",
      "前払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 18000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 18000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 18,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 18,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "普通預金という資産が増加し、現金という資産が減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q072",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "資本の増加",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "株式会社を設立し、株主からの払込額400,000円の全額を普通預金に受け入れ資本金とした。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "前受金",
      "普通預金",
      "現金",
      "資本金",
      "売掛金",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 400000
        }
      ],
      "credit": [
        {
          "account": "資本金",
          "amount": 400000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 400,000円（資産：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：資本金 400,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "資産と純資産が同額増加する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q073",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "負債の増加",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "金融機関から80,000円を借り、現金で受け取った。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "普通預金",
      "前払金",
      "借入金",
      "貸付金",
      "現金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 80000
        }
      ],
      "credit": [
        {
          "account": "借入金",
          "amount": 80000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 80,000円（資産：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：借入金 80,000円（負債：増加・発生）"
      }
    ],
    "explanation": "資産と負債の増加。借入れは収益ではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q074",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "負債の減少",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "以前借りた金銭の元本20,000円を現金で返済した。利息は含まない。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "前払金",
      "現金",
      "買掛金",
      "仕入",
      "売掛金",
      "借入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "借入金",
          "amount": 20000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 20000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：借入金 20,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 20,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "借入金は負債なので減少時は借方。現金も減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q075",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "収益の発生",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "仲介サービスの報酬9,000円を現金で受領した。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "資本金",
      "借入金",
      "受取手数料",
      "貸付金",
      "前払金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 9000
        }
      ],
      "credit": [
        {
          "account": "受取手数料",
          "amount": 9000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 9,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取手数料 9,000円（収益：増加・発生）"
      }
    ],
    "explanation": "現金の増加と手数料収益の発生。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q076",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "費用の発生",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "事務所の当月分電気料金7,200円を現金で支払った。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "現金",
      "貸付金",
      "水道光熱費",
      "売掛金",
      "前払金",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "水道光熱費",
          "amount": 7200
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 7200
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：水道光熱費 7,200円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 7,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "電気料金は費用の発生、現金は資産の減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q077",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一3ア",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "備品の購入",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "事務用机を備品として35,000円で購入し、現金で支払った。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "売上",
      "前受金",
      "借入金",
      "備品",
      "前払金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "備品",
          "amount": 35000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 35000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：備品 35,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 35,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "備品も現金も資産。両者の増減の記録であり費用とは限らない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q078",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一3ア",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "買掛金の支払い",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "仕入先に対する既存の買掛金28,000円を普通預金から支払った。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "買掛金",
      "現金",
      "前払金",
      "普通預金",
      "売掛金",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 28000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 28000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 28,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 28,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "負債と資産の両方が減る。代金支払時には仕入を再計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q079",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一3イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "掛けによる売上",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "商品12,000円を販売し、代金は翌月に受け取ることにした。三分法で処理する。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "買掛金",
      "借入金",
      "現金",
      "仕入",
      "売掛金",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "売掛金",
          "amount": 12000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：売掛金 12,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 12,000円（収益：増加・発生）"
      }
    ],
    "explanation": "販売時に収益を計上し、代金未回収分は売掛金という資産にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q080",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一3イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "掛け仕入",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "商品16,000円を掛けで仕入れた。三分法で処理する。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "買掛金",
      "資本金",
      "普通預金",
      "前払金",
      "仕入",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 16000
        }
      ],
      "credit": [
        {
          "account": "買掛金",
          "amount": 16000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 16,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 16,000円（負債：増加・発生）"
      }
    ],
    "explanation": "仕入勘定の発生と、商品仕入代金の支払義務の増加。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q081",
    "blockId": "K01",
    "syllabusIds": [
      "第一1ア",
      "第一3イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "売掛金の回収",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "得意先の売掛金19,000円を現金で受け取った。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "資本金",
      "現金",
      "売上",
      "普通預金",
      "貸付金",
      "売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 19000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 19000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 19,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 19,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "資産間の振替。売上を再度計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q082",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一3イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "給料の支払",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "給与15,000円を従業員に現金で支払った。控除額はないものとする。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "前払金",
      "現金",
      "普通預金",
      "給料",
      "前受金",
      "貸付金"
    ],
    "answer": {
      "debit": [
        {
          "account": "給料",
          "amount": 15000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 15000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：給料 15,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 15,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "給料は費用、現金は資産。費用の発生を借方とする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q083",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一2イ",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "利息の受取",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "普通預金口座に預金利息1,200円が入金された。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "借入金",
      "買掛金",
      "普通預金",
      "仕入",
      "売掛金",
      "受取利息"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 1200
        }
      ],
      "credit": [
        {
          "account": "受取利息",
          "amount": 1200
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 1,200円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取利息 1,200円（収益：増加・発生）"
      }
    ],
    "explanation": "預金という資産と利息という収益が増える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一2イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q084",
    "blockId": "K01",
    "syllabusIds": [
      "第一1イ",
      "第一3ア",
      "第一3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "家賃の支払",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "当月分店舗家賃24,000円が普通預金から引き落とされた。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "支払家賃",
      "買掛金",
      "資本金",
      "普通預金",
      "仕入",
      "貸付金"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払家賃",
          "amount": 24000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 24000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：支払家賃 24,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 24,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "家賃という費用が発生し、預金が減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q085",
    "blockId": "K01",
    "syllabusIds": [
      "第一3ウ",
      "第一3エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "複合仕訳の貸借一致",
    "category": "簿記の基本・借貸",
    "difficulty": 1,
    "prompt": "商品30,000円を販売し、現金で8,000円を受け取り残額は掛けとした。三分法で処理する。",
    "hint": "まず対象の科目を5分類し、増加・減少と借方・貸方の関係を確認。",
    "accountChoices": [
      "現金",
      "前払金",
      "前受金",
      "売掛金",
      "売上",
      "資本金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 8000
        },
        {
          "account": "売掛金",
          "amount": 22000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 8,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：売掛金 22,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 30,000円（収益：増加・発生）"
      }
    ],
    "explanation": "資産が現金と売掛金に分かれて増える。借方8,000＋22,000＝貸方30,000。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q086",
    "blockId": "K02",
    "syllabusIds": [
      "第一5ア",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "領収書からの仕訳",
    "category": "帳簿・証憑・伝票",
    "difficulty": 2,
    "prompt": "自社が事務用封筒を購入した。受領した領収書には品代2,500円・現金受領済とある。購入時に全額費用処理する。",
    "hint": "証憑に書かれた金額・現金の受払い・商品の受領状況を確認し、伝票なら現金の増減を見る。",
    "accountChoices": [
      "現金",
      "通信費",
      "仕入",
      "消耗品費",
      "売掛金",
      "未収入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "消耗品費",
          "amount": 2500
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 2500
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：消耗品費 2,500円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 2,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "領収書の現金受領済は自社から支払済の意味。消耗品費に計上する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q087",
    "blockId": "K02",
    "syllabusIds": [
      "第一5ア",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "請求書からの仕訳",
    "category": "帳簿・証憑・伝票",
    "difficulty": 2,
    "prompt": "自社宛の仕入先請求書に商品代金44,000円・未払いと記載され、商品は受領済である。三分法で処理する。",
    "hint": "証憑に書かれた金額・現金の受払い・商品の受領状況を確認し、伝票なら現金の増減を見る。",
    "accountChoices": [
      "買掛金",
      "仕入",
      "未払金",
      "売上",
      "未収入金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 44000
        }
      ],
      "credit": [
        {
          "account": "買掛金",
          "amount": 44000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 44,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 44,000円（負債：増加・発生）"
      }
    ],
    "explanation": "商品受入済のため仕入、未払いのため買掛金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q088",
    "blockId": "K02",
    "syllabusIds": [
      "第一5イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "入金伝票",
    "category": "帳簿・証憑・伝票",
    "difficulty": 2,
    "prompt": "入金伝票に「摘要：得意先売掛代金の回収、金額6,500円」と記入されている。",
    "hint": "証憑に書かれた金額・現金の受払い・商品の受領状況を確認し、伝票なら現金の増減を見る。",
    "accountChoices": [
      "通信費",
      "普通預金",
      "現金",
      "売掛金",
      "売上",
      "消耗品費"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 6500
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 6500
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 6,500円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 6,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "入金伝票の相手勘定は貸方。回収で売掛金が減る。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一5イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q089",
    "blockId": "K02",
    "syllabusIds": [
      "第一5イ",
      "第一3ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "出金伝票",
    "category": "帳簿・証憑・伝票",
    "difficulty": 2,
    "prompt": "出金伝票に「摘要：当月の通信料支払、金額3,800円」と記載された。",
    "hint": "証憑に書かれた金額・現金の受払い・商品の受領状況を確認し、伝票なら現金の増減を見る。",
    "accountChoices": [
      "仕入",
      "未払金",
      "通信費",
      "消耗品費",
      "普通預金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "通信費",
          "amount": 3800
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 3800
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：通信費 3,800円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 3,800円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "出金伝票の相手勘定は借方。通信費の発生と現金の減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一5イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一3ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q090",
    "blockId": "K02",
    "syllabusIds": [
      "第一5イ",
      "第一4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "振替伝票",
    "category": "帳簿・証憑・伝票",
    "difficulty": 2,
    "prompt": "振替伝票に「商品を掛けで販売、45,000円」と記録された。三分法で処理する。",
    "hint": "証憑に書かれた金額・現金の受払い・商品の受領状況を確認し、伝票なら現金の増減を見る。",
    "accountChoices": [
      "売掛金",
      "買掛金",
      "売上",
      "未収入金",
      "消耗品費",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "売掛金",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 45000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：売掛金 45,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 45,000円（収益：増加・発生）"
      }
    ],
    "explanation": "現金が関係しない振替伝票。売掛金と売上を記録。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一5イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第一4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q091",
    "blockId": "K03",
    "syllabusIds": [
      "第二1ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "他人振出小切手を預け入れる",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "手元に保管していた他人振出小切手12,500円を当座預金へ預け入れた。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "現金",
      "雑益",
      "当座預金",
      "普通預金",
      "当座借越",
      "現金過不足"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 12500
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 12500
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 12,500円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 12,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "既に保有している他人振出小切手は現金。預入れで現金から当座預金へ振替。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q092",
    "blockId": "K03",
    "syllabusIds": [
      "第二1ア",
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "自己振出小切手の受戻し",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "商品8,000円を販売し、代金は以前自社が振り出して得意先が保有していた小切手で受け取った。三分法で処理する。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "売上",
      "現金過不足",
      "小口現金",
      "当座預金",
      "普通預金",
      "雑益"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 8000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 8000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 8,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 8,000円（収益：増加・発生）"
      }
    ],
    "explanation": "自己振出小切手の受戻しにより当座預金の減少が取り消される。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q093",
    "blockId": "K03",
    "syllabusIds": [
      "第二1ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金超過の発見",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "現金帳簿残高が38,000円、実際有高が38,700円で原因は不明である。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "当座借越",
      "雑益",
      "現金",
      "当座預金",
      "普通預金",
      "現金過不足"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 700
        }
      ],
      "credit": [
        {
          "account": "現金過不足",
          "amount": 700
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 700円（資産：増加・発生）"
      },
      {
        "element": "仮勘定",
        "text": "貸方：現金過不足 700円（仮勘定：勘定残高の調整）"
      }
    ],
    "explanation": "実際有高に合わせるため不足していた帳簿の現金700円を増額。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q094",
    "blockId": "K03",
    "syllabusIds": [
      "第二1ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金超過の原因判明",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "以前記録した現金過不足の貸方残高700円について、受取手数料700円の記帳漏れと判明した。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "現金過不足",
      "受取手数料",
      "雑損",
      "普通預金",
      "小口現金",
      "当座借越"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金過不足",
          "amount": 700
        }
      ],
      "credit": [
        {
          "account": "受取手数料",
          "amount": 700
        }
      ]
    },
    "points": [
      {
        "element": "仮勘定",
        "text": "借方：現金過不足 700円（仮勘定：勘定残高の調整）"
      },
      {
        "element": "収益",
        "text": "貸方：受取手数料 700円（収益：増加・発生）"
      }
    ],
    "explanation": "仮勘定の貸方残高を借方で消し、本来の収益に振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q095",
    "blockId": "K03",
    "syllabusIds": [
      "第二1ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金超過の一部原因判明",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "現金過不足の貸方残高1,200円のうち、600円が受取利息の記帳漏れと判明した。残りの原因は調査中。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "雑損",
      "雑益",
      "現金過不足",
      "受取利息",
      "当座借越",
      "借入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金過不足",
          "amount": 600
        }
      ],
      "credit": [
        {
          "account": "受取利息",
          "amount": 600
        }
      ]
    },
    "points": [
      {
        "element": "仮勘定",
        "text": "借方：現金過不足 600円（仮勘定：勘定残高の調整）"
      },
      {
        "element": "収益",
        "text": "貸方：受取利息 600円（収益：増加・発生）"
      }
    ],
    "explanation": "原因が判明した600円だけ振替。残額は未解明なのでまだ処理しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q096",
    "blockId": "K03",
    "syllabusIds": [
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "普通預金から現金引出し",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "普通預金から27,000円を引き出し、金庫に保管した。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "当座預金",
      "雑益",
      "借入金",
      "普通預金",
      "小口現金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 27000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 27000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 27,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 27,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "預金が減り現金が増える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q097",
    "blockId": "K03",
    "syllabusIds": [
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当座口座間の振替",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "普通預金から当座預金へ70,000円を移した。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "普通預金",
      "雑益",
      "借入金",
      "雑損",
      "小口現金",
      "当座預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 70000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 70000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 70,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 70,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "預金科目を分けて管理する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q098",
    "blockId": "K03",
    "syllabusIds": [
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "定期預金への預入",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "普通預金60,000円を同銀行の定期預金へ移した。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "雑損",
      "当座預金",
      "定期預金",
      "支払手数料",
      "普通預金",
      "当座借越"
    ],
    "answer": {
      "debit": [
        {
          "account": "定期預金",
          "amount": 60000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：定期預金 60,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 60,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "同じ銀行でも異なる預金種別は別勘定。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q099",
    "blockId": "K03",
    "syllabusIds": [
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当座借越契約による支払",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "当座預金残高20,000円、借越限度額50,000円のとき、買掛金32,000円の支払いに小切手を振り出した。借越額は当座借越勘定で処理する。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "小口現金",
      "現金",
      "支払手数料",
      "当座借越",
      "買掛金",
      "当座預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 32000
        }
      ],
      "credit": [
        {
          "account": "当座預金",
          "amount": 20000
        },
        {
          "account": "当座借越",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 32,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：当座預金 20,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：当座借越 12,000円（負債：増加・発生）"
      }
    ],
    "explanation": "預金残高20,000円を使用し、超過12,000円は借越負債となる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q100",
    "blockId": "K03",
    "syllabusIds": [
      "第二1エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当座借越の返済",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "当座借越残高12,000円を返済するため、普通預金から当座口座へ12,000円振り替えた。借越額は当座借越勘定で別処理している。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "普通預金",
      "雑損",
      "現金",
      "当座借越",
      "支払手数料",
      "借入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座借越",
          "amount": 12000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：当座借越 12,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 12,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "当座借越負債を返済したので借方、普通預金減少は貸方。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q101",
    "blockId": "K03",
    "syllabusIds": [
      "第二1キ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "小口現金の前渡し",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "小口現金係へ定額資金20,000円を普通預金から前渡しした。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "雑益",
      "小口現金",
      "現金",
      "当座預金",
      "普通預金",
      "雑損"
    ],
    "answer": {
      "debit": [
        {
          "account": "小口現金",
          "amount": 20000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 20000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：小口現金 20,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 20,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "小口現金を資産に計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q102",
    "blockId": "K03",
    "syllabusIds": [
      "第二1キ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "同時補給の仕訳",
    "category": "現金・預金・小口現金",
    "difficulty": 2,
    "prompt": "小口現金係から電車代1,800円、通信費900円の支払報告を受け、同額をただちに現金で補給した。同時補給として一本の仕訳とする。",
    "hint": "実物の現金、預金、小口現金を区別し、現金過不足なら帳簿残高と実際有高の差を見る。",
    "accountChoices": [
      "通信費",
      "現金過不足",
      "現金",
      "旅費交通費",
      "普通預金",
      "支払手数料"
    ],
    "answer": {
      "debit": [
        {
          "account": "旅費交通費",
          "amount": 1800
        },
        {
          "account": "通信費",
          "amount": 900
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 2700
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：旅費交通費 1,800円（費用：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：通信費 900円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 2,700円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "支払報告と同額補給を同時処理するため、小口現金残高は不変。費用と現金減少を記録。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二1キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q103",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア",
      "第二3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "買掛代金の一部支払",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品代金の買掛金52,000円のうち17,000円を普通預金から支払った。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "売掛金",
      "現金",
      "未払金",
      "普通預金",
      "買掛金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 17000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 17000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 17,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 17,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "支払った分だけ買掛金と預金が減る。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q104",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア",
      "第二3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金と掛けの仕入",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品45,000円を仕入れ、そのうち15,000円を現金で支払い、残りを掛けとした。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "買掛金",
      "前受金",
      "クレジット売掛金",
      "立替金",
      "現金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 15000
        },
        {
          "account": "買掛金",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 45,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 15,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 30,000円（負債：増加・発生）"
      }
    ],
    "explanation": "仕入計45,000円に対し、現金と未払いの合計が一致。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q105",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金仕入",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "陳列用に販売する商品32,500円を購入し、代金を普通預金から振り込んだ。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "前受金",
      "クレジット売掛金",
      "仕入",
      "支払手数料",
      "普通預金",
      "未収入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 32500
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 32500
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 32,500円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 32,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "販売目的の商品は仕入。普通預金を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q106",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仕入諸掛",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品代38,000円を掛けとし、当社負担の引取運賃1,500円は現金で支払った。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "買掛金",
      "仕入",
      "前受金",
      "現金",
      "未払金",
      "立替金"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 39500
        }
      ],
      "credit": [
        {
          "account": "買掛金",
          "amount": 38000
        },
        {
          "account": "現金",
          "amount": 1500
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 39,500円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 38,000円（負債：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 1,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "買主負担の引取運賃は取得原価に含めて仕入に計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q107",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "買主負担運賃を立替",
    "category": "商品売買・掛取引",
    "difficulty": 3,
    "prompt": "商品21,000円を掛けで販売し、得意先負担の発送運賃900円を当社が現金で立て替えた。立替金として別処理する。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "現金",
      "立替金",
      "前受金",
      "売掛金",
      "仕入",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "売掛金",
          "amount": 21000
        },
        {
          "account": "立替金",
          "amount": 900
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 21000
        },
        {
          "account": "現金",
          "amount": 900
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：売掛金 21,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：立替金 900円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 21,000円（収益：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 900円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "商品代金は売掛金、得意先の負担分は立替金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q108",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "売主負担の発送費",
    "category": "商品売買・掛取引",
    "difficulty": 3,
    "prompt": "商品56,000円を掛けで販売し、当社負担の発送費1,400円を現金で支払った。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "立替金",
      "現金",
      "売掛金",
      "支払手数料",
      "発送費",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "売掛金",
          "amount": 56000
        },
        {
          "account": "発送費",
          "amount": 1400
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 56000
        },
        {
          "account": "現金",
          "amount": 1400
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：売掛金 56,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：発送費 1,400円（費用：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 56,000円（収益：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 1,400円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "自社負担の発送費は販売費であり売上原価や売掛金に含めない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q109",
    "blockId": "K04",
    "syllabusIds": [
      "第二9エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仕入返品・未払い",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "掛け仕入済の商品3,500円を不良品のため返品し、買掛金と相殺した。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "売掛金",
      "仕入",
      "現金",
      "買掛金",
      "未収入金",
      "クレジット売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 3500
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 3500
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 3,500円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 3,500円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "掛け仕入の反対仕訳。買掛金・仕入を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q110",
    "blockId": "K04",
    "syllabusIds": [
      "第二9エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仕入返品・返金済",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "現金で仕入れた商品6,200円を返品し、全額現金で返金を受けた。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "仕入",
      "売上",
      "売掛金",
      "現金",
      "クレジット売掛金",
      "未払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 6200
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 6200
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 6,200円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 6,200円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "返金で現金増、仕入取消。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q111",
    "blockId": "K04",
    "syllabusIds": [
      "第二9エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "売上返品・未回収",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "掛け売りした商品4,400円が返品され、売掛金から差し引いた。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "現金",
      "未収入金",
      "売上",
      "売掛金",
      "仕入",
      "買掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "売上",
          "amount": 4400
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 4400
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：売上 4,400円（収益：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 4,400円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "掛け売上の反対仕訳。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q112",
    "blockId": "K04",
    "syllabusIds": [
      "第二9エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "売上返品・現金返金",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "現金販売した商品2,700円が返品され、同額を現金で返金した。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "買掛金",
      "仕入",
      "前受金",
      "現金",
      "支払手数料",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "売上",
          "amount": 2700
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 2700
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：売上 2,700円（収益：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 2,700円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "売上と現金を減額。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q113",
    "blockId": "K04",
    "syllabusIds": [
      "第二3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "掛代金の一部回収",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "得意先売掛金40,000円のうち25,000円が普通預金へ入金された。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "普通預金",
      "立替金",
      "支払手数料",
      "未収入金",
      "売掛金",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 25000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 25000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 25,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 25,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "回収した分のみ債権減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q114",
    "blockId": "K04",
    "syllabusIds": [
      "第二3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "振込手数料を自社が負担",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "売掛金30,000円の回収に際し、当社負担の振込手数料330円控除後の金額が普通預金に入金された。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "買掛金",
      "現金",
      "支払手数料",
      "売掛金",
      "普通預金",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 29670
        },
        {
          "account": "支払手数料",
          "amount": 330
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 29,670円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：支払手数料 330円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 30,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "売掛金は全額消滅し、受取額29,670円と費用330円に分かれる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q115",
    "blockId": "K04",
    "syllabusIds": [
      "第二6ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "カード売上・販売時計上",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品48,000円をカードで販売した。信販会社手数料率3%を販売時に計上する。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "支払手数料",
      "発送費",
      "クレジット売掛金",
      "立替金",
      "売上",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "クレジット売掛金",
          "amount": 46560
        },
        {
          "account": "支払手数料",
          "amount": 1440
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 48000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：クレジット売掛金 46,560円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：支払手数料 1,440円（費用：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 48,000円（収益：増加・発生）"
      }
    ],
    "explanation": "48,000×3%=1,440円。純額46,560円を債権計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二6ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q116",
    "blockId": "K04",
    "syllabusIds": [
      "第二6ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "カード代金の決済",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "販売時に手数料を計上済みのクレジット売掛金23,750円が全額普通預金に入金された。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "普通預金",
      "売上",
      "買掛金",
      "売掛金",
      "現金",
      "クレジット売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 23750
        }
      ],
      "credit": [
        {
          "account": "クレジット売掛金",
          "amount": 23750
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 23,750円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：クレジット売掛金 23,750円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "手数料は販売時計上済みなので決済時に再計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二6ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q117",
    "blockId": "K04",
    "syllabusIds": [
      "第二6ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "カード売上・入金時手数料",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品24,000円をカードで販売した。手数料は入金時に計上する方針とする。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "クレジット売掛金",
      "仕入",
      "売上",
      "立替金",
      "発送費",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "クレジット売掛金",
          "amount": 24000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 24000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：クレジット売掛金 24,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 24,000円（収益：増加・発生）"
      }
    ],
    "explanation": "手数料を入金時に計上する指定なので、販売時は総額を債権計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二6ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q118",
    "blockId": "K04",
    "syllabusIds": [
      "第二6ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "カード入金時の手数料",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "以前計上したクレジット売掛金24,000円につき、手数料2.5%を差し引いて普通預金に入金された。手数料は今回計上する。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "前受金",
      "支払手数料",
      "クレジット売掛金",
      "買掛金",
      "発送費",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 23400
        },
        {
          "account": "支払手数料",
          "amount": 600
        }
      ],
      "credit": [
        {
          "account": "クレジット売掛金",
          "amount": 24000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 23,400円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：支払手数料 600円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：クレジット売掛金 24,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "24,000×2.5%=600円。入金額は23,400円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二6ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q119",
    "blockId": "K04",
    "syllabusIds": [
      "第二9ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "商品の複合販売",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "商品66,000円を販売し、現金10,000円と他人振出小切手16,000円を受け取り、残額は掛けとした。三分法。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "普通預金",
      "現金",
      "前受金",
      "発送費",
      "売掛金",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 26000
        },
        {
          "account": "売掛金",
          "amount": 40000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 66000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 26,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：売掛金 40,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 66,000円（収益：増加・発生）"
      }
    ],
    "explanation": "他人振出小切手は現金。現金科目に両方を合算し残りを売掛金へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q120",
    "blockId": "K04",
    "syllabusIds": [
      "第二3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "買掛金の小切手支払",
    "category": "商品売買・掛取引",
    "difficulty": 2,
    "prompt": "既存買掛金24,500円の決済として当座小切手を振り出し、渡した。当座預金残高は十分にある。",
    "hint": "取引時と決済時を区別し、元の取引が商品売買か確認する。",
    "accountChoices": [
      "未払金",
      "発送費",
      "前受金",
      "買掛金",
      "当座預金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 24500
        }
      ],
      "credit": [
        {
          "account": "当座預金",
          "amount": 24500
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 24,500円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：当座預金 24,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "自己振出小切手は当座預金の減少。買掛金が決済される。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q121",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "金銭の貸付",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "取引先へ現金90,000円を貸し付けた。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "借入金",
      "前払金",
      "受取利息",
      "未払金",
      "貸付金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸付金",
          "amount": 90000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 90000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：貸付金 90,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 90,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "返還される権利は貸付金という資産であり費用ではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q122",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "貸付元本と利息の回収",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "貸付金120,000円を年利率6%、期間5か月で貸していた。満期に元本と全期間利息を普通預金で回収した。他の期をまたがず利息未計上。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "受取利息",
      "普通預金",
      "現金",
      "借入金",
      "貸付金",
      "買掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 123000
        }
      ],
      "credit": [
        {
          "account": "貸付金",
          "amount": 120000
        },
        {
          "account": "受取利息",
          "amount": 3000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 123,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：貸付金 120,000円（資産：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：受取利息 3,000円（収益：増加・発生）"
      }
    ],
    "explanation": "120,000×6%×5÷12＝3,000円。元本と利息は別勘定。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q123",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "借入元本の一部返済",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "元本100,000円の借入金につき、40,000円の元本と当月までの未計上利息2,400円を普通預金で支払った。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "預り金",
      "借入金",
      "仮払金",
      "未収入金",
      "普通預金",
      "支払利息"
    ],
    "answer": {
      "debit": [
        {
          "account": "借入金",
          "amount": 40000
        },
        {
          "account": "支払利息",
          "amount": 2400
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 42400
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：借入金 40,000円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：支払利息 2,400円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 42,400円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "借入金は元本のみ減らし、利息を費用へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q124",
    "blockId": "K05",
    "syllabusIds": [
      "第二4イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "固定資産代金の未払い",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "事務用備品62,000円を購入し、代金は翌月に払う。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "未払金",
      "差入保証金",
      "仮払金",
      "備品",
      "借入金",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "備品",
          "amount": 62000
        }
      ],
      "credit": [
        {
          "account": "未払金",
          "amount": 62000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：備品 62,000円（資産：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：未払金 62,000円（負債：増加・発生）"
      }
    ],
    "explanation": "商品以外の後払い購入は未払金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q125",
    "blockId": "K05",
    "syllabusIds": [
      "第二4イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未収入金の回収",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "備品売却により以前計上した未収入金49,000円を普通預金で受け取った。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "未収入金",
      "普通預金",
      "前受金",
      "貸付金",
      "受取利息",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 49000
        }
      ],
      "credit": [
        {
          "account": "未収入金",
          "amount": 49000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 49,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：未収入金 49,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "営業商品以外の代金回収。新たに売却益を計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q126",
    "blockId": "K05",
    "syllabusIds": [
      "第二4イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未払金の支払",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "事務用備品購入時に生じた未払金36,000円を普通預金で支払った。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "未収入金",
      "差入保証金",
      "未払金",
      "支払利息",
      "普通預金",
      "貸付金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払金",
          "amount": 36000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 36000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払金 36,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 36,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "債務が消滅し、普通預金が減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q127",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "発注時の手付金",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "商品80,000円の購入注文にあたり、現金で20,000円を手付金として支払った。商品はまだ受領していない。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "売掛金",
      "未払金",
      "現金",
      "預り金",
      "前払金",
      "立替金"
    ],
    "answer": {
      "debit": [
        {
          "account": "前払金",
          "amount": 20000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 20000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：前払金 20,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 20,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "未受領のため仕入でなく前払金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q128",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "手付金の充当・購入",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "注文済の商品80,000円を受領し、先に支払った手付金20,000円を充当、残りは掛けとした。三分法。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "借入金",
      "前払金",
      "仮受金",
      "未収入金",
      "買掛金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 80000
        }
      ],
      "credit": [
        {
          "account": "前払金",
          "amount": 20000
        },
        {
          "account": "買掛金",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 80,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：前払金 20,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 60,000円（負債：増加・発生）"
      }
    ],
    "explanation": "前払金を消し、残額のみ買掛金にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q129",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "売上の手付金受領",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "商品50,000円の注文を受け、引渡前に10,000円を現金で受領した。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "現金",
      "受取利息",
      "普通預金",
      "受取商品券",
      "前受金",
      "売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 10000
        }
      ],
      "credit": [
        {
          "account": "前受金",
          "amount": 10000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 10,000円（資産：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：前受金 10,000円（負債：増加・発生）"
      }
    ],
    "explanation": "引渡前で売上は未確定、前受金という負債を計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q130",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "前受金を充当して販売",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "商品50,000円を引き渡し、先に受領した手付金10,000円を充当、残額を現金で受け取った。三分法。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "仮払金",
      "買掛金",
      "前受金",
      "売上",
      "現金",
      "預り金"
    ],
    "answer": {
      "debit": [
        {
          "account": "前受金",
          "amount": 10000
        },
        {
          "account": "現金",
          "amount": 40000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 50000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：前受金 10,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "借方：現金 40,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 50,000円（収益：増加・発生）"
      }
    ],
    "explanation": "引渡時に売上全額を計上し、前受金は消滅。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q131",
    "blockId": "K05",
    "syllabusIds": [
      "第二4オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "立替の回収",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "従業員が負担すべき代金の立替金4,200円を本人から現金で回収した。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "差入保証金",
      "現金",
      "受取利息",
      "買掛金",
      "仮払金",
      "立替金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 4200
        }
      ],
      "credit": [
        {
          "account": "立替金",
          "amount": 4200
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 4,200円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：立替金 4,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "本人負担立替の返金で債権が消滅。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q132",
    "blockId": "K05",
    "syllabusIds": [
      "第二4オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "預り金の支払",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "取引先のため預かっていた現金8,000円をその指定先へ現金で支払った。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "仮払金",
      "現金",
      "預り金",
      "前受金",
      "未払金",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "預り金",
          "amount": 8000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 8000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：預り金 8,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 8,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "他者の金銭預りは負債。支払により消滅。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q133",
    "blockId": "K05",
    "syllabusIds": [
      "第二4カ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仮払精算・不足追加",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "出張者に仮払いした旅費10,000円の実費が13,200円と確定し、不足分を現金で支給した。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "仮払金",
      "現金",
      "旅費交通費",
      "差入保証金",
      "買掛金",
      "支払利息"
    ],
    "answer": {
      "debit": [
        {
          "account": "旅費交通費",
          "amount": 13200
        }
      ],
      "credit": [
        {
          "account": "仮払金",
          "amount": 10000
        },
        {
          "account": "現金",
          "amount": 3200
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：旅費交通費 13,200円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：仮払金 10,000円（資産：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 3,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "実費を費用計上し仮払金を消去、追加支給は現金減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4カ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q134",
    "blockId": "K05",
    "syllabusIds": [
      "第二4キ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "商品券の換金",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "販売時に受け取った他社発行の商品券7,000円を発行会社に提出し、同額が普通預金に入金された。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "前払金",
      "受取商品券",
      "未収入金",
      "預り金",
      "未払金",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 7000
        }
      ],
      "credit": [
        {
          "account": "受取商品券",
          "amount": 7000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 7,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：受取商品券 7,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "商品券の換金により債権消滅。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q135",
    "blockId": "K05",
    "syllabusIds": [
      "第二4ク"
    ],
    "sourceType": "original_dot_stage2",
    "title": "保証金の返還",
    "category": "その他の債権債務",
    "difficulty": 2,
    "prompt": "店舗退去に伴い預けていた差入保証金90,000円の全額が普通預金に返還された。控除はない。",
    "hint": "本業の商品取引か、金銭の貸借・手付・仮渡し等かを確認。回収・返済・精算時には元の債権債務を消す。",
    "accountChoices": [
      "普通預金",
      "前払金",
      "差入保証金",
      "買掛金",
      "立替金",
      "未払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 90000
        }
      ],
      "credit": [
        {
          "account": "差入保証金",
          "amount": 90000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 90,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：差入保証金 90,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "差入保証金は返還請求権、返還時に減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二4ク",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q136",
    "blockId": "K06",
    "syllabusIds": [
      "第二5ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取手形の満期",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "保有していた受取手形45,000円が満期になり、当座預金に入金された。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "売掛金",
      "電子記録債務",
      "手形借入金",
      "当座預金",
      "普通預金",
      "受取手形"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "受取手形",
          "amount": 45000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 45,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：受取手形 45,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "手形債権が回収され預金増加。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q137",
    "blockId": "K06",
    "syllabusIds": [
      "第二5ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "支払手形の満期",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "自社振出の支払手形36,000円が満期になり、当座預金から決済された。残高は十分。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "支払手形",
      "当座預金",
      "貸付金",
      "普通預金",
      "電子記録債務",
      "受取手形"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払手形",
          "amount": 36000
        }
      ],
      "credit": [
        {
          "account": "当座預金",
          "amount": 36000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：支払手形 36,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：当座預金 36,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "満期決済で手形債務と預金を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q138",
    "blockId": "K06",
    "syllabusIds": [
      "第二5ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "商品代の手形振出",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "商品78,000円を仕入れ、約束手形を振り出して渡した。三分法。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "受取手形",
      "現金",
      "仕入",
      "貸付金",
      "売掛金",
      "支払手形"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 78000
        }
      ],
      "credit": [
        {
          "account": "支払手形",
          "amount": 78000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 78,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：支払手形 78,000円（負債：増加・発生）"
      }
    ],
    "explanation": "商品仕入代の支払手形が発生。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q139",
    "blockId": "K06",
    "syllabusIds": [
      "第二5ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "商品売上の手形受領",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "商品55,000円を販売し、相手振出の約束手形を受け取った。三分法。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "受取手形",
      "当座預金",
      "買掛金",
      "売上",
      "手形貸付金",
      "電子記録債権"
    ],
    "answer": {
      "debit": [
        {
          "account": "受取手形",
          "amount": 55000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 55000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：受取手形 55,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 55,000円（収益：増加・発生）"
      }
    ],
    "explanation": "商品代金の約束手形債権を記録。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q140",
    "blockId": "K06",
    "syllabusIds": [
      "第二5ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "買掛金を支払手形に振替",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "買掛金49,000円の決済のため自社振出約束手形を交付した。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "電子記録債権",
      "買掛金",
      "支払手形",
      "当座預金",
      "手形借入金",
      "借入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 49000
        }
      ],
      "credit": [
        {
          "account": "支払手形",
          "amount": 49000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 49,000円（負債：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：支払手形 49,000円（負債：増加・発生）"
      }
    ],
    "explanation": "既存の買掛債務を手形債務に振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q141",
    "blockId": "K06",
    "syllabusIds": [
      "第二5エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "電子債権発生記録",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "得意先の売掛金63,000円について電子記録債権の発生記録を行った。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "支払手形",
      "売掛金",
      "電子記録債権",
      "当座預金",
      "借入金",
      "貸付金"
    ],
    "answer": {
      "debit": [
        {
          "account": "電子記録債権",
          "amount": 63000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 63000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：電子記録債権 63,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 63,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "売掛債権の科目を電子記録債権へ変更。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q142",
    "blockId": "K06",
    "syllabusIds": [
      "第二5エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "電子債権の期日入金",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "電子記録債権42,000円が支払期日となり、普通預金に全額入金された。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "手形借入金",
      "普通預金",
      "電子記録債務",
      "受取手形",
      "電子記録債権",
      "支払手形"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 42000
        }
      ],
      "credit": [
        {
          "account": "電子記録債権",
          "amount": 42000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 42,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：電子記録債権 42,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "電子記録債権が消滅し預金増。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q143",
    "blockId": "K06",
    "syllabusIds": [
      "第二5エ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "電子債務の期日決済",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "電子記録債務57,000円が期日となり、普通預金から引き落された。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "電子記録債権",
      "当座預金",
      "借入金",
      "電子記録債務",
      "普通預金",
      "売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "電子記録債務",
          "amount": 57000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 57000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：電子記録債務 57,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 57,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "電子記録債務と預金の減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5エ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q144",
    "blockId": "K06",
    "syllabusIds": [
      "第二5カ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "手形貸付金の発生",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "取引先に現金75,000円を貸し付け、相手振出の約束手形を受領した。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "手形借入金",
      "手形貸付金",
      "電子記録債権",
      "現金",
      "貸付金",
      "電子記録債務"
    ],
    "answer": {
      "debit": [
        {
          "account": "手形貸付金",
          "amount": 75000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 75000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：手形貸付金 75,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 75,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "金銭貸付に伴う手形は受取手形でなく手形貸付金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5カ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q145",
    "blockId": "K06",
    "syllabusIds": [
      "第二5カ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "手形貸付金の満期",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "手形貸付金84,000円の満期に、元本と未計上の利息1,680円を普通預金で回収した。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "支払手形",
      "借入金",
      "電子記録債務",
      "手形貸付金",
      "受取利息",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 85680
        }
      ],
      "credit": [
        {
          "account": "手形貸付金",
          "amount": 84000
        },
        {
          "account": "受取利息",
          "amount": 1680
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 85,680円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：手形貸付金 84,000円（資産：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：受取利息 1,680円（収益：増加・発生）"
      }
    ],
    "explanation": "元本回収と利息収益を分ける。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5カ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q146",
    "blockId": "K06",
    "syllabusIds": [
      "第二5カ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "手形借入金の満期",
    "category": "手形・電子記録",
    "difficulty": 2,
    "prompt": "借入時に振り出した手形借入金60,000円が満期になり、元本と未計上利息1,200円を当座預金から支払った。残高は十分。",
    "hint": "約束手形の原因が商品取引か金銭貸借かを確認。電子記録の発生・満期も別々に考える。",
    "accountChoices": [
      "手形借入金",
      "買掛金",
      "電子記録債権",
      "当座預金",
      "現金",
      "支払利息"
    ],
    "answer": {
      "debit": [
        {
          "account": "手形借入金",
          "amount": 60000
        },
        {
          "account": "支払利息",
          "amount": 1200
        }
      ],
      "credit": [
        {
          "account": "当座預金",
          "amount": 61200
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：手形借入金 60,000円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：支払利息 1,200円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：当座預金 61,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "借入元本と利息費用を分ける。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "scopeId": "第二5カ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q147",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "付随費用を含む備品取得",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "事務備品を96,000円で購入し、設置費4,000円も含めて普通預金から支払った。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "減価償却費",
      "現金",
      "普通預金",
      "備品",
      "減価償却累計額",
      "車両運搬具"
    ],
    "answer": {
      "debit": [
        {
          "account": "備品",
          "amount": 100000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 100000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：備品 100,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 100,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "使用可能にするための付随費用は取得原価に含む。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q148",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "車両取得・一部未払い",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "営業車両450,000円と購入時の登録費用（取得付随費用として扱う）30,000円を合わせ、普通預金から180,000円を払い、残りは翌月払いとした。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "車両運搬具",
      "減価償却費",
      "固定資産売却損",
      "普通預金",
      "減価償却累計額",
      "未払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "車両運搬具",
          "amount": 480000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 180000
        },
        {
          "account": "未払金",
          "amount": 300000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：車両運搬具 480,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 180,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：未払金 300,000円（負債：増加・発生）"
      }
    ],
    "explanation": "取得原価480,000円、未払金は差額300,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q149",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "土地取得",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "事業用土地900,000円を購入し、仲介手数料50,000円とともに普通預金から支払った。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "修繕費",
      "普通預金",
      "減価償却費",
      "備品減価償却累計額",
      "固定資産売却損",
      "土地"
    ],
    "answer": {
      "debit": [
        {
          "account": "土地",
          "amount": 950000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 950000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：土地 950,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 950,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "土地取得に直接要する仲介手数料を土地取得原価に含める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q150",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "建物の取得",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "倉庫用建物1,500,000円を取得し、代金を普通預金から支払った。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "土地",
      "建物",
      "普通預金",
      "現金",
      "備品",
      "未収入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "建物",
          "amount": 1500000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 1500000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：建物 1,500,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 1,500,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "事業利用の建物は資産。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q151",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "資本的支出",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "建物の価値を増加させる増築工事費240,000円を普通預金から支払った。全額を資本的支出とする。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "車両運搬具",
      "普通預金",
      "現金",
      "未払金",
      "建物",
      "未収入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "建物",
          "amount": 240000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 240000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：建物 240,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 240,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "価値を増加させる資本的支出は建物の取得原価に加える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q152",
    "blockId": "K07",
    "syllabusIds": [
      "第二12ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "修繕費と資本的支出の区分",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "建物改修総額110,000円を普通預金で払った。うち価値増加分80,000円は資本的支出、残りは原状維持の修繕費とする。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "修繕費",
      "固定資産売却損",
      "未払金",
      "車両運搬具",
      "普通預金",
      "建物"
    ],
    "answer": {
      "debit": [
        {
          "account": "建物",
          "amount": 80000
        },
        {
          "account": "修繕費",
          "amount": 30000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 110000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：建物 80,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：修繕費 30,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 110,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "明示された区分に従う。原状維持部分30,000円は費用。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q153",
    "blockId": "K07",
    "syllabusIds": [
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "定額法・残存価額あり",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "決算で取得原価250,000円、残存価額10,000円、耐用年数6年の備品を1年分償却する。定額法・間接法、備品減価償却累計額を使用。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "備品減価償却累計額",
      "減価償却費",
      "消耗品費",
      "土地",
      "建物",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 40000
        }
      ],
      "credit": [
        {
          "account": "備品減価償却累計額",
          "amount": 40000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 40,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：備品減価償却累計額 40,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "(250,000−10,000)÷6＝40,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q154",
    "blockId": "K07",
    "syllabusIds": [
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "定額法・期中取得",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "3月31日決算、10月1日取得の備品120,000円、残存価額ゼロ、耐用年数5年。購入日から使用し月割・間接法、備品減価償却累計額を使用。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "現金",
      "備品減価償却累計額",
      "固定資産売却損",
      "減価償却費",
      "車両運搬具",
      "建物"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 12000
        }
      ],
      "credit": [
        {
          "account": "備品減価償却累計額",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 12,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：備品減価償却累計額 12,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "年額24,000円、10月〜3月の6か月分12,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q155",
    "blockId": "K07",
    "syllabusIds": [
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "車両の年額償却",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "車両運搬具600,000円、残存価額ゼロ、耐用年数5年の1年分を定額法・間接法で償却する。減価償却累計額を使用。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "減価償却累計額",
      "車両運搬具",
      "固定資産売却損",
      "建物",
      "減価償却費",
      "備品"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 120000
        }
      ],
      "credit": [
        {
          "account": "減価償却累計額",
          "amount": 120000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 120,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：減価償却累計額 120,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "600,000÷5＝120,000円。間接法で評価勘定を増加。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q156",
    "blockId": "K07",
    "syllabusIds": [
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "建物の年額償却",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "建物の取得原価1,800,000円、残存価額ゼロ、耐用年数30年。定額・間接法で年額を処理する。減価償却累計額を使用。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "普通預金",
      "備品",
      "固定資産売却益",
      "消耗品費",
      "減価償却費",
      "減価償却累計額"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 60000
        }
      ],
      "credit": [
        {
          "account": "減価償却累計額",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 60,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：減価償却累計額 60,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "1,800,000÷30＝60,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q157",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首売却益",
    "category": "固定資産・償却・売却",
    "difficulty": 3,
    "prompt": "期首に取得原価180,000円、備品減価償却累計額108,000円の備品を90,000円で売却し、代金は現金で受け取った。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "消耗品費",
      "固定資産売却損",
      "固定資産売却益",
      "現金",
      "備品減価償却累計額",
      "備品"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 90000
        },
        {
          "account": "備品減価償却累計額",
          "amount": 108000
        }
      ],
      "credit": [
        {
          "account": "備品",
          "amount": 180000
        },
        {
          "account": "固定資産売却益",
          "amount": 18000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 90,000円（資産：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "借方：備品減価償却累計額 108,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：備品 180,000円（資産：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：固定資産売却益 18,000円（収益：増加・発生）"
      }
    ],
    "explanation": "帳簿価額72,000円。代金との差18,000円が売却益。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q158",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首売却損・未収",
    "category": "固定資産・償却・売却",
    "difficulty": 3,
    "prompt": "期首に取得原価200,000円、備品減価償却累計額80,000円の備品を100,000円で売却し、代金は翌月回収とした。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "備品",
      "備品減価償却累計額",
      "固定資産売却損",
      "現金",
      "消耗品費",
      "未収入金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未収入金",
          "amount": 100000
        },
        {
          "account": "備品減価償却累計額",
          "amount": 80000
        },
        {
          "account": "固定資産売却損",
          "amount": 20000
        }
      ],
      "credit": [
        {
          "account": "備品",
          "amount": 200000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：未収入金 100,000円（資産：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "借方：備品減価償却累計額 80,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：固定資産売却損 20,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：備品 200,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "帳簿価額120,000円に対して代金100,000円、売却損20,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q159",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首売却・損益なし",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "期首に取得原価90,000円、備品減価償却累計額54,000円の備品を36,000円で売却し、代金を普通預金で受け取った。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "修繕費",
      "備品減価償却累計額",
      "車両運搬具",
      "備品",
      "普通預金",
      "消耗品費"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 36000
        },
        {
          "account": "備品減価償却累計額",
          "amount": 54000
        }
      ],
      "credit": [
        {
          "account": "備品",
          "amount": 90000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 36,000円（資産：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "借方：備品減価償却累計額 54,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：備品 90,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "帳簿価額36,000円と売却額が一致するので損益なし。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q160",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "土地の売却",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "取得原価300,000円の土地を340,000円で売却し、代金を普通預金に受け入れた。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "固定資産売却益",
      "土地",
      "普通預金",
      "備品",
      "現金",
      "修繕費"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 340000
        }
      ],
      "credit": [
        {
          "account": "土地",
          "amount": 300000
        },
        {
          "account": "固定資産売却益",
          "amount": 40000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 340,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：土地 300,000円（資産：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：固定資産売却益 40,000円（収益：増加・発生）"
      }
    ],
    "explanation": "土地は減価償却しない。差額40,000円は売却益。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q161",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ",
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期中売却の償却段階",
    "category": "固定資産・償却・売却",
    "difficulty": 2,
    "prompt": "3月31日決算。期首4月1日時点の取得原価240,000円、耐用年数4年、残存価額ゼロの備品を9月30日に売却した。売却直前に当期4〜9月の償却だけを処理する。定額・間接法、備品減価償却累計額を使用。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "備品減価償却累計額",
      "消耗品費",
      "未収入金",
      "備品",
      "減価償却費",
      "車両運搬具"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 30000
        }
      ],
      "credit": [
        {
          "account": "備品減価償却累計額",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 30,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：備品減価償却累計額 30,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "年額60,000円の6か月分30,000円を先に償却する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q162",
    "blockId": "K07",
    "syllabusIds": [
      "第二12イ",
      "第二12オ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期中売却の一括仕訳",
    "category": "固定資産・償却・売却",
    "difficulty": 3,
    "prompt": "3月31日決算。期首の備品取得原価240,000円・備品減価償却累計額120,000円、耐用年数4年、残存価額ゼロを9月30日に95,000円で現金売却した。定額・間接法で当期6か月分の償却と売却をまとめて一本の仕訳にする。",
    "hint": "取得原価と費用の違いを確認。償却は残存価額・年数・月数、売却は帳簿価額と代金の比較。",
    "accountChoices": [
      "備品減価償却累計額",
      "現金",
      "固定資産売却益",
      "減価償却費",
      "普通預金",
      "備品"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 30000
        },
        {
          "account": "備品減価償却累計額",
          "amount": 120000
        },
        {
          "account": "現金",
          "amount": 95000
        }
      ],
      "credit": [
        {
          "account": "備品",
          "amount": 240000
        },
        {
          "account": "固定資産売却益",
          "amount": 5000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 30,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "借方：備品減価償却累計額 120,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "借方：現金 95,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：備品 240,000円（資産：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：固定資産売却益 5,000円（収益：増加・発生）"
      }
    ],
    "explanation": "年額60,000円×6/12＝30,000円。当期償却後帳簿価額90,000円、益5,000円。一括仕訳では当期の累計額増減が相殺される。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二12オ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q163",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取手数料",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "当月の業務委託の仲介手数料13,000円を普通預金で受け取った。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "水道光熱費",
      "現金",
      "受取手数料",
      "立替金",
      "普通預金",
      "給料"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 13000
        }
      ],
      "credit": [
        {
          "account": "受取手数料",
          "amount": 13000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 13,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取手数料 13,000円（収益：増加・発生）"
      }
    ],
    "explanation": "当月の業務報酬は収益。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q164",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取地代",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "所有する土地の当月分地代36,000円を普通預金に受け入れた。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "受取家賃",
      "普通預金",
      "水道光熱費",
      "社会保険料預り金",
      "受取利息",
      "受取地代"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 36000
        }
      ],
      "credit": [
        {
          "account": "受取地代",
          "amount": 36000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 36,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取地代 36,000円（収益：増加・発生）"
      }
    ],
    "explanation": "土地の賃貸収益は受取地代。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q165",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "支払地代",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "事業用土地の当月使用料22,000円を普通預金で支払った。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "支払家賃",
      "雑費",
      "通信費",
      "普通預金",
      "受取利息",
      "支払地代"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払地代",
          "amount": 22000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 22000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：支払地代 22,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 22,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "土地使用料は支払地代。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q166",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取家賃",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "貸倉庫の当月分家賃19,000円を現金で受領した。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "普通預金",
      "雑費",
      "所得税預り金",
      "支払手数料",
      "現金",
      "受取家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 19000
        }
      ],
      "credit": [
        {
          "account": "受取家賃",
          "amount": 19000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 19,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取家賃 19,000円（収益：増加・発生）"
      }
    ],
    "explanation": "建物の賃貸収益は受取家賃。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q167",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "支払家賃",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "本社の今月分家賃55,000円を普通預金で支払った。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "社会保険料預り金",
      "受取家賃",
      "支払手数料",
      "受取利息",
      "普通預金",
      "支払家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払家賃",
          "amount": 55000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 55000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：支払家賃 55,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 55,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "当月分家賃は費用。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q168",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "広告宣伝費",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "商品の広告掲載費28,000円を普通預金から振り込んだ。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "所得税預り金",
      "普通預金",
      "支払手数料",
      "広告宣伝費",
      "給料",
      "支払利息"
    ],
    "answer": {
      "debit": [
        {
          "account": "広告宣伝費",
          "amount": 28000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 28000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：広告宣伝費 28,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 28,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "広告掲載費は広告宣伝費。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q169",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "通信と水道光熱費",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "当月の電話料6,500円、電気料金9,800円を普通預金からまとめて支払った。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "普通預金",
      "水道光熱費",
      "預り金",
      "支払手数料",
      "給料",
      "通信費"
    ],
    "answer": {
      "debit": [
        {
          "account": "通信費",
          "amount": 6500
        },
        {
          "account": "水道光熱費",
          "amount": 9800
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 16300
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：通信費 6,500円（費用：増加・発生）"
      },
      {
        "element": "費用",
        "text": "借方：水道光熱費 9,800円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 16,300円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "異なる費用を区分計上、支払額は16,300円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q170",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "消耗品費",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "事務用ボールペン・ノート6,400円を現金で買い、購入時に全額費用処理した。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "水道光熱費",
      "現金",
      "消耗品費",
      "受取家賃",
      "受取手数料",
      "支払手数料"
    ],
    "answer": {
      "debit": [
        {
          "account": "消耗品費",
          "amount": 6400
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 6400
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：消耗品費 6,400円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 6,400円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "購入時に費用処理する指定のため消耗品費。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q171",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "旅費交通費",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "社員の業務上の移動に要したバス代・電車代2,650円を現金で支給した。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "受取家賃",
      "預り金",
      "旅費交通費",
      "支払利息",
      "給料",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "旅費交通費",
          "amount": 2650
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 2650
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：旅費交通費 2,650円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 2,650円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "業務上の移動費は旅費交通費。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q172",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "給与の控除",
    "category": "収益・費用・給与",
    "difficulty": 3,
    "prompt": "給与総額240,000円から所得税7,000円と本人負担社会保険料25,000円を控除し、残額を普通預金から支払った。控除科目は所得税預り金・社会保険料預り金。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "法定福利費",
      "立替金",
      "所得税預り金",
      "給料",
      "社会保険料預り金",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "給料",
          "amount": 240000
        }
      ],
      "credit": [
        {
          "account": "所得税預り金",
          "amount": 7000
        },
        {
          "account": "社会保険料預り金",
          "amount": 25000
        },
        {
          "account": "普通預金",
          "amount": 208000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：給料 240,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：所得税預り金 7,000円（負債：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：社会保険料預り金 25,000円（負債：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 208,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "給与費用は総額。控除額は預り負債、支払額208,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q173",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "住民税を含む給与",
    "category": "収益・費用・給与",
    "difficulty": 3,
    "prompt": "給料160,000円から住民税8,000円、所得税4,000円を控除して普通預金から支払った。控除はそれぞれ住民税預り金・所得税預り金とする。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "所得税預り金",
      "給料",
      "預り金",
      "受取手数料",
      "普通預金",
      "住民税預り金"
    ],
    "answer": {
      "debit": [
        {
          "account": "給料",
          "amount": 160000
        }
      ],
      "credit": [
        {
          "account": "住民税預り金",
          "amount": 8000
        },
        {
          "account": "所得税預り金",
          "amount": 4000
        },
        {
          "account": "普通預金",
          "amount": 148000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：給料 160,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：住民税預り金 8,000円（負債：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：所得税預り金 4,000円（負債：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 148,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "総額160,000円、控除12,000円、支払148,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q174",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "所得税預り金の納付",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "従業員から預かっていた所得税12,000円を普通預金から納付した。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "支払利息",
      "普通預金",
      "立替金",
      "所得税預り金",
      "受取利息",
      "預り金"
    ],
    "answer": {
      "debit": [
        {
          "account": "所得税預り金",
          "amount": 12000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：所得税預り金 12,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 12,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "従業員本人負担の預り金を消去する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q175",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "会社負担と本人負担社会保険",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "本人から控除済みの社会保険料預り金25,000円と会社負担分25,000円を普通預金から納付した。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "社会保険料預り金",
      "預り金",
      "所得税預り金",
      "法定福利費",
      "支払手数料",
      "普通預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "社会保険料預り金",
          "amount": 25000
        },
        {
          "account": "法定福利費",
          "amount": 25000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 50000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：社会保険料預り金 25,000円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：法定福利費 25,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 50,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "本人分の負債消去と会社負担分の費用計上を区別。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q176",
    "blockId": "K08",
    "syllabusIds": [
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "支払手数料",
    "category": "収益・費用・給与",
    "difficulty": 2,
    "prompt": "銀行の口座維持事務手数料880円が普通預金から引き落とされた。",
    "hint": "発生した収益・費用を特定。給与の場合は総額と本人控除、会社負担額を分ける。",
    "accountChoices": [
      "支払手数料",
      "水道光熱費",
      "普通預金",
      "社会保険料預り金",
      "支払利息",
      "法定福利費"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払手数料",
          "amount": 880
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 880
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：支払手数料 880円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 880円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "銀行への事務手数料は支払手数料。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q177",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "印紙税",
    "category": "税金",
    "difficulty": 2,
    "prompt": "契約書に貼付する収入印紙5,200円を現金で購入し、ただちに全額使用した。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "仮払法人税等",
      "現金",
      "仕入",
      "未払消費税",
      "未払法人税等",
      "租税公課"
    ],
    "answer": {
      "debit": [
        {
          "account": "租税公課",
          "amount": 5200
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 5200
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：租税公課 5,200円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 5,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "収入印紙で納めた印紙税は租税公課。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q178",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "固定資産税の納付",
    "category": "税金",
    "difficulty": 2,
    "prompt": "会社の当年分固定資産税72,000円を当座預金から納付した。口座残高は十分。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "売上",
      "仮受消費税",
      "租税公課",
      "当座預金",
      "未払金",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "租税公課",
          "amount": 72000
        }
      ],
      "credit": [
        {
          "account": "当座預金",
          "amount": 72000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：租税公課 72,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：当座預金 72,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "固定資産税は租税公課。法人税等とは区別。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q179",
    "blockId": "K09",
    "syllabusIds": [
      "第二21イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "法人税等の中間納付",
    "category": "税金",
    "difficulty": 2,
    "prompt": "当期法人税等の中間納付額45,000円を普通預金で支払った。仮払法人税等を使う。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "普通預金",
      "仮払法人税等",
      "未払消費税",
      "未払金",
      "未払法人税等",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "仮払法人税等",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 45000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：仮払法人税等 45,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 45,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "当期の確定前の中間納付は仮払。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q180",
    "blockId": "K09",
    "syllabusIds": [
      "第二21イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "法人税等の確定",
    "category": "税金",
    "difficulty": 2,
    "prompt": "決算で当期法人税等が105,000円と確定した。中間納付時の仮払法人税等45,000円がある。残額は未払い。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "仮受金",
      "現金",
      "未払法人税等",
      "普通預金",
      "法人税等",
      "仮払法人税等"
    ],
    "answer": {
      "debit": [
        {
          "account": "法人税等",
          "amount": 105000
        }
      ],
      "credit": [
        {
          "account": "仮払法人税等",
          "amount": 45000
        },
        {
          "account": "未払法人税等",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：法人税等 105,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：仮払法人税等 45,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：未払法人税等 60,000円（負債：増加・発生）"
      }
    ],
    "explanation": "確定総額−中間納付＝未払60,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q181",
    "blockId": "K09",
    "syllabusIds": [
      "第二21イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "翌期法人税等納付",
    "category": "税金",
    "difficulty": 2,
    "prompt": "前期末に計上した未払法人税等60,000円を普通預金から納付した。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "現金",
      "仮払消費税",
      "仮受消費税",
      "未払法人税等",
      "普通預金",
      "仮払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払法人税等",
          "amount": 60000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払法人税等 60,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 60,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "費用は前期に計上済、今回は負債の消去。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q182",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "税抜仕入",
    "category": "税金",
    "difficulty": 2,
    "prompt": "商品本体価格40,000円、消費税4,000円、合計44,000円を掛けで仕入れた。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "仮払消費税",
      "法人税等",
      "仮受金",
      "仕入",
      "買掛金",
      "仮受消費税"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 40000
        },
        {
          "account": "仮払消費税",
          "amount": 4000
        }
      ],
      "credit": [
        {
          "account": "買掛金",
          "amount": 44000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 40,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：仮払消費税 4,000円（資産：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：買掛金 44,000円（負債：増加・発生）"
      }
    ],
    "explanation": "税抜方式では消費税を仮払消費税で処理。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q183",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "税込仕入の分解",
    "category": "税金",
    "difficulty": 2,
    "prompt": "税込88,000円（税率10%）の商品を現金で仕入れた。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "未払金",
      "未払法人税等",
      "現金",
      "仮払消費税",
      "仮払金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 80000
        },
        {
          "account": "仮払消費税",
          "amount": 8000
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 88000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 80,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：仮払消費税 8,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 88,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "88,000÷1.1＝80,000円、税8,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q184",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "税込売上の分解",
    "category": "税金",
    "difficulty": 2,
    "prompt": "商品を税込132,000円、税率10%で掛け販売した。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "未払金",
      "売掛金",
      "仕入",
      "仮受消費税",
      "現金",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "売掛金",
          "amount": 132000
        }
      ],
      "credit": [
        {
          "account": "売上",
          "amount": 120000
        },
        {
          "account": "仮受消費税",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：売掛金 132,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：売上 120,000円（収益：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：仮受消費税 12,000円（負債：増加・発生）"
      }
    ],
    "explanation": "税込代金は売掛金、税抜売上と仮受消費税へ分ける。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q185",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "税抜仕入返品",
    "category": "税金",
    "difficulty": 2,
    "prompt": "掛け仕入済みの商品を税込11,000円（税率10%）返品し買掛金から差し引いた。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "仕入",
      "買掛金",
      "売上",
      "仮受金",
      "仮払消費税",
      "租税公課"
    ],
    "answer": {
      "debit": [
        {
          "account": "買掛金",
          "amount": 11000
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 10000
        },
        {
          "account": "仮払消費税",
          "amount": 1000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：買掛金 11,000円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 10,000円（費用：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：仮払消費税 1,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "元の仕入と仮払消費税の両方を取り消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q186",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "税抜売上返品",
    "category": "税金",
    "difficulty": 2,
    "prompt": "掛け販売した商品税込22,000円（税率10%）が返品され売掛金を減額した。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "売掛金",
      "普通預金",
      "仮受消費税",
      "仮払法人税等",
      "売上",
      "法人税等"
    ],
    "answer": {
      "debit": [
        {
          "account": "売上",
          "amount": 20000
        },
        {
          "account": "仮受消費税",
          "amount": 2000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 22000
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：売上 20,000円（収益：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "借方：仮受消費税 2,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 22,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "売上と仮受消費税を取り消し売掛金減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q187",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "経費の税抜処理",
    "category": "税金",
    "difficulty": 2,
    "prompt": "税込5,500円（税率10%）の事務用消耗品を購入し現金払い、購入時に全額費用処理する。税抜方式。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "現金",
      "消耗品費",
      "未払法人税等",
      "仕入",
      "仮受金",
      "仮払消費税"
    ],
    "answer": {
      "debit": [
        {
          "account": "消耗品費",
          "amount": 5000
        },
        {
          "account": "仮払消費税",
          "amount": 500
        }
      ],
      "credit": [
        {
          "account": "現金",
          "amount": 5500
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：消耗品費 5,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：仮払消費税 500円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：現金 5,500円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "経費も税抜本体と仮払税額を分ける。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q188",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "消費税の決算整理",
    "category": "税金",
    "difficulty": 2,
    "prompt": "決算で仮払消費税42,000円、仮受消費税80,000円の残高がある。税抜方式で差額を未払消費税に振り替える。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "仮払消費税",
      "現金",
      "仮受金",
      "仮受消費税",
      "法人税等",
      "未払消費税"
    ],
    "answer": {
      "debit": [
        {
          "account": "仮受消費税",
          "amount": 80000
        }
      ],
      "credit": [
        {
          "account": "仮払消費税",
          "amount": 42000
        },
        {
          "account": "未払消費税",
          "amount": 38000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：仮受消費税 80,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：仮払消費税 42,000円（資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：未払消費税 38,000円（負債：増加・発生）"
      }
    ],
    "explanation": "80,000−42,000＝38,000円が納付予定額。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q189",
    "blockId": "K09",
    "syllabusIds": [
      "第二21ウ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "消費税の翌期納付",
    "category": "税金",
    "difficulty": 2,
    "prompt": "前期に計上した未払消費税38,000円を普通預金から納付した。",
    "hint": "税の種類、税抜・税込、既に仮払・仮受を記録したかを確認する。",
    "accountChoices": [
      "未払消費税",
      "現金",
      "未払金",
      "仕入",
      "普通預金",
      "売上"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払消費税",
          "amount": 38000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 38000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払消費税 38,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 38,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "負債が減少、預金が減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二21ウ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q190",
    "blockId": "K10",
    "syllabusIds": [
      "第四1ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "株主払込による設立",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "株式会社設立に際し50株を1株10,000円で発行し、払込金全額を普通預金で受けて資本金に計上した。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "未払配当金",
      "損益",
      "普通預金",
      "借入金",
      "現金",
      "資本金"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 500000
        }
      ],
      "credit": [
        {
          "account": "資本金",
          "amount": 500000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 500,000円（資産：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：資本金 500,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "50×10,000＝500,000円。全額資本金とする指定に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第四1ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q191",
    "blockId": "K10",
    "syllabusIds": [
      "第四1イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "増資時の払込",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "既存株式会社が30株を1株12,000円で追加発行し、全額を当座預金で受け入れ資本金に計上した。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "利益準備金",
      "資本金",
      "未払配当金",
      "繰越利益剰余金",
      "損益",
      "当座預金"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 360000
        }
      ],
      "credit": [
        {
          "account": "資本金",
          "amount": 360000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 360,000円（資産：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：資本金 360,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "設立と同様、追加払込額を資本金増加とする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第四1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q192",
    "blockId": "K10",
    "syllabusIds": [
      "第四1イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "増資の合計",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "増資として現金120,000円と普通預金への入金180,000円を受け、全額を資本金とする。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "現金",
      "繰越利益剰余金",
      "普通預金",
      "利益準備金",
      "損益",
      "資本金"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金",
          "amount": 120000
        },
        {
          "account": "普通預金",
          "amount": 180000
        }
      ],
      "credit": [
        {
          "account": "資本金",
          "amount": 300000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：現金 120,000円（資産：増加・発生）"
      },
      {
        "element": "資産",
        "text": "借方：普通預金 180,000円（資産：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：資本金 300,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "払込総額300,000円、資産の増加と資本増加。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第四1イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q193",
    "blockId": "K10",
    "syllabusIds": [
      "第四4ア",
      "第四3ア",
      "第四3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "配当と準備金",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "株主総会で繰越利益剰余金から配当金60,000円の支払と利益準備金6,000円の積立を決議した。配当は未払。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "資本金",
      "借入金",
      "繰越利益剰余金",
      "未払配当金",
      "利益準備金",
      "損益"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越利益剰余金",
          "amount": 66000
        }
      ],
      "credit": [
        {
          "account": "未払配当金",
          "amount": 60000
        },
        {
          "account": "利益準備金",
          "amount": 6000
        }
      ]
    },
    "points": [
      {
        "element": "純資産",
        "text": "借方：繰越利益剰余金 66,000円（純資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：未払配当金 60,000円（負債：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：利益準備金 6,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "配当・準備金の合計66,000円を繰越利益剰余金から減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q194",
    "blockId": "K10",
    "syllabusIds": [
      "第四4ア",
      "第四3ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "配当の指定積立",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "配当金25,000円、利益準備金積立額2,500円と株主総会で決定した。原資は繰越利益剰余金、現時点で未払い。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "繰越利益剰余金",
      "未払配当金",
      "現金",
      "借入金",
      "損益",
      "利益準備金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越利益剰余金",
          "amount": 27500
        }
      ],
      "credit": [
        {
          "account": "未払配当金",
          "amount": 25000
        },
        {
          "account": "利益準備金",
          "amount": 2500
        }
      ]
    },
    "points": [
      {
        "element": "純資産",
        "text": "借方：繰越利益剰余金 27,500円（純資産：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：未払配当金 25,000円（負債：増加・発生）"
      },
      {
        "element": "純資産",
        "text": "貸方：利益準備金 2,500円（純資産：増加・発生）"
      }
    ],
    "explanation": "問題文指定の積立額を用いる。未払配当金は負債。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q195",
    "blockId": "K10",
    "syllabusIds": [
      "第四4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "配当支払",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "先月決議した未払配当金60,000円を普通預金から支払った。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "利益準備金",
      "繰越利益剰余金",
      "未払配当金",
      "現金",
      "普通預金",
      "資本金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払配当金",
          "amount": 60000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 60000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払配当金 60,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 60,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "決議時に剰余金減少済。支払時は負債の消去。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q196",
    "blockId": "K10",
    "syllabusIds": [
      "第四4ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "配当の一部支払",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "既に計上してある未払配当金40,000円のうち15,000円を普通預金から支払った。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "損益",
      "利益準備金",
      "普通預金",
      "未払配当金",
      "繰越利益剰余金",
      "資本金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払配当金",
          "amount": 15000
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 15000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払配当金 15,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 15,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "支払った分の未払配当金を消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四4ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q197",
    "blockId": "K10",
    "syllabusIds": [
      "第四3ア",
      "第四3イ"
    ],
    "sourceType": "original_dot_stage2",
    "title": "利益準備金への指定積立",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "株主総会で繰越利益剰余金30,000円を利益準備金に振り替える決議をし、効力が生じた。現金移動なし。",
    "hint": "配当を伴わない剰余金減少による準備金増加（純資産内部の振替）です。減少する繰越利益剰余金を借方、増加する利益準備金を貸方に記入します。",
    "accountChoices": [
      "借入金",
      "普通預金",
      "損益",
      "繰越利益剰余金",
      "利益準備金",
      "未払配当金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越利益剰余金",
          "amount": 30000
        }
      ],
      "credit": [
        {
          "account": "利益準備金",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "純資産",
        "text": "借方：繰越利益剰余金 30,000円（純資産：減少・準備金への振替）"
      },
      {
        "element": "純資産",
        "text": "貸方：利益準備金 30,000円（純資産：増加・会社法第451条による準備金増加）"
      }
    ],
    "explanation": "株主総会の決議により剰余金の額を減少して準備金を増加させる処理（会社法第451条）であり、剰余金の配当に伴う法定準備金の積立（会社法第445条第4項・配当額の1/10等）とは別の手続きです。純資産内部の振替であり、現金は変動しません。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      },
      {
        "url": "https://laws.e-gov.go.jp/law/417AC0000000086",
        "basis": "会社法第451条（剰余金の額の減少による準備金の額の増加）",
        "description": "会社法第451条（剰余金の額の減少による準備金の額の増加）"
      },
      {
        "url": "https://laws.e-gov.go.jp/law/418M60000010013",
        "basis": "会社計算規則第22条（剰余金の配当に伴う法定積立との区別参照）",
        "description": "会社計算規則第22条（剰余金の配当に伴う法定積立との区別参照）"
      }
    ]
  },
  {
    "id": "q198",
    "blockId": "K10",
    "syllabusIds": [
      "第四3イ",
      "第三6"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当期純利益の繰越",
    "category": "株式会社会計",
    "difficulty": 2,
    "prompt": "決算で損益勘定に貸方残高92,000円が生じた。これを繰越利益剰余金へ振り替える。",
    "hint": "資本金・剰余金・配当債務を区別し、決議と支払のどちらの時点かを確認。",
    "accountChoices": [
      "借入金",
      "繰越利益剰余金",
      "普通預金",
      "未払配当金",
      "損益",
      "利益準備金"
    ],
    "answer": {
      "debit": [
        {
          "account": "損益",
          "amount": 92000
        }
      ],
      "credit": [
        {
          "account": "繰越利益剰余金",
          "amount": 92000
        }
      ]
    },
    "points": [
      {
        "element": "決算勘定",
        "text": "借方：損益 92,000円（決算勘定：勘定残高の調整）"
      },
      {
        "element": "純資産",
        "text": "貸方：繰越利益剰余金 92,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "貸方残高の損益を借方で消し、純資産を増加させる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "scopeId": "第四3イ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三6",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q199",
    "blockId": "K11",
    "syllabusIds": [
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首商品振替",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "決算における売上原価算定のため、期首繰越商品56,000円を仕入勘定へ振り替える。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "損益",
      "買掛金",
      "繰越商品",
      "売上",
      "現金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 56000
        }
      ],
      "credit": [
        {
          "account": "繰越商品",
          "amount": 56000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 56,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：繰越商品 56,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "しーくり。期首在庫は当期販売可能原価に加える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q200",
    "blockId": "K11",
    "syllabusIds": [
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期末商品振替",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "決算で期末商品棚卸高42,000円を仕入勘定から繰越商品に振り替える。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "現金",
      "損益",
      "繰越商品",
      "買掛金",
      "売掛金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 42000
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 42000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 42,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 42,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "くりーし。当期に売れなかった分を資産へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q201",
    "blockId": "K11",
    "syllabusIds": [
      "第二9キ",
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "FIFOによる期末残高",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "期首在庫10個＠1,000円、当期仕入15個＠1,200円、当期払出18個。先入先出法で求めた期末商品の振替のみを、三分法・仕入勘定で行う。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "繰越商品",
      "仕入",
      "損益",
      "現金",
      "売掛金",
      "買掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 8400
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 8400
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 8,400円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 8,400円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "残り7個は後の仕入分。7×1,200＝8,400円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q202",
    "blockId": "K11",
    "syllabusIds": [
      "第二9キ",
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "移動平均法による期末残高",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "期首10個＠1,000円、当期仕入10個＠1,400円、続いて12個払出。移動平均法で期末在庫を求め、仕入勘定から繰越商品への期末振替のみ行う。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "損益",
      "売掛金",
      "現金",
      "繰越商品",
      "売上",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 9600
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 9600
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 9,600円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 9,600円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "平均単価(10,000＋14,000)÷20＝1,200円、残り8個×1,200＝9,600円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q203",
    "blockId": "K11",
    "syllabusIds": [
      "第二9キ",
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "FIFO・複数層の期末振替",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "期首品6個＠900円、仕入8個＠1,100円、その後7個を払出。先入先出法で期末在庫を算定し、仕入勘定から繰越商品への期末振替のみ行う。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "仕入",
      "現金",
      "買掛金",
      "売掛金",
      "損益",
      "繰越商品"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 7700
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 7700
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 7,700円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 7,700円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "期首6個と仕入1個を払出、残り7個＠1,100円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q204",
    "blockId": "K11",
    "syllabusIds": [
      "第二9キ",
      "第二9ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "移動平均・複数払出",
    "category": "商品有高帳・棚卸",
    "difficulty": 2,
    "prompt": "期首12個＠500円、仕入8個＠1,000円、10個払出。さらに仕入10個＠900円、5個払出。移動平均法を用い、仕入勘定から期末商品への振替仕訳のみ行う。",
    "hint": "仕入勘定で原価を算定する。期末棚卸の場合は残数と単価を求め、期首と期末で振替方向を区別する。",
    "accountChoices": [
      "損益",
      "繰越商品",
      "売上",
      "売掛金",
      "現金",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 12000
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 12,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 12,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "最初平均700円×残10個＝7,000円。追加仕入9,000円で20個16,000円、平均800円。残15個×800＝12,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9キ",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二9ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q205",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当期発生の貸倒れ",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "当期発生売掛金11,000円が取引先の倒産で全額貸倒れた。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "普通預金",
      "償却債権取立益",
      "未収入金",
      "貸倒損失",
      "売掛金",
      "貸倒引当金繰入"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒損失",
          "amount": 11000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 11000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒損失 11,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 11,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "当期発生債権の貸倒れは貸倒損失。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q206",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "前期発生・引当金十分",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "前期末の売掛金24,000円が全額貸倒れた。貸倒引当金残高30,000円。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "未収入金",
      "貸倒引当金",
      "雑損",
      "雑益",
      "受取手形",
      "売掛金"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金",
          "amount": 24000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 24000
        }
      ]
    },
    "points": [
      {
        "element": "評価勘定",
        "text": "借方：貸倒引当金 24,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 24,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "前期以前債権の貸倒れで引当金が十分なため全額引当金取崩。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q207",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "前期発生・一部不足",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "前期から繰り越した売掛金35,000円が全額貸倒れ。貸倒引当金残高20,000円。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "受取手形",
      "未収入金",
      "貸倒引当金繰入",
      "貸倒損失",
      "売掛金",
      "貸倒引当金"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金",
          "amount": 20000
        },
        {
          "account": "貸倒損失",
          "amount": 15000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 35000
        }
      ]
    },
    "points": [
      {
        "element": "評価勘定",
        "text": "借方：貸倒引当金 20,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：貸倒損失 15,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 35,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "引当金を最大20,000円使い、不足15,000円を貸倒損失へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q208",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取手形の貸倒れ",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "前期末から保有する受取手形12,000円は取引先倒産のため回収不能と確定した。貸倒引当金残高5,000円。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "貸倒引当金",
      "受取手形",
      "貸倒損失",
      "未収入金",
      "普通預金",
      "雑益"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金",
          "amount": 5000
        },
        {
          "account": "貸倒損失",
          "amount": 7000
        }
      ],
      "credit": [
        {
          "account": "受取手形",
          "amount": 12000
        }
      ]
    },
    "points": [
      {
        "element": "評価勘定",
        "text": "借方：貸倒引当金 5,000円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "借方：貸倒損失 7,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：受取手形 12,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "前期以前からの受取手形も貸倒引当金を利用、不足を損失。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q209",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "初回引当金設定",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "期末の売掛金150,000円と受取手形50,000円を対象に貸倒見積率2%で設定する。引当金残高ゼロ。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "受取手形",
      "普通預金",
      "雑損",
      "貸倒引当金",
      "雑益",
      "貸倒引当金繰入"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金繰入",
          "amount": 4000
        }
      ],
      "credit": [
        {
          "account": "貸倒引当金",
          "amount": 4000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒引当金繰入 4,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：貸倒引当金 4,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "対象債権200,000円×2%＝4,000円を全額設定。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q210",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "差額補充による増加",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "期末売掛金250,000円、受取手形50,000円。両者に貸倒率3%、貸倒引当金残4,000円。差額補充法で処理。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "普通預金",
      "売掛金",
      "貸倒引当金繰入",
      "貸倒引当金",
      "未収入金",
      "償却債権取立益"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金繰入",
          "amount": 5000
        }
      ],
      "credit": [
        {
          "account": "貸倒引当金",
          "amount": 5000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒引当金繰入 5,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：貸倒引当金 5,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "必要額300,000×3%=9,000円、追加額5,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q211",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "差額補充による戻入",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "期末に売掛金100,000円を対象に貸倒率2%で評価する。貸倒引当金残高3,500円、差額補充法を用いる。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "貸倒引当金繰入",
      "貸倒引当金",
      "雑益",
      "貸倒引当金戻入",
      "普通預金",
      "雑損"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金",
          "amount": 1500
        }
      ],
      "credit": [
        {
          "account": "貸倒引当金戻入",
          "amount": 1500
        }
      ]
    },
    "points": [
      {
        "element": "評価勘定",
        "text": "借方：貸倒引当金 1,500円（評価勘定：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：貸倒引当金戻入 1,500円（収益：増加・発生）"
      }
    ],
    "explanation": "必要残高2,000円、現在の超過1,500円を戻入。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q212",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア",
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "対象債権区別",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "期末売掛金160,000円、受取手形40,000円、未収入金20,000円。売掛金と受取手形のみ対象とし2%、引当金残高1,200円。差額補充法。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "受取手形",
      "雑損",
      "償却債権取立益",
      "売掛金",
      "貸倒引当金繰入",
      "貸倒引当金"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金繰入",
          "amount": 2800
        }
      ],
      "credit": [
        {
          "account": "貸倒引当金",
          "amount": 2800
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒引当金繰入 2,800円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：貸倒引当金 2,800円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "指定された対象債権200,000円×2%−1,200＝2,800円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q213",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア",
      "第二20"
    ],
    "sourceType": "original_dot_stage2",
    "title": "償却債権の取立",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "前期に貸倒処理済みの債権22,000円のうち10,000円を普通預金で回収した。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "未収入金",
      "償却債権取立益",
      "普通預金",
      "受取手形",
      "貸倒引当金",
      "雑損"
    ],
    "answer": {
      "debit": [
        {
          "account": "普通預金",
          "amount": 10000
        }
      ],
      "credit": [
        {
          "account": "償却債権取立益",
          "amount": 10000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：普通預金 10,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：償却債権取立益 10,000円（収益：増加・発生）"
      }
    ],
    "explanation": "前期以前の償却債権回収は償却債権取立益。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第二20",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q214",
    "blockId": "K12",
    "syllabusIds": [
      "第二7ア"
    ],
    "sourceType": "original_dot_stage2",
    "title": "引当金なしの前期債権貸倒",
    "category": "貸倒・引当金",
    "difficulty": 2,
    "prompt": "前期発生の売掛金17,000円が全額貸倒れ。貸倒引当金残高はゼロ。",
    "hint": "前期以前の債権か当期発生か。設定では必要引当金残高と既存残高を比較する。",
    "accountChoices": [
      "貸倒引当金繰入",
      "貸倒引当金",
      "雑益",
      "売掛金",
      "普通預金",
      "貸倒損失"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒損失",
          "amount": 17000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 17000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒損失 17,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 17,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "引当金残高がないので全額を貸倒損失にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "scopeId": "第二7ア",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q215",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "当座借越の決算振替",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算で当座預金勘定が貸方残高18,000円となっている。借越契約内の額であるため当座借越に振り替える。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "未払費用",
      "当座借越",
      "当座預金",
      "貸倒損失",
      "雑損",
      "前払家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "当座預金",
          "amount": 18000
        }
      ],
      "credit": [
        {
          "account": "当座借越",
          "amount": 18000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：当座預金 18,000円（資産：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：当座借越 18,000円（負債：増加・発生）"
      }
    ],
    "explanation": "当座預金の貸方残高をゼロにし、負債の当座借越に表示。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q216",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "商品棚卸のまとめ",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "期首繰越商品36,000円、期末棚卸高24,000円。売上原価を仕入勘定で算定するため、期首と期末の2仕訳をまとめるのではなく、期首の振替のみを行う。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "繰越商品",
      "雑損",
      "支払利息",
      "前払費用",
      "前受家賃",
      "仕入"
    ],
    "answer": {
      "debit": [
        {
          "account": "仕入",
          "amount": 36000
        }
      ],
      "credit": [
        {
          "account": "繰越商品",
          "amount": 36000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：仕入 36,000円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：繰越商品 36,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "期首在庫が当期売上原価の構成要素となる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q217",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期末在庫整理",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "期末棚卸高51,000円と判明。三分法、売上原価は仕入勘定で計算し、期末の振替のみ行う。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "雑損",
      "仕入",
      "繰越商品",
      "未収家賃",
      "貯蔵品",
      "未払金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越商品",
          "amount": 51000
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 51000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：繰越商品 51,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 51,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "期末商品を資産へ振り替え、仕入残高を減額。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q218",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "月割の決算償却",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "3月31日決算。当期7月1日に取得し同日使用開始した備品360,000円、残存価額なし、耐用年数6年。定額法・間接法、備品減価償却累計額を使う。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "繰越商品",
      "減価償却費",
      "当座預金",
      "貯蔵品",
      "通信費",
      "備品減価償却累計額"
    ],
    "answer": {
      "debit": [
        {
          "account": "減価償却費",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "備品減価償却累計額",
          "amount": 45000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：減価償却費 45,000円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：備品減価償却累計額 45,000円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "年額60,000円、7月から3月まで9か月で45,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q219",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "引当金の補充",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算で売掛金350,000円と受取手形50,000円を対象に貸倒見積率1.5%で設定する。既存引当金残高4,500円、差額補充法。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "現金",
      "雑益",
      "貸倒引当金",
      "貯蔵品",
      "貸倒引当金繰入",
      "減価償却費"
    ],
    "answer": {
      "debit": [
        {
          "account": "貸倒引当金繰入",
          "amount": 1500
        }
      ],
      "credit": [
        {
          "account": "貸倒引当金",
          "amount": 1500
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：貸倒引当金繰入 1,500円（費用：増加・発生）"
      },
      {
        "element": "評価勘定",
        "text": "貸方：貸倒引当金 1,500円（評価勘定：増加・発生）"
      }
    ],
    "explanation": "必要残高400,000×1.5%=6,000円、既存との差額1,500円を繰入。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q220",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未使用切手の整理",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "購入時に通信費として処理した郵便切手のうち期末未使用分1,600円を貯蔵品に振り替える。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "通信費",
      "支払利息",
      "前払家賃",
      "当座借越",
      "貯蔵品",
      "受取家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "貯蔵品",
          "amount": 1600
        }
      ],
      "credit": [
        {
          "account": "通信費",
          "amount": 1600
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：貯蔵品 1,600円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：通信費 1,600円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "未使用分は翌期以降の資産。通信費を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q221",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未使用収入印紙の整理",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "期中に租税公課として処理した収入印紙の未使用分2,000円がある。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "現金",
      "貸倒引当金繰入",
      "貯蔵品",
      "前受金",
      "租税公課",
      "雑益"
    ],
    "answer": {
      "debit": [
        {
          "account": "貯蔵品",
          "amount": 2000
        }
      ],
      "credit": [
        {
          "account": "租税公課",
          "amount": 2000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：貯蔵品 2,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：租税公課 2,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "使用されていない部分は貯蔵品に振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q222",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "前払家賃の月割",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "3月31日決算。1月1日に6か月分家賃90,000円を全額支払家賃に計上した。翌期分は前払家賃で処理。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "減価償却費",
      "未収家賃",
      "貯蔵品",
      "前払家賃",
      "前払費用",
      "支払家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "前払家賃",
          "amount": 45000
        }
      ],
      "credit": [
        {
          "account": "支払家賃",
          "amount": 45000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：前払家賃 45,000円（資産：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：支払家賃 45,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "90,000÷6×翌期4〜6月の3か月＝45,000円を資産化。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q223",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未払利息の月割",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "3月31日決算。1月1日に元本400,000円、年利率6%で借入。以降3か月の利息未計上・未払い。未払利息で整理。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "未払利息",
      "備品減価償却累計額",
      "支払利息",
      "支払家賃",
      "貸倒損失",
      "減価償却費"
    ],
    "answer": {
      "debit": [
        {
          "account": "支払利息",
          "amount": 6000
        }
      ],
      "credit": [
        {
          "account": "未払利息",
          "amount": 6000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：支払利息 6,000円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：未払利息 6,000円（負債：増加・発生）"
      }
    ],
    "explanation": "400,000×6%×3/12＝6,000円。当期費用に計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q224",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取家賃の繰延べ",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "3月31日決算。2月1日に4か月分家賃80,000円を受領し、全額受取家賃としている。翌期分を前受家賃に振替。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "受取家賃",
      "前払費用",
      "支払利息",
      "支払家賃",
      "前受家賃",
      "雑損"
    ],
    "answer": {
      "debit": [
        {
          "account": "受取家賃",
          "amount": 40000
        }
      ],
      "credit": [
        {
          "account": "前受家賃",
          "amount": 40000
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：受取家賃 40,000円（収益：減少・取消・締切）"
      },
      {
        "element": "負債",
        "text": "貸方：前受家賃 40,000円（負債：増加・発生）"
      }
    ],
    "explanation": "2月・3月だけ当期。4・5月分40,000円は負債へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q225",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未収家賃の計上",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算で当期3月分の受取家賃15,000円が未回収、未計上と判明した。未収家賃を使う。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "通信費",
      "現金",
      "当座借越",
      "未収家賃",
      "受取家賃",
      "前受金"
    ],
    "answer": {
      "debit": [
        {
          "account": "未収家賃",
          "amount": 15000
        }
      ],
      "credit": [
        {
          "account": "受取家賃",
          "amount": 15000
        }
      ]
    },
    "points": [
      {
        "element": "資産",
        "text": "借方：未収家賃 15,000円（資産：増加・発生）"
      },
      {
        "element": "収益",
        "text": "貸方：受取家賃 15,000円（収益：増加・発生）"
      }
    ],
    "explanation": "当期の発生収益なので見越計上。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q226",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首の未払利息再振替",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "新年度開始時、前年度末に計上した未払利息4,000円を再振替する。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "貸倒損失",
      "支払利息",
      "繰越商品",
      "仕入",
      "未払利息",
      "貸倒引当金繰入"
    ],
    "answer": {
      "debit": [
        {
          "account": "未払利息",
          "amount": 4000
        }
      ],
      "credit": [
        {
          "account": "支払利息",
          "amount": 4000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：未払利息 4,000円（負債：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "貸方：支払利息 4,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "前期整理仕訳の逆。次の支払時に費用の二重計上を防ぐ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q227",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "期首の前受家賃再振替",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "新年度開始時、前年度末に前受家賃18,000円とした金額の再振替を行う。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "現金過不足",
      "貸倒引当金繰入",
      "受取家賃",
      "備品減価償却累計額",
      "前受家賃",
      "貯蔵品"
    ],
    "answer": {
      "debit": [
        {
          "account": "前受家賃",
          "amount": 18000
        }
      ],
      "credit": [
        {
          "account": "受取家賃",
          "amount": 18000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：前受家賃 18,000円（負債：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "貸方：受取家賃 18,000円（収益：増加・発生）"
      }
    ],
    "explanation": "前期整理仕訳の逆、当期収益へ戻す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q228",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仮受金の修正",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算時に仮受金9,000円について調べたところ、既存売掛金の回収分であることが判明した。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "未払利息",
      "当座預金",
      "売掛金",
      "仕入",
      "仮受金",
      "減価償却費"
    ],
    "answer": {
      "debit": [
        {
          "account": "仮受金",
          "amount": 9000
        }
      ],
      "credit": [
        {
          "account": "売掛金",
          "amount": 9000
        }
      ]
    },
    "points": [
      {
        "element": "負債",
        "text": "借方：仮受金 9,000円（負債：減少・取消・締切）"
      },
      {
        "element": "資産",
        "text": "貸方：売掛金 9,000円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "原因が確定した仮受金を消去し、売掛金も減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q229",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "未処理取引の整理",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算時、当月の水道料金3,200円が普通預金から引き落とされたが未記帳と判明した。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "前払家賃",
      "普通預金",
      "雑益",
      "水道光熱費",
      "前払費用",
      "現金"
    ],
    "answer": {
      "debit": [
        {
          "account": "水道光熱費",
          "amount": 3200
        }
      ],
      "credit": [
        {
          "account": "普通預金",
          "amount": 3200
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：水道光熱費 3,200円（費用：増加・発生）"
      },
      {
        "element": "資産",
        "text": "貸方：普通預金 3,200円（資産：減少・取消・締切）"
      }
    ],
    "explanation": "記帳漏れを取引時と同じ仕訳で補う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q230",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "誤記帳の訂正",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "当月分の通信費7,000円を現金で支払った際、誤って借方水道光熱費7,000円、貸方現金7,000円と記帳した。決算で訂正する。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "前払費用",
      "通信費",
      "水道光熱費",
      "未収家賃",
      "貸倒損失",
      "繰越商品"
    ],
    "answer": {
      "debit": [
        {
          "account": "通信費",
          "amount": 7000
        }
      ],
      "credit": [
        {
          "account": "水道光熱費",
          "amount": 7000
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：通信費 7,000円（費用：増加・発生）"
      },
      {
        "element": "費用",
        "text": "貸方：水道光熱費 7,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "現金仕訳は正しい。借方費用科目のみ振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q231",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "現金過不足の決算処理",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "決算時、現金過不足勘定に貸方残高900円があり調査しても原因不明だった。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "雑益",
      "貸倒引当金",
      "未払費用",
      "仕入",
      "未払利息",
      "現金過不足"
    ],
    "answer": {
      "debit": [
        {
          "account": "現金過不足",
          "amount": 900
        }
      ],
      "credit": [
        {
          "account": "雑益",
          "amount": 900
        }
      ]
    },
    "points": [
      {
        "element": "仮勘定",
        "text": "借方：現金過不足 900円（仮勘定：勘定残高の調整）"
      },
      {
        "element": "収益",
        "text": "貸方：雑益 900円（収益：増加・発生）"
      }
    ],
    "explanation": "貸方残高を借方で消し、原因不明超過を雑益に。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q232",
    "blockId": "K14",
    "syllabusIds": [
      "第三3"
    ],
    "sourceType": "original_dot_stage2",
    "title": "月次決算の費用見越し",
    "category": "決算整理・経過勘定",
    "difficulty": 3,
    "prompt": "4月末の月次決算。4月分の電気代5,600円が発生しているが請求は翌月、未計上である。未払費用を使用して4月分を見越計上する。",
    "hint": "決算整理の目的は期間対応・実際残高・適切な表示。整理後にどの科目にいくら残るか考える。",
    "accountChoices": [
      "受取利息",
      "未払費用",
      "貸倒引当金繰入",
      "当座預金",
      "水道光熱費",
      "現金過不足"
    ],
    "answer": {
      "debit": [
        {
          "account": "水道光熱費",
          "amount": 5600
        }
      ],
      "credit": [
        {
          "account": "未払費用",
          "amount": 5600
        }
      ]
    },
    "points": [
      {
        "element": "費用",
        "text": "借方：水道光熱費 5,600円（費用：増加・発生）"
      },
      {
        "element": "負債",
        "text": "貸方：未払費用 5,600円（負債：増加・発生）"
      }
    ],
    "explanation": "月次にも期間対応を適用し、使用月の費用と負債を認識する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三3",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q233",
    "blockId": "K16",
    "syllabusIds": [
      "第三5"
    ],
    "sourceType": "original_dot_stage2",
    "title": "受取利息の損益振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算整理後、受取利息勘定の貸方残高6,400円を損益勘定へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "繰越利益剰余金",
      "利益準備金",
      "給料",
      "受取利息",
      "損益",
      "支払家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "受取利息",
          "amount": 6400
        }
      ],
      "credit": [
        {
          "account": "損益",
          "amount": 6400
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：受取利息 6,400円（収益：減少・取消・締切）"
      },
      {
        "element": "決算勘定",
        "text": "貸方：損益 6,400円（決算勘定：勘定残高の調整）"
      }
    ],
    "explanation": "収益勘定を借方でゼロにし損益勘定の貸方に集計。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三5",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q234",
    "blockId": "K16",
    "syllabusIds": [
      "第三5"
    ],
    "sourceType": "original_dot_stage2",
    "title": "複数収益の振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算整理後、売上貸方残高380,000円、受取手数料貸方残高20,000円をまとめて損益勘定へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "売上",
      "給料",
      "貸倒損失",
      "利益準備金",
      "損益",
      "受取手数料"
    ],
    "answer": {
      "debit": [
        {
          "account": "売上",
          "amount": 380000
        },
        {
          "account": "受取手数料",
          "amount": 20000
        }
      ],
      "credit": [
        {
          "account": "損益",
          "amount": 400000
        }
      ]
    },
    "points": [
      {
        "element": "収益",
        "text": "借方：売上 380,000円（収益：減少・取消・締切）"
      },
      {
        "element": "収益",
        "text": "借方：受取手数料 20,000円（収益：減少・取消・締切）"
      },
      {
        "element": "決算勘定",
        "text": "貸方：損益 400,000円（決算勘定：勘定残高の調整）"
      }
    ],
    "explanation": "収益勘定を消去し合計400,000円を損益貸方へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三5",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q235",
    "blockId": "K16",
    "syllabusIds": [
      "第三5"
    ],
    "sourceType": "original_dot_stage2",
    "title": "費用の振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算整理後、支払家賃勘定の借方残高120,000円を損益勘定へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "資本金",
      "貸倒損失",
      "利益準備金",
      "支払家賃",
      "売上",
      "損益"
    ],
    "answer": {
      "debit": [
        {
          "account": "損益",
          "amount": 120000
        }
      ],
      "credit": [
        {
          "account": "支払家賃",
          "amount": 120000
        }
      ]
    },
    "points": [
      {
        "element": "決算勘定",
        "text": "借方：損益 120,000円（決算勘定：勘定残高の調整）"
      },
      {
        "element": "費用",
        "text": "貸方：支払家賃 120,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "費用勘定は貸方で閉じ、損益借方へ集める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三5",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q236",
    "blockId": "K16",
    "syllabusIds": [
      "第三5"
    ],
    "sourceType": "original_dot_stage2",
    "title": "複数費用の振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算整理後、給料の借方残高100,000円と法定福利費の借方残高15,000円を損益勘定へまとめて振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "損益",
      "仕入",
      "利益準備金",
      "給料",
      "法定福利費",
      "受取家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "損益",
          "amount": 115000
        }
      ],
      "credit": [
        {
          "account": "給料",
          "amount": 100000
        },
        {
          "account": "法定福利費",
          "amount": 15000
        }
      ]
    },
    "points": [
      {
        "element": "決算勘定",
        "text": "借方：損益 115,000円（決算勘定：勘定残高の調整）"
      },
      {
        "element": "費用",
        "text": "貸方：給料 100,000円（費用：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "貸方：法定福利費 15,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "費用勘定を貸方で締切、損益借方に115,000円。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三5",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q237",
    "blockId": "K16",
    "syllabusIds": [
      "第三5"
    ],
    "sourceType": "original_dot_stage2",
    "title": "仕入と減価償却費の振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算整理後の仕入勘定借方残高250,000円、減価償却費借方残高18,000円を損益勘定へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "減価償却費",
      "資本金",
      "仕入",
      "損益",
      "受取家賃",
      "支払家賃"
    ],
    "answer": {
      "debit": [
        {
          "account": "損益",
          "amount": 268000
        }
      ],
      "credit": [
        {
          "account": "仕入",
          "amount": 250000
        },
        {
          "account": "減価償却費",
          "amount": 18000
        }
      ]
    },
    "points": [
      {
        "element": "決算勘定",
        "text": "借方：損益 268,000円（決算勘定：勘定残高の調整）"
      },
      {
        "element": "費用",
        "text": "貸方：仕入 250,000円（費用：減少・取消・締切）"
      },
      {
        "element": "費用",
        "text": "貸方：減価償却費 18,000円（費用：減少・取消・締切）"
      }
    ],
    "explanation": "原価・償却費の合計268,000円を損益借方へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三5",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q238",
    "blockId": "K16",
    "syllabusIds": [
      "第三6"
    ],
    "sourceType": "original_dot_stage2",
    "title": "純損失の振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "収益費用の振替後、損益勘定に借方残高48,000円が生じた。繰越利益剰余金へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "損益",
      "資本金",
      "売上",
      "支払家賃",
      "給料",
      "繰越利益剰余金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越利益剰余金",
          "amount": 48000
        }
      ],
      "credit": [
        {
          "account": "損益",
          "amount": 48000
        }
      ]
    },
    "points": [
      {
        "element": "純資産",
        "text": "借方：繰越利益剰余金 48,000円（純資産：減少・取消・締切）"
      },
      {
        "element": "決算勘定",
        "text": "貸方：損益 48,000円（決算勘定：勘定残高の調整）"
      }
    ],
    "explanation": "純損失は繰越利益剰余金の減少。損益借方残高を貸方で消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三6",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q239",
    "blockId": "K16",
    "syllabusIds": [
      "第三6"
    ],
    "sourceType": "original_dot_stage2",
    "title": "利益額からの振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "決算で損益勘定の借方合計320,000円、貸方合計390,000円となった。純損益を繰越利益剰余金へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "利益準備金",
      "繰越利益剰余金",
      "仕入",
      "支払家賃",
      "売上",
      "損益"
    ],
    "answer": {
      "debit": [
        {
          "account": "損益",
          "amount": 70000
        }
      ],
      "credit": [
        {
          "account": "繰越利益剰余金",
          "amount": 70000
        }
      ]
    },
    "points": [
      {
        "element": "決算勘定",
        "text": "借方：損益 70,000円（決算勘定：勘定残高の調整）"
      },
      {
        "element": "純資産",
        "text": "貸方：繰越利益剰余金 70,000円（純資産：増加・発生）"
      }
    ],
    "explanation": "390,000−320,000＝70,000円の純利益。損益貸方残高を借方で閉じる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三6",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  },
  {
    "id": "q240",
    "blockId": "K16",
    "syllabusIds": [
      "第三6"
    ],
    "sourceType": "original_dot_stage2",
    "title": "損失額からの振替",
    "category": "決算振替・帳簿締切",
    "difficulty": 3,
    "prompt": "損益勘定に収益240,000円と費用270,000円が集計された。当期の純損益を繰越利益剰余金へ振り替える。",
    "hint": "収益と費用は損益へ締切。純損益は損益残高の向きから、振替方向を判断。",
    "accountChoices": [
      "支払家賃",
      "仕入",
      "貸倒損失",
      "受取家賃",
      "損益",
      "繰越利益剰余金"
    ],
    "answer": {
      "debit": [
        {
          "account": "繰越利益剰余金",
          "amount": 30000
        }
      ],
      "credit": [
        {
          "account": "損益",
          "amount": 30000
        }
      ]
    },
    "points": [
      {
        "element": "純資産",
        "text": "借方：繰越利益剰余金 30,000円（純資産：減少・取消・締切）"
      },
      {
        "element": "決算勘定",
        "text": "貸方：損益 30,000円（決算勘定：勘定残高の調整）"
      }
    ],
    "explanation": "費用が収益を30,000円上回るので純損失。繰越利益剰余金を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "scopeId": "第三6",
        "description": "2026年度適用の公式出題区分（問題文・正解は自作）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "description": "標準・許容勘定科目表（問題文の指定を優先）"
      }
    ]
  }
];
  app.questions = (app.questions || []).concat(added);
  app.stage2JournalCount = added.length;
})(window);
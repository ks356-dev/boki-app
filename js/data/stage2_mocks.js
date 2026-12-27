/**
 * Stage 2 未見模擬試験データ（Dot制作 5回：mock-01〜mock-05）
 * ※ 模試内の q1(15問×5=75問)・q2(2問×5=10問)・q3(1問×5=5問)は独立バンクであり、
 *    通常練習プール（questions / q2 / q3）には一切混入させません。
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  app.mocks = [
  {
    "id": "mock-01",
    "title": "第1回 完全新作模擬試験",
    "schemaVersion": "1.0",
    "examScope": "2026年度適用・2022年度版（2027年1月試験）",
    "durationMinutes": 60,
    "sectionWeights": {
      "q1": 45,
      "q2": 20,
      "q3": 35
    },
    "q1Ids": [
      "mock-01-q1-01",
      "mock-01-q1-02",
      "mock-01-q1-03",
      "mock-01-q1-04",
      "mock-01-q1-05",
      "mock-01-q1-06",
      "mock-01-q1-07",
      "mock-01-q1-08",
      "mock-01-q1-09",
      "mock-01-q1-10",
      "mock-01-q1-11",
      "mock-01-q1-12",
      "mock-01-q1-13",
      "mock-01-q1-14",
      "mock-01-q1-15"
    ],
    "q2Ids": [
      "mock-01-q2-01",
      "mock-01-q2-02"
    ],
    "q3Ids": [
      "mock-01-q3-01"
    ],
    "q1": [
      {
        "id": "mock-01-q1-01",
        "blockId": "K09",
        "syllabusIds": [
          "第二21イ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "法人税等の確定",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期末に当期の法人税等29,000円が確定した。中間納付額10,000円は仮払法人税等に計上してある。",
        "accountChoices": [
          "現金",
          "当座預金",
          "未払法人税等",
          "売掛金",
          "法人税等",
          "仮払法人税等",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "法人税等",
              "amount": 29000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 10000
            },
            {
              "account": "未払法人税等",
              "amount": 19000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期税額全体を費用、仮払を取り崩し残り19,000円を負債。"
          }
        ],
        "explanation": "当期税額全体を費用、仮払を取り崩し残り19,000円を負債。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-02",
        "blockId": "K04",
        "syllabusIds": [
          "第二6ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "カード販売",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品92,000円をカードで販売した。信販手数料2%を販売時に費用として計上し差し引く。税は考慮しない。",
        "accountChoices": [
          "普通預金",
          "クレジット売掛金",
          "当座預金",
          "売上",
          "売掛金",
          "支払手数料",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "クレジット売掛金",
              "amount": 90160
            },
            {
              "account": "支払手数料",
              "amount": 1840
            }
          ],
          "credit": [
            {
              "account": "売上",
              "amount": 92000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "手数料=92,000×2%=1,840円、差引債権=90,160円。"
          }
        ],
        "explanation": "手数料=92,000×2%=1,840円、差引債権=90,160円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-03",
        "blockId": "K08",
        "syllabusIds": [
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "給与支給",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "給料総額210,000円から所得税5,200円と本人負担の社会保険料19,800円を控除し、普通預金から支給。預り金は所得税預り金・社会保険料預り金を用いる。",
        "accountChoices": [
          "当座預金",
          "普通預金",
          "給料",
          "現金",
          "社会保険料預り金",
          "所得税預り金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "給料",
              "amount": 210000
            }
          ],
          "credit": [
            {
              "account": "所得税預り金",
              "amount": 5200
            },
            {
              "account": "社会保険料預り金",
              "amount": 19800
            },
            {
              "account": "普通預金",
              "amount": 185000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "給与総額を費用、手取りは185,000円、天引分を負債。"
          }
        ],
        "explanation": "給与総額を費用、手取りは185,000円、天引分を負債。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-04",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "消費税を伴う仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品本体46,000円と消費税10%を合わせ、掛けで仕入れた。税抜方式。",
        "accountChoices": [
          "買掛金",
          "当座預金",
          "現金",
          "仕入",
          "仮払消費税",
          "売掛金",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 46000
            },
            {
              "account": "仮払消費税",
              "amount": 4600
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 50600
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "税額4,600円を仮払消費税。買掛金は税込。"
          }
        ],
        "explanation": "税額4,600円を仮払消費税。買掛金は税込。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-05",
        "blockId": "K04",
        "syllabusIds": [
          "第二9ア",
          "第二3ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "商品仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品を41,200円で掛仕入し、当店負担の引取運賃1,400円を現金で支払った（三分法）。",
        "accountChoices": [
          "買掛金",
          "仕入",
          "当座預金",
          "現金",
          "売上",
          "普通預金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 42600
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 41200
            },
            {
              "account": "現金",
              "amount": 1400
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "引取運賃は当店負担の取得付随費用。仕入=41,200+1,400=42,600円。"
          }
        ],
        "explanation": "引取運賃は当店負担の取得付随費用。仕入=41,200+1,400=42,600円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-06",
        "blockId": "K10",
        "syllabusIds": [
          "第四1イ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "増資",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "株式会社が増資を行い、株式発行に伴う払込額220,000円を普通預金に受け入れ、全額を資本金とした。",
        "accountChoices": [
          "買掛金",
          "普通預金",
          "売掛金",
          "資本金",
          "当座預金",
          "仕入",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 220000
            }
          ],
          "credit": [
            {
              "account": "資本金",
              "amount": 220000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "株式払込みは売上でなく出資。"
          }
        ],
        "explanation": "株式払込みは売上でなく出資。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第四1イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-07",
        "blockId": "K12",
        "syllabusIds": [
          "第二7ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "貸倒発生",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "前期発生の売掛金36,000円が全額貸し倒れた。貸倒引当金の残額20,000円がある。",
        "accountChoices": [
          "貸倒引当金",
          "当座預金",
          "売掛金",
          "買掛金",
          "普通預金",
          "貸倒損失",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "貸倒引当金",
              "amount": 20000
            },
            {
              "account": "貸倒損失",
              "amount": 16000
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 36000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "前期の債権なので引当金から先に補い、不足分を当期費用。"
          }
        ],
        "explanation": "前期の債権なので引当金から先に補い、不足分を当期費用。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-08",
        "blockId": "K07",
        "syllabusIds": [
          "第二12イ",
          "第二12オ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品売却",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期首に備品（取得原価180,000円、売却時点の減価償却累計額72,000円）を102,000円で売却し普通預金に受け取った。間接法で減価償却累計額勘定を用いる。",
        "accountChoices": [
          "売掛金",
          "備品",
          "当座預金",
          "減価償却累計額",
          "普通預金",
          "現金",
          "固定資産売却損"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 102000
            },
            {
              "account": "減価償却累計額",
              "amount": 72000
            },
            {
              "account": "固定資産売却損",
              "amount": 6000
            }
          ],
          "credit": [
            {
              "account": "備品",
              "amount": 180000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "帳簿価額=180,000−72,000=108,000円。売却額との差額6,000円は売却損。"
          }
        ],
        "explanation": "帳簿価額=180,000−72,000=108,000円。売却額との差額6,000円は売却損。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-09",
        "blockId": "K07",
        "syllabusIds": [
          "第二12ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品取得",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "事務用備品を本体80,000円で購入し代金は翌月支払う。設置費6,000円を現金で支払った。税は考慮しない。",
        "accountChoices": [
          "未払金",
          "当座預金",
          "買掛金",
          "普通預金",
          "現金",
          "売掛金",
          "備品"
        ],
        "answer": {
          "debit": [
            {
              "account": "備品",
              "amount": 86000
            }
          ],
          "credit": [
            {
              "account": "未払金",
              "amount": 80000
            },
            {
              "account": "現金",
              "amount": 6000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。"
          }
        ],
        "explanation": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-10",
        "blockId": "K03",
        "syllabusIds": [
          "第二1ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "現金実査",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "現金の帳簿残高は55,700円、実際有高は51,000円であった。差額の原因は未判明。",
        "accountChoices": [
          "現金",
          "普通預金",
          "買掛金",
          "仕入",
          "当座預金",
          "現金過不足",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "現金過不足",
              "amount": 4700
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 4700
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "現金が4,700円不足。現金を減額して実際有高に合わせ、原因不明分を現金過不足に計上。"
          }
        ],
        "explanation": "現金が4,700円不足。現金を減額して実際有高に合わせ、原因不明分を現金過不足に計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-11",
        "blockId": "K02",
        "syllabusIds": [
          "第一5ア",
          "第二9ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "架空振込控の読み取り",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "下記の架空の振込控により買掛金の支払を仕訳する。振込先：鈴峰商事／摘要：商品代金／振込金額：32,000円／当店負担振込手数料：640円／合計口座引落：32,640円／口座：普通預金。",
        "accountChoices": [
          "売掛金",
          "買掛金",
          "仕入",
          "普通預金",
          "支払手数料",
          "現金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 32000
            },
            {
              "account": "支払手数料",
              "amount": 640
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 32640
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。"
          }
        ],
        "explanation": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-12",
        "blockId": "K05",
        "syllabusIds": [
          "第二4カ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "出張精算",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "出張時に渡した概算額18,000円を仮払金としていた。帰社後実費14,500円が全額旅費交通費と確認され残金を現金で受け取った。",
        "accountChoices": [
          "売掛金",
          "旅費交通費",
          "普通預金",
          "仮払金",
          "買掛金",
          "当座預金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "旅費交通費",
              "amount": 14500
            },
            {
              "account": "現金",
              "amount": 3500
            }
          ],
          "credit": [
            {
              "account": "仮払金",
              "amount": 18000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "仮払金を全額消滅し実費と返還現金に振り替える。"
          }
        ],
        "explanation": "仮払金を全額消滅し実費と返還現金に振り替える。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4カ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-13",
        "blockId": "K14",
        "syllabusIds": [
          "第三3"
        ],
        "sourceType": "original_stage2_mock",
        "title": "前払費用",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "当期費用として支払家賃に計上した金額のうち、翌期分12,000円が含まれていた。決算整理する（前払家賃勘定を用いる）。",
        "accountChoices": [
          "支払家賃",
          "現金",
          "当座預金",
          "普通預金",
          "売掛金",
          "前払家賃",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "前払家賃",
              "amount": 12000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 12000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期費用から翌期分を減らし資産計上。"
          }
        ],
        "explanation": "当期費用から翌期分を減らし資産計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-14",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "貸付金の回収",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "貸付金180,000円を貸付期間2か月、年利4%（月割）で貸し付けていた。本日、元金と全期間の利息が普通預金に入金された。利息は未計上。",
        "accountChoices": [
          "当座預金",
          "普通預金",
          "受取利息",
          "貸付金",
          "買掛金",
          "売掛金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 181200
            }
          ],
          "credit": [
            {
              "account": "貸付金",
              "amount": 180000
            },
            {
              "account": "受取利息",
              "amount": 1200
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "利息=180,000×4%×2/12=1,200円。貸付金消滅と受取利息計上。"
          }
        ],
        "explanation": "利息=180,000×4%×2/12=1,200円。貸付金消滅と受取利息計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-01-q1-15",
        "blockId": "K06",
        "syllabusIds": [
          "第二5ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "手形受入",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "売掛金73,500円の決済として取引先振出の約束手形を受け取った。",
        "accountChoices": [
          "当座預金",
          "現金",
          "売掛金",
          "普通預金",
          "仕入",
          "買掛金",
          "受取手形"
        ],
        "answer": {
          "debit": [
            {
              "account": "受取手形",
              "amount": 73500
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 73500
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "売掛債権が受取手形に変わる。"
          }
        ],
        "explanation": "売掛債権が受取手形に変わる。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      }
    ],
    "q2": [
      {
        "id": "mock-01-q2-01",
        "kind": "ledger",
        "blockIds": [
          "K04",
          "K13"
        ],
        "syllabusIds": [
          "第二3イ",
          "第三1"
        ],
        "title": "売掛金元帳の残高",
        "scenario": "4月1日の売掛金残高は55,000円。4/5に掛売上28,100円、4/20に回収12,900円、4/26に売上返品6,300円。取引後残高を入力。",
        "tables": [
          {
            "id": "ar",
            "title": "売掛金元帳",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "4/5 掛売上後残高",
                "values": {
                  "amt": {
                    "cellId": "mock-01-q2-01-ar-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "4/20 回収後残高",
                "values": {
                  "amt": {
                    "cellId": "mock-01-q2-01-ar-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "4/26 返品後残高",
                "values": {
                  "amt": {
                    "cellId": "mock-01-q2-01-ar-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "4月の借方取引合計",
                "values": {
                  "amt": {
                    "cellId": "mock-01-q2-01-ar-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "4月の貸方取引合計",
                "values": {
                  "amt": {
                    "cellId": "mock-01-q2-01-ar-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-01-q2-01-ar-r1-amt",
            "tableId": "ar",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-01-q2-01-ar-r2-amt",
            "tableId": "ar",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-01-q2-01-ar-r3-amt",
            "tableId": "ar",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-01-q2-01-ar-r4-amt",
            "tableId": "ar",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-01-q2-01-ar-r5-amt",
            "tableId": "ar",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-01-q2-01-ar-r1-amt": 83100,
          "mock-01-q2-01-ar-r2-amt": 70200,
          "mock-01-q2-01-ar-r3-amt": 63900,
          "mock-01-q2-01-ar-r4-amt": 28100,
          "mock-01-q2-01-ar-r5-amt": 19200
        },
        "explanation": {
          "mock-01-q2-01-ar-r1-amt": "前残55,000+掛売上28,100",
          "mock-01-q2-01-ar-r2-amt": "直前残高−回収額",
          "mock-01-q2-01-ar-r3-amt": "直前残高−返品額",
          "mock-01-q2-01-ar-r4-amt": "掛売上のみ",
          "mock-01-q2-01-ar-r5-amt": "回収と返品の合計"
        },
        "scoreByCell": {
          "mock-01-q2-01-ar-r1-amt": 2,
          "mock-01-q2-01-ar-r2-amt": 2,
          "mock-01-q2-01-ar-r3-amt": 2,
          "mock-01-q2-01-ar-r4-amt": 2,
          "mock-01-q2-01-ar-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三1",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      },
      {
        "id": "mock-01-q2-02",
        "kind": "book_choice",
        "blockIds": [
          "K02"
        ],
        "syllabusIds": [
          "第一4イ"
        ],
        "title": "補助簿選択",
        "scenario": "各行の指定された情報を管理する最も直接の補助簿を入力。選択肢：仕入帳、売上帳、売掛金元帳、買掛金元帳、固定資産台帳、受取手形記入帳、支払手形記入帳。商品仕入は明細、回収・支払は相手先別残高、備品は個別資産管理、手形は期日管理とする。",
        "tables": [
          {
            "id": "books",
            "title": "補助簿",
            "columns": [
              {
                "id": "name",
                "label": "帳簿名"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "商品を掛けで仕入",
                "values": {
                  "name": {
                    "cellId": "mock-01-q2-02-books-r1-name"
                  }
                }
              },
              {
                "id": "r2",
                "label": "得意先から売掛金回収",
                "values": {
                  "name": {
                    "cellId": "mock-01-q2-02-books-r2-name"
                  }
                }
              },
              {
                "id": "r3",
                "label": "備品を取得",
                "values": {
                  "name": {
                    "cellId": "mock-01-q2-02-books-r3-name"
                  }
                }
              },
              {
                "id": "r4",
                "label": "仕入先への買掛金支払",
                "values": {
                  "name": {
                    "cellId": "mock-01-q2-02-books-r4-name"
                  }
                }
              },
              {
                "id": "r5",
                "label": "手形を受け取る",
                "values": {
                  "name": {
                    "cellId": "mock-01-q2-02-books-r5-name"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-01-q2-02-books-r1-name",
            "tableId": "books",
            "rowId": "r1",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-01-q2-02-books-r2-name",
            "tableId": "books",
            "rowId": "r2",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-01-q2-02-books-r3-name",
            "tableId": "books",
            "rowId": "r3",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-01-q2-02-books-r4-name",
            "tableId": "books",
            "rowId": "r4",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-01-q2-02-books-r5-name",
            "tableId": "books",
            "rowId": "r5",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          }
        ],
        "answerKey": {
          "mock-01-q2-02-books-r1-name": "仕入帳",
          "mock-01-q2-02-books-r2-name": "売掛金元帳",
          "mock-01-q2-02-books-r3-name": "固定資産台帳",
          "mock-01-q2-02-books-r4-name": "買掛金元帳",
          "mock-01-q2-02-books-r5-name": "受取手形記入帳"
        },
        "explanation": {
          "mock-01-q2-02-books-r1-name": "商品仕入の明細を記録",
          "mock-01-q2-02-books-r2-name": "得意先別の債権残高",
          "mock-01-q2-02-books-r3-name": "資産別の取得・償却履歴",
          "mock-01-q2-02-books-r4-name": "仕入先別の債務残高",
          "mock-01-q2-02-books-r5-name": "手形の期日・相手先"
        },
        "scoreByCell": {
          "mock-01-q2-02-books-r1-name": 2,
          "mock-01-q2-02-books-r2-name": 2,
          "mock-01-q2-02-books-r3-name": 2,
          "mock-01-q2-02-books-r4-name": 2,
          "mock-01-q2-02-books-r5-name": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一4イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      }
    ],
    "q3": {
      "id": "mock-01-q3-01",
      "kind": "adjusted_trial_balance",
      "blockIds": [
        "K07",
        "K09",
        "K11",
        "K12",
        "K13",
        "K14",
        "K15"
      ],
      "syllabusIds": [
        "第二12オ",
        "第二21イ",
        "第二21ウ",
        "第二9ア",
        "第二7ア",
        "第三1",
        "第三2",
        "第三3",
        "第三4",
        "第三9"
      ],
      "title": "決算整理後残高試算表",
      "scenario": "株式会社青葉企画（架空）、3月31日決算、会計期間4月1日～3月31日。各表で金額は円、記入なしは0。以下の整理前試算表と決算整理事項を用いて指定の表の空欄を埋める。整理事項以外に修正はない。\n①期末商品棚卸高 98,000円。三分法、仕入勘定で売上原価を算定。\n②売掛金期末残高の3%を貸倒引当金として差額補充法で計上。\n③備品はすべて期首から保有。耐用年数6年、残存価額0、定額法・間接法。\n④支払家賃のうち翌期分12,000円を前払家賃へ。\n⑤受取家賃のうち翌期分6,000円を前受家賃へ。\n⑥消耗品費のうち未使用分5,000円を貯蔵品へ。\n⑦借入金利息の当期未払・未計上分3,000円を未払利息へ。\n⑧消費税を税抜方式で精算。仮払・仮受額はTB記載。\n⑨当期法人税等の確定額44,000円。中間納付額は仮払法人税等に含まれる。",
      "tables": [
        {
          "id": "before",
          "title": "決算整理前残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "a00",
              "label": "現金",
              "values": {
                "debit": 135000,
                "credit": 0
              }
            },
            {
              "id": "a01",
              "label": "普通預金",
              "values": {
                "debit": 540000,
                "credit": 0
              }
            },
            {
              "id": "a02",
              "label": "売掛金",
              "values": {
                "debit": 200000,
                "credit": 0
              }
            },
            {
              "id": "a03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": 5000
              }
            },
            {
              "id": "a04",
              "label": "繰越商品",
              "values": {
                "debit": 76000,
                "credit": 0
              }
            },
            {
              "id": "a05",
              "label": "備品",
              "values": {
                "debit": 480000,
                "credit": 0
              }
            },
            {
              "id": "a06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": 80000
              }
            },
            {
              "id": "a07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": 189000
              }
            },
            {
              "id": "a08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": 210000
              }
            },
            {
              "id": "a09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": 519000
              }
            },
            {
              "id": "a10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": 56000
              }
            },
            {
              "id": "a11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": 1500000
              }
            },
            {
              "id": "a12",
              "label": "仕入",
              "values": {
                "debit": 780000,
                "credit": 0
              }
            },
            {
              "id": "a13",
              "label": "給料",
              "values": {
                "debit": 240000,
                "credit": 0
              }
            },
            {
              "id": "a14",
              "label": "支払家賃",
              "values": {
                "debit": 144000,
                "credit": 0
              }
            },
            {
              "id": "a15",
              "label": "通信費",
              "values": {
                "debit": 48000,
                "credit": 0
              }
            },
            {
              "id": "a16",
              "label": "消耗品費",
              "values": {
                "debit": 22000,
                "credit": 0
              }
            },
            {
              "id": "a17",
              "label": "支払利息",
              "values": {
                "debit": 12000,
                "credit": 0
              }
            },
            {
              "id": "a18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": 72000
              }
            },
            {
              "id": "a19",
              "label": "仮払消費税",
              "values": {
                "debit": 66000,
                "credit": 0
              }
            },
            {
              "id": "a20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 128000
              }
            },
            {
              "id": "a21",
              "label": "仮払法人税等",
              "values": {
                "debit": 16000,
                "credit": 0
              }
            },
            {
              "id": "total",
              "label": "合計",
              "values": {
                "debit": 2759000,
                "credit": 2759000
              }
            }
          ]
        },
        {
          "id": "after",
          "title": "決算整理後残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "現金",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r00-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r01",
              "label": "普通預金",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r01-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r02",
              "label": "売掛金",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r02-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r03-credit"
                }
              }
            },
            {
              "id": "r04",
              "label": "繰越商品",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r04-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r05",
              "label": "備品",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r05-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r06-credit"
                }
              }
            },
            {
              "id": "r07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r07-credit"
                }
              }
            },
            {
              "id": "r08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r08-credit"
                }
              }
            },
            {
              "id": "r09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r09-credit"
                }
              }
            },
            {
              "id": "r10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r10-credit"
                }
              }
            },
            {
              "id": "r11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r11-credit"
                }
              }
            },
            {
              "id": "r12",
              "label": "仕入",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r12-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r13",
              "label": "給料",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r13-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r14",
              "label": "支払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r14-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r15",
              "label": "通信費",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r15-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r16",
              "label": "消耗品費",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r16-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r17",
              "label": "支払利息",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r17-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r18-credit"
                }
              }
            },
            {
              "id": "r19",
              "label": "仮払消費税",
              "values": {
                "debit": 0,
                "credit": 0
              }
            },
            {
              "id": "r20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 0
              }
            },
            {
              "id": "r21",
              "label": "仮払法人税等",
              "values": {
                "debit": 0,
                "credit": 0
              }
            },
            {
              "id": "r22",
              "label": "貸倒引当金繰入",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r22-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r23",
              "label": "減価償却費",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r23-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r24",
              "label": "前払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r24-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r25",
              "label": "前受家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r25-credit"
                }
              }
            },
            {
              "id": "r26",
              "label": "貯蔵品",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r26-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r27",
              "label": "未払利息",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r27-credit"
                }
              }
            },
            {
              "id": "r28",
              "label": "未払消費税",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r28-credit"
                }
              }
            },
            {
              "id": "r29",
              "label": "法人税等",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-r29-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r30",
              "label": "未払法人税等",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-01-q3-01-after-r30-credit"
                }
              }
            },
            {
              "id": "total",
              "label": "合計（借貸一致）",
              "values": {
                "debit": {
                  "cellId": "mock-01-q3-01-after-total-debit"
                },
                "credit": "提出後表示"
              }
            }
          ]
        }
      ],
      "cells": [
        {
          "id": "mock-01-q3-01-after-r00-debit",
          "tableId": "after",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r01-debit",
          "tableId": "after",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r02-debit",
          "tableId": "after",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r03-credit",
          "tableId": "after",
          "rowId": "r03",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r04-debit",
          "tableId": "after",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r05-debit",
          "tableId": "after",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r06-credit",
          "tableId": "after",
          "rowId": "r06",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r07-credit",
          "tableId": "after",
          "rowId": "r07",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r08-credit",
          "tableId": "after",
          "rowId": "r08",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r09-credit",
          "tableId": "after",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r10-credit",
          "tableId": "after",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r11-credit",
          "tableId": "after",
          "rowId": "r11",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r12-debit",
          "tableId": "after",
          "rowId": "r12",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r13-debit",
          "tableId": "after",
          "rowId": "r13",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r14-debit",
          "tableId": "after",
          "rowId": "r14",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r15-debit",
          "tableId": "after",
          "rowId": "r15",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r16-debit",
          "tableId": "after",
          "rowId": "r16",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r17-debit",
          "tableId": "after",
          "rowId": "r17",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r18-credit",
          "tableId": "after",
          "rowId": "r18",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r22-debit",
          "tableId": "after",
          "rowId": "r22",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r23-debit",
          "tableId": "after",
          "rowId": "r23",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r24-debit",
          "tableId": "after",
          "rowId": "r24",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r25-credit",
          "tableId": "after",
          "rowId": "r25",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r26-debit",
          "tableId": "after",
          "rowId": "r26",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r27-credit",
          "tableId": "after",
          "rowId": "r27",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r28-credit",
          "tableId": "after",
          "rowId": "r28",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r29-debit",
          "tableId": "after",
          "rowId": "r29",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-r30-credit",
          "tableId": "after",
          "rowId": "r30",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-01-q3-01-after-total-debit",
          "tableId": "after",
          "rowId": "total",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        }
      ],
      "answerKey": {
        "mock-01-q3-01-after-r00-debit": 135000,
        "mock-01-q3-01-after-r01-debit": 540000,
        "mock-01-q3-01-after-r02-debit": 200000,
        "mock-01-q3-01-after-r03-credit": 6000,
        "mock-01-q3-01-after-r04-debit": 98000,
        "mock-01-q3-01-after-r05-debit": 480000,
        "mock-01-q3-01-after-r06-credit": 160000,
        "mock-01-q3-01-after-r07-credit": 189000,
        "mock-01-q3-01-after-r08-credit": 210000,
        "mock-01-q3-01-after-r09-credit": 519000,
        "mock-01-q3-01-after-r10-credit": 56000,
        "mock-01-q3-01-after-r11-credit": 1500000,
        "mock-01-q3-01-after-r12-debit": 758000,
        "mock-01-q3-01-after-r13-debit": 240000,
        "mock-01-q3-01-after-r14-debit": 132000,
        "mock-01-q3-01-after-r15-debit": 48000,
        "mock-01-q3-01-after-r16-debit": 17000,
        "mock-01-q3-01-after-r17-debit": 15000,
        "mock-01-q3-01-after-r18-credit": 66000,
        "mock-01-q3-01-after-r22-debit": 1000,
        "mock-01-q3-01-after-r23-debit": 80000,
        "mock-01-q3-01-after-r24-debit": 12000,
        "mock-01-q3-01-after-r25-credit": 6000,
        "mock-01-q3-01-after-r26-debit": 5000,
        "mock-01-q3-01-after-r27-credit": 3000,
        "mock-01-q3-01-after-r28-credit": 62000,
        "mock-01-q3-01-after-r29-debit": 44000,
        "mock-01-q3-01-after-r30-credit": 28000,
        "mock-01-q3-01-after-total-debit": 2805000
      },
      "explanation": {
        "mock-01-q3-01-after-r00-debit": "整理前残高と整理仕訳を反映。現金の整理後残高。",
        "mock-01-q3-01-after-r01-debit": "整理前残高と整理仕訳を反映。普通預金の整理後残高。",
        "mock-01-q3-01-after-r02-debit": "整理前残高と整理仕訳を反映。売掛金の整理後残高。",
        "mock-01-q3-01-after-r03-credit": "整理前残高と整理仕訳を反映。貸倒引当金の整理後残高。",
        "mock-01-q3-01-after-r04-debit": "整理前残高と整理仕訳を反映。繰越商品の整理後残高。",
        "mock-01-q3-01-after-r05-debit": "整理前残高と整理仕訳を反映。備品の整理後残高。",
        "mock-01-q3-01-after-r06-credit": "整理前残高と整理仕訳を反映。備品減価償却累計額の整理後残高。",
        "mock-01-q3-01-after-r07-credit": "整理前残高と整理仕訳を反映。買掛金の整理後残高。",
        "mock-01-q3-01-after-r08-credit": "整理前残高と整理仕訳を反映。借入金の整理後残高。",
        "mock-01-q3-01-after-r09-credit": "整理前残高と整理仕訳を反映。資本金の整理後残高。",
        "mock-01-q3-01-after-r10-credit": "整理前残高と整理仕訳を反映。繰越利益剰余金の整理後残高。",
        "mock-01-q3-01-after-r11-credit": "整理前残高と整理仕訳を反映。売上の整理後残高。",
        "mock-01-q3-01-after-r12-debit": "整理前残高と整理仕訳を反映。仕入の整理後残高。",
        "mock-01-q3-01-after-r13-debit": "整理前残高と整理仕訳を反映。給料の整理後残高。",
        "mock-01-q3-01-after-r14-debit": "整理前残高と整理仕訳を反映。支払家賃の整理後残高。",
        "mock-01-q3-01-after-r15-debit": "整理前残高と整理仕訳を反映。通信費の整理後残高。",
        "mock-01-q3-01-after-r16-debit": "整理前残高と整理仕訳を反映。消耗品費の整理後残高。",
        "mock-01-q3-01-after-r17-debit": "整理前残高と整理仕訳を反映。支払利息の整理後残高。",
        "mock-01-q3-01-after-r18-credit": "整理前残高と整理仕訳を反映。受取家賃の整理後残高。",
        "mock-01-q3-01-after-r22-debit": "整理前残高と整理仕訳を反映。貸倒引当金繰入の整理後残高。",
        "mock-01-q3-01-after-r23-debit": "整理前残高と整理仕訳を反映。減価償却費の整理後残高。",
        "mock-01-q3-01-after-r24-debit": "整理前残高と整理仕訳を反映。前払家賃の整理後残高。",
        "mock-01-q3-01-after-r25-credit": "整理前残高と整理仕訳を反映。前受家賃の整理後残高。",
        "mock-01-q3-01-after-r26-debit": "整理前残高と整理仕訳を反映。貯蔵品の整理後残高。",
        "mock-01-q3-01-after-r27-credit": "整理前残高と整理仕訳を反映。未払利息の整理後残高。",
        "mock-01-q3-01-after-r28-credit": "整理前残高と整理仕訳を反映。未払消費税の整理後残高。",
        "mock-01-q3-01-after-r29-debit": "整理前残高と整理仕訳を反映。法人税等の整理後残高。",
        "mock-01-q3-01-after-r30-credit": "整理前残高と整理仕訳を反映。未払法人税等の整理後残高。",
        "mock-01-q3-01-after-total-debit": "整理後の借方残高合計。"
      },
      "scoreByCell": {
        "mock-01-q3-01-after-r00-debit": 2,
        "mock-01-q3-01-after-r01-debit": 2,
        "mock-01-q3-01-after-r02-debit": 2,
        "mock-01-q3-01-after-r03-credit": 2,
        "mock-01-q3-01-after-r04-debit": 2,
        "mock-01-q3-01-after-r05-debit": 2,
        "mock-01-q3-01-after-r06-credit": 1,
        "mock-01-q3-01-after-r07-credit": 1,
        "mock-01-q3-01-after-r08-credit": 1,
        "mock-01-q3-01-after-r09-credit": 1,
        "mock-01-q3-01-after-r10-credit": 1,
        "mock-01-q3-01-after-r11-credit": 1,
        "mock-01-q3-01-after-r12-debit": 1,
        "mock-01-q3-01-after-r13-debit": 1,
        "mock-01-q3-01-after-r14-debit": 1,
        "mock-01-q3-01-after-r15-debit": 1,
        "mock-01-q3-01-after-r16-debit": 1,
        "mock-01-q3-01-after-r17-debit": 1,
        "mock-01-q3-01-after-r18-credit": 1,
        "mock-01-q3-01-after-r22-debit": 1,
        "mock-01-q3-01-after-r23-debit": 1,
        "mock-01-q3-01-after-r24-debit": 1,
        "mock-01-q3-01-after-r25-credit": 1,
        "mock-01-q3-01-after-r26-debit": 1,
        "mock-01-q3-01-after-r27-credit": 1,
        "mock-01-q3-01-after-r28-credit": 1,
        "mock-01-q3-01-after-r29-debit": 1,
        "mock-01-q3-01-after-r30-credit": 1,
        "mock-01-q3-01-after-total-debit": 1
      },
      "sourceRefs": [
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二12オ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21イ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21ウ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二9ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二7ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三1",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三2",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三3",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三4",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三9",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
          "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
        }
      ],
      "maxScore": 35,
      "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。",
      "adjustmentEntries": [
        {
          "title": "期首商品振替",
          "debit": [
            {
              "account": "仕入",
              "amount": 76000
            }
          ],
          "credit": [
            {
              "account": "繰越商品",
              "amount": 76000
            }
          ],
          "explanation": "期首商品を仕入へ振替"
        },
        {
          "title": "期末商品振替",
          "debit": [
            {
              "account": "繰越商品",
              "amount": 98000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 98000
            }
          ],
          "explanation": "期末在庫を資産に戻す"
        },
        {
          "title": "貸倒引当金差額補充",
          "debit": [
            {
              "account": "貸倒引当金繰入",
              "amount": 1000
            }
          ],
          "credit": [
            {
              "account": "貸倒引当金",
              "amount": 1000
            }
          ],
          "explanation": "売掛金200,000円×3%=必要額6,000円、既額5,000円との差"
        },
        {
          "title": "減価償却",
          "debit": [
            {
              "account": "減価償却費",
              "amount": 80000
            }
          ],
          "credit": [
            {
              "account": "備品減価償却累計額",
              "amount": 80000
            }
          ],
          "explanation": "当期の期間に対応する償却費80,000円"
        },
        {
          "title": "前払家賃",
          "debit": [
            {
              "account": "前払家賃",
              "amount": 12000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 12000
            }
          ],
          "explanation": "翌期分を当期費用から取り除く"
        },
        {
          "title": "前受家賃",
          "debit": [
            {
              "account": "受取家賃",
              "amount": 6000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 6000
            }
          ],
          "explanation": "翌期収益を負債へ"
        },
        {
          "title": "未使用消耗品",
          "debit": [
            {
              "account": "貯蔵品",
              "amount": 5000
            }
          ],
          "credit": [
            {
              "account": "消耗品費",
              "amount": 5000
            }
          ],
          "explanation": "未使用分は資産"
        },
        {
          "title": "未払利息",
          "debit": [
            {
              "account": "支払利息",
              "amount": 3000
            }
          ],
          "credit": [
            {
              "account": "未払利息",
              "amount": 3000
            }
          ],
          "explanation": "未計上当期分を費用に加える"
        },
        {
          "title": "消費税精算",
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 128000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 66000
            },
            {
              "account": "未払消費税",
              "amount": 62000
            }
          ],
          "explanation": "仮受額から仮払額を差し引き負債にする"
        },
        {
          "title": "法人税等確定",
          "debit": [
            {
              "account": "法人税等",
              "amount": 44000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 16000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ],
          "explanation": "費用総額を認識、納付済額を控除"
        }
      ],
      "verification": {
        "unadjustedDebits": 2759000,
        "unadjustedCredits": 2759000,
        "adjustmentDebit": 453000,
        "adjustmentCredit": 453000,
        "adjustedDebit": 2805000,
        "adjustedCredit": 2805000,
        "revenue": 1566000,
        "expenses": 1335000,
        "netIncome": 231000,
        "assetsNet": 1304000,
        "liabilitiesPlusEquity": 1304000
      }
    },
    "scoringNote": "練習用独自採点。第1問は仕訳1問全部正解で3点。第2問20点、第3問35点は所定セルの独自配点。公式の部分点詳細は非公表。70点合格目安、独自結果と公式採点は区別。タイトル（論点の目印）・解答・解説・検算メタデータは提出まで非表示。Q3の「提出後表示」セルは練習採点対象外。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
        "basis": "形式のみ参照。問題・解答は独自制作。"
      },
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/class3/exam",
        "basis": "公式試験時間・合格基準"
      },
      {
        "url": "https://www.kentei.ne.jp/51504",
        "basis": "2027年4月以降の改定は適用しない"
      }
    ],
    "status": "original_practice",
    "revision": 1
  },
  {
    "id": "mock-02",
    "title": "第2回 完全新作模擬試験",
    "schemaVersion": "1.0",
    "examScope": "2026年度適用・2022年度版（2027年1月試験）",
    "durationMinutes": 60,
    "sectionWeights": {
      "q1": 45,
      "q2": 20,
      "q3": 35
    },
    "q1Ids": [
      "mock-02-q1-01",
      "mock-02-q1-02",
      "mock-02-q1-03",
      "mock-02-q1-04",
      "mock-02-q1-05",
      "mock-02-q1-06",
      "mock-02-q1-07",
      "mock-02-q1-08",
      "mock-02-q1-09",
      "mock-02-q1-10",
      "mock-02-q1-11",
      "mock-02-q1-12",
      "mock-02-q1-13",
      "mock-02-q1-14",
      "mock-02-q1-15"
    ],
    "q2Ids": [
      "mock-02-q2-01",
      "mock-02-q2-02"
    ],
    "q3Ids": [
      "mock-02-q3-01"
    ],
    "q1": [
      {
        "id": "mock-02-q1-01",
        "blockId": "K04",
        "syllabusIds": [
          "第二9エ",
          "第二3ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "返品",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "先週に掛けで仕入れた商品のうち50,000円分を返品した（三分法）。代金は未払い。",
        "accountChoices": [
          "普通預金",
          "当座預金",
          "仕入",
          "買掛金",
          "現金",
          "売上",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 50000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 50000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "未払の掛仕入の返品なので仕入を取り消し、買掛金を減額。"
          }
        ],
        "explanation": "未払の掛仕入の返品なので仕入を取り消し、買掛金を減額。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9エ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-02",
        "blockId": "K05",
        "syllabusIds": [
          "第二4カ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "出張精算",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "出張用仮払金24,000円に対し旅費交通費の実費は28,000円だった。不足額を現金で渡した。",
        "accountChoices": [
          "売掛金",
          "普通預金",
          "当座預金",
          "旅費交通費",
          "仮払金",
          "買掛金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "旅費交通費",
              "amount": 28000
            }
          ],
          "credit": [
            {
              "account": "仮払金",
              "amount": 24000
            },
            {
              "account": "現金",
              "amount": 4000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "仮払額との差額を追加支払。実際の費用全額を計上。"
          }
        ],
        "explanation": "仮払額との差額を追加支払。実際の費用全額を計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4カ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-03",
        "blockId": "K07",
        "syllabusIds": [
          "第二12ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "建物の支出",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "建物について価値を増加させる改良工事105,000円と通常の原状回復の修繕7,000円を行い、現金で支払った。",
        "accountChoices": [
          "建物",
          "現金",
          "売掛金",
          "買掛金",
          "修繕費",
          "当座預金",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "建物",
              "amount": 105000
            },
            {
              "account": "修繕費",
              "amount": 7000
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 112000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "資本的支出を建物、収益的支出を修繕費へ区分。"
          }
        ],
        "explanation": "資本的支出を建物、収益的支出を修繕費へ区分。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-04",
        "blockId": "K04",
        "syllabusIds": [
          "第二6ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "カード代金回収",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "クレジット売掛金96,000円が普通預金に入金された。手数料は販売時に処理済みである。",
        "accountChoices": [
          "普通預金",
          "クレジット売掛金",
          "買掛金",
          "当座預金",
          "仕入",
          "現金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 96000
            }
          ],
          "credit": [
            {
              "account": "クレジット売掛金",
              "amount": 96000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "販売時に計上した債権を消し、預金への入金を記録。"
          }
        ],
        "explanation": "販売時に計上した債権を消し、預金への入金を記録。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-05",
        "blockId": "K03",
        "syllabusIds": [
          "第二1ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "現金実査",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "現金の帳簿残高48,100円、実際有高53,500円。差額原因は未判明。",
        "accountChoices": [
          "売掛金",
          "現金過不足",
          "普通預金",
          "仕入",
          "現金",
          "当座預金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "現金",
              "amount": 5400
            }
          ],
          "credit": [
            {
              "account": "現金過不足",
              "amount": 5400
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "現金が5,400円多いので借方に現金、貸方に現金過不足。"
          }
        ],
        "explanation": "現金が5,400円多いので借方に現金、貸方に現金過不足。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-06",
        "blockId": "K10",
        "syllabusIds": [
          "第四3ア",
          "第四3イ",
          "第四4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "配当決議",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "株主総会で繰越利益剰余金から配当270,000円を決議し、同時に利益準備金27,000円（配当額の1/10）を積み立てることとした。なお、法定準備金の上限（資本金の1/4）までは27,000円以上の余地がある。配当は未払いである。",
        "accountChoices": [
          "普通預金",
          "利益準備金",
          "現金",
          "当座預金",
          "未払配当金",
          "繰越利益剰余金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "繰越利益剰余金",
              "amount": 297000
            }
          ],
          "credit": [
            {
              "account": "未払配当金",
              "amount": 270000
            },
            {
              "account": "利益準備金",
              "amount": 27000
            }
          ]
        },
        "points": [
          {
            "element": "純資産",
            "text": "借方：繰越利益剰余金 297,000円（配当270,000円＋利益準備金27,000円の合計減少）"
          },
          {
            "element": "負債",
            "text": "貸方：未払配当金 270,000円（決議済・未払の配当債務）"
          },
          {
            "element": "純資産",
            "text": "貸方：利益準備金 27,000円（準備金上限まで27,000円以上の余地があるため配当額の1/10を積立）"
          }
        ],
        "explanation": "剰余金の配当270,000円に伴い、準備金上限（資本金の1/4）まで27,000円以上の余地があるため、配当額の1/10である27,000円を利益準備金として積み立てます（会社法第445条第4項・会社計算規則第22条）。合計297,000円を繰越利益剰余金から減額し、未払いの配当270,000円は未払配当金（負債）とします。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          },
          {
            "url": "https://laws.e-gov.go.jp/law/417AC0000000086",
            "basis": "会社法第445条第4項（剰余金の配当に伴う準備金の計上）"
          },
          {
            "url": "https://laws.e-gov.go.jp/law/418M60000010013",
            "basis": "会社計算規則第22条（準備金の積立額：配当額の1/10・上限算定）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-07",
        "blockId": "K14",
        "syllabusIds": [
          "第三3"
        ],
        "sourceType": "original_stage2_mock",
        "title": "未払費用",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "決算日に当期分の借入利息18,000円が未払い・未計上である（未払利息勘定を用いる）。",
        "accountChoices": [
          "当座預金",
          "普通預金",
          "買掛金",
          "未払利息",
          "現金",
          "売掛金",
          "支払利息"
        ],
        "answer": {
          "debit": [
            {
              "account": "支払利息",
              "amount": 18000
            }
          ],
          "credit": [
            {
              "account": "未払利息",
              "amount": 18000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期費用を追加し未払いの負債を計上。"
          }
        ],
        "explanation": "当期費用を追加し未払いの負債を計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-08",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "借入金の返済",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "借入金240,000円を借入期間3か月、年利4%（月割）とし、元金と全期間の利息を普通預金から返済した。利息は未計上。",
        "accountChoices": [
          "普通預金",
          "買掛金",
          "支払利息",
          "当座預金",
          "借入金",
          "売掛金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "借入金",
              "amount": 240000
            },
            {
              "account": "支払利息",
              "amount": 2400
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 242400
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "利息=240,000×4%×3/12=2,400円。元本と費用を区別。"
          }
        ],
        "explanation": "利息=240,000×4%×3/12=2,400円。元本と費用を区別。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-09",
        "blockId": "K02",
        "syllabusIds": [
          "第一5ア",
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "架空領収書の読み取り",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "領収書（架空）／受取人：当店／発行者：街角広告社／但し書き：広告掲載代／領収金額：40,000円／現金で受領済み、消費税は考慮しない。当店の仕訳を記入する。",
        "accountChoices": [
          "当座預金",
          "仕入",
          "普通預金",
          "買掛金",
          "売掛金",
          "現金",
          "広告宣伝費"
        ],
        "answer": {
          "debit": [
            {
              "account": "広告宣伝費",
              "amount": 40000
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 40000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "広告掲載の対価を現金で支払ったので販売活動の広告宣伝費。"
          }
        ],
        "explanation": "広告掲載の対価を現金で支払ったので販売活動の広告宣伝費。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-10",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "税抜方式の返品",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "以前に掛けで売り上げた商品本体53,000円（消費税率10%）が返品された。売掛金は未回収。税抜方式。",
        "accountChoices": [
          "売上",
          "仮受消費税",
          "普通預金",
          "買掛金",
          "当座預金",
          "現金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "売上",
              "amount": 53000
            },
            {
              "account": "仮受消費税",
              "amount": 5300
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 58300
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "元の売上仕訳を税込債権も含めて逆に処理。"
          }
        ],
        "explanation": "元の売上仕訳を税込債権も含めて逆に処理。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-11",
        "blockId": "K08",
        "syllabusIds": [
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "社会保険料納付",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "従業員負担の社会保険料預り金20,800円と会社負担分21,800円を合わせ普通預金から納付。",
        "accountChoices": [
          "社会保険料預り金",
          "普通預金",
          "買掛金",
          "現金",
          "当座預金",
          "法定福利費",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "社会保険料預り金",
              "amount": 20800
            },
            {
              "account": "法定福利費",
              "amount": 21800
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 42600
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "本人分は預り金の消滅、会社負担分のみ法定福利費。"
          }
        ],
        "explanation": "本人分は預り金の消滅、会社負担分のみ法定福利費。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-12",
        "blockId": "K12",
        "syllabusIds": [
          "第二7ア",
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "当期債権の貸倒れ",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "当期に発生した売掛金38,000円が貸し倒れた。期首からの貸倒引当金21,000円は他の前期債権に対して設定されている。",
        "accountChoices": [
          "当座預金",
          "貸倒損失",
          "売掛金",
          "普通預金",
          "仕入",
          "現金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "貸倒損失",
              "amount": 38000
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 38000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期新規発生債権の貸倒れなので当期損失。"
          }
        ],
        "explanation": "当期新規発生債権の貸倒れなので当期損失。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-13",
        "blockId": "K09",
        "syllabusIds": [
          "第二21イ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "法人税等中間納付",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "当期の法人税等の中間納付額34,000円を普通預金から支払った。仮払処理する。",
        "accountChoices": [
          "仮払法人税等",
          "普通預金",
          "現金",
          "仕入",
          "買掛金",
          "売掛金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仮払法人税等",
              "amount": 34000
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 34000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "決算前の中間納付は指定の仮払法人税等。"
          }
        ],
        "explanation": "決算前の中間納付は指定の仮払法人税等。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-14",
        "blockId": "K07",
        "syllabusIds": [
          "第二12イ",
          "第二12オ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品売却",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期首に備品（取得原価240,000円、売却時点の減価償却累計額96,000円）を152,000円で売却し普通預金に受け取った。間接法で減価償却累計額勘定を用いる。",
        "accountChoices": [
          "固定資産売却益",
          "減価償却累計額",
          "売掛金",
          "当座預金",
          "備品",
          "普通預金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 152000
            },
            {
              "account": "減価償却累計額",
              "amount": 96000
            }
          ],
          "credit": [
            {
              "account": "備品",
              "amount": 240000
            },
            {
              "account": "固定資産売却益",
              "amount": 8000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "帳簿価額=240,000−96,000=144,000円。売却額との差額8,000円は売却益。"
          }
        ],
        "explanation": "帳簿価額=240,000−96,000=144,000円。売却額との差額8,000円は売却益。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-02-q1-15",
        "blockId": "K06",
        "syllabusIds": [
          "第二5ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "手形支払",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "当店振出の支払手形83,000円が満期になり当座預金から引き落とされた。",
        "accountChoices": [
          "売掛金",
          "仕入",
          "支払手形",
          "普通預金",
          "現金",
          "当座預金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "支払手形",
              "amount": 83000
            }
          ],
          "credit": [
            {
              "account": "当座預金",
              "amount": 83000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "手形債務の消滅と預金減少。"
          }
        ],
        "explanation": "手形債務の消滅と預金減少。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      }
    ],
    "q2": [
      {
        "id": "mock-02-q2-01",
        "kind": "inventory",
        "blockIds": [
          "K11"
        ],
        "syllabusIds": [
          "第二9キ"
        ],
        "title": "先入先出法",
        "scenario": "期首10個@320円、5/3に8個@350円仕入れ、5/9に13個を販売（単価500円）。その後5/16に4個@370円仕入れ、5/22に6個を販売（単価520円）。先入先出法で計算。",
        "tables": [
          {
            "id": "fifo",
            "title": "商品有高帳等",
            "columns": [
              {
                "id": "amt",
                "label": "金額・数量"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "5/9 払出原価",
                "values": {
                  "amt": {
                    "cellId": "mock-02-q2-01-fifo-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "5/9 残存数量",
                "values": {
                  "amt": {
                    "cellId": "mock-02-q2-01-fifo-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "5/22 払出原価",
                "values": {
                  "amt": {
                    "cellId": "mock-02-q2-01-fifo-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "5/22 残存商品原価",
                "values": {
                  "amt": {
                    "cellId": "mock-02-q2-01-fifo-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "当月売上総利益",
                "values": {
                  "amt": {
                    "cellId": "mock-02-q2-01-fifo-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-02-q2-01-fifo-r1-amt",
            "tableId": "fifo",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-02-q2-01-fifo-r2-amt",
            "tableId": "fifo",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "個"
          },
          {
            "id": "mock-02-q2-01-fifo-r3-amt",
            "tableId": "fifo",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-02-q2-01-fifo-r4-amt",
            "tableId": "fifo",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-02-q2-01-fifo-r5-amt",
            "tableId": "fifo",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-02-q2-01-fifo-r1-amt": 4250,
          "mock-02-q2-01-fifo-r2-amt": 5,
          "mock-02-q2-01-fifo-r3-amt": 2120,
          "mock-02-q2-01-fifo-r4-amt": 1110,
          "mock-02-q2-01-fifo-r5-amt": 3250
        },
        "explanation": {
          "mock-02-q2-01-fifo-r1-amt": "先入10個×320円＋3個×350円",
          "mock-02-q2-01-fifo-r2-amt": "18−13=5個",
          "mock-02-q2-01-fifo-r3-amt": "350円層5個＋370円層1個",
          "mock-02-q2-01-fifo-r4-amt": "370円層3個",
          "mock-02-q2-01-fifo-r5-amt": "売上高全体−2回の払出原価"
        },
        "scoreByCell": {
          "mock-02-q2-01-fifo-r1-amt": 2,
          "mock-02-q2-01-fifo-r2-amt": 2,
          "mock-02-q2-01-fifo-r3-amt": 2,
          "mock-02-q2-01-fifo-r4-amt": 2,
          "mock-02-q2-01-fifo-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9キ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      },
      {
        "id": "mock-02-q2-02",
        "kind": "vouchers",
        "blockIds": [
          "K02"
        ],
        "syllabusIds": [
          "第一5イ"
        ],
        "title": "伝票の種類",
        "scenario": "3伝票制（入金、出金、振替）。各取引で適切な伝票を1枚選ぶ。",
        "tables": [
          {
            "id": "v",
            "title": "伝票",
            "columns": [
              {
                "id": "name",
                "label": "伝票種類"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "現金で受取手数料を受領",
                "values": {
                  "name": {
                    "cellId": "mock-02-q2-02-v-r1-name"
                  }
                }
              },
              {
                "id": "r2",
                "label": "現金で水道光熱費を払う",
                "values": {
                  "name": {
                    "cellId": "mock-02-q2-02-v-r2-name"
                  }
                }
              },
              {
                "id": "r3",
                "label": "備品を掛けで購入",
                "values": {
                  "name": {
                    "cellId": "mock-02-q2-02-v-r3-name"
                  }
                }
              },
              {
                "id": "r4",
                "label": "前受金のある商品の引渡し、残額掛け",
                "values": {
                  "name": {
                    "cellId": "mock-02-q2-02-v-r4-name"
                  }
                }
              },
              {
                "id": "r5",
                "label": "現金で借入金返済",
                "values": {
                  "name": {
                    "cellId": "mock-02-q2-02-v-r5-name"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-02-q2-02-v-r1-name",
            "tableId": "v",
            "rowId": "r1",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-02-q2-02-v-r2-name",
            "tableId": "v",
            "rowId": "r2",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-02-q2-02-v-r3-name",
            "tableId": "v",
            "rowId": "r3",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-02-q2-02-v-r4-name",
            "tableId": "v",
            "rowId": "r4",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-02-q2-02-v-r5-name",
            "tableId": "v",
            "rowId": "r5",
            "columnId": "name",
            "inputType": "text",
            "unit": ""
          }
        ],
        "answerKey": {
          "mock-02-q2-02-v-r1-name": "入金伝票",
          "mock-02-q2-02-v-r2-name": "出金伝票",
          "mock-02-q2-02-v-r3-name": "振替伝票",
          "mock-02-q2-02-v-r4-name": "振替伝票",
          "mock-02-q2-02-v-r5-name": "出金伝票"
        },
        "explanation": {
          "mock-02-q2-02-v-r1-name": "現金増加なら入金、減少なら出金、現金増減なしなら振替。",
          "mock-02-q2-02-v-r2-name": "現金増加なら入金、減少なら出金、現金増減なしなら振替。",
          "mock-02-q2-02-v-r3-name": "現金増加なら入金、減少なら出金、現金増減なしなら振替。",
          "mock-02-q2-02-v-r4-name": "現金増加なら入金、減少なら出金、現金増減なしなら振替。",
          "mock-02-q2-02-v-r5-name": "現金増加なら入金、減少なら出金、現金増減なしなら振替。"
        },
        "scoreByCell": {
          "mock-02-q2-02-v-r1-name": 2,
          "mock-02-q2-02-v-r2-name": 2,
          "mock-02-q2-02-v-r3-name": 2,
          "mock-02-q2-02-v-r4-name": 2,
          "mock-02-q2-02-v-r5-name": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      }
    ],
    "q3": {
      "id": "mock-02-q3-01",
      "kind": "worksheet",
      "blockIds": [
        "K07",
        "K09",
        "K11",
        "K12",
        "K13",
        "K14",
        "K15"
      ],
      "syllabusIds": [
        "第二12オ",
        "第二21イ",
        "第二21ウ",
        "第二9ア",
        "第二7ア",
        "第三1",
        "第三2",
        "第三3",
        "第三4",
        "第三9"
      ],
      "title": "8桁精算表",
      "scenario": "株式会社青葉企画（架空）、3月31日決算、会計期間4月1日～3月31日。各表で金額は円、記入なしは0。以下の整理前試算表と決算整理事項を用いて指定の表の空欄を埋める。整理事項以外に修正はない。\n①期末商品棚卸高 106,000円。三分法、仕入勘定で売上原価を算定。\n②売掛金期末残高の3%を貸倒引当金として差額補充法で計上。\n③備品はすべて期首から保有。耐用年数6年、残存価額0、定額法・間接法。\n④支払家賃のうち翌期分14,000円を前払家賃へ。\n⑤受取家賃のうち翌期分7,000円を前受家賃へ。\n⑥消耗品費のうち未使用分6,000円を貯蔵品へ。\n⑦借入金利息の当期未払・未計上分4,000円を未払利息へ。\n⑧消費税を税抜方式で精算。仮払・仮受額はTB記載。\n⑨当期法人税等の確定額48,000円。中間納付額は仮払法人税等に含まれる。",
      "tables": [
        {
          "id": "before",
          "title": "決算整理前残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "a00",
              "label": "現金",
              "values": {
                "debit": 139000,
                "credit": 0
              }
            },
            {
              "id": "a01",
              "label": "普通預金",
              "values": {
                "debit": 560000,
                "credit": 0
              }
            },
            {
              "id": "a02",
              "label": "売掛金",
              "values": {
                "debit": 250000,
                "credit": 0
              }
            },
            {
              "id": "a03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": 6000
              }
            },
            {
              "id": "a04",
              "label": "繰越商品",
              "values": {
                "debit": 83000,
                "credit": 0
              }
            },
            {
              "id": "a05",
              "label": "備品",
              "values": {
                "debit": 600000,
                "credit": 0
              }
            },
            {
              "id": "a06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": 100000
              }
            },
            {
              "id": "a07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": 209000
              }
            },
            {
              "id": "a08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": 240000
              }
            },
            {
              "id": "a09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": 622000
              }
            },
            {
              "id": "a10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": 64000
              }
            },
            {
              "id": "a11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": 1620000
              }
            },
            {
              "id": "a12",
              "label": "仕入",
              "values": {
                "debit": 835000,
                "credit": 0
              }
            },
            {
              "id": "a13",
              "label": "給料",
              "values": {
                "debit": 260000,
                "credit": 0
              }
            },
            {
              "id": "a14",
              "label": "支払家賃",
              "values": {
                "debit": 168000,
                "credit": 0
              }
            },
            {
              "id": "a15",
              "label": "通信費",
              "values": {
                "debit": 54000,
                "credit": 0
              }
            },
            {
              "id": "a16",
              "label": "消耗品費",
              "values": {
                "debit": 24000,
                "credit": 0
              }
            },
            {
              "id": "a17",
              "label": "支払利息",
              "values": {
                "debit": 14000,
                "credit": 0
              }
            },
            {
              "id": "a18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": 78000
              }
            },
            {
              "id": "a19",
              "label": "仮払消費税",
              "values": {
                "debit": 71000,
                "credit": 0
              }
            },
            {
              "id": "a20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 139000
              }
            },
            {
              "id": "a21",
              "label": "仮払法人税等",
              "values": {
                "debit": 20000,
                "credit": 0
              }
            },
            {
              "id": "total",
              "label": "合計",
              "values": {
                "debit": 3078000,
                "credit": 3078000
              }
            }
          ]
        },
        {
          "id": "worksheet",
          "title": "8桁精算表",
          "columns": [
            {
              "id": "tbD",
              "label": "試算表借"
            },
            {
              "id": "tbC",
              "label": "試算表貸"
            },
            {
              "id": "adjD",
              "label": "修正借"
            },
            {
              "id": "adjC",
              "label": "修正貸"
            },
            {
              "id": "plD",
              "label": "P/L借"
            },
            {
              "id": "plC",
              "label": "P/L貸"
            },
            {
              "id": "bsD",
              "label": "B/S借"
            },
            {
              "id": "bsC",
              "label": "B/S貸"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "現金",
              "values": {
                "tbD": 139000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 139000,
                "bsC": 0
              }
            },
            {
              "id": "r01",
              "label": "普通預金",
              "values": {
                "tbD": 560000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 560000,
                "bsC": 0
              }
            },
            {
              "id": "r02",
              "label": "売掛金",
              "values": {
                "tbD": 250000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 250000,
                "bsC": 0
              }
            },
            {
              "id": "r03",
              "label": "貸倒引当金",
              "values": {
                "tbD": 0,
                "tbC": 6000,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r03-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r03-bsC"
                }
              }
            },
            {
              "id": "r04",
              "label": "繰越商品",
              "values": {
                "tbD": 83000,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r04-adjD"
                },
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r04-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": {
                  "cellId": "mock-02-q3-01-worksheet-r04-bsD"
                },
                "bsC": 0
              }
            },
            {
              "id": "r05",
              "label": "備品",
              "values": {
                "tbD": 600000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 600000,
                "bsC": 0
              }
            },
            {
              "id": "r06",
              "label": "備品減価償却累計額",
              "values": {
                "tbD": 0,
                "tbC": 100000,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r06-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r06-bsC"
                }
              }
            },
            {
              "id": "r07",
              "label": "買掛金",
              "values": {
                "tbD": 0,
                "tbC": 209000,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": 209000
              }
            },
            {
              "id": "r08",
              "label": "借入金",
              "values": {
                "tbD": 0,
                "tbC": 240000,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": 240000
              }
            },
            {
              "id": "r09",
              "label": "資本金",
              "values": {
                "tbD": 0,
                "tbC": 622000,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": 622000
              }
            },
            {
              "id": "r10",
              "label": "繰越利益剰余金",
              "values": {
                "tbD": 0,
                "tbC": 64000,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": 64000
              }
            },
            {
              "id": "r11",
              "label": "売上",
              "values": {
                "tbD": 0,
                "tbC": 1620000,
                "adjD": 0,
                "adjC": 0,
                "plD": 0,
                "plC": 1620000,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r12",
              "label": "仕入",
              "values": {
                "tbD": 835000,
                "tbC": 0,
                "adjD": 83000,
                "adjC": 106000,
                "plD": 812000,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r13",
              "label": "給料",
              "values": {
                "tbD": 260000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 260000,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r14",
              "label": "支払家賃",
              "values": {
                "tbD": 168000,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r14-adjC"
                },
                "plD": {
                  "cellId": "mock-02-q3-01-worksheet-r14-plD"
                },
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r15",
              "label": "通信費",
              "values": {
                "tbD": 54000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": 54000,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r16",
              "label": "消耗品費",
              "values": {
                "tbD": 24000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 6000,
                "plD": 18000,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r17",
              "label": "支払利息",
              "values": {
                "tbD": 14000,
                "tbC": 0,
                "adjD": 4000,
                "adjC": 0,
                "plD": 18000,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r18",
              "label": "受取家賃",
              "values": {
                "tbD": 0,
                "tbC": 78000,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r18-adjD"
                },
                "adjC": 0,
                "plD": 0,
                "plC": {
                  "cellId": "mock-02-q3-01-worksheet-r18-plC"
                },
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r19",
              "label": "仮払消費税",
              "values": {
                "tbD": 71000,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r19-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": {
                  "cellId": "mock-02-q3-01-worksheet-r19-bsD"
                },
                "bsC": 0
              }
            },
            {
              "id": "r20",
              "label": "仮受消費税",
              "values": {
                "tbD": 0,
                "tbC": 139000,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r20-adjD"
                },
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": {
                  "cellId": "mock-02-q3-01-worksheet-r20-bsD"
                },
                "bsC": 0
              }
            },
            {
              "id": "r21",
              "label": "仮払法人税等",
              "values": {
                "tbD": 20000,
                "tbC": 0,
                "adjD": 0,
                "adjC": 20000,
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r22",
              "label": "貸倒引当金繰入",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r22-adjD"
                },
                "adjC": 0,
                "plD": {
                  "cellId": "mock-02-q3-01-worksheet-r22-plD"
                },
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r23",
              "label": "減価償却費",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r23-adjD"
                },
                "adjC": 0,
                "plD": {
                  "cellId": "mock-02-q3-01-worksheet-r23-plD"
                },
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r24",
              "label": "前払家賃",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r24-adjD"
                },
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": {
                  "cellId": "mock-02-q3-01-worksheet-r24-bsD"
                },
                "bsC": 0
              }
            },
            {
              "id": "r25",
              "label": "前受家賃",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r25-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r25-bsC"
                }
              }
            },
            {
              "id": "r26",
              "label": "貯蔵品",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r26-adjD"
                },
                "adjC": 0,
                "plD": 0,
                "plC": 0,
                "bsD": {
                  "cellId": "mock-02-q3-01-worksheet-r26-bsD"
                },
                "bsC": 0
              }
            },
            {
              "id": "r27",
              "label": "未払利息",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r27-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r27-bsC"
                }
              }
            },
            {
              "id": "r28",
              "label": "未払消費税",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r28-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r28-bsC"
                }
              }
            },
            {
              "id": "r29",
              "label": "法人税等",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": {
                  "cellId": "mock-02-q3-01-worksheet-r29-adjD"
                },
                "adjC": 0,
                "plD": {
                  "cellId": "mock-02-q3-01-worksheet-r29-plD"
                },
                "plC": 0,
                "bsD": 0,
                "bsC": 0
              }
            },
            {
              "id": "r30",
              "label": "未払法人税等",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": 0,
                "adjC": {
                  "cellId": "mock-02-q3-01-worksheet-r30-adjC"
                },
                "plD": 0,
                "plC": 0,
                "bsD": 0,
                "bsC": {
                  "cellId": "mock-02-q3-01-worksheet-r30-bsC"
                }
              }
            },
            {
              "id": "profit",
              "label": "当期純利益",
              "values": {
                "tbD": 0,
                "tbC": 0,
                "adjD": 0,
                "adjC": 0,
                "plD": {
                  "cellId": "mock-02-q3-01-worksheet-profit-plD"
                },
                "plC": 0,
                "bsD": 0,
                "bsC": "提出後表示"
              }
            }
          ]
        }
      ],
      "cells": [
        {
          "id": "mock-02-q3-01-worksheet-r03-adjC",
          "tableId": "worksheet",
          "rowId": "r03",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r03-bsC",
          "tableId": "worksheet",
          "rowId": "r03",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r04-adjD",
          "tableId": "worksheet",
          "rowId": "r04",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r04-adjC",
          "tableId": "worksheet",
          "rowId": "r04",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r04-bsD",
          "tableId": "worksheet",
          "rowId": "r04",
          "columnId": "bsD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r06-adjC",
          "tableId": "worksheet",
          "rowId": "r06",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r06-bsC",
          "tableId": "worksheet",
          "rowId": "r06",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r14-adjC",
          "tableId": "worksheet",
          "rowId": "r14",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r14-plD",
          "tableId": "worksheet",
          "rowId": "r14",
          "columnId": "plD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r18-adjD",
          "tableId": "worksheet",
          "rowId": "r18",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r18-plC",
          "tableId": "worksheet",
          "rowId": "r18",
          "columnId": "plC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r19-adjC",
          "tableId": "worksheet",
          "rowId": "r19",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r19-bsD",
          "tableId": "worksheet",
          "rowId": "r19",
          "columnId": "bsD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r20-adjD",
          "tableId": "worksheet",
          "rowId": "r20",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r20-bsD",
          "tableId": "worksheet",
          "rowId": "r20",
          "columnId": "bsD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r22-adjD",
          "tableId": "worksheet",
          "rowId": "r22",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r22-plD",
          "tableId": "worksheet",
          "rowId": "r22",
          "columnId": "plD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r23-adjD",
          "tableId": "worksheet",
          "rowId": "r23",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r23-plD",
          "tableId": "worksheet",
          "rowId": "r23",
          "columnId": "plD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r24-adjD",
          "tableId": "worksheet",
          "rowId": "r24",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r24-bsD",
          "tableId": "worksheet",
          "rowId": "r24",
          "columnId": "bsD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r25-adjC",
          "tableId": "worksheet",
          "rowId": "r25",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r25-bsC",
          "tableId": "worksheet",
          "rowId": "r25",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r26-adjD",
          "tableId": "worksheet",
          "rowId": "r26",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r26-bsD",
          "tableId": "worksheet",
          "rowId": "r26",
          "columnId": "bsD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r27-adjC",
          "tableId": "worksheet",
          "rowId": "r27",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r27-bsC",
          "tableId": "worksheet",
          "rowId": "r27",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r28-adjC",
          "tableId": "worksheet",
          "rowId": "r28",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r28-bsC",
          "tableId": "worksheet",
          "rowId": "r28",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r29-adjD",
          "tableId": "worksheet",
          "rowId": "r29",
          "columnId": "adjD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r29-plD",
          "tableId": "worksheet",
          "rowId": "r29",
          "columnId": "plD",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r30-adjC",
          "tableId": "worksheet",
          "rowId": "r30",
          "columnId": "adjC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-r30-bsC",
          "tableId": "worksheet",
          "rowId": "r30",
          "columnId": "bsC",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-02-q3-01-worksheet-profit-plD",
          "tableId": "worksheet",
          "rowId": "profit",
          "columnId": "plD",
          "inputType": "number",
          "unit": "円"
        }
      ],
      "answerKey": {
        "mock-02-q3-01-worksheet-r03-adjC": 1500,
        "mock-02-q3-01-worksheet-r03-bsC": 7500,
        "mock-02-q3-01-worksheet-r04-adjD": 106000,
        "mock-02-q3-01-worksheet-r04-adjC": 83000,
        "mock-02-q3-01-worksheet-r04-bsD": 106000,
        "mock-02-q3-01-worksheet-r06-adjC": 100000,
        "mock-02-q3-01-worksheet-r06-bsC": 200000,
        "mock-02-q3-01-worksheet-r14-adjC": 14000,
        "mock-02-q3-01-worksheet-r14-plD": 154000,
        "mock-02-q3-01-worksheet-r18-adjD": 7000,
        "mock-02-q3-01-worksheet-r18-plC": 71000,
        "mock-02-q3-01-worksheet-r19-adjC": 71000,
        "mock-02-q3-01-worksheet-r19-bsD": 0,
        "mock-02-q3-01-worksheet-r20-adjD": 139000,
        "mock-02-q3-01-worksheet-r20-bsD": 0,
        "mock-02-q3-01-worksheet-r22-adjD": 1500,
        "mock-02-q3-01-worksheet-r22-plD": 1500,
        "mock-02-q3-01-worksheet-r23-adjD": 100000,
        "mock-02-q3-01-worksheet-r23-plD": 100000,
        "mock-02-q3-01-worksheet-r24-adjD": 14000,
        "mock-02-q3-01-worksheet-r24-bsD": 14000,
        "mock-02-q3-01-worksheet-r25-adjC": 7000,
        "mock-02-q3-01-worksheet-r25-bsC": 7000,
        "mock-02-q3-01-worksheet-r26-adjD": 6000,
        "mock-02-q3-01-worksheet-r26-bsD": 6000,
        "mock-02-q3-01-worksheet-r27-adjC": 4000,
        "mock-02-q3-01-worksheet-r27-bsC": 4000,
        "mock-02-q3-01-worksheet-r28-adjC": 68000,
        "mock-02-q3-01-worksheet-r28-bsC": 68000,
        "mock-02-q3-01-worksheet-r29-adjD": 48000,
        "mock-02-q3-01-worksheet-r29-plD": 48000,
        "mock-02-q3-01-worksheet-r30-adjC": 28000,
        "mock-02-q3-01-worksheet-r30-bsC": 28000,
        "mock-02-q3-01-worksheet-profit-plD": 225500
      },
      "explanation": {
        "mock-02-q3-01-worksheet-r03-adjC": "貸倒引当金の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r03-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r04-adjD": "繰越商品の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r04-adjC": "繰越商品の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r04-bsD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r06-adjC": "備品減価償却累計額の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r06-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r14-adjC": "支払家賃の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r14-plD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r18-adjD": "受取家賃の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r18-plC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r19-adjC": "仮払消費税の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r19-bsD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r20-adjD": "仮受消費税の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r20-bsD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r22-adjD": "貸倒引当金繰入の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r22-plD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r23-adjD": "減価償却費の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r23-plD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r24-adjD": "前払家賃の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r24-bsD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r25-adjC": "前受家賃の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r25-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r26-adjD": "貯蔵品の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r26-bsD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r27-adjC": "未払利息の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r27-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r28-adjC": "未払消費税の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r28-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r29-adjD": "法人税等の決算整理借方合計。",
        "mock-02-q3-01-worksheet-r29-plD": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-r30-adjC": "未払法人税等の決算整理貸方合計。",
        "mock-02-q3-01-worksheet-r30-bsC": "整理後残高を損益または貸借対照表の指定欄へ。",
        "mock-02-q3-01-worksheet-profit-plD": "収益−費用=利益（P/L借方に差額）"
      },
      "scoreByCell": {
        "mock-02-q3-01-worksheet-r03-adjC": 2,
        "mock-02-q3-01-worksheet-r03-bsC": 1,
        "mock-02-q3-01-worksheet-r04-adjD": 1,
        "mock-02-q3-01-worksheet-r04-adjC": 1,
        "mock-02-q3-01-worksheet-r04-bsD": 1,
        "mock-02-q3-01-worksheet-r06-adjC": 1,
        "mock-02-q3-01-worksheet-r06-bsC": 1,
        "mock-02-q3-01-worksheet-r14-adjC": 1,
        "mock-02-q3-01-worksheet-r14-plD": 1,
        "mock-02-q3-01-worksheet-r18-adjD": 1,
        "mock-02-q3-01-worksheet-r18-plC": 1,
        "mock-02-q3-01-worksheet-r19-adjC": 1,
        "mock-02-q3-01-worksheet-r19-bsD": 1,
        "mock-02-q3-01-worksheet-r20-adjD": 1,
        "mock-02-q3-01-worksheet-r20-bsD": 1,
        "mock-02-q3-01-worksheet-r22-adjD": 1,
        "mock-02-q3-01-worksheet-r22-plD": 1,
        "mock-02-q3-01-worksheet-r23-adjD": 1,
        "mock-02-q3-01-worksheet-r23-plD": 1,
        "mock-02-q3-01-worksheet-r24-adjD": 1,
        "mock-02-q3-01-worksheet-r24-bsD": 1,
        "mock-02-q3-01-worksheet-r25-adjC": 1,
        "mock-02-q3-01-worksheet-r25-bsC": 1,
        "mock-02-q3-01-worksheet-r26-adjD": 1,
        "mock-02-q3-01-worksheet-r26-bsD": 1,
        "mock-02-q3-01-worksheet-r27-adjC": 1,
        "mock-02-q3-01-worksheet-r27-bsC": 1,
        "mock-02-q3-01-worksheet-r28-adjC": 1,
        "mock-02-q3-01-worksheet-r28-bsC": 1,
        "mock-02-q3-01-worksheet-r29-adjD": 1,
        "mock-02-q3-01-worksheet-r29-plD": 1,
        "mock-02-q3-01-worksheet-r30-adjC": 1,
        "mock-02-q3-01-worksheet-r30-bsC": 1,
        "mock-02-q3-01-worksheet-profit-plD": 1
      },
      "sourceRefs": [
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二12オ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21イ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21ウ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二9ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二7ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三1",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三2",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三3",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三4",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三9",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
          "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
        }
      ],
      "maxScore": 35,
      "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。",
      "adjustmentEntries": [
        {
          "title": "期首商品振替",
          "debit": [
            {
              "account": "仕入",
              "amount": 83000
            }
          ],
          "credit": [
            {
              "account": "繰越商品",
              "amount": 83000
            }
          ],
          "explanation": "期首商品を仕入へ振替"
        },
        {
          "title": "期末商品振替",
          "debit": [
            {
              "account": "繰越商品",
              "amount": 106000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 106000
            }
          ],
          "explanation": "期末在庫を資産に戻す"
        },
        {
          "title": "貸倒引当金差額補充",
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
          ],
          "explanation": "売掛金250,000円×3%=必要額7,500円、既額6,000円との差"
        },
        {
          "title": "減価償却",
          "debit": [
            {
              "account": "減価償却費",
              "amount": 100000
            }
          ],
          "credit": [
            {
              "account": "備品減価償却累計額",
              "amount": 100000
            }
          ],
          "explanation": "当期の期間に対応する償却費100,000円"
        },
        {
          "title": "前払家賃",
          "debit": [
            {
              "account": "前払家賃",
              "amount": 14000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 14000
            }
          ],
          "explanation": "翌期分を当期費用から取り除く"
        },
        {
          "title": "前受家賃",
          "debit": [
            {
              "account": "受取家賃",
              "amount": 7000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 7000
            }
          ],
          "explanation": "翌期収益を負債へ"
        },
        {
          "title": "未使用消耗品",
          "debit": [
            {
              "account": "貯蔵品",
              "amount": 6000
            }
          ],
          "credit": [
            {
              "account": "消耗品費",
              "amount": 6000
            }
          ],
          "explanation": "未使用分は資産"
        },
        {
          "title": "未払利息",
          "debit": [
            {
              "account": "支払利息",
              "amount": 4000
            }
          ],
          "credit": [
            {
              "account": "未払利息",
              "amount": 4000
            }
          ],
          "explanation": "未計上当期分を費用に加える"
        },
        {
          "title": "消費税精算",
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 139000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 71000
            },
            {
              "account": "未払消費税",
              "amount": 68000
            }
          ],
          "explanation": "仮受額から仮払額を差し引き負債にする"
        },
        {
          "title": "法人税等確定",
          "debit": [
            {
              "account": "法人税等",
              "amount": 48000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 20000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ],
          "explanation": "費用総額を認識、納付済額を控除"
        }
      ],
      "verification": {
        "unadjustedDebits": 3078000,
        "unadjustedCredits": 3078000,
        "adjustmentDebit": 508500,
        "adjustmentCredit": 508500,
        "adjustedDebit": 3140500,
        "adjustedCredit": 3140500,
        "revenue": 1691000,
        "expenses": 1465500,
        "netIncome": 225500,
        "assetsNet": 1467500,
        "liabilitiesPlusEquity": 1467500
      }
    },
    "scoringNote": "練習用独自採点。第1問は仕訳1問全部正解で3点。第2問20点、第3問35点は所定セルの独自配点。公式の部分点詳細は非公表。70点合格目安、独自結果と公式採点は区別。タイトル（論点の目印）・解答・解説・検算メタデータは提出まで非表示。Q3の「提出後表示」セルは練習採点対象外。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
        "basis": "形式のみ参照。問題・解答は独自制作。"
      },
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/class3/exam",
        "basis": "公式試験時間・合格基準"
      },
      {
        "url": "https://www.kentei.ne.jp/51504",
        "basis": "2027年4月以降の改定は適用しない"
      }
    ],
    "status": "original_practice",
    "revision": 1
  },
  {
    "id": "mock-03",
    "title": "第3回 完全新作模擬試験",
    "schemaVersion": "1.0",
    "examScope": "2026年度適用・2022年度版（2027年1月試験）",
    "durationMinutes": 60,
    "sectionWeights": {
      "q1": 45,
      "q2": 20,
      "q3": 35
    },
    "q1Ids": [
      "mock-03-q1-01",
      "mock-03-q1-02",
      "mock-03-q1-03",
      "mock-03-q1-04",
      "mock-03-q1-05",
      "mock-03-q1-06",
      "mock-03-q1-07",
      "mock-03-q1-08",
      "mock-03-q1-09",
      "mock-03-q1-10",
      "mock-03-q1-11",
      "mock-03-q1-12",
      "mock-03-q1-13",
      "mock-03-q1-14",
      "mock-03-q1-15"
    ],
    "q2Ids": [
      "mock-03-q2-01",
      "mock-03-q2-02"
    ],
    "q3Ids": [
      "mock-03-q3-01"
    ],
    "q1": [
      {
        "id": "mock-03-q1-01",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "前受金と売上",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "先に商品代金のうち4,500円を前受けしていた。今日商品30,000円を引き渡し、残額は掛けとした。",
        "accountChoices": [
          "買掛金",
          "普通預金",
          "売掛金",
          "現金",
          "前受金",
          "当座預金",
          "売上"
        ],
        "answer": {
          "debit": [
            {
              "account": "前受金",
              "amount": 4500
            },
            {
              "account": "売掛金",
              "amount": 25500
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
            "element": "仕訳",
            "text": "前受金は取り消し、未回収分だけ売掛金。売上は全額計上。"
          }
        ],
        "explanation": "前受金は取り消し、未回収分だけ売掛金。売上は全額計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-02",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "固定資産税",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "事業用建物の固定資産税39,000円を普通預金から納付した。",
        "accountChoices": [
          "売掛金",
          "仕入",
          "当座預金",
          "普通預金",
          "買掛金",
          "租税公課",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "租税公課",
              "amount": 39000
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 39000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "事業用の固定資産税は租税公課に計上。"
          }
        ],
        "explanation": "事業用の固定資産税は租税公課に計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-03",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "消費税を伴う仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品本体60,000円と消費税10%を合わせ、掛けで仕入れた。税抜方式。",
        "accountChoices": [
          "普通預金",
          "当座預金",
          "買掛金",
          "現金",
          "売掛金",
          "仮払消費税",
          "仕入"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 60000
            },
            {
              "account": "仮払消費税",
              "amount": 6000
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 66000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "税額6,000円を仮払消費税。買掛金は税込。"
          }
        ],
        "explanation": "税額6,000円を仮払消費税。買掛金は税込。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-04",
        "blockId": "K04",
        "syllabusIds": [
          "第二6ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "カード販売",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品100,000円をカードで販売した。信販手数料2%を販売時に費用として計上し差し引く。税は考慮しない。",
        "accountChoices": [
          "当座預金",
          "売上",
          "売掛金",
          "現金",
          "普通預金",
          "支払手数料",
          "クレジット売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "クレジット売掛金",
              "amount": 98000
            },
            {
              "account": "支払手数料",
              "amount": 2000
            }
          ],
          "credit": [
            {
              "account": "売上",
              "amount": 100000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "手数料=100,000×2%=2,000円、差引債権=98,000円。"
          }
        ],
        "explanation": "手数料=100,000×2%=2,000円、差引債権=98,000円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-05",
        "blockId": "K12",
        "syllabusIds": [
          "第二7ア",
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "償却債権の回収",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "前期に貸倒処理済みの売掛金40,000円を現金で回収した。",
        "accountChoices": [
          "現金",
          "当座預金",
          "仕入",
          "売掛金",
          "償却債権取立益",
          "普通預金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "現金",
              "amount": 40000
            }
          ],
          "credit": [
            {
              "account": "償却債権取立益",
              "amount": 40000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "すでに資産から消去済みの債権の回収は収益。"
          }
        ],
        "explanation": "すでに資産から消去済みの債権の回収は収益。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-06",
        "blockId": "K08",
        "syllabusIds": [
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "源泉所得税納付",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "給料支払時に天引きしていた所得税預り金6,200円を普通預金から納付した。",
        "accountChoices": [
          "仕入",
          "現金",
          "売掛金",
          "当座預金",
          "普通預金",
          "所得税預り金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "所得税預り金",
              "amount": 6200
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 6200
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "既計上の負債を消す。給料の二重計上をしない。"
          }
        ],
        "explanation": "既計上の負債を消す。給料の二重計上をしない。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-07",
        "blockId": "K07",
        "syllabusIds": [
          "第二12ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品取得",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "事務用備品を本体130,000円で購入し代金は翌月支払う。設置費8,000円を現金で支払った。税は考慮しない。",
        "accountChoices": [
          "普通預金",
          "当座預金",
          "備品",
          "現金",
          "売掛金",
          "未払金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "備品",
              "amount": 138000
            }
          ],
          "credit": [
            {
              "account": "未払金",
              "amount": 130000
            },
            {
              "account": "現金",
              "amount": 8000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。"
          }
        ],
        "explanation": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-08",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "貸付金の回収",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "貸付金300,000円を貸付期間4か月、年利4%（月割）で貸し付けていた。本日、元金と全期間の利息が普通預金に入金された。利息は未計上。",
        "accountChoices": [
          "現金",
          "買掛金",
          "普通預金",
          "受取利息",
          "貸付金",
          "当座預金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 304000
            }
          ],
          "credit": [
            {
              "account": "貸付金",
              "amount": 300000
            },
            {
              "account": "受取利息",
              "amount": 4000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "利息=300,000×4%×4/12=4,000円。貸付金消滅と受取利息計上。"
          }
        ],
        "explanation": "利息=300,000×4%×4/12=4,000円。貸付金消滅と受取利息計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-09",
        "blockId": "K04",
        "syllabusIds": [
          "第二9ア",
          "第二3ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "商品仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品を58,800円で掛仕入し、当店負担の引取運賃2,600円を現金で支払った（三分法）。",
        "accountChoices": [
          "買掛金",
          "仕入",
          "普通預金",
          "現金",
          "売上",
          "当座預金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 61400
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 58800
            },
            {
              "account": "現金",
              "amount": 2600
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "引取運賃は当店負担の取得付随費用。仕入=58,800+2,600=61,400円。"
          }
        ],
        "explanation": "引取運賃は当店負担の取得付随費用。仕入=58,800+2,600=61,400円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-10",
        "blockId": "K06",
        "syllabusIds": [
          "第二5エ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "電子記録債務発生",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "買掛金92,500円について電子記録債権機関への発生記録が行われた。",
        "accountChoices": [
          "仕入",
          "現金",
          "買掛金",
          "電子記録債務",
          "普通預金",
          "売掛金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 92500
            }
          ],
          "credit": [
            {
              "account": "電子記録債務",
              "amount": 92500
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "買掛債務を電子記録債務へ振替。"
          }
        ],
        "explanation": "買掛債務を電子記録債務へ振替。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5エ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-11",
        "blockId": "K02",
        "syllabusIds": [
          "第一5ア",
          "第二9ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "架空振込控の読み取り",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "下記の架空の振込控により買掛金の支払を仕訳する。振込先：鈴峰商事／摘要：商品代金／振込金額：48,000円／当店負担振込手数料：960円／合計口座引落：48,960円／口座：普通預金。",
        "accountChoices": [
          "現金",
          "売掛金",
          "支払手数料",
          "買掛金",
          "普通預金",
          "当座預金",
          "仕入"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 48000
            },
            {
              "account": "支払手数料",
              "amount": 960
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 48960
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。"
          }
        ],
        "explanation": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-12",
        "blockId": "K14",
        "syllabusIds": [
          "第三3"
        ],
        "sourceType": "original_stage2_mock",
        "title": "未収収益",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "決算日に当期分の貸付利息24,000円が未収かつ未計上である（未収収益勘定を用いる）。",
        "accountChoices": [
          "普通預金",
          "受取利息",
          "未収収益",
          "当座預金",
          "売掛金",
          "現金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "未収収益",
              "amount": 24000
            }
          ],
          "credit": [
            {
              "account": "受取利息",
              "amount": 24000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期分は未収でも収益計上。"
          }
        ],
        "explanation": "当期分は未収でも収益計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-13",
        "blockId": "K07",
        "syllabusIds": [
          "第二12イ",
          "第二12オ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品売却",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期首に備品（取得原価300,000円、売却時点の減価償却累計額120,000円）を170,000円で売却し普通預金に受け取った。間接法で減価償却累計額勘定を用いる。",
        "accountChoices": [
          "減価償却累計額",
          "当座預金",
          "現金",
          "備品",
          "固定資産売却損",
          "普通預金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 170000
            },
            {
              "account": "減価償却累計額",
              "amount": 120000
            },
            {
              "account": "固定資産売却損",
              "amount": 10000
            }
          ],
          "credit": [
            {
              "account": "備品",
              "amount": 300000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "帳簿価額=300,000−120,000=180,000円。売却額との差額10,000円は売却損。"
          }
        ],
        "explanation": "帳簿価額=300,000−120,000=180,000円。売却額との差額10,000円は売却損。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-14",
        "blockId": "K03",
        "syllabusIds": [
          "第二1ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "現金過不足の調査",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "借方残高6,100円の現金過不足の原因を調べたところ、全額が通信費の現金支払の記帳漏れと判明した。",
        "accountChoices": [
          "現金",
          "売掛金",
          "当座預金",
          "普通預金",
          "買掛金",
          "現金過不足",
          "通信費"
        ],
        "answer": {
          "debit": [
            {
              "account": "通信費",
              "amount": 6100
            }
          ],
          "credit": [
            {
              "account": "現金過不足",
              "amount": 6100
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "未記帳の通信費を認識。現金は発見時に修正済みなので現金過不足を貸方に消す。"
          }
        ],
        "explanation": "未記帳の通信費を認識。現金は発見時に修正済みなので現金過不足を貸方に消す。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-03-q1-15",
        "blockId": "K10",
        "syllabusIds": [
          "第四4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "配当支払",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "先に決議し未払配当金に計上していた320,000円を普通預金から株主へ支払った。",
        "accountChoices": [
          "仕入",
          "売掛金",
          "当座預金",
          "現金",
          "未払配当金",
          "買掛金",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "未払配当金",
              "amount": 320000
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 320000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "確定済配当債務が消滅する。配当を再度決議処理しない。"
          }
        ],
        "explanation": "確定済配当債務が消滅する。配当を再度決議処理しない。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      }
    ],
    "q2": [
      {
        "id": "mock-03-q2-01",
        "kind": "asset_ledger",
        "blockIds": [
          "K07"
        ],
        "syllabusIds": [
          "第二12オ",
          "第二12ク",
          "第二12イ"
        ],
        "title": "固定資産台帳",
        "scenario": "3月決算。備品Aを前期4月1日に240,000円で取得、耐用年数5年、残存価額ゼロ。備品Bを当期10月1日に180,000円で取得、耐用年数5年、残存価額ゼロ。定額法・間接法。備品Aは当期末3月31日の償却後に150,000円で売却した。",
        "tables": [
          {
            "id": "ledger",
            "title": "固定資産台帳",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "A 前期末累計額",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-01-ledger-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "A 当期償却費",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-01-ledger-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "A 売却直前の帳簿価額",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-01-ledger-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "A 売却益",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-01-ledger-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "B 当期償却費",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-01-ledger-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-03-q2-01-ledger-r1-amt",
            "tableId": "ledger",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-01-ledger-r2-amt",
            "tableId": "ledger",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-01-ledger-r3-amt",
            "tableId": "ledger",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-01-ledger-r4-amt",
            "tableId": "ledger",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-01-ledger-r5-amt",
            "tableId": "ledger",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-03-q2-01-ledger-r1-amt": 48000,
          "mock-03-q2-01-ledger-r2-amt": 48000,
          "mock-03-q2-01-ledger-r3-amt": 144000,
          "mock-03-q2-01-ledger-r4-amt": 6000,
          "mock-03-q2-01-ledger-r5-amt": 18000
        },
        "explanation": {
          "mock-03-q2-01-ledger-r1-amt": "240000/5",
          "mock-03-q2-01-ledger-r2-amt": "1年分",
          "mock-03-q2-01-ledger-r3-amt": "240000−96000",
          "mock-03-q2-01-ledger-r4-amt": "150000−144000",
          "mock-03-q2-01-ledger-r5-amt": "180000/5×6/12"
        },
        "scoreByCell": {
          "mock-03-q2-01-ledger-r1-amt": 2,
          "mock-03-q2-01-ledger-r2-amt": 2,
          "mock-03-q2-01-ledger-r3-amt": 2,
          "mock-03-q2-01-ledger-r4-amt": 2,
          "mock-03-q2-01-ledger-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ク",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      },
      {
        "id": "mock-03-q2-02",
        "kind": "cash_book",
        "blockIds": [
          "K03"
        ],
        "syllabusIds": [
          "第二1キ",
          "第二1ク"
        ],
        "title": "小口現金出納帳",
        "scenario": "定額資金前渡法。週初に20,000円の小口現金。通信費2,000円、旅費交通費1,600円、消耗品費3,500円、通信費900円を支払い。週末に報告し定額まで補給。",
        "tables": [
          {
            "id": "pc",
            "title": "小口現金出納帳",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "通信費合計",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-02-pc-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "旅費交通費合計",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-02-pc-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "消耗品費合計",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-02-pc-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "補給直前残高",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-02-pc-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "補給額",
                "values": {
                  "amt": {
                    "cellId": "mock-03-q2-02-pc-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-03-q2-02-pc-r1-amt",
            "tableId": "pc",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-02-pc-r2-amt",
            "tableId": "pc",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-02-pc-r3-amt",
            "tableId": "pc",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-02-pc-r4-amt",
            "tableId": "pc",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-03-q2-02-pc-r5-amt",
            "tableId": "pc",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-03-q2-02-pc-r1-amt": 2900,
          "mock-03-q2-02-pc-r2-amt": 1600,
          "mock-03-q2-02-pc-r3-amt": 3500,
          "mock-03-q2-02-pc-r4-amt": 12000,
          "mock-03-q2-02-pc-r5-amt": 8000
        },
        "explanation": {
          "mock-03-q2-02-pc-r1-amt": "用途ごとに集計し、前渡額との差から残高・補給額を算出。",
          "mock-03-q2-02-pc-r2-amt": "用途ごとに集計し、前渡額との差から残高・補給額を算出。",
          "mock-03-q2-02-pc-r3-amt": "用途ごとに集計し、前渡額との差から残高・補給額を算出。",
          "mock-03-q2-02-pc-r4-amt": "用途ごとに集計し、前渡額との差から残高・補給額を算出。",
          "mock-03-q2-02-pc-r5-amt": "用途ごとに集計し、前渡額との差から残高・補給額を算出。"
        },
        "scoreByCell": {
          "mock-03-q2-02-pc-r1-amt": 2,
          "mock-03-q2-02-pc-r2-amt": 2,
          "mock-03-q2-02-pc-r3-amt": 2,
          "mock-03-q2-02-pc-r4-amt": 2,
          "mock-03-q2-02-pc-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1キ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ク",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      }
    ],
    "q3": {
      "id": "mock-03-q3-01",
      "kind": "financial_statements",
      "blockIds": [
        "K07",
        "K09",
        "K11",
        "K12",
        "K13",
        "K14",
        "K15"
      ],
      "syllabusIds": [
        "第二12オ",
        "第二21イ",
        "第二21ウ",
        "第二9ア",
        "第二7ア",
        "第三1",
        "第三2",
        "第三3",
        "第三4",
        "第三9"
      ],
      "title": "貸借対照表・損益計算書",
      "scenario": "株式会社青葉企画（架空）、3月31日決算、会計期間4月1日～3月31日。各表で金額は円、記入なしは0。以下の整理前試算表と決算整理事項を用いて指定の表の空欄を埋める。整理事項以外に修正はない。\n①期末商品棚卸高 114,000円。三分法、仕入勘定で売上原価を算定。\n②売掛金期末残高の3%を貸倒引当金として差額補充法で計上。\n③備品はすべて期首から保有。耐用年数6年、残存価額0、定額法・間接法。\n④支払家賃のうち翌期分16,000円を前払家賃へ。\n⑤受取家賃のうち翌期分8,000円を前受家賃へ。\n⑥消耗品費のうち未使用分7,000円を貯蔵品へ。\n⑦借入金利息の当期未払・未計上分5,000円を未払利息へ。\n⑧消費税を税抜方式で精算。仮払・仮受額はTB記載。\n⑨当期法人税等の確定額52,000円。中間納付額は仮払法人税等に含まれる。",
      "tables": [
        {
          "id": "before",
          "title": "決算整理前残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "a00",
              "label": "現金",
              "values": {
                "debit": 143000,
                "credit": 0
              }
            },
            {
              "id": "a01",
              "label": "普通預金",
              "values": {
                "debit": 580000,
                "credit": 0
              }
            },
            {
              "id": "a02",
              "label": "売掛金",
              "values": {
                "debit": 300000,
                "credit": 0
              }
            },
            {
              "id": "a03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": 7000
              }
            },
            {
              "id": "a04",
              "label": "繰越商品",
              "values": {
                "debit": 90000,
                "credit": 0
              }
            },
            {
              "id": "a05",
              "label": "備品",
              "values": {
                "debit": 720000,
                "credit": 0
              }
            },
            {
              "id": "a06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": 120000
              }
            },
            {
              "id": "a07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": 229000
              }
            },
            {
              "id": "a08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": 270000
              }
            },
            {
              "id": "a09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": 725000
              }
            },
            {
              "id": "a10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": 72000
              }
            },
            {
              "id": "a11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": 1740000
              }
            },
            {
              "id": "a12",
              "label": "仕入",
              "values": {
                "debit": 890000,
                "credit": 0
              }
            },
            {
              "id": "a13",
              "label": "給料",
              "values": {
                "debit": 280000,
                "credit": 0
              }
            },
            {
              "id": "a14",
              "label": "支払家賃",
              "values": {
                "debit": 192000,
                "credit": 0
              }
            },
            {
              "id": "a15",
              "label": "通信費",
              "values": {
                "debit": 60000,
                "credit": 0
              }
            },
            {
              "id": "a16",
              "label": "消耗品費",
              "values": {
                "debit": 26000,
                "credit": 0
              }
            },
            {
              "id": "a17",
              "label": "支払利息",
              "values": {
                "debit": 16000,
                "credit": 0
              }
            },
            {
              "id": "a18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": 84000
              }
            },
            {
              "id": "a19",
              "label": "仮払消費税",
              "values": {
                "debit": 76000,
                "credit": 0
              }
            },
            {
              "id": "a20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 150000
              }
            },
            {
              "id": "a21",
              "label": "仮払法人税等",
              "values": {
                "debit": 24000,
                "credit": 0
              }
            },
            {
              "id": "total",
              "label": "合計",
              "values": {
                "debit": 3397000,
                "credit": 3397000
              }
            }
          ]
        },
        {
          "id": "pl",
          "title": "損益計算書（勘定式）",
          "columns": [
            {
              "id": "debit",
              "label": "費用・利益"
            },
            {
              "id": "credit",
              "label": "収益"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "売上原価",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r00-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r01",
              "label": "給料",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r01-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r02",
              "label": "支払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r02-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r03",
              "label": "通信費",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r03-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r04",
              "label": "消耗品費",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r04-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r05",
              "label": "支払利息",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r05-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r06",
              "label": "貸倒引当金繰入",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r06-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r07",
              "label": "減価償却費",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r07-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r08",
              "label": "法人税等",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-r08-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r09",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-pl-r09-credit"
                }
              }
            },
            {
              "id": "r10",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-pl-r10-credit"
                }
              }
            },
            {
              "id": "profit",
              "label": "当期純利益",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-pl-profit-debit"
                },
                "credit": 0
              }
            }
          ]
        },
        {
          "id": "bs",
          "title": "貸借対照表（勘定式・評価勘定控除別掲）",
          "columns": [
            {
              "id": "debit",
              "label": "資産"
            },
            {
              "id": "credit",
              "label": "負債・純資産"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "現金",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r00-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r01",
              "label": "普通預金",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r01-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r02",
              "label": "売掛金",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r02-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r03",
              "label": "貸倒引当金（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r03-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r04",
              "label": "繰越商品",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r04-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r05",
              "label": "備品",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r05-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r06",
              "label": "備品減価償却累計額（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r06-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r07",
              "label": "前払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r07-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r08",
              "label": "貯蔵品",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-r08-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r09",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r09-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r10",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r10-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r11",
              "label": "前受家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r11-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r12",
              "label": "未払利息",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r12-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r13",
              "label": "未払消費税",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r13-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r14",
              "label": "未払法人税等",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r14-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r15",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r15-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r16",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-03-q3-01-bs-r16-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "total",
              "label": "資産合計（控除後）・負債純資産合計",
              "values": {
                "debit": {
                  "cellId": "mock-03-q3-01-bs-total-debit"
                },
                "credit": "提出後表示"
              }
            }
          ]
        }
      ],
      "cells": [
        {
          "id": "mock-03-q3-01-pl-r00-debit",
          "tableId": "pl",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r01-debit",
          "tableId": "pl",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r02-debit",
          "tableId": "pl",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r03-debit",
          "tableId": "pl",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r04-debit",
          "tableId": "pl",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r05-debit",
          "tableId": "pl",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r06-debit",
          "tableId": "pl",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r07-debit",
          "tableId": "pl",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r08-debit",
          "tableId": "pl",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r09-credit",
          "tableId": "pl",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-r10-credit",
          "tableId": "pl",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-pl-profit-debit",
          "tableId": "pl",
          "rowId": "profit",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r00-debit",
          "tableId": "bs",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r01-debit",
          "tableId": "bs",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r02-debit",
          "tableId": "bs",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r03-debit",
          "tableId": "bs",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r04-debit",
          "tableId": "bs",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r05-debit",
          "tableId": "bs",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r06-debit",
          "tableId": "bs",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r07-debit",
          "tableId": "bs",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r08-debit",
          "tableId": "bs",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r09-credit",
          "tableId": "bs",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r10-credit",
          "tableId": "bs",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r11-credit",
          "tableId": "bs",
          "rowId": "r11",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r12-credit",
          "tableId": "bs",
          "rowId": "r12",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r13-credit",
          "tableId": "bs",
          "rowId": "r13",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r14-credit",
          "tableId": "bs",
          "rowId": "r14",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r15-credit",
          "tableId": "bs",
          "rowId": "r15",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-r16-credit",
          "tableId": "bs",
          "rowId": "r16",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-03-q3-01-bs-total-debit",
          "tableId": "bs",
          "rowId": "total",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        }
      ],
      "answerKey": {
        "mock-03-q3-01-pl-r00-debit": 866000,
        "mock-03-q3-01-pl-r01-debit": 280000,
        "mock-03-q3-01-pl-r02-debit": 176000,
        "mock-03-q3-01-pl-r03-debit": 60000,
        "mock-03-q3-01-pl-r04-debit": 19000,
        "mock-03-q3-01-pl-r05-debit": 21000,
        "mock-03-q3-01-pl-r06-debit": 2000,
        "mock-03-q3-01-pl-r07-debit": 120000,
        "mock-03-q3-01-pl-r08-debit": 52000,
        "mock-03-q3-01-pl-r09-credit": 1740000,
        "mock-03-q3-01-pl-r10-credit": 76000,
        "mock-03-q3-01-pl-profit-debit": 220000,
        "mock-03-q3-01-bs-r00-debit": 143000,
        "mock-03-q3-01-bs-r01-debit": 580000,
        "mock-03-q3-01-bs-r02-debit": 300000,
        "mock-03-q3-01-bs-r03-debit": 9000,
        "mock-03-q3-01-bs-r04-debit": 114000,
        "mock-03-q3-01-bs-r05-debit": 720000,
        "mock-03-q3-01-bs-r06-debit": 240000,
        "mock-03-q3-01-bs-r07-debit": 16000,
        "mock-03-q3-01-bs-r08-debit": 7000,
        "mock-03-q3-01-bs-r09-credit": 229000,
        "mock-03-q3-01-bs-r10-credit": 270000,
        "mock-03-q3-01-bs-r11-credit": 8000,
        "mock-03-q3-01-bs-r12-credit": 5000,
        "mock-03-q3-01-bs-r13-credit": 74000,
        "mock-03-q3-01-bs-r14-credit": 28000,
        "mock-03-q3-01-bs-r15-credit": 725000,
        "mock-03-q3-01-bs-r16-credit": 292000,
        "mock-03-q3-01-bs-total-debit": 1631000
      },
      "explanation": {
        "mock-03-q3-01-pl-r00-debit": "仕入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r01-debit": "給料の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r02-debit": "支払家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r03-debit": "通信費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r04-debit": "消耗品費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r05-debit": "支払利息の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r06-debit": "貸倒引当金繰入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r07-debit": "減価償却費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r08-debit": "法人税等の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r09-credit": "売上の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-r10-credit": "受取家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-03-q3-01-pl-profit-debit": "収益合計－費用合計。",
        "mock-03-q3-01-bs-r00-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r01-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r02-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r03-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r04-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r05-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r06-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r07-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r08-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r09-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r10-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r11-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r12-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r13-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r14-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r15-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-03-q3-01-bs-r16-credit": "当期純利益を加算した期末残高。",
        "mock-03-q3-01-bs-total-debit": "資産残高から評価勘定を控除した金額。"
      },
      "scoreByCell": {
        "mock-03-q3-01-pl-r00-debit": 2,
        "mock-03-q3-01-pl-r01-debit": 2,
        "mock-03-q3-01-pl-r02-debit": 2,
        "mock-03-q3-01-pl-r03-debit": 2,
        "mock-03-q3-01-pl-r04-debit": 2,
        "mock-03-q3-01-pl-r05-debit": 1,
        "mock-03-q3-01-pl-r06-debit": 1,
        "mock-03-q3-01-pl-r07-debit": 1,
        "mock-03-q3-01-pl-r08-debit": 1,
        "mock-03-q3-01-pl-r09-credit": 1,
        "mock-03-q3-01-pl-r10-credit": 1,
        "mock-03-q3-01-pl-profit-debit": 1,
        "mock-03-q3-01-bs-r00-debit": 1,
        "mock-03-q3-01-bs-r01-debit": 1,
        "mock-03-q3-01-bs-r02-debit": 1,
        "mock-03-q3-01-bs-r03-debit": 1,
        "mock-03-q3-01-bs-r04-debit": 1,
        "mock-03-q3-01-bs-r05-debit": 1,
        "mock-03-q3-01-bs-r06-debit": 1,
        "mock-03-q3-01-bs-r07-debit": 1,
        "mock-03-q3-01-bs-r08-debit": 1,
        "mock-03-q3-01-bs-r09-credit": 1,
        "mock-03-q3-01-bs-r10-credit": 1,
        "mock-03-q3-01-bs-r11-credit": 1,
        "mock-03-q3-01-bs-r12-credit": 1,
        "mock-03-q3-01-bs-r13-credit": 1,
        "mock-03-q3-01-bs-r14-credit": 1,
        "mock-03-q3-01-bs-r15-credit": 1,
        "mock-03-q3-01-bs-r16-credit": 1,
        "mock-03-q3-01-bs-total-debit": 1
      },
      "sourceRefs": [
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二12オ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21イ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21ウ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二9ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二7ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三1",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三2",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三3",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三4",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三9",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
          "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
        }
      ],
      "maxScore": 35,
      "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。",
      "adjustmentEntries": [
        {
          "title": "期首商品振替",
          "debit": [
            {
              "account": "仕入",
              "amount": 90000
            }
          ],
          "credit": [
            {
              "account": "繰越商品",
              "amount": 90000
            }
          ],
          "explanation": "期首商品を仕入へ振替"
        },
        {
          "title": "期末商品振替",
          "debit": [
            {
              "account": "繰越商品",
              "amount": 114000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 114000
            }
          ],
          "explanation": "期末在庫を資産に戻す"
        },
        {
          "title": "貸倒引当金差額補充",
          "debit": [
            {
              "account": "貸倒引当金繰入",
              "amount": 2000
            }
          ],
          "credit": [
            {
              "account": "貸倒引当金",
              "amount": 2000
            }
          ],
          "explanation": "売掛金300,000円×3%=必要額9,000円、既額7,000円との差"
        },
        {
          "title": "減価償却",
          "debit": [
            {
              "account": "減価償却費",
              "amount": 120000
            }
          ],
          "credit": [
            {
              "account": "備品減価償却累計額",
              "amount": 120000
            }
          ],
          "explanation": "当期の期間に対応する償却費120,000円"
        },
        {
          "title": "前払家賃",
          "debit": [
            {
              "account": "前払家賃",
              "amount": 16000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 16000
            }
          ],
          "explanation": "翌期分を当期費用から取り除く"
        },
        {
          "title": "前受家賃",
          "debit": [
            {
              "account": "受取家賃",
              "amount": 8000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 8000
            }
          ],
          "explanation": "翌期収益を負債へ"
        },
        {
          "title": "未使用消耗品",
          "debit": [
            {
              "account": "貯蔵品",
              "amount": 7000
            }
          ],
          "credit": [
            {
              "account": "消耗品費",
              "amount": 7000
            }
          ],
          "explanation": "未使用分は資産"
        },
        {
          "title": "未払利息",
          "debit": [
            {
              "account": "支払利息",
              "amount": 5000
            }
          ],
          "credit": [
            {
              "account": "未払利息",
              "amount": 5000
            }
          ],
          "explanation": "未計上当期分を費用に加える"
        },
        {
          "title": "消費税精算",
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 150000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 76000
            },
            {
              "account": "未払消費税",
              "amount": 74000
            }
          ],
          "explanation": "仮受額から仮払額を差し引き負債にする"
        },
        {
          "title": "法人税等確定",
          "debit": [
            {
              "account": "法人税等",
              "amount": 52000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 24000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ],
          "explanation": "費用総額を認識、納付済額を控除"
        }
      ],
      "verification": {
        "unadjustedDebits": 3397000,
        "unadjustedCredits": 3397000,
        "adjustmentDebit": 564000,
        "adjustmentCredit": 564000,
        "adjustedDebit": 3476000,
        "adjustedCredit": 3476000,
        "revenue": 1816000,
        "expenses": 1596000,
        "netIncome": 220000,
        "assetsNet": 1631000,
        "liabilitiesPlusEquity": 1631000
      }
    },
    "scoringNote": "練習用独自採点。第1問は仕訳1問全部正解で3点。第2問20点、第3問35点は所定セルの独自配点。公式の部分点詳細は非公表。70点合格目安、独自結果と公式採点は区別。タイトル（論点の目印）・解答・解説・検算メタデータは提出まで非表示。Q3の「提出後表示」セルは練習採点対象外。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
        "basis": "形式のみ参照。問題・解答は独自制作。"
      },
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/class3/exam",
        "basis": "公式試験時間・合格基準"
      },
      {
        "url": "https://www.kentei.ne.jp/51504",
        "basis": "2027年4月以降の改定は適用しない"
      }
    ],
    "status": "original_practice",
    "revision": 1
  },
  {
    "id": "mock-04",
    "title": "第4回 完全新作模擬試験",
    "schemaVersion": "1.0",
    "examScope": "2026年度適用・2022年度版（2027年1月試験）",
    "durationMinutes": 60,
    "sectionWeights": {
      "q1": 45,
      "q2": 20,
      "q3": 35
    },
    "q1Ids": [
      "mock-04-q1-01",
      "mock-04-q1-02",
      "mock-04-q1-03",
      "mock-04-q1-04",
      "mock-04-q1-05",
      "mock-04-q1-06",
      "mock-04-q1-07",
      "mock-04-q1-08",
      "mock-04-q1-09",
      "mock-04-q1-10",
      "mock-04-q1-11",
      "mock-04-q1-12",
      "mock-04-q1-13",
      "mock-04-q1-14",
      "mock-04-q1-15"
    ],
    "q2Ids": [
      "mock-04-q2-01",
      "mock-04-q2-02"
    ],
    "q3Ids": [
      "mock-04-q3-01"
    ],
    "q1": [
      {
        "id": "mock-04-q1-01",
        "blockId": "K04",
        "syllabusIds": [
          "第二6ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "カード代金回収",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "クレジット売掛金104,000円が普通預金に入金された。手数料は販売時に処理済みである。",
        "accountChoices": [
          "普通預金",
          "現金",
          "クレジット売掛金",
          "売掛金",
          "当座預金",
          "買掛金",
          "仕入"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 104000
            }
          ],
          "credit": [
            {
              "account": "クレジット売掛金",
              "amount": 104000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "販売時に計上した債権を消し、預金への入金を記録。"
          }
        ],
        "explanation": "販売時に計上した債権を消し、預金への入金を記録。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-02",
        "blockId": "K06",
        "syllabusIds": [
          "第二5エ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "電子記録債権決済",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "電子記録債権102,000円の期日が到来し、普通預金に入金された。",
        "accountChoices": [
          "買掛金",
          "現金",
          "売掛金",
          "仕入",
          "電子記録債権",
          "普通預金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 102000
            }
          ],
          "credit": [
            {
              "account": "電子記録債権",
              "amount": 102000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "期日決済による債権消滅。"
          }
        ],
        "explanation": "期日決済による債権消滅。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5エ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-03",
        "blockId": "K04",
        "syllabusIds": [
          "第二9エ",
          "第二3ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "返品",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "先週に掛けで仕入れた商品のうち67,600円分を返品した（三分法）。代金は未払い。",
        "accountChoices": [
          "仕入",
          "現金",
          "買掛金",
          "当座預金",
          "普通預金",
          "売掛金",
          "売上"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 67600
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 67600
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "未払の掛仕入の返品なので仕入を取り消し、買掛金を減額。"
          }
        ],
        "explanation": "未払の掛仕入の返品なので仕入を取り消し、買掛金を減額。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9エ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-04",
        "blockId": "K07",
        "syllabusIds": [
          "第二12ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "建物の支出",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "建物について価値を増加させる改良工事155,000円と通常の原状回復の修繕9,000円を行い、現金で支払った。",
        "accountChoices": [
          "売掛金",
          "当座預金",
          "買掛金",
          "普通預金",
          "修繕費",
          "現金",
          "建物"
        ],
        "answer": {
          "debit": [
            {
              "account": "建物",
              "amount": 155000
            },
            {
              "account": "修繕費",
              "amount": 9000
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 164000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "資本的支出を建物、収益的支出を修繕費へ区分。"
          }
        ],
        "explanation": "資本的支出を建物、収益的支出を修繕費へ区分。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-05",
        "blockId": "K09",
        "syllabusIds": [
          "第二21イ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "法人税等の確定",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期末に当期の法人税等44,000円が確定した。中間納付額16,000円は仮払法人税等に計上してある。",
        "accountChoices": [
          "現金",
          "法人税等",
          "当座預金",
          "未払法人税等",
          "仮払法人税等",
          "普通預金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "法人税等",
              "amount": 44000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 16000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "当期税額全体を費用、仮払を取り崩し残り28,000円を負債。"
          }
        ],
        "explanation": "当期税額全体を費用、仮払を取り崩し残り28,000円を負債。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-06",
        "blockId": "K10",
        "syllabusIds": [
          "第四3ア",
          "第四3イ",
          "第四4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "配当決議",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "株主総会で繰越利益剰余金から配当370,000円を決議し、同時に利益準備金37,000円（配当額の1/10）を積み立てることとした。なお、法定準備金の上限（資本金の1/4）までは37,000円以上の余地がある。配当は未払いである。",
        "accountChoices": [
          "利益準備金",
          "現金",
          "未払配当金",
          "繰越利益剰余金",
          "普通預金",
          "売掛金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "繰越利益剰余金",
              "amount": 407000
            }
          ],
          "credit": [
            {
              "account": "未払配当金",
              "amount": 370000
            },
            {
              "account": "利益準備金",
              "amount": 37000
            }
          ]
        },
        "points": [
          {
            "element": "純資産",
            "text": "借方：繰越利益剰余金 407,000円（配当370,000円＋利益準備金37,000円の合計減少）"
          },
          {
            "element": "負債",
            "text": "貸方：未払配当金 370,000円（決議済・未払の配当債務）"
          },
          {
            "element": "純資産",
            "text": "貸方：利益準備金 37,000円（準備金上限まで37,000円以上の余地があるため配当額の1/10を積立）"
          }
        ],
        "explanation": "剰余金の配当370,000円に伴い、準備金上限（資本金の1/4）まで37,000円以上の余地があるため、配当額の1/10である37,000円を利益準備金として積み立てます（会社法第445条第4項・会社計算規則第22条）。合計407,000円を繰越利益剰余金から減額し、未払いの配当370,000円は未払配当金（負債）とします。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          },
          {
            "url": "https://laws.e-gov.go.jp/law/417AC0000000086",
            "basis": "会社法第445条第4項（剰余金の配当に伴う準備金の計上）"
          },
          {
            "url": "https://laws.e-gov.go.jp/law/418M60000010013",
            "basis": "会社計算規則第22条（準備金の積立額：配当額の1/10・上限算定）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-07",
        "blockId": "K02",
        "syllabusIds": [
          "第一5ア",
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "架空領収書の読み取り",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "領収書（架空）／受取人：当店／発行者：街角広告社／但し書き：広告掲載代／領収金額：56,000円／現金で受領済み、消費税は考慮しない。当店の仕訳を記入する。",
        "accountChoices": [
          "普通預金",
          "当座預金",
          "仕入",
          "現金",
          "広告宣伝費",
          "売掛金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "広告宣伝費",
              "amount": 56000
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 56000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "広告掲載の対価を現金で支払ったので販売活動の広告宣伝費。"
          }
        ],
        "explanation": "広告掲載の対価を現金で支払ったので販売活動の広告宣伝費。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-08",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ク"
        ],
        "sourceType": "original_stage2_mock",
        "title": "保証金返還",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "店舗賃貸終了につき差入保証金36,000円のうち、原状回復の修繕費5,000円を控除した残額が普通預金に入金された。控除額は当店負担と確定。",
        "accountChoices": [
          "当座預金",
          "現金",
          "普通預金",
          "差入保証金",
          "修繕費",
          "買掛金",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 31000
            },
            {
              "account": "修繕費",
              "amount": 5000
            }
          ],
          "credit": [
            {
              "account": "差入保証金",
              "amount": 36000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "保証金の権利を全額消滅し返還額と費用を計上。"
          }
        ],
        "explanation": "保証金の権利を全額消滅し返還額と費用を計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ク",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-09",
        "blockId": "K14",
        "syllabusIds": [
          "第三3"
        ],
        "sourceType": "original_stage2_mock",
        "title": "前受収益",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "全額を受取家賃で計上済みの金額のうち翌期分30,000円が含まれている。決算整理する（前受家賃勘定を用いる）。",
        "accountChoices": [
          "当座預金",
          "売掛金",
          "前受家賃",
          "現金",
          "買掛金",
          "普通預金",
          "受取家賃"
        ],
        "answer": {
          "debit": [
            {
              "account": "受取家賃",
              "amount": 30000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 30000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "翌期の収益を当期から減らし負債にする。"
          }
        ],
        "explanation": "翌期の収益を当期から減らし負債にする。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-10",
        "blockId": "K08",
        "syllabusIds": [
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "給与支給",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "給料総額240,000円から所得税6,700円と本人負担の社会保険料22,800円を控除し、普通預金から支給。預り金は所得税預り金・社会保険料預り金を用いる。",
        "accountChoices": [
          "社会保険料預り金",
          "普通預金",
          "売掛金",
          "現金",
          "給料",
          "所得税預り金",
          "当座預金"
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
              "amount": 6700
            },
            {
              "account": "社会保険料預り金",
              "amount": 22800
            },
            {
              "account": "普通預金",
              "amount": 210500
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "給与総額を費用、手取りは210,500円、天引分を負債。"
          }
        ],
        "explanation": "給与総額を費用、手取りは210,500円、天引分を負債。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-11",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "税抜方式の返品",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "以前に掛けで売り上げた商品本体67,000円（消費税率10%）が返品された。売掛金は未回収。税抜方式。",
        "accountChoices": [
          "当座預金",
          "売掛金",
          "仮受消費税",
          "売上",
          "現金",
          "普通預金",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "売上",
              "amount": 67000
            },
            {
              "account": "仮受消費税",
              "amount": 6700
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 73700
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "元の売上仕訳を税込債権も含めて逆に処理。"
          }
        ],
        "explanation": "元の売上仕訳を税込債権も含めて逆に処理。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-12",
        "blockId": "K12",
        "syllabusIds": [
          "第二7ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "引当金設定",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "期末売掛金は420,000円、貸倒見積率5%、貸倒引当金残高は11,500円。差額補充法で設定する。",
        "accountChoices": [
          "売掛金",
          "買掛金",
          "普通預金",
          "現金",
          "貸倒引当金",
          "貸倒引当金繰入",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "貸倒引当金繰入",
              "amount": 9500
            }
          ],
          "credit": [
            {
              "account": "貸倒引当金",
              "amount": 9500
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "必要残高21,000円と既残高11,500円との差額を設定。"
          }
        ],
        "explanation": "必要残高21,000円と既残高11,500円との差額を設定。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-13",
        "blockId": "K03",
        "syllabusIds": [
          "第二1ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "現金過不足の決算",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "決算日に現金過不足の貸方残高6,800円が原因不明で残った。",
        "accountChoices": [
          "当座預金",
          "現金",
          "買掛金",
          "雑益",
          "売掛金",
          "現金過不足",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "現金過不足",
              "amount": 6800
            }
          ],
          "credit": [
            {
              "account": "雑益",
              "amount": 6800
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "原因不明の超過分は決算で雑益に振り替え、現金過不足勘定を消去。"
          }
        ],
        "explanation": "原因不明の超過分は決算で雑益に振り替え、現金過不足勘定を消去。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-14",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "借入金の返済",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "借入金360,000円を借入期間5か月、年利4%（月割）とし、元金と全期間の利息を普通預金から返済した。利息は未計上。",
        "accountChoices": [
          "当座預金",
          "借入金",
          "普通預金",
          "買掛金",
          "支払利息",
          "売掛金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "借入金",
              "amount": 360000
            },
            {
              "account": "支払利息",
              "amount": 6000
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 366000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "利息=360,000×4%×5/12=6,000円。元本と費用を区別。"
          }
        ],
        "explanation": "利息=360,000×4%×5/12=6,000円。元本と費用を区別。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-04-q1-15",
        "blockId": "K07",
        "syllabusIds": [
          "第二12イ",
          "第二12オ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品売却",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期首に備品（取得原価360,000円、売却時点の減価償却累計額144,000円）を228,000円で売却し普通預金に受け取った。間接法で減価償却累計額勘定を用いる。",
        "accountChoices": [
          "当座預金",
          "固定資産売却益",
          "普通預金",
          "売掛金",
          "備品",
          "減価償却累計額",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 228000
            },
            {
              "account": "減価償却累計額",
              "amount": 144000
            }
          ],
          "credit": [
            {
              "account": "備品",
              "amount": 360000
            },
            {
              "account": "固定資産売却益",
              "amount": 12000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "帳簿価額=360,000−144,000=216,000円。売却額との差額12,000円は売却益。"
          }
        ],
        "explanation": "帳簿価額=360,000−144,000=216,000円。売却額との差額12,000円は売却益。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      }
    ],
    "q2": [
      {
        "id": "mock-04-q2-01",
        "kind": "inventory",
        "blockIds": [
          "K11"
        ],
        "syllabusIds": [
          "第二9キ"
        ],
        "title": "移動平均法",
        "scenario": "期首20個@240円、7/3に10個@300円仕入、7/10に12個を単価400円で販売。7/20に12個@340円で仕入、7/25に10個を単価450円で販売。移動平均法。端数は生じない。",
        "tables": [
          {
            "id": "avg",
            "title": "商品有高帳等",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "7/3 移動平均単価",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-01-avg-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "7/10 払出原価",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-01-avg-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "7/20 移動平均単価",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-01-avg-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "7/25 残高原価",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-01-avg-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "当月売上総利益",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-01-avg-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-04-q2-01-avg-r1-amt",
            "tableId": "avg",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-01-avg-r2-amt",
            "tableId": "avg",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-01-avg-r3-amt",
            "tableId": "avg",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-01-avg-r4-amt",
            "tableId": "avg",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-01-avg-r5-amt",
            "tableId": "avg",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-04-q2-01-avg-r1-amt": 260,
          "mock-04-q2-01-avg-r2-amt": 3120,
          "mock-04-q2-01-avg-r3-amt": 292,
          "mock-04-q2-01-avg-r4-amt": 5840,
          "mock-04-q2-01-avg-r5-amt": 3260
        },
        "explanation": {
          "mock-04-q2-01-avg-r1-amt": "(20×240＋10×300)÷30",
          "mock-04-q2-01-avg-r2-amt": "12×260",
          "mock-04-q2-01-avg-r3-amt": "(18×260＋12×340)÷30",
          "mock-04-q2-01-avg-r4-amt": "20×292",
          "mock-04-q2-01-avg-r5-amt": "12×400＋10×450−3120−2920"
        },
        "scoreByCell": {
          "mock-04-q2-01-avg-r1-amt": 2,
          "mock-04-q2-01-avg-r2-amt": 2,
          "mock-04-q2-01-avg-r3-amt": 2,
          "mock-04-q2-01-avg-r4-amt": 2,
          "mock-04-q2-01-avg-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9キ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      },
      {
        "id": "mock-04-q2-02",
        "kind": "accrual",
        "blockIds": [
          "K14"
        ],
        "syllabusIds": [
          "第三3",
          "第三8ア"
        ],
        "title": "前払家賃",
        "scenario": "3月決算。7月1日、向こう12か月分の家賃252,000円を現金で支払い、全額支払家賃で処理。当期分と翌期分を月割。前払家賃勘定を使用し翌期首に再振替する。期首に前払・未払の家賃残高はない。",
        "tables": [
          {
            "id": "rent",
            "title": "家賃勘定",
            "columns": [
              {
                "id": "amt",
                "label": "金額・科目"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "1か月分",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-02-rent-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "当期の7月～3月分",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-02-rent-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "翌期分",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-02-rent-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "3月末整理仕訳で借記する科目",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-02-rent-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "翌期首再振替で借記する科目",
                "values": {
                  "amt": {
                    "cellId": "mock-04-q2-02-rent-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-04-q2-02-rent-r1-amt",
            "tableId": "rent",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-02-rent-r2-amt",
            "tableId": "rent",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-02-rent-r3-amt",
            "tableId": "rent",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-04-q2-02-rent-r4-amt",
            "tableId": "rent",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "text",
            "unit": ""
          },
          {
            "id": "mock-04-q2-02-rent-r5-amt",
            "tableId": "rent",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "text",
            "unit": ""
          }
        ],
        "answerKey": {
          "mock-04-q2-02-rent-r1-amt": 21000,
          "mock-04-q2-02-rent-r2-amt": 189000,
          "mock-04-q2-02-rent-r3-amt": 63000,
          "mock-04-q2-02-rent-r4-amt": "前払家賃",
          "mock-04-q2-02-rent-r5-amt": "支払家賃"
        },
        "explanation": {
          "mock-04-q2-02-rent-r1-amt": "252000÷12=21000円/月。当期9か月と翌期3か月に分ける。",
          "mock-04-q2-02-rent-r2-amt": "252000÷12=21000円/月。当期9か月と翌期3か月に分ける。",
          "mock-04-q2-02-rent-r3-amt": "252000÷12=21000円/月。当期9か月と翌期3か月に分ける。",
          "mock-04-q2-02-rent-r4-amt": "翌期分は資産。",
          "mock-04-q2-02-rent-r5-amt": "整理仕訳の逆として当期費用に戻す。"
        },
        "scoreByCell": {
          "mock-04-q2-02-rent-r1-amt": 2,
          "mock-04-q2-02-rent-r2-amt": 2,
          "mock-04-q2-02-rent-r3-amt": 2,
          "mock-04-q2-02-rent-r4-amt": 2,
          "mock-04-q2-02-rent-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三8ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      }
    ],
    "q3": {
      "id": "mock-04-q3-01",
      "kind": "financial_statements",
      "blockIds": [
        "K07",
        "K09",
        "K11",
        "K12",
        "K13",
        "K14",
        "K15"
      ],
      "syllabusIds": [
        "第二12オ",
        "第二21イ",
        "第二21ウ",
        "第二9ア",
        "第二7ア",
        "第三1",
        "第三2",
        "第三3",
        "第三4",
        "第三9"
      ],
      "title": "期中取得を含む貸借対照表・損益計算書",
      "scenario": "株式会社青葉企画（架空）、3月31日決算、会計期間4月1日～3月31日。各表で金額は円、記入なしは0。以下の整理前試算表と決算整理事項を用いて指定の表の空欄を埋める。整理事項以外に修正はない。\n①期末商品棚卸高 122,000円。三分法、仕入勘定で売上原価を算定。\n②売掛金期末残高の3%を貸倒引当金として差額補充法で計上。\n③備品のうち120,000円は当期10月1日取得、残りは期首から保有。耐用年数6年、残存価額0、定額法・間接法（月割）。\n④支払家賃のうち翌期分18,000円を前払家賃へ。\n⑤受取家賃のうち翌期分9,000円を前受家賃へ。\n⑥消耗品費のうち未使用分8,000円を貯蔵品へ。\n⑦借入金利息の当期未払・未計上分6,000円を未払利息へ。\n⑧消費税を税抜方式で精算。仮払・仮受額はTB記載。\n⑨当期法人税等の確定額56,000円。中間納付額は仮払法人税等に含まれる。",
      "tables": [
        {
          "id": "before",
          "title": "決算整理前残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "a00",
              "label": "現金",
              "values": {
                "debit": 147000,
                "credit": 0
              }
            },
            {
              "id": "a01",
              "label": "普通預金",
              "values": {
                "debit": 600000,
                "credit": 0
              }
            },
            {
              "id": "a02",
              "label": "売掛金",
              "values": {
                "debit": 350000,
                "credit": 0
              }
            },
            {
              "id": "a03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": 8000
              }
            },
            {
              "id": "a04",
              "label": "繰越商品",
              "values": {
                "debit": 97000,
                "credit": 0
              }
            },
            {
              "id": "a05",
              "label": "備品",
              "values": {
                "debit": 840000,
                "credit": 0
              }
            },
            {
              "id": "a06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": 140000
              }
            },
            {
              "id": "a07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": 249000
              }
            },
            {
              "id": "a08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": 300000
              }
            },
            {
              "id": "a09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": 828000
              }
            },
            {
              "id": "a10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": 80000
              }
            },
            {
              "id": "a11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": 1860000
              }
            },
            {
              "id": "a12",
              "label": "仕入",
              "values": {
                "debit": 945000,
                "credit": 0
              }
            },
            {
              "id": "a13",
              "label": "給料",
              "values": {
                "debit": 300000,
                "credit": 0
              }
            },
            {
              "id": "a14",
              "label": "支払家賃",
              "values": {
                "debit": 216000,
                "credit": 0
              }
            },
            {
              "id": "a15",
              "label": "通信費",
              "values": {
                "debit": 66000,
                "credit": 0
              }
            },
            {
              "id": "a16",
              "label": "消耗品費",
              "values": {
                "debit": 28000,
                "credit": 0
              }
            },
            {
              "id": "a17",
              "label": "支払利息",
              "values": {
                "debit": 18000,
                "credit": 0
              }
            },
            {
              "id": "a18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": 90000
              }
            },
            {
              "id": "a19",
              "label": "仮払消費税",
              "values": {
                "debit": 81000,
                "credit": 0
              }
            },
            {
              "id": "a20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 161000
              }
            },
            {
              "id": "a21",
              "label": "仮払法人税等",
              "values": {
                "debit": 28000,
                "credit": 0
              }
            },
            {
              "id": "total",
              "label": "合計",
              "values": {
                "debit": 3716000,
                "credit": 3716000
              }
            }
          ]
        },
        {
          "id": "pl",
          "title": "損益計算書（勘定式）",
          "columns": [
            {
              "id": "debit",
              "label": "費用・利益"
            },
            {
              "id": "credit",
              "label": "収益"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "売上原価",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r00-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r01",
              "label": "給料",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r01-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r02",
              "label": "支払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r02-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r03",
              "label": "通信費",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r03-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r04",
              "label": "消耗品費",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r04-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r05",
              "label": "支払利息",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r05-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r06",
              "label": "貸倒引当金繰入",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r06-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r07",
              "label": "減価償却費",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r07-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r08",
              "label": "法人税等",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-r08-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r09",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-pl-r09-credit"
                }
              }
            },
            {
              "id": "r10",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-pl-r10-credit"
                }
              }
            },
            {
              "id": "profit",
              "label": "当期純利益",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-pl-profit-debit"
                },
                "credit": 0
              }
            }
          ]
        },
        {
          "id": "bs",
          "title": "貸借対照表（勘定式・評価勘定控除別掲）",
          "columns": [
            {
              "id": "debit",
              "label": "資産"
            },
            {
              "id": "credit",
              "label": "負債・純資産"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "現金",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r00-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r01",
              "label": "普通預金",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r01-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r02",
              "label": "売掛金",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r02-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r03",
              "label": "貸倒引当金（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r03-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r04",
              "label": "繰越商品",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r04-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r05",
              "label": "備品",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r05-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r06",
              "label": "備品減価償却累計額（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r06-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r07",
              "label": "前払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r07-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r08",
              "label": "貯蔵品",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-r08-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r09",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r09-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r10",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r10-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r11",
              "label": "前受家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r11-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r12",
              "label": "未払利息",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r12-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r13",
              "label": "未払消費税",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r13-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r14",
              "label": "未払法人税等",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r14-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r15",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r15-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r16",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-04-q3-01-bs-r16-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "total",
              "label": "資産合計（控除後）・負債純資産合計",
              "values": {
                "debit": {
                  "cellId": "mock-04-q3-01-bs-total-debit"
                },
                "credit": "提出後表示"
              }
            }
          ]
        }
      ],
      "cells": [
        {
          "id": "mock-04-q3-01-pl-r00-debit",
          "tableId": "pl",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r01-debit",
          "tableId": "pl",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r02-debit",
          "tableId": "pl",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r03-debit",
          "tableId": "pl",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r04-debit",
          "tableId": "pl",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r05-debit",
          "tableId": "pl",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r06-debit",
          "tableId": "pl",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r07-debit",
          "tableId": "pl",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r08-debit",
          "tableId": "pl",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r09-credit",
          "tableId": "pl",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-r10-credit",
          "tableId": "pl",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-pl-profit-debit",
          "tableId": "pl",
          "rowId": "profit",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r00-debit",
          "tableId": "bs",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r01-debit",
          "tableId": "bs",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r02-debit",
          "tableId": "bs",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r03-debit",
          "tableId": "bs",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r04-debit",
          "tableId": "bs",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r05-debit",
          "tableId": "bs",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r06-debit",
          "tableId": "bs",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r07-debit",
          "tableId": "bs",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r08-debit",
          "tableId": "bs",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r09-credit",
          "tableId": "bs",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r10-credit",
          "tableId": "bs",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r11-credit",
          "tableId": "bs",
          "rowId": "r11",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r12-credit",
          "tableId": "bs",
          "rowId": "r12",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r13-credit",
          "tableId": "bs",
          "rowId": "r13",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r14-credit",
          "tableId": "bs",
          "rowId": "r14",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r15-credit",
          "tableId": "bs",
          "rowId": "r15",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-r16-credit",
          "tableId": "bs",
          "rowId": "r16",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-04-q3-01-bs-total-debit",
          "tableId": "bs",
          "rowId": "total",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        }
      ],
      "answerKey": {
        "mock-04-q3-01-pl-r00-debit": 920000,
        "mock-04-q3-01-pl-r01-debit": 300000,
        "mock-04-q3-01-pl-r02-debit": 198000,
        "mock-04-q3-01-pl-r03-debit": 66000,
        "mock-04-q3-01-pl-r04-debit": 20000,
        "mock-04-q3-01-pl-r05-debit": 24000,
        "mock-04-q3-01-pl-r06-debit": 2500,
        "mock-04-q3-01-pl-r07-debit": 130000,
        "mock-04-q3-01-pl-r08-debit": 56000,
        "mock-04-q3-01-pl-r09-credit": 1860000,
        "mock-04-q3-01-pl-r10-credit": 81000,
        "mock-04-q3-01-pl-profit-debit": 224500,
        "mock-04-q3-01-bs-r00-debit": 147000,
        "mock-04-q3-01-bs-r01-debit": 600000,
        "mock-04-q3-01-bs-r02-debit": 350000,
        "mock-04-q3-01-bs-r03-debit": 10500,
        "mock-04-q3-01-bs-r04-debit": 122000,
        "mock-04-q3-01-bs-r05-debit": 840000,
        "mock-04-q3-01-bs-r06-debit": 270000,
        "mock-04-q3-01-bs-r07-debit": 18000,
        "mock-04-q3-01-bs-r08-debit": 8000,
        "mock-04-q3-01-bs-r09-credit": 249000,
        "mock-04-q3-01-bs-r10-credit": 300000,
        "mock-04-q3-01-bs-r11-credit": 9000,
        "mock-04-q3-01-bs-r12-credit": 6000,
        "mock-04-q3-01-bs-r13-credit": 80000,
        "mock-04-q3-01-bs-r14-credit": 28000,
        "mock-04-q3-01-bs-r15-credit": 828000,
        "mock-04-q3-01-bs-r16-credit": 304500,
        "mock-04-q3-01-bs-total-debit": 1804500
      },
      "explanation": {
        "mock-04-q3-01-pl-r00-debit": "仕入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r01-debit": "給料の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r02-debit": "支払家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r03-debit": "通信費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r04-debit": "消耗品費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r05-debit": "支払利息の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r06-debit": "貸倒引当金繰入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r07-debit": "減価償却費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r08-debit": "法人税等の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r09-credit": "売上の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-r10-credit": "受取家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-04-q3-01-pl-profit-debit": "収益合計－費用合計。",
        "mock-04-q3-01-bs-r00-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r01-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r02-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r03-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r04-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r05-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r06-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r07-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r08-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r09-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r10-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r11-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r12-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r13-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r14-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r15-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-04-q3-01-bs-r16-credit": "当期純利益を加算した期末残高。",
        "mock-04-q3-01-bs-total-debit": "資産残高から評価勘定を控除した金額。"
      },
      "scoreByCell": {
        "mock-04-q3-01-pl-r00-debit": 2,
        "mock-04-q3-01-pl-r01-debit": 2,
        "mock-04-q3-01-pl-r02-debit": 2,
        "mock-04-q3-01-pl-r03-debit": 2,
        "mock-04-q3-01-pl-r04-debit": 2,
        "mock-04-q3-01-pl-r05-debit": 1,
        "mock-04-q3-01-pl-r06-debit": 1,
        "mock-04-q3-01-pl-r07-debit": 1,
        "mock-04-q3-01-pl-r08-debit": 1,
        "mock-04-q3-01-pl-r09-credit": 1,
        "mock-04-q3-01-pl-r10-credit": 1,
        "mock-04-q3-01-pl-profit-debit": 1,
        "mock-04-q3-01-bs-r00-debit": 1,
        "mock-04-q3-01-bs-r01-debit": 1,
        "mock-04-q3-01-bs-r02-debit": 1,
        "mock-04-q3-01-bs-r03-debit": 1,
        "mock-04-q3-01-bs-r04-debit": 1,
        "mock-04-q3-01-bs-r05-debit": 1,
        "mock-04-q3-01-bs-r06-debit": 1,
        "mock-04-q3-01-bs-r07-debit": 1,
        "mock-04-q3-01-bs-r08-debit": 1,
        "mock-04-q3-01-bs-r09-credit": 1,
        "mock-04-q3-01-bs-r10-credit": 1,
        "mock-04-q3-01-bs-r11-credit": 1,
        "mock-04-q3-01-bs-r12-credit": 1,
        "mock-04-q3-01-bs-r13-credit": 1,
        "mock-04-q3-01-bs-r14-credit": 1,
        "mock-04-q3-01-bs-r15-credit": 1,
        "mock-04-q3-01-bs-r16-credit": 1,
        "mock-04-q3-01-bs-total-debit": 1
      },
      "sourceRefs": [
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二12オ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21イ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21ウ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二9ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二7ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三1",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三2",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三3",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三4",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三9",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
          "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
        }
      ],
      "maxScore": 35,
      "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。",
      "adjustmentEntries": [
        {
          "title": "期首商品振替",
          "debit": [
            {
              "account": "仕入",
              "amount": 97000
            }
          ],
          "credit": [
            {
              "account": "繰越商品",
              "amount": 97000
            }
          ],
          "explanation": "期首商品を仕入へ振替"
        },
        {
          "title": "期末商品振替",
          "debit": [
            {
              "account": "繰越商品",
              "amount": 122000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 122000
            }
          ],
          "explanation": "期末在庫を資産に戻す"
        },
        {
          "title": "貸倒引当金差額補充",
          "debit": [
            {
              "account": "貸倒引当金繰入",
              "amount": 2500
            }
          ],
          "credit": [
            {
              "account": "貸倒引当金",
              "amount": 2500
            }
          ],
          "explanation": "売掛金350,000円×3%=必要額10,500円、既額8,000円との差"
        },
        {
          "title": "減価償却",
          "debit": [
            {
              "account": "減価償却費",
              "amount": 130000
            }
          ],
          "credit": [
            {
              "account": "備品減価償却累計額",
              "amount": 130000
            }
          ],
          "explanation": "当期の期間に対応する償却費130,000円"
        },
        {
          "title": "前払家賃",
          "debit": [
            {
              "account": "前払家賃",
              "amount": 18000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 18000
            }
          ],
          "explanation": "翌期分を当期費用から取り除く"
        },
        {
          "title": "前受家賃",
          "debit": [
            {
              "account": "受取家賃",
              "amount": 9000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 9000
            }
          ],
          "explanation": "翌期収益を負債へ"
        },
        {
          "title": "未使用消耗品",
          "debit": [
            {
              "account": "貯蔵品",
              "amount": 8000
            }
          ],
          "credit": [
            {
              "account": "消耗品費",
              "amount": 8000
            }
          ],
          "explanation": "未使用分は資産"
        },
        {
          "title": "未払利息",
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
          ],
          "explanation": "未計上当期分を費用に加える"
        },
        {
          "title": "消費税精算",
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 161000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 81000
            },
            {
              "account": "未払消費税",
              "amount": 80000
            }
          ],
          "explanation": "仮受額から仮払額を差し引き負債にする"
        },
        {
          "title": "法人税等確定",
          "debit": [
            {
              "account": "法人税等",
              "amount": 56000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 28000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ],
          "explanation": "費用総額を認識、納付済額を控除"
        }
      ],
      "verification": {
        "unadjustedDebits": 3716000,
        "unadjustedCredits": 3716000,
        "adjustmentDebit": 609500,
        "adjustmentCredit": 609500,
        "adjustedDebit": 3801500,
        "adjustedCredit": 3801500,
        "revenue": 1941000,
        "expenses": 1716500,
        "netIncome": 224500,
        "assetsNet": 1804500,
        "liabilitiesPlusEquity": 1804500
      }
    },
    "scoringNote": "練習用独自採点。第1問は仕訳1問全部正解で3点。第2問20点、第3問35点は所定セルの独自配点。公式の部分点詳細は非公表。70点合格目安、独自結果と公式採点は区別。タイトル（論点の目印）・解答・解説・検算メタデータは提出まで非表示。Q3の「提出後表示」セルは練習採点対象外。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
        "basis": "形式のみ参照。問題・解答は独自制作。"
      },
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/class3/exam",
        "basis": "公式試験時間・合格基準"
      },
      {
        "url": "https://www.kentei.ne.jp/51504",
        "basis": "2027年4月以降の改定は適用しない"
      }
    ],
    "status": "original_practice",
    "revision": 1
  },
  {
    "id": "mock-05",
    "title": "第5回 完全新作模擬試験",
    "schemaVersion": "1.0",
    "examScope": "2026年度適用・2022年度版（2027年1月試験）",
    "durationMinutes": 60,
    "sectionWeights": {
      "q1": 45,
      "q2": 20,
      "q3": 35
    },
    "q1Ids": [
      "mock-05-q1-01",
      "mock-05-q1-02",
      "mock-05-q1-03",
      "mock-05-q1-04",
      "mock-05-q1-05",
      "mock-05-q1-06",
      "mock-05-q1-07",
      "mock-05-q1-08",
      "mock-05-q1-09",
      "mock-05-q1-10",
      "mock-05-q1-11",
      "mock-05-q1-12",
      "mock-05-q1-13",
      "mock-05-q1-14",
      "mock-05-q1-15"
    ],
    "q2Ids": [
      "mock-05-q2-01",
      "mock-05-q2-02"
    ],
    "q3Ids": [
      "mock-05-q3-01"
    ],
    "q1": [
      {
        "id": "mock-05-q1-01",
        "blockId": "K05",
        "syllabusIds": [
          "第二4キ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "商品券換金",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "他社発行の商品券を受取商品券勘定に計上していたうち42,000円を発行会社が普通預金に振り込んだ。手数料なし。",
        "accountChoices": [
          "現金",
          "買掛金",
          "売掛金",
          "受取商品券",
          "当座預金",
          "普通預金",
          "仕入"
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
              "account": "受取商品券",
              "amount": 42000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "既計上の債権が預金へ変わる。売上は再計上しない。"
          }
        ],
        "explanation": "既計上の債権が預金へ変わる。売上は再計上しない。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4キ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-02",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "消費税差引",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "決算時、仮受消費税残高49,000円、仮払消費税残高18,000円を整理する。税抜方式。",
        "accountChoices": [
          "売掛金",
          "未払消費税",
          "現金",
          "普通預金",
          "当座預金",
          "仮払消費税",
          "仮受消費税"
        ],
        "answer": {
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 49000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 18000
            },
            {
              "account": "未払消費税",
              "amount": 31000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "差額31,000円が納付予定の負債。"
          }
        ],
        "explanation": "差額31,000円が納付予定の負債。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-03",
        "blockId": "K12",
        "syllabusIds": [
          "第二7ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "貸倒発生",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "前期発生の売掛金44,000円が全額貸し倒れた。貸倒引当金の残額24,000円がある。",
        "accountChoices": [
          "現金",
          "貸倒引当金",
          "貸倒損失",
          "売掛金",
          "当座預金",
          "買掛金",
          "普通預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "貸倒引当金",
              "amount": 24000
            },
            {
              "account": "貸倒損失",
              "amount": 20000
            }
          ],
          "credit": [
            {
              "account": "売掛金",
              "amount": 44000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "前期の債権なので引当金から先に補い、不足分を当期費用。"
          }
        ],
        "explanation": "前期の債権なので引当金から先に補い、不足分を当期費用。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-04",
        "blockId": "K04",
        "syllabusIds": [
          "第二6ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "カード販売",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品108,000円をカードで販売した。信販手数料2%を販売時に費用として計上し差し引く。税は考慮しない。",
        "accountChoices": [
          "普通預金",
          "クレジット売掛金",
          "現金",
          "支払手数料",
          "売掛金",
          "売上",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "クレジット売掛金",
              "amount": 105840
            },
            {
              "account": "支払手数料",
              "amount": 2160
            }
          ],
          "credit": [
            {
              "account": "売上",
              "amount": 108000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "手数料=108,000×2%=2,160円、差引債権=105,840円。"
          }
        ],
        "explanation": "手数料=108,000×2%=2,160円、差引債権=105,840円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-05",
        "blockId": "K08",
        "syllabusIds": [
          "第二20"
        ],
        "sourceType": "original_stage2_mock",
        "title": "社会保険料納付",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "従業員負担の社会保険料預り金23,800円と会社負担分24,800円を合わせ普通預金から納付。",
        "accountChoices": [
          "買掛金",
          "法定福利費",
          "普通預金",
          "当座預金",
          "売掛金",
          "社会保険料預り金",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "社会保険料預り金",
              "amount": 23800
            },
            {
              "account": "法定福利費",
              "amount": 24800
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 48600
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "本人分は預り金の消滅、会社負担分のみ法定福利費。"
          }
        ],
        "explanation": "本人分は預り金の消滅、会社負担分のみ法定福利費。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-06",
        "blockId": "K09",
        "syllabusIds": [
          "第二21ウ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "消費税を伴う仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品本体74,000円と消費税10%を合わせ、掛けで仕入れた。税抜方式。",
        "accountChoices": [
          "買掛金",
          "普通預金",
          "当座預金",
          "仕入",
          "売掛金",
          "仮払消費税",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 74000
            },
            {
              "account": "仮払消費税",
              "amount": 7400
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 81400
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "税額7,400円を仮払消費税。買掛金は税込。"
          }
        ],
        "explanation": "税額7,400円を仮払消費税。買掛金は税込。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-07",
        "blockId": "K14",
        "syllabusIds": [
          "第三3"
        ],
        "sourceType": "original_stage2_mock",
        "title": "再振替",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "前期末に計上した前払家賃36,000円につき当期首の再振替を行う。",
        "accountChoices": [
          "現金",
          "売掛金",
          "当座預金",
          "前払家賃",
          "普通預金",
          "支払家賃",
          "買掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "支払家賃",
              "amount": 36000
            }
          ],
          "credit": [
            {
              "account": "前払家賃",
              "amount": 36000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "前期末処理を逆仕訳し、当期費用に戻す。"
          }
        ],
        "explanation": "前期末処理を逆仕訳し、当期費用に戻す。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-08",
        "blockId": "K07",
        "syllabusIds": [
          "第二12イ",
          "第二12オ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品売却",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "期首に備品（取得原価420,000円、売却時点の減価償却累計額168,000円）を238,000円で売却し普通預金に受け取った。間接法で減価償却累計額勘定を用いる。",
        "accountChoices": [
          "当座預金",
          "固定資産売却損",
          "普通預金",
          "減価償却累計額",
          "売掛金",
          "備品",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 238000
            },
            {
              "account": "減価償却累計額",
              "amount": 168000
            },
            {
              "account": "固定資産売却損",
              "amount": 14000
            }
          ],
          "credit": [
            {
              "account": "備品",
              "amount": 420000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "帳簿価額=420,000−168,000=252,000円。売却額との差額14,000円は売却損。"
          }
        ],
        "explanation": "帳簿価額=420,000−168,000=252,000円。売却額との差額14,000円は売却損。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-09",
        "blockId": "K06",
        "syllabusIds": [
          "第二5カ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "手形貸付",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "取引先へ金銭111,500円を普通預金から貸し付け、同額の約束手形を受け取った。",
        "accountChoices": [
          "売掛金",
          "手形貸付金",
          "普通預金",
          "当座預金",
          "買掛金",
          "仕入",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "手形貸付金",
              "amount": 111500
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 111500
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "商品代金でなく金銭貸付に係る手形なので手形貸付金。"
          }
        ],
        "explanation": "商品代金でなく金銭貸付に係る手形なので手形貸付金。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5カ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-10",
        "blockId": "K07",
        "syllabusIds": [
          "第二12ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "備品取得",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "事務用備品を本体180,000円で購入し代金は翌月支払う。設置費10,000円を現金で支払った。税は考慮しない。",
        "accountChoices": [
          "未払金",
          "備品",
          "現金",
          "売掛金",
          "買掛金",
          "普通預金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "備品",
              "amount": 190000
            }
          ],
          "credit": [
            {
              "account": "未払金",
              "amount": 180000
            },
            {
              "account": "現金",
              "amount": 10000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。"
          }
        ],
        "explanation": "使用可能にするための支出は取得原価。商品売買以外の未払いは未払金。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-11",
        "blockId": "K04",
        "syllabusIds": [
          "第二9ア",
          "第二3ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "商品仕入",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "商品を76,400円で掛仕入し、当店負担の引取運賃3,800円を現金で支払った（三分法）。",
        "accountChoices": [
          "売掛金",
          "売上",
          "買掛金",
          "普通預金",
          "当座預金",
          "仕入",
          "現金"
        ],
        "answer": {
          "debit": [
            {
              "account": "仕入",
              "amount": 80200
            }
          ],
          "credit": [
            {
              "account": "買掛金",
              "amount": 76400
            },
            {
              "account": "現金",
              "amount": 3800
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "引取運賃は当店負担の取得付随費用。仕入=76,400+3,800=80,200円。"
          }
        ],
        "explanation": "引取運賃は当店負担の取得付随費用。仕入=76,400+3,800=80,200円。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-12",
        "blockId": "K05",
        "syllabusIds": [
          "第二4ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "貸付金の回収",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "貸付金420,000円を貸付期間6か月、年利4%（月割）で貸し付けていた。本日、元金と全期間の利息が普通預金に入金された。利息は未計上。",
        "accountChoices": [
          "受取利息",
          "普通預金",
          "貸付金",
          "買掛金",
          "現金",
          "売掛金",
          "当座預金"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 428400
            }
          ],
          "credit": [
            {
              "account": "貸付金",
              "amount": 420000
            },
            {
              "account": "受取利息",
              "amount": 8400
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "利息=420,000×4%×6/12=8,400円。貸付金消滅と受取利息計上。"
          }
        ],
        "explanation": "利息=420,000×4%×6/12=8,400円。貸付金消滅と受取利息計上。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-13",
        "blockId": "K10",
        "syllabusIds": [
          "第四1イ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "増資",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "株式会社が増資を行い、株式発行に伴う払込額420,000円を普通預金に受け入れ、全額を資本金とした。",
        "accountChoices": [
          "買掛金",
          "当座預金",
          "資本金",
          "売掛金",
          "現金",
          "普通預金",
          "仕入"
        ],
        "answer": {
          "debit": [
            {
              "account": "普通預金",
              "amount": 420000
            }
          ],
          "credit": [
            {
              "account": "資本金",
              "amount": 420000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "株式払込みは売上でなく出資。"
          }
        ],
        "explanation": "株式払込みは売上でなく出資。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第四1イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-14",
        "blockId": "K02",
        "syllabusIds": [
          "第一5ア",
          "第二9ア"
        ],
        "sourceType": "original_stage2_mock",
        "title": "架空振込控の読み取り",
        "category": "模擬試験",
        "difficulty": 3,
        "prompt": "下記の架空の振込控により買掛金の支払を仕訳する。振込先：鈴峰商事／摘要：商品代金／振込金額：64,000円／当店負担振込手数料：1,280円／合計口座引落：65,280円／口座：普通預金。",
        "accountChoices": [
          "当座預金",
          "買掛金",
          "普通預金",
          "支払手数料",
          "現金",
          "売掛金",
          "仕入"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 64000
            },
            {
              "account": "支払手数料",
              "amount": 1280
            }
          ],
          "credit": [
            {
              "account": "普通預金",
              "amount": 65280
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。"
          }
        ],
        "explanation": "買掛金の消滅と金融機関手数料を分け、控えの合計引落額を預金減少に記録。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      },
      {
        "id": "mock-05-q1-15",
        "blockId": "K03",
        "syllabusIds": [
          "第二1エ"
        ],
        "sourceType": "original_stage2_mock",
        "title": "小切手の振出",
        "category": "模擬試験",
        "difficulty": 2,
        "prompt": "買掛金75,000円の支払のため自己振出小切手を交付した。預金残高は十分である。",
        "accountChoices": [
          "買掛金",
          "当座預金",
          "普通預金",
          "現金",
          "仕入",
          "売上",
          "売掛金"
        ],
        "answer": {
          "debit": [
            {
              "account": "買掛金",
              "amount": 75000
            }
          ],
          "credit": [
            {
              "account": "当座預金",
              "amount": 75000
            }
          ]
        },
        "points": [
          {
            "element": "仕訳",
            "text": "買掛金を消滅、自己振出小切手により当座預金を減少。"
          }
        ],
        "explanation": "買掛金を消滅、自己振出小切手により当座預金を減少。",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1エ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
            "basis": "標準・許容勘定科目（問題指定優先）"
          }
        ],
        "score": 3
      }
    ],
    "q2": [
      {
        "id": "mock-05-q2-01",
        "kind": "equity_ledger",
        "blockIds": [
          "K10",
          "K16"
        ],
        "syllabusIds": [
          "第四1イ",
          "第四3ア",
          "第四3イ",
          "第四4ア",
          "第三6"
        ],
        "title": "株主資本関連元帳",
        "scenario": "期首資本金500,000円、利益準備金22,000円、繰越利益剰余金160,000円。増資120,000円（全額資本金）、配当30,000円決議、同時に利益準備金3,000円積立。当期純利益75,000円を振り替えた。配当は期末まで未払い。",
        "tables": [
          {
            "id": "eq",
            "title": "株主資本関連元帳",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "期末資本金",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-01-eq-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "期末利益準備金",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-01-eq-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "期末繰越利益剰余金",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-01-eq-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "期末未払配当金",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-01-eq-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "期末純資産合計",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-01-eq-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-05-q2-01-eq-r1-amt",
            "tableId": "eq",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-01-eq-r2-amt",
            "tableId": "eq",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-01-eq-r3-amt",
            "tableId": "eq",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-01-eq-r4-amt",
            "tableId": "eq",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-01-eq-r5-amt",
            "tableId": "eq",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-05-q2-01-eq-r1-amt": 620000,
          "mock-05-q2-01-eq-r2-amt": 25000,
          "mock-05-q2-01-eq-r3-amt": 202000,
          "mock-05-q2-01-eq-r4-amt": 30000,
          "mock-05-q2-01-eq-r5-amt": 847000
        },
        "explanation": {
          "mock-05-q2-01-eq-r1-amt": "500000＋120000",
          "mock-05-q2-01-eq-r2-amt": "22000＋3000",
          "mock-05-q2-01-eq-r3-amt": "160000−30000−3000＋75000",
          "mock-05-q2-01-eq-r4-amt": "決議済・未払い",
          "mock-05-q2-01-eq-r5-amt": "620000＋25000＋202000"
        },
        "scoreByCell": {
          "mock-05-q2-01-eq-r1-amt": 2,
          "mock-05-q2-01-eq-r2-amt": 2,
          "mock-05-q2-01-eq-r3-amt": 2,
          "mock-05-q2-01-eq-r4-amt": 2,
          "mock-05-q2-01-eq-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第四1イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3イ",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四4ア",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三6",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      },
      {
        "id": "mock-05-q2-02",
        "kind": "trial_balance",
        "blockIds": [
          "K13"
        ],
        "syllabusIds": [
          "第三1"
        ],
        "title": "試算表の集計",
        "scenario": "期首残高なしの練習用勘定。現金120,000円を資本金として出資。現金で商品30,000円を仕入、掛けで商品50,000円を売上、現金で通信費5,000円を支払う。三分法、整理前。各残高を入力。",
        "tables": [
          {
            "id": "tb",
            "title": "残高試算表",
            "columns": [
              {
                "id": "amt",
                "label": "円"
              }
            ],
            "rows": [
              {
                "id": "r1",
                "label": "現金借方残高",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-02-tb-r1-amt"
                  }
                }
              },
              {
                "id": "r2",
                "label": "売掛金借方残高",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-02-tb-r2-amt"
                  }
                }
              },
              {
                "id": "r3",
                "label": "仕入借方残高",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-02-tb-r3-amt"
                  }
                }
              },
              {
                "id": "r4",
                "label": "通信費借方残高",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-02-tb-r4-amt"
                  }
                }
              },
              {
                "id": "r5",
                "label": "合計残高試算表の借方残高合計",
                "values": {
                  "amt": {
                    "cellId": "mock-05-q2-02-tb-r5-amt"
                  }
                }
              }
            ]
          }
        ],
        "cells": [
          {
            "id": "mock-05-q2-02-tb-r1-amt",
            "tableId": "tb",
            "rowId": "r1",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-02-tb-r2-amt",
            "tableId": "tb",
            "rowId": "r2",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-02-tb-r3-amt",
            "tableId": "tb",
            "rowId": "r3",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-02-tb-r4-amt",
            "tableId": "tb",
            "rowId": "r4",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          },
          {
            "id": "mock-05-q2-02-tb-r5-amt",
            "tableId": "tb",
            "rowId": "r5",
            "columnId": "amt",
            "inputType": "number",
            "unit": "円"
          }
        ],
        "answerKey": {
          "mock-05-q2-02-tb-r1-amt": 85000,
          "mock-05-q2-02-tb-r2-amt": 50000,
          "mock-05-q2-02-tb-r3-amt": 30000,
          "mock-05-q2-02-tb-r4-amt": 5000,
          "mock-05-q2-02-tb-r5-amt": 170000
        },
        "explanation": {
          "mock-05-q2-02-tb-r1-amt": "120000−30000−5000",
          "mock-05-q2-02-tb-r2-amt": "掛売上",
          "mock-05-q2-02-tb-r3-amt": "現金仕入",
          "mock-05-q2-02-tb-r4-amt": "現金支払",
          "mock-05-q2-02-tb-r5-amt": "85000＋50000＋30000＋5000。貸方資本金120000と売上50000に一致。"
        },
        "scoreByCell": {
          "mock-05-q2-02-tb-r1-amt": 2,
          "mock-05-q2-02-tb-r2-amt": 2,
          "mock-05-q2-02-tb-r3-amt": 2,
          "mock-05-q2-02-tb-r4-amt": 2,
          "mock-05-q2-02-tb-r5-amt": 2
        },
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三1",
            "basis": "2026年度適用の公式出題範囲"
          },
          {
            "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
            "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
          }
        ],
        "maxScore": 10,
        "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。"
      }
    ],
    "q3": {
      "id": "mock-05-q3-01",
      "kind": "financial_statements",
      "blockIds": [
        "K07",
        "K09",
        "K11",
        "K12",
        "K13",
        "K14",
        "K15"
      ],
      "syllabusIds": [
        "第二12オ",
        "第二21イ",
        "第二21ウ",
        "第二9ア",
        "第二7ア",
        "第三1",
        "第三2",
        "第三3",
        "第三4",
        "第三9"
      ],
      "title": "総合決算（貸借対照表・損益計算書）",
      "scenario": "株式会社青葉企画（架空）、3月31日決算、会計期間4月1日～3月31日。各表で金額は円、記入なしは0。以下の整理前試算表と決算整理事項を用いて指定の表の空欄を埋める。整理事項以外に修正はない。\n①期末商品棚卸高 130,000円。三分法、仕入勘定で売上原価を算定。\n②売掛金期末残高の3%を貸倒引当金として差額補充法で計上。\n③備品のうち120,000円は当期10月1日取得、残りは期首から保有。耐用年数6年、残存価額0、定額法・間接法（月割）。\n④支払家賃のうち翌期分20,000円を前払家賃へ。\n⑤受取家賃のうち翌期分10,000円を前受家賃へ。\n⑥消耗品費のうち未使用分9,000円を貯蔵品へ。\n⑦借入金利息の当期未払・未計上分7,000円を未払利息へ。\n⑧消費税を税抜方式で精算。仮払・仮受額はTB記載。\n⑨当期法人税等の確定額60,000円。中間納付額は仮払法人税等に含まれる。\n⑩現金で通信費12,000円を支払ったが未記帳と判明。",
      "tables": [
        {
          "id": "before",
          "title": "決算整理前残高試算表",
          "columns": [
            {
              "id": "debit",
              "label": "借方"
            },
            {
              "id": "credit",
              "label": "貸方"
            }
          ],
          "rows": [
            {
              "id": "a00",
              "label": "現金",
              "values": {
                "debit": 151000,
                "credit": 0
              }
            },
            {
              "id": "a01",
              "label": "普通預金",
              "values": {
                "debit": 620000,
                "credit": 0
              }
            },
            {
              "id": "a02",
              "label": "売掛金",
              "values": {
                "debit": 400000,
                "credit": 0
              }
            },
            {
              "id": "a03",
              "label": "貸倒引当金",
              "values": {
                "debit": 0,
                "credit": 9000
              }
            },
            {
              "id": "a04",
              "label": "繰越商品",
              "values": {
                "debit": 104000,
                "credit": 0
              }
            },
            {
              "id": "a05",
              "label": "備品",
              "values": {
                "debit": 960000,
                "credit": 0
              }
            },
            {
              "id": "a06",
              "label": "備品減価償却累計額",
              "values": {
                "debit": 0,
                "credit": 160000
              }
            },
            {
              "id": "a07",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": 269000
              }
            },
            {
              "id": "a08",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": 330000
              }
            },
            {
              "id": "a09",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": 931000
              }
            },
            {
              "id": "a10",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": 88000
              }
            },
            {
              "id": "a11",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": 1980000
              }
            },
            {
              "id": "a12",
              "label": "仕入",
              "values": {
                "debit": 1000000,
                "credit": 0
              }
            },
            {
              "id": "a13",
              "label": "給料",
              "values": {
                "debit": 320000,
                "credit": 0
              }
            },
            {
              "id": "a14",
              "label": "支払家賃",
              "values": {
                "debit": 240000,
                "credit": 0
              }
            },
            {
              "id": "a15",
              "label": "通信費",
              "values": {
                "debit": 72000,
                "credit": 0
              }
            },
            {
              "id": "a16",
              "label": "消耗品費",
              "values": {
                "debit": 30000,
                "credit": 0
              }
            },
            {
              "id": "a17",
              "label": "支払利息",
              "values": {
                "debit": 20000,
                "credit": 0
              }
            },
            {
              "id": "a18",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": 96000
              }
            },
            {
              "id": "a19",
              "label": "仮払消費税",
              "values": {
                "debit": 86000,
                "credit": 0
              }
            },
            {
              "id": "a20",
              "label": "仮受消費税",
              "values": {
                "debit": 0,
                "credit": 172000
              }
            },
            {
              "id": "a21",
              "label": "仮払法人税等",
              "values": {
                "debit": 32000,
                "credit": 0
              }
            },
            {
              "id": "total",
              "label": "合計",
              "values": {
                "debit": 4035000,
                "credit": 4035000
              }
            }
          ]
        },
        {
          "id": "pl",
          "title": "損益計算書（勘定式）",
          "columns": [
            {
              "id": "debit",
              "label": "費用・利益"
            },
            {
              "id": "credit",
              "label": "収益"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "売上原価",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r00-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r01",
              "label": "給料",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r01-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r02",
              "label": "支払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r02-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r03",
              "label": "通信費",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r03-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r04",
              "label": "消耗品費",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r04-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r05",
              "label": "支払利息",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r05-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r06",
              "label": "貸倒引当金繰入",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r06-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r07",
              "label": "減価償却費",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r07-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r08",
              "label": "法人税等",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-r08-debit"
                },
                "credit": 0
              }
            },
            {
              "id": "r09",
              "label": "売上",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-pl-r09-credit"
                }
              }
            },
            {
              "id": "r10",
              "label": "受取家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-pl-r10-credit"
                }
              }
            },
            {
              "id": "profit",
              "label": "当期純利益",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-pl-profit-debit"
                },
                "credit": 0
              }
            }
          ]
        },
        {
          "id": "bs",
          "title": "貸借対照表（勘定式・評価勘定控除別掲）",
          "columns": [
            {
              "id": "debit",
              "label": "資産"
            },
            {
              "id": "credit",
              "label": "負債・純資産"
            }
          ],
          "rows": [
            {
              "id": "r00",
              "label": "現金",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r00-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r01",
              "label": "普通預金",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r01-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r02",
              "label": "売掛金",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r02-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r03",
              "label": "貸倒引当金（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r03-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r04",
              "label": "繰越商品",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r04-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r05",
              "label": "備品",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r05-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r06",
              "label": "備品減価償却累計額（控除・正の金額を入力）",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r06-debit"
                },
                "credit": 0
              },
              "sign": -1
            },
            {
              "id": "r07",
              "label": "前払家賃",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r07-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r08",
              "label": "貯蔵品",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-r08-debit"
                },
                "credit": 0
              },
              "sign": 1
            },
            {
              "id": "r09",
              "label": "買掛金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r09-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r10",
              "label": "借入金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r10-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r11",
              "label": "前受家賃",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r11-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r12",
              "label": "未払利息",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r12-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r13",
              "label": "未払消費税",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r13-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r14",
              "label": "未払法人税等",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r14-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r15",
              "label": "資本金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r15-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "r16",
              "label": "繰越利益剰余金",
              "values": {
                "debit": 0,
                "credit": {
                  "cellId": "mock-05-q3-01-bs-r16-credit"
                }
              },
              "sign": 1
            },
            {
              "id": "total",
              "label": "資産合計（控除後）・負債純資産合計",
              "values": {
                "debit": {
                  "cellId": "mock-05-q3-01-bs-total-debit"
                },
                "credit": "提出後表示"
              }
            }
          ]
        }
      ],
      "cells": [
        {
          "id": "mock-05-q3-01-pl-r00-debit",
          "tableId": "pl",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r01-debit",
          "tableId": "pl",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r02-debit",
          "tableId": "pl",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r03-debit",
          "tableId": "pl",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r04-debit",
          "tableId": "pl",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r05-debit",
          "tableId": "pl",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r06-debit",
          "tableId": "pl",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r07-debit",
          "tableId": "pl",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r08-debit",
          "tableId": "pl",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r09-credit",
          "tableId": "pl",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-r10-credit",
          "tableId": "pl",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-pl-profit-debit",
          "tableId": "pl",
          "rowId": "profit",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r00-debit",
          "tableId": "bs",
          "rowId": "r00",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r01-debit",
          "tableId": "bs",
          "rowId": "r01",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r02-debit",
          "tableId": "bs",
          "rowId": "r02",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r03-debit",
          "tableId": "bs",
          "rowId": "r03",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r04-debit",
          "tableId": "bs",
          "rowId": "r04",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r05-debit",
          "tableId": "bs",
          "rowId": "r05",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r06-debit",
          "tableId": "bs",
          "rowId": "r06",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r07-debit",
          "tableId": "bs",
          "rowId": "r07",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r08-debit",
          "tableId": "bs",
          "rowId": "r08",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r09-credit",
          "tableId": "bs",
          "rowId": "r09",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r10-credit",
          "tableId": "bs",
          "rowId": "r10",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r11-credit",
          "tableId": "bs",
          "rowId": "r11",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r12-credit",
          "tableId": "bs",
          "rowId": "r12",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r13-credit",
          "tableId": "bs",
          "rowId": "r13",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r14-credit",
          "tableId": "bs",
          "rowId": "r14",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r15-credit",
          "tableId": "bs",
          "rowId": "r15",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-r16-credit",
          "tableId": "bs",
          "rowId": "r16",
          "columnId": "credit",
          "inputType": "number",
          "unit": "円"
        },
        {
          "id": "mock-05-q3-01-bs-total-debit",
          "tableId": "bs",
          "rowId": "total",
          "columnId": "debit",
          "inputType": "number",
          "unit": "円"
        }
      ],
      "answerKey": {
        "mock-05-q3-01-pl-r00-debit": 974000,
        "mock-05-q3-01-pl-r01-debit": 320000,
        "mock-05-q3-01-pl-r02-debit": 220000,
        "mock-05-q3-01-pl-r03-debit": 84000,
        "mock-05-q3-01-pl-r04-debit": 21000,
        "mock-05-q3-01-pl-r05-debit": 27000,
        "mock-05-q3-01-pl-r06-debit": 3000,
        "mock-05-q3-01-pl-r07-debit": 150000,
        "mock-05-q3-01-pl-r08-debit": 60000,
        "mock-05-q3-01-pl-r09-credit": 1980000,
        "mock-05-q3-01-pl-r10-credit": 86000,
        "mock-05-q3-01-pl-profit-debit": 207000,
        "mock-05-q3-01-bs-r00-debit": 139000,
        "mock-05-q3-01-bs-r01-debit": 620000,
        "mock-05-q3-01-bs-r02-debit": 400000,
        "mock-05-q3-01-bs-r03-debit": 12000,
        "mock-05-q3-01-bs-r04-debit": 130000,
        "mock-05-q3-01-bs-r05-debit": 960000,
        "mock-05-q3-01-bs-r06-debit": 310000,
        "mock-05-q3-01-bs-r07-debit": 20000,
        "mock-05-q3-01-bs-r08-debit": 9000,
        "mock-05-q3-01-bs-r09-credit": 269000,
        "mock-05-q3-01-bs-r10-credit": 330000,
        "mock-05-q3-01-bs-r11-credit": 10000,
        "mock-05-q3-01-bs-r12-credit": 7000,
        "mock-05-q3-01-bs-r13-credit": 86000,
        "mock-05-q3-01-bs-r14-credit": 28000,
        "mock-05-q3-01-bs-r15-credit": 931000,
        "mock-05-q3-01-bs-r16-credit": 295000,
        "mock-05-q3-01-bs-total-debit": 1956000
      },
      "explanation": {
        "mock-05-q3-01-pl-r00-debit": "仕入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r01-debit": "給料の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r02-debit": "支払家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r03-debit": "通信費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r04-debit": "消耗品費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r05-debit": "支払利息の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r06-debit": "貸倒引当金繰入の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r07-debit": "減価償却費の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r08-debit": "法人税等の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r09-credit": "売上の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-r10-credit": "受取家賃の整理後残高。仕入残高は期首＋当期−期末の原価。",
        "mock-05-q3-01-pl-profit-debit": "収益合計－費用合計。",
        "mock-05-q3-01-bs-r00-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r01-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r02-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r03-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r04-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r05-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r06-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r07-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r08-debit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r09-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r10-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r11-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r12-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r13-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r14-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r15-credit": "整理後残高。評価勘定は別掲控除。",
        "mock-05-q3-01-bs-r16-credit": "当期純利益を加算した期末残高。",
        "mock-05-q3-01-bs-total-debit": "資産残高から評価勘定を控除した金額。"
      },
      "scoreByCell": {
        "mock-05-q3-01-pl-r00-debit": 2,
        "mock-05-q3-01-pl-r01-debit": 2,
        "mock-05-q3-01-pl-r02-debit": 2,
        "mock-05-q3-01-pl-r03-debit": 2,
        "mock-05-q3-01-pl-r04-debit": 2,
        "mock-05-q3-01-pl-r05-debit": 1,
        "mock-05-q3-01-pl-r06-debit": 1,
        "mock-05-q3-01-pl-r07-debit": 1,
        "mock-05-q3-01-pl-r08-debit": 1,
        "mock-05-q3-01-pl-r09-credit": 1,
        "mock-05-q3-01-pl-r10-credit": 1,
        "mock-05-q3-01-pl-profit-debit": 1,
        "mock-05-q3-01-bs-r00-debit": 1,
        "mock-05-q3-01-bs-r01-debit": 1,
        "mock-05-q3-01-bs-r02-debit": 1,
        "mock-05-q3-01-bs-r03-debit": 1,
        "mock-05-q3-01-bs-r04-debit": 1,
        "mock-05-q3-01-bs-r05-debit": 1,
        "mock-05-q3-01-bs-r06-debit": 1,
        "mock-05-q3-01-bs-r07-debit": 1,
        "mock-05-q3-01-bs-r08-debit": 1,
        "mock-05-q3-01-bs-r09-credit": 1,
        "mock-05-q3-01-bs-r10-credit": 1,
        "mock-05-q3-01-bs-r11-credit": 1,
        "mock-05-q3-01-bs-r12-credit": 1,
        "mock-05-q3-01-bs-r13-credit": 1,
        "mock-05-q3-01-bs-r14-credit": 1,
        "mock-05-q3-01-bs-r15-credit": 1,
        "mock-05-q3-01-bs-r16-credit": 1,
        "mock-05-q3-01-bs-total-debit": 1
      },
      "sourceRefs": [
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二12オ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21イ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第二21ウ",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二9ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
          "syllabusId": "第二7ア",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三1",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三2",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三3",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三4",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
          "syllabusId": "第三9",
          "basis": "2026年度適用の公式出題範囲"
        },
        {
          "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
          "basis": "公式サンプルの出題形式のみ。本文・数値・答案は独自に作成。"
        }
      ],
      "maxScore": 35,
      "scoringNote": "練習用の独自配点。公式の項目別配点・部分点ではない。",
      "adjustmentEntries": [
        {
          "title": "期首商品振替",
          "debit": [
            {
              "account": "仕入",
              "amount": 104000
            }
          ],
          "credit": [
            {
              "account": "繰越商品",
              "amount": 104000
            }
          ],
          "explanation": "期首商品を仕入へ振替"
        },
        {
          "title": "期末商品振替",
          "debit": [
            {
              "account": "繰越商品",
              "amount": 130000
            }
          ],
          "credit": [
            {
              "account": "仕入",
              "amount": 130000
            }
          ],
          "explanation": "期末在庫を資産に戻す"
        },
        {
          "title": "貸倒引当金差額補充",
          "debit": [
            {
              "account": "貸倒引当金繰入",
              "amount": 3000
            }
          ],
          "credit": [
            {
              "account": "貸倒引当金",
              "amount": 3000
            }
          ],
          "explanation": "売掛金400,000円×3%=必要額12,000円、既額9,000円との差"
        },
        {
          "title": "減価償却",
          "debit": [
            {
              "account": "減価償却費",
              "amount": 150000
            }
          ],
          "credit": [
            {
              "account": "備品減価償却累計額",
              "amount": 150000
            }
          ],
          "explanation": "当期の期間に対応する償却費150,000円"
        },
        {
          "title": "前払家賃",
          "debit": [
            {
              "account": "前払家賃",
              "amount": 20000
            }
          ],
          "credit": [
            {
              "account": "支払家賃",
              "amount": 20000
            }
          ],
          "explanation": "翌期分を当期費用から取り除く"
        },
        {
          "title": "前受家賃",
          "debit": [
            {
              "account": "受取家賃",
              "amount": 10000
            }
          ],
          "credit": [
            {
              "account": "前受家賃",
              "amount": 10000
            }
          ],
          "explanation": "翌期収益を負債へ"
        },
        {
          "title": "未使用消耗品",
          "debit": [
            {
              "account": "貯蔵品",
              "amount": 9000
            }
          ],
          "credit": [
            {
              "account": "消耗品費",
              "amount": 9000
            }
          ],
          "explanation": "未使用分は資産"
        },
        {
          "title": "未払利息",
          "debit": [
            {
              "account": "支払利息",
              "amount": 7000
            }
          ],
          "credit": [
            {
              "account": "未払利息",
              "amount": 7000
            }
          ],
          "explanation": "未計上当期分を費用に加える"
        },
        {
          "title": "消費税精算",
          "debit": [
            {
              "account": "仮受消費税",
              "amount": 172000
            }
          ],
          "credit": [
            {
              "account": "仮払消費税",
              "amount": 86000
            },
            {
              "account": "未払消費税",
              "amount": 86000
            }
          ],
          "explanation": "仮受額から仮払額を差し引き負債にする"
        },
        {
          "title": "法人税等確定",
          "debit": [
            {
              "account": "法人税等",
              "amount": 60000
            }
          ],
          "credit": [
            {
              "account": "仮払法人税等",
              "amount": 32000
            },
            {
              "account": "未払法人税等",
              "amount": 28000
            }
          ],
          "explanation": "費用総額を認識、納付済額を控除"
        },
        {
          "title": "通信費未記帳",
          "debit": [
            {
              "account": "通信費",
              "amount": 12000
            }
          ],
          "credit": [
            {
              "account": "現金",
              "amount": 12000
            }
          ],
          "explanation": "未記帳の現金支払を追加"
        }
      ],
      "verification": {
        "unadjustedDebits": 4035000,
        "unadjustedCredits": 4035000,
        "adjustmentDebit": 677000,
        "adjustmentCredit": 677000,
        "adjustedDebit": 4137000,
        "adjustedCredit": 4137000,
        "revenue": 2066000,
        "expenses": 1859000,
        "netIncome": 207000,
        "assetsNet": 1956000,
        "liabilitiesPlusEquity": 1956000
      }
    },
    "scoringNote": "練習用独自採点。第1問は仕訳1問全部正解で3点。第2問20点、第3問35点は所定セルの独自配点。公式の部分点詳細は非公表。70点合格目安、独自結果と公式採点は区別。タイトル（論点の目印）・解答・解説・検算メタデータは提出まで非表示。Q3の「提出後表示」セルは練習採点対象外。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
        "basis": "形式のみ参照。問題・解答は独自制作。"
      },
      {
        "url": "https://www.kentei.ne.jp/bookkeeping/class3/exam",
        "basis": "公式試験時間・合格基準"
      },
      {
        "url": "https://www.kentei.ne.jp/51504",
        "basis": "2027年4月以降の改定は適用しない"
      }
    ],
    "status": "original_practice",
    "revision": 1
  }
];
})(window);
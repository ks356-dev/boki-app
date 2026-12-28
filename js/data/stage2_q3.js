/**
 * Stage 2 第3問データ（Dot制作 10問：q3-001〜q3-010 / Ver.0.6.1 重要度別セル採点）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  app.q3 = [
    {
        "id":  "q3-001",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三4",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ"
                        ],
        "title":  "決算整理後残高試算表：文具店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、決算整理後残高試算表を完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は38,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 購入時に費用処理した消耗品に3,000円の未使用分がある。\n5. 支払家賃には翌期分4,000円が含まれる。\n6. 法人税、住民税及び事業税は6,000円と確定し、全額未払い・未記帳。中間納付なし。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  99000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  160000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  75000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  19000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  44000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  132000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  26000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  2000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  49000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  89000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  299000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  18000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  441000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  258000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  66000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  39000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  20000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  9000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  3000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  924000,
                                                           "credit":  924000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "tb1",
                           "title":  "解答：決算整理後残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r01_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r01_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r02_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r02_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r03_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r03_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r04_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r04_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r05_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r05_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r06_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r06_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r07_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r07_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r08_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r08_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r09_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r09_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r10_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r10_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r11_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r11_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r12_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r12_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r13_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r13_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r14_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r14_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r15_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r15_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r16_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r16_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r17_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r17_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r18_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r18_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r19_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r19_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "貸倒引当金戻入",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r20_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r20_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r21_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r21_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r22_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r22_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r23_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r23_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r24",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r24_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r24_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r25",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r25_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r25_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r26",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r26_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r26_credit"
                                                                      }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "tb1_r01_debit",
                          "tableId":  "tb1",
                          "rowId":  "r01",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r01_credit",
                          "tableId":  "tb1",
                          "rowId":  "r01",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r02_debit",
                          "tableId":  "tb1",
                          "rowId":  "r02",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r02_credit",
                          "tableId":  "tb1",
                          "rowId":  "r02",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r03_debit",
                          "tableId":  "tb1",
                          "rowId":  "r03",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r03_credit",
                          "tableId":  "tb1",
                          "rowId":  "r03",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r04_debit",
                          "tableId":  "tb1",
                          "rowId":  "r04",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r04_credit",
                          "tableId":  "tb1",
                          "rowId":  "r04",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r05_debit",
                          "tableId":  "tb1",
                          "rowId":  "r05",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r05_credit",
                          "tableId":  "tb1",
                          "rowId":  "r05",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r06_debit",
                          "tableId":  "tb1",
                          "rowId":  "r06",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r06_credit",
                          "tableId":  "tb1",
                          "rowId":  "r06",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r07_debit",
                          "tableId":  "tb1",
                          "rowId":  "r07",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r07_credit",
                          "tableId":  "tb1",
                          "rowId":  "r07",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r08_debit",
                          "tableId":  "tb1",
                          "rowId":  "r08",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r08_credit",
                          "tableId":  "tb1",
                          "rowId":  "r08",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r09_debit",
                          "tableId":  "tb1",
                          "rowId":  "r09",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r09_credit",
                          "tableId":  "tb1",
                          "rowId":  "r09",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r10_debit",
                          "tableId":  "tb1",
                          "rowId":  "r10",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r10_credit",
                          "tableId":  "tb1",
                          "rowId":  "r10",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r11_debit",
                          "tableId":  "tb1",
                          "rowId":  "r11",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r11_credit",
                          "tableId":  "tb1",
                          "rowId":  "r11",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r12_debit",
                          "tableId":  "tb1",
                          "rowId":  "r12",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r12_credit",
                          "tableId":  "tb1",
                          "rowId":  "r12",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r13_debit",
                          "tableId":  "tb1",
                          "rowId":  "r13",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r13_credit",
                          "tableId":  "tb1",
                          "rowId":  "r13",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r14_debit",
                          "tableId":  "tb1",
                          "rowId":  "r14",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r14_credit",
                          "tableId":  "tb1",
                          "rowId":  "r14",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r15_debit",
                          "tableId":  "tb1",
                          "rowId":  "r15",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r15_credit",
                          "tableId":  "tb1",
                          "rowId":  "r15",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r16_debit",
                          "tableId":  "tb1",
                          "rowId":  "r16",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r16_credit",
                          "tableId":  "tb1",
                          "rowId":  "r16",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r17_debit",
                          "tableId":  "tb1",
                          "rowId":  "r17",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r17_credit",
                          "tableId":  "tb1",
                          "rowId":  "r17",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r18_debit",
                          "tableId":  "tb1",
                          "rowId":  "r18",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r18_credit",
                          "tableId":  "tb1",
                          "rowId":  "r18",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r19_debit",
                          "tableId":  "tb1",
                          "rowId":  "r19",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r19_credit",
                          "tableId":  "tb1",
                          "rowId":  "r19",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r20_debit",
                          "tableId":  "tb1",
                          "rowId":  "r20",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r20_credit",
                          "tableId":  "tb1",
                          "rowId":  "r20",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r21_debit",
                          "tableId":  "tb1",
                          "rowId":  "r21",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r21_credit",
                          "tableId":  "tb1",
                          "rowId":  "r21",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r22_debit",
                          "tableId":  "tb1",
                          "rowId":  "r22",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r22_credit",
                          "tableId":  "tb1",
                          "rowId":  "r22",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r23_debit",
                          "tableId":  "tb1",
                          "rowId":  "r23",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r23_credit",
                          "tableId":  "tb1",
                          "rowId":  "r23",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r24_debit",
                          "tableId":  "tb1",
                          "rowId":  "r24",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r24_credit",
                          "tableId":  "tb1",
                          "rowId":  "r24",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r25_debit",
                          "tableId":  "tb1",
                          "rowId":  "r25",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r25_credit",
                          "tableId":  "tb1",
                          "rowId":  "r25",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r26_debit",
                          "tableId":  "tb1",
                          "rowId":  "r26",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r26_credit",
                          "tableId":  "tb1",
                          "rowId":  "r26",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "tb1_r01_debit":  99000,
                          "tb1_r01_credit":  0,
                          "tb1_r02_debit":  160000,
                          "tb1_r02_credit":  0,
                          "tb1_r03_debit":  75000,
                          "tb1_r03_credit":  0,
                          "tb1_r04_debit":  19000,
                          "tb1_r04_credit":  0,
                          "tb1_r05_debit":  38000,
                          "tb1_r05_credit":  0,
                          "tb1_r06_debit":  132000,
                          "tb1_r06_credit":  0,
                          "tb1_r07_debit":  0,
                          "tb1_r07_credit":  52400,
                          "tb1_r08_debit":  0,
                          "tb1_r08_credit":  1880,
                          "tb1_r09_debit":  0,
                          "tb1_r09_credit":  49000,
                          "tb1_r10_debit":  0,
                          "tb1_r10_credit":  89000,
                          "tb1_r11_debit":  0,
                          "tb1_r11_credit":  299000,
                          "tb1_r12_debit":  0,
                          "tb1_r12_credit":  18000,
                          "tb1_r13_debit":  0,
                          "tb1_r13_credit":  441000,
                          "tb1_r14_debit":  264000,
                          "tb1_r14_credit":  0,
                          "tb1_r15_debit":  66000,
                          "tb1_r15_credit":  0,
                          "tb1_r16_debit":  35000,
                          "tb1_r16_credit":  0,
                          "tb1_r17_debit":  20000,
                          "tb1_r17_credit":  0,
                          "tb1_r18_debit":  6000,
                          "tb1_r18_credit":  0,
                          "tb1_r19_debit":  3000,
                          "tb1_r19_credit":  0,
                          "tb1_r20_debit":  0,
                          "tb1_r20_credit":  120,
                          "tb1_r21_debit":  26400,
                          "tb1_r21_credit":  0,
                          "tb1_r22_debit":  3000,
                          "tb1_r22_credit":  0,
                          "tb1_r23_debit":  4000,
                          "tb1_r23_credit":  0,
                          "tb1_r24_debit":  6000,
                          "tb1_r24_credit":  0,
                          "tb1_r25_debit":  0,
                          "tb1_r25_credit":  6000,
                          "tb1_r26_debit":  956400,
                          "tb1_r26_credit":  956400
                      },
        "explanation":  {
                            "tb1_r01_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r01_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r02_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r02_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r03_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r03_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r04_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r04_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r05_debit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r05_credit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r06_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r06_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r07_debit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r07_credit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r08_debit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r08_credit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r09_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r09_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r10_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r10_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r11_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r11_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r12_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r12_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r13_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r13_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r14_debit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r14_credit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r15_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r15_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r16_debit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r16_credit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r17_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r17_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r18_debit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r18_credit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r19_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r19_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r20_debit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r20_credit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r21_debit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r21_credit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r22_debit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r22_credit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r23_debit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r23_credit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r24_debit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r24_credit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r25_debit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r25_credit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r26_debit":  "決算整理後の借方残高を合計",
                            "tb1_r26_credit":  "決算整理後の貸方残高を合計。貸借一致。"
                        },
        "scoreByCell":  {
                            "tb1_r01_debit":  1,
                            "tb1_r01_credit":  0,
                            "tb1_r02_debit":  1,
                            "tb1_r02_credit":  0,
                            "tb1_r03_debit":  1,
                            "tb1_r03_credit":  0,
                            "tb1_r04_debit":  1,
                            "tb1_r04_credit":  0,
                            "tb1_r05_debit":  2,
                            "tb1_r05_credit":  0,
                            "tb1_r06_debit":  1,
                            "tb1_r06_credit":  0,
                            "tb1_r07_debit":  0,
                            "tb1_r07_credit":  2,
                            "tb1_r08_debit":  0,
                            "tb1_r08_credit":  2,
                            "tb1_r09_debit":  0,
                            "tb1_r09_credit":  1,
                            "tb1_r10_debit":  0,
                            "tb1_r10_credit":  1,
                            "tb1_r11_debit":  0,
                            "tb1_r11_credit":  1,
                            "tb1_r12_debit":  0,
                            "tb1_r12_credit":  1,
                            "tb1_r13_debit":  0,
                            "tb1_r13_credit":  1,
                            "tb1_r14_debit":  2,
                            "tb1_r14_credit":  0,
                            "tb1_r15_debit":  1,
                            "tb1_r15_credit":  0,
                            "tb1_r16_debit":  2,
                            "tb1_r16_credit":  0,
                            "tb1_r17_debit":  1,
                            "tb1_r17_credit":  0,
                            "tb1_r18_debit":  2,
                            "tb1_r18_credit":  0,
                            "tb1_r19_debit":  1,
                            "tb1_r19_credit":  0,
                            "tb1_r20_debit":  0,
                            "tb1_r20_credit":  2,
                            "tb1_r21_debit":  2,
                            "tb1_r21_credit":  0,
                            "tb1_r22_debit":  2,
                            "tb1_r22_credit":  0,
                            "tb1_r23_debit":  2,
                            "tb1_r23_credit":  0,
                            "tb1_r24_debit":  2,
                            "tb1_r24_credit":  0,
                            "tb1_r25_debit":  0,
                            "tb1_r25_credit":  2,
                            "tb1_r26_debit":  2,
                            "tb1_r26_credit":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三4",
                               "basis":  "決算整理後残高試算表"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  924000,
                           "beforeCredit":  924000,
                           "adjustmentDebit":  121520,
                           "adjustmentCredit":  121520,
                           "afterDebit":  956400,
                           "afterCredit":  956400,
                           "profit":  14720,
                           "assetsNet":  475720,
                           "liabilitiesEquity":  475720
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  44000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  44000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  38000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  38000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金",
                                                      "amount":  120
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金戻入",
                                                       "amount":  120
                                                   }
                                               ],
                                    "reason":  "必要額より既存引当金が多いので差額を戻入"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  26400
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  26400
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  6000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  6000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                }
                            ]
    },
    {
        "id":  "q3-002",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三4",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ",
                            "第二21ウ"
                        ],
        "title":  "決算整理後残高試算表：日用品店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、決算整理後残高試算表を完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は41,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 消費税は税抜方式で処理している。仮払消費税と仮受消費税を相殺し、差額を未払消費税として計上する。\n5. 購入時に費用処理した消耗品に4,000円の未使用分がある。\n6. 支払家賃には翌期分5,000円が含まれる。\n7. 借入金利息の当期分4,000円が未払い・未記帳。\n8. 貸付ではなく普通預金の受取利息の当期分3,000円が未収・未記帳（税考慮不要）。\n9. 法人税、住民税及び事業税は7,000円と確定し、全額未払い・未記帳。中間納付なし。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  102000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  165000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  80000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  20000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  46000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  144000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  28000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  3000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  52000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  93000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  292000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  20000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  472000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  271000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  70000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  42000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  22000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  10000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  4000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "debit":  21000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  37000
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  997000,
                                                           "credit":  997000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "tb1",
                           "title":  "解答：決算整理後残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r01_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r01_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r02_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r02_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r03_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r03_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r04_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r04_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r05_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r05_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r06_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r06_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r07_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r07_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r08_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r08_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r09_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r09_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r10_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r10_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r11_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r11_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r12_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r12_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r13_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r13_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r14_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r14_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r15_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r15_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r16_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r16_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r17_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r17_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r18_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r18_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r19_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r19_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r20_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r20_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r21_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r21_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "貸倒引当金戻入",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r22_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r22_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r23_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r23_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r24",
                                            "label":  "未払消費税",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r24_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r24_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r25",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r25_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r25_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r26",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r26_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r26_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r27",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r27_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r27_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r28",
                                            "label":  "未収利息",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r28_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r28_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r29",
                                            "label":  "受取利息",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r29_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r29_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r30",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r30_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r30_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r31",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r31_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r31_credit"
                                                                      }
                                                       }
                                        },
                                        {
                                            "id":  "r32",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  {
                                                                         "cellId":  "tb1_r32_debit"
                                                                     },
                                                           "credit":  {
                                                                          "cellId":  "tb1_r32_credit"
                                                                      }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "tb1_r01_debit",
                          "tableId":  "tb1",
                          "rowId":  "r01",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r01_credit",
                          "tableId":  "tb1",
                          "rowId":  "r01",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r02_debit",
                          "tableId":  "tb1",
                          "rowId":  "r02",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r02_credit",
                          "tableId":  "tb1",
                          "rowId":  "r02",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r03_debit",
                          "tableId":  "tb1",
                          "rowId":  "r03",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r03_credit",
                          "tableId":  "tb1",
                          "rowId":  "r03",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r04_debit",
                          "tableId":  "tb1",
                          "rowId":  "r04",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r04_credit",
                          "tableId":  "tb1",
                          "rowId":  "r04",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r05_debit",
                          "tableId":  "tb1",
                          "rowId":  "r05",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r05_credit",
                          "tableId":  "tb1",
                          "rowId":  "r05",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r06_debit",
                          "tableId":  "tb1",
                          "rowId":  "r06",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r06_credit",
                          "tableId":  "tb1",
                          "rowId":  "r06",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r07_debit",
                          "tableId":  "tb1",
                          "rowId":  "r07",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r07_credit",
                          "tableId":  "tb1",
                          "rowId":  "r07",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r08_debit",
                          "tableId":  "tb1",
                          "rowId":  "r08",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r08_credit",
                          "tableId":  "tb1",
                          "rowId":  "r08",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r09_debit",
                          "tableId":  "tb1",
                          "rowId":  "r09",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r09_credit",
                          "tableId":  "tb1",
                          "rowId":  "r09",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r10_debit",
                          "tableId":  "tb1",
                          "rowId":  "r10",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r10_credit",
                          "tableId":  "tb1",
                          "rowId":  "r10",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r11_debit",
                          "tableId":  "tb1",
                          "rowId":  "r11",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r11_credit",
                          "tableId":  "tb1",
                          "rowId":  "r11",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r12_debit",
                          "tableId":  "tb1",
                          "rowId":  "r12",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r12_credit",
                          "tableId":  "tb1",
                          "rowId":  "r12",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r13_debit",
                          "tableId":  "tb1",
                          "rowId":  "r13",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r13_credit",
                          "tableId":  "tb1",
                          "rowId":  "r13",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r14_debit",
                          "tableId":  "tb1",
                          "rowId":  "r14",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r14_credit",
                          "tableId":  "tb1",
                          "rowId":  "r14",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r15_debit",
                          "tableId":  "tb1",
                          "rowId":  "r15",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r15_credit",
                          "tableId":  "tb1",
                          "rowId":  "r15",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r16_debit",
                          "tableId":  "tb1",
                          "rowId":  "r16",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r16_credit",
                          "tableId":  "tb1",
                          "rowId":  "r16",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r17_debit",
                          "tableId":  "tb1",
                          "rowId":  "r17",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r17_credit",
                          "tableId":  "tb1",
                          "rowId":  "r17",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r18_debit",
                          "tableId":  "tb1",
                          "rowId":  "r18",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r18_credit",
                          "tableId":  "tb1",
                          "rowId":  "r18",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r19_debit",
                          "tableId":  "tb1",
                          "rowId":  "r19",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r19_credit",
                          "tableId":  "tb1",
                          "rowId":  "r19",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r20_debit",
                          "tableId":  "tb1",
                          "rowId":  "r20",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r20_credit",
                          "tableId":  "tb1",
                          "rowId":  "r20",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r21_debit",
                          "tableId":  "tb1",
                          "rowId":  "r21",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r21_credit",
                          "tableId":  "tb1",
                          "rowId":  "r21",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r22_debit",
                          "tableId":  "tb1",
                          "rowId":  "r22",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r22_credit",
                          "tableId":  "tb1",
                          "rowId":  "r22",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r23_debit",
                          "tableId":  "tb1",
                          "rowId":  "r23",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r23_credit",
                          "tableId":  "tb1",
                          "rowId":  "r23",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r24_debit",
                          "tableId":  "tb1",
                          "rowId":  "r24",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r24_credit",
                          "tableId":  "tb1",
                          "rowId":  "r24",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r25_debit",
                          "tableId":  "tb1",
                          "rowId":  "r25",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r25_credit",
                          "tableId":  "tb1",
                          "rowId":  "r25",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r26_debit",
                          "tableId":  "tb1",
                          "rowId":  "r26",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r26_credit",
                          "tableId":  "tb1",
                          "rowId":  "r26",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r27_debit",
                          "tableId":  "tb1",
                          "rowId":  "r27",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r27_credit",
                          "tableId":  "tb1",
                          "rowId":  "r27",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r28_debit",
                          "tableId":  "tb1",
                          "rowId":  "r28",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r28_credit",
                          "tableId":  "tb1",
                          "rowId":  "r28",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r29_debit",
                          "tableId":  "tb1",
                          "rowId":  "r29",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r29_credit",
                          "tableId":  "tb1",
                          "rowId":  "r29",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r30_debit",
                          "tableId":  "tb1",
                          "rowId":  "r30",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r30_credit",
                          "tableId":  "tb1",
                          "rowId":  "r30",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r31_debit",
                          "tableId":  "tb1",
                          "rowId":  "r31",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r31_credit",
                          "tableId":  "tb1",
                          "rowId":  "r31",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r32_debit",
                          "tableId":  "tb1",
                          "rowId":  "r32",
                          "columnId":  "debit",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "tb1_r32_credit",
                          "tableId":  "tb1",
                          "rowId":  "r32",
                          "columnId":  "credit",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "tb1_r01_debit":  102000,
                          "tb1_r01_credit":  0,
                          "tb1_r02_debit":  165000,
                          "tb1_r02_credit":  0,
                          "tb1_r03_debit":  80000,
                          "tb1_r03_credit":  0,
                          "tb1_r04_debit":  20000,
                          "tb1_r04_credit":  0,
                          "tb1_r05_debit":  41000,
                          "tb1_r05_credit":  0,
                          "tb1_r06_debit":  144000,
                          "tb1_r06_credit":  0,
                          "tb1_r07_debit":  0,
                          "tb1_r07_credit":  56800,
                          "tb1_r08_debit":  0,
                          "tb1_r08_credit":  2000,
                          "tb1_r09_debit":  0,
                          "tb1_r09_credit":  52000,
                          "tb1_r10_debit":  0,
                          "tb1_r10_credit":  93000,
                          "tb1_r11_debit":  0,
                          "tb1_r11_credit":  292000,
                          "tb1_r12_debit":  0,
                          "tb1_r12_credit":  20000,
                          "tb1_r13_debit":  0,
                          "tb1_r13_credit":  472000,
                          "tb1_r14_debit":  276000,
                          "tb1_r14_credit":  0,
                          "tb1_r15_debit":  70000,
                          "tb1_r15_credit":  0,
                          "tb1_r16_debit":  37000,
                          "tb1_r16_credit":  0,
                          "tb1_r17_debit":  22000,
                          "tb1_r17_credit":  0,
                          "tb1_r18_debit":  6000,
                          "tb1_r18_credit":  0,
                          "tb1_r19_debit":  8000,
                          "tb1_r19_credit":  0,
                          "tb1_r20_debit":  0,
                          "tb1_r20_credit":  0,
                          "tb1_r21_debit":  0,
                          "tb1_r21_credit":  0,
                          "tb1_r22_debit":  0,
                          "tb1_r22_credit":  1000,
                          "tb1_r23_debit":  28800,
                          "tb1_r23_credit":  0,
                          "tb1_r24_debit":  0,
                          "tb1_r24_credit":  16000,
                          "tb1_r25_debit":  4000,
                          "tb1_r25_credit":  0,
                          "tb1_r26_debit":  5000,
                          "tb1_r26_credit":  0,
                          "tb1_r27_debit":  0,
                          "tb1_r27_credit":  4000,
                          "tb1_r28_debit":  3000,
                          "tb1_r28_credit":  0,
                          "tb1_r29_debit":  0,
                          "tb1_r29_credit":  3000,
                          "tb1_r30_debit":  7000,
                          "tb1_r30_credit":  0,
                          "tb1_r31_debit":  0,
                          "tb1_r31_credit":  7000,
                          "tb1_r32_debit":  1018800,
                          "tb1_r32_credit":  1018800
                      },
        "explanation":  {
                            "tb1_r01_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r01_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r02_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r02_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r03_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r03_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r04_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r04_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r05_debit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r05_credit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r06_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r06_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r07_debit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r07_credit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r08_debit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r08_credit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r09_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r09_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r10_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r10_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r11_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r11_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r12_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r12_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r13_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r13_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r14_debit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r14_credit":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "tb1_r15_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r15_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r16_debit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r16_credit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r17_debit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r17_credit":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "tb1_r18_debit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r18_credit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r19_debit":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "tb1_r19_credit":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "tb1_r20_debit":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "tb1_r20_credit":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "tb1_r21_debit":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "tb1_r21_credit":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "tb1_r22_debit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r22_credit":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "tb1_r23_debit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r23_credit":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "tb1_r24_debit":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "tb1_r24_credit":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "tb1_r25_debit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r25_credit":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "tb1_r26_debit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r26_credit":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "tb1_r27_debit":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "tb1_r27_credit":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "tb1_r28_debit":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "tb1_r28_credit":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "tb1_r29_debit":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "tb1_r29_credit":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "tb1_r30_debit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r30_credit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r31_debit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r31_credit":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "tb1_r32_debit":  "決算整理後の借方残高を合計",
                            "tb1_r32_credit":  "決算整理後の貸方残高を合計。貸借一致。"
                        },
        "scoreByCell":  {
                            "tb1_r01_debit":  1,
                            "tb1_r01_credit":  0,
                            "tb1_r02_debit":  1,
                            "tb1_r02_credit":  0,
                            "tb1_r03_debit":  1,
                            "tb1_r03_credit":  0,
                            "tb1_r04_debit":  1,
                            "tb1_r04_credit":  0,
                            "tb1_r05_debit":  2,
                            "tb1_r05_credit":  0,
                            "tb1_r06_debit":  1,
                            "tb1_r06_credit":  0,
                            "tb1_r07_debit":  0,
                            "tb1_r07_credit":  2,
                            "tb1_r08_debit":  0,
                            "tb1_r08_credit":  2,
                            "tb1_r09_debit":  0,
                            "tb1_r09_credit":  1,
                            "tb1_r10_debit":  0,
                            "tb1_r10_credit":  1,
                            "tb1_r11_debit":  0,
                            "tb1_r11_credit":  1,
                            "tb1_r12_debit":  0,
                            "tb1_r12_credit":  1,
                            "tb1_r13_debit":  0,
                            "tb1_r13_credit":  1,
                            "tb1_r14_debit":  2,
                            "tb1_r14_credit":  0,
                            "tb1_r15_debit":  1,
                            "tb1_r15_credit":  0,
                            "tb1_r16_debit":  2,
                            "tb1_r16_credit":  0,
                            "tb1_r17_debit":  1,
                            "tb1_r17_credit":  0,
                            "tb1_r18_debit":  2,
                            "tb1_r18_credit":  0,
                            "tb1_r19_debit":  2,
                            "tb1_r19_credit":  0,
                            "tb1_r20_debit":  1,
                            "tb1_r20_credit":  0,
                            "tb1_r21_debit":  0,
                            "tb1_r21_credit":  1,
                            "tb1_r22_debit":  0,
                            "tb1_r22_credit":  2,
                            "tb1_r23_debit":  2,
                            "tb1_r23_credit":  0,
                            "tb1_r24_debit":  0,
                            "tb1_r24_credit":  2,
                            "tb1_r25_debit":  2,
                            "tb1_r25_credit":  0,
                            "tb1_r26_debit":  2,
                            "tb1_r26_credit":  0,
                            "tb1_r27_debit":  0,
                            "tb1_r27_credit":  2,
                            "tb1_r28_debit":  2,
                            "tb1_r28_credit":  0,
                            "tb1_r29_debit":  0,
                            "tb1_r29_credit":  2,
                            "tb1_r30_debit":  2,
                            "tb1_r30_credit":  0,
                            "tb1_r31_debit":  0,
                            "tb1_r31_credit":  2,
                            "tb1_r32_debit":  2,
                            "tb1_r32_credit":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三4",
                               "basis":  "決算整理後残高試算表"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21ウ",
                               "basis":  "消費税（税抜方式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  997000,
                           "beforeCredit":  997000,
                           "adjustmentDebit":  176800,
                           "adjustmentCredit":  176800,
                           "afterDebit":  1018800,
                           "afterCredit":  1018800,
                           "profit":  21200,
                           "assetsNet":  505200,
                           "liabilitiesEquity":  505200
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  46000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  46000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  41000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  41000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金",
                                                      "amount":  1000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金戻入",
                                                       "amount":  1000
                                                   }
                                               ],
                                    "reason":  "必要額より既存引当金が多いので差額を戻入"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  28800
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  28800
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  21000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払消費税",
                                                       "amount":  21000
                                                   }
                                               ],
                                    "reason":  "仮受と仮払の相殺"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  16000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払消費税",
                                                       "amount":  16000
                                                   }
                                               ],
                                    "reason":  "差額を未払債務へ"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  5000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  5000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "未収利息",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "受取利息",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "当期収益と未収債権を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  7000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  7000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                }
                            ]
    },
    {
        "id":  "q3-003",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三2",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ"
                        ],
        "title":  "8桁精算表：雑貨店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、8桁精算表を完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は44,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 受取家賃には翌期分3,000円が含まれている。\n5. 借入金利息の当期分2,000円が未払い・未記帳。\n6. 当期水道光熱費4,000円の支払い（普通預金引き落とし）はあったが未記帳。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  105000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  170000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  85000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  21000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  48000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  156000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  30000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  1000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  55000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  97000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  301000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  22000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  503000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  284000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  74000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  45000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  24000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  11000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  2000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  16000
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1025000,
                                                           "credit":  1025000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "worksheet",
                           "title":  "解答：8桁精算表",
                           "columns":  [
                                           {
                                               "id":  "d0",
                                               "label":  "試算表 借方"
                                           },
                                           {
                                               "id":  "c0",
                                               "label":  "試算表 貸方"
                                           },
                                           {
                                               "id":  "da",
                                               "label":  "修正 借方"
                                           },
                                           {
                                               "id":  "ca",
                                               "label":  "修正 貸方"
                                           },
                                           {
                                               "id":  "dp",
                                               "label":  "P/L 借方"
                                           },
                                           {
                                               "id":  "cp",
                                               "label":  "P/L 貸方"
                                           },
                                           {
                                               "id":  "db",
                                               "label":  "B/S 借方"
                                           },
                                           {
                                               "id":  "cb",
                                               "label":  "B/S 貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "d0":  105000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r01_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r01_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r01_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r01_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r01_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r01_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "d0":  170000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r02_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r02_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r02_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r02_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r02_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r02_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "d0":  85000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r03_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r03_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r03_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r03_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r03_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r03_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "d0":  21000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r04_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r04_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r04_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r04_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r04_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r04_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "d0":  48000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r05_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r05_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r05_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r05_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r05_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r05_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "d0":  156000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r06_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r06_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r06_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r06_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r06_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r06_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  30000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r07_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r07_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r07_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r07_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r07_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r07_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  1000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r08_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r08_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r08_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r08_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r08_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r08_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  55000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r09_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r09_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r09_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r09_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r09_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r09_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  97000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r10_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r10_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r10_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r10_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r10_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r10_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  301000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r11_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r11_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r11_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r11_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r11_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r11_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  22000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r12_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r12_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r12_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r12_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r12_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r12_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  503000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r13_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r13_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r13_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r13_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r13_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r13_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "d0":  284000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r14_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r14_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r14_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r14_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r14_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r14_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "d0":  74000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r15_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r15_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r15_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r15_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r15_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r15_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "d0":  45000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r16_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r16_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r16_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r16_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r16_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r16_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "d0":  24000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r17_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r17_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r17_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r17_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r17_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r17_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "d0":  11000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r18_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r18_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r18_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r18_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r18_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r18_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "d0":  2000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r19_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r19_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r19_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r19_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r19_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r19_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  16000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r20_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r20_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r20_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r20_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r20_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r20_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r21_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r21_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r21_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r21_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r21_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r21_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r22_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r22_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r22_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r22_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r22_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r22_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "前受家賃",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r23_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r23_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r23_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r23_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r23_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r23_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r24",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r24_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r24_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r24_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r24_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r24_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r24_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r25",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  0,
                                                           "ca":  0,
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r25_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r25_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r25_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r25_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r26",
                                            "label":  "合計",
                                            "values":  {
                                                           "d0":  1025000,
                                                           "c0":  1025000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r26_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r26_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r26_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r26_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r26_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r26_cb"
                                                                  }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "worksheet_r01_da",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_db",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_da",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_db",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_da",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_db",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_da",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_db",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_da",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_db",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_da",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_db",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_da",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_db",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_da",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_db",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_da",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_db",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_da",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_db",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_da",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_db",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_da",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_db",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_da",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_db",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_da",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_db",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_da",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_db",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_da",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_db",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_da",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_db",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_da",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_db",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_da",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_db",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_da",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_db",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_da",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_db",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_da",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_db",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_da",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_db",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_da",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_db",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_db",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_da",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_db",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "worksheet_r01_da":  0,
                          "worksheet_r01_ca":  0,
                          "worksheet_r01_dp":  0,
                          "worksheet_r01_cp":  0,
                          "worksheet_r01_db":  105000,
                          "worksheet_r01_cb":  0,
                          "worksheet_r02_da":  0,
                          "worksheet_r02_ca":  4000,
                          "worksheet_r02_dp":  0,
                          "worksheet_r02_cp":  0,
                          "worksheet_r02_db":  166000,
                          "worksheet_r02_cb":  0,
                          "worksheet_r03_da":  0,
                          "worksheet_r03_ca":  0,
                          "worksheet_r03_dp":  0,
                          "worksheet_r03_cp":  0,
                          "worksheet_r03_db":  85000,
                          "worksheet_r03_cb":  0,
                          "worksheet_r04_da":  0,
                          "worksheet_r04_ca":  0,
                          "worksheet_r04_dp":  0,
                          "worksheet_r04_cp":  0,
                          "worksheet_r04_db":  21000,
                          "worksheet_r04_cb":  0,
                          "worksheet_r05_da":  44000,
                          "worksheet_r05_ca":  48000,
                          "worksheet_r05_dp":  0,
                          "worksheet_r05_cp":  0,
                          "worksheet_r05_db":  44000,
                          "worksheet_r05_cb":  0,
                          "worksheet_r06_da":  0,
                          "worksheet_r06_ca":  0,
                          "worksheet_r06_dp":  0,
                          "worksheet_r06_cp":  0,
                          "worksheet_r06_db":  156000,
                          "worksheet_r06_cb":  0,
                          "worksheet_r07_da":  0,
                          "worksheet_r07_ca":  31200,
                          "worksheet_r07_dp":  0,
                          "worksheet_r07_cp":  0,
                          "worksheet_r07_db":  0,
                          "worksheet_r07_cb":  61200,
                          "worksheet_r08_da":  0,
                          "worksheet_r08_ca":  1120,
                          "worksheet_r08_dp":  0,
                          "worksheet_r08_cp":  0,
                          "worksheet_r08_db":  0,
                          "worksheet_r08_cb":  2120,
                          "worksheet_r09_da":  0,
                          "worksheet_r09_ca":  0,
                          "worksheet_r09_dp":  0,
                          "worksheet_r09_cp":  0,
                          "worksheet_r09_db":  0,
                          "worksheet_r09_cb":  55000,
                          "worksheet_r10_da":  0,
                          "worksheet_r10_ca":  0,
                          "worksheet_r10_dp":  0,
                          "worksheet_r10_cp":  0,
                          "worksheet_r10_db":  0,
                          "worksheet_r10_cb":  97000,
                          "worksheet_r11_da":  0,
                          "worksheet_r11_ca":  0,
                          "worksheet_r11_dp":  0,
                          "worksheet_r11_cp":  0,
                          "worksheet_r11_db":  0,
                          "worksheet_r11_cb":  301000,
                          "worksheet_r12_da":  0,
                          "worksheet_r12_ca":  0,
                          "worksheet_r12_dp":  0,
                          "worksheet_r12_cp":  0,
                          "worksheet_r12_db":  0,
                          "worksheet_r12_cb":  22000,
                          "worksheet_r13_da":  0,
                          "worksheet_r13_ca":  0,
                          "worksheet_r13_dp":  0,
                          "worksheet_r13_cp":  503000,
                          "worksheet_r13_db":  0,
                          "worksheet_r13_cb":  0,
                          "worksheet_r14_da":  48000,
                          "worksheet_r14_ca":  44000,
                          "worksheet_r14_dp":  288000,
                          "worksheet_r14_cp":  0,
                          "worksheet_r14_db":  0,
                          "worksheet_r14_cb":  0,
                          "worksheet_r15_da":  0,
                          "worksheet_r15_ca":  0,
                          "worksheet_r15_dp":  74000,
                          "worksheet_r15_cp":  0,
                          "worksheet_r15_db":  0,
                          "worksheet_r15_cb":  0,
                          "worksheet_r16_da":  0,
                          "worksheet_r16_ca":  0,
                          "worksheet_r16_dp":  45000,
                          "worksheet_r16_cp":  0,
                          "worksheet_r16_db":  0,
                          "worksheet_r16_cb":  0,
                          "worksheet_r17_da":  4000,
                          "worksheet_r17_ca":  0,
                          "worksheet_r17_dp":  28000,
                          "worksheet_r17_cp":  0,
                          "worksheet_r17_db":  0,
                          "worksheet_r17_cb":  0,
                          "worksheet_r18_da":  0,
                          "worksheet_r18_ca":  0,
                          "worksheet_r18_dp":  11000,
                          "worksheet_r18_cp":  0,
                          "worksheet_r18_db":  0,
                          "worksheet_r18_cb":  0,
                          "worksheet_r19_da":  2000,
                          "worksheet_r19_ca":  0,
                          "worksheet_r19_dp":  4000,
                          "worksheet_r19_cp":  0,
                          "worksheet_r19_db":  0,
                          "worksheet_r19_cb":  0,
                          "worksheet_r20_da":  3000,
                          "worksheet_r20_ca":  0,
                          "worksheet_r20_dp":  0,
                          "worksheet_r20_cp":  13000,
                          "worksheet_r20_db":  0,
                          "worksheet_r20_cb":  0,
                          "worksheet_r21_da":  1120,
                          "worksheet_r21_ca":  0,
                          "worksheet_r21_dp":  1120,
                          "worksheet_r21_cp":  0,
                          "worksheet_r21_db":  0,
                          "worksheet_r21_cb":  0,
                          "worksheet_r22_da":  31200,
                          "worksheet_r22_ca":  0,
                          "worksheet_r22_dp":  31200,
                          "worksheet_r22_cp":  0,
                          "worksheet_r22_db":  0,
                          "worksheet_r22_cb":  0,
                          "worksheet_r23_da":  0,
                          "worksheet_r23_ca":  3000,
                          "worksheet_r23_dp":  0,
                          "worksheet_r23_cp":  0,
                          "worksheet_r23_db":  0,
                          "worksheet_r23_cb":  3000,
                          "worksheet_r24_da":  0,
                          "worksheet_r24_ca":  2000,
                          "worksheet_r24_dp":  0,
                          "worksheet_r24_cp":  0,
                          "worksheet_r24_db":  0,
                          "worksheet_r24_cb":  2000,
                          "worksheet_r25_dp":  33680,
                          "worksheet_r25_cp":  0,
                          "worksheet_r25_db":  0,
                          "worksheet_r25_cb":  33680,
                          "worksheet_r26_da":  133320,
                          "worksheet_r26_ca":  133320,
                          "worksheet_r26_dp":  516000,
                          "worksheet_r26_cp":  516000,
                          "worksheet_r26_db":  577000,
                          "worksheet_r26_cb":  577000
                      },
        "explanation":  {
                            "worksheet_r01_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r01_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_da":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r02_ca":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r02_dp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r02_cp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r02_db":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_cb":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r08_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r08_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r08_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r08_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r16_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r16_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r16_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r16_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_da":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r17_ca":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r17_dp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r17_cp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r17_db":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_cb":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r18_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r18_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r18_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r18_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_da":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r19_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r19_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r19_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r19_db":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "worksheet_r20_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "worksheet_r20_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。損益科目だけP/Lへ。",
                            "worksheet_r20_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。損益科目だけP/Lへ。",
                            "worksheet_r20_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r21_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r21_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r21_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r21_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r22_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r22_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r22_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r22_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "worksheet_r23_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "worksheet_r23_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。損益科目だけP/Lへ。",
                            "worksheet_r23_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。損益科目だけP/Lへ。",
                            "worksheet_r23_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_da":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r24_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r24_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r24_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r24_db":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r25_dp":  "P/L差額（貸方超過＝利益）",
                            "worksheet_r25_cp":  "P/L差額（借方超過＝損失）",
                            "worksheet_r25_db":  "B/Sでは損失は借方",
                            "worksheet_r25_cb":  "B/Sでは利益は貸方",
                            "worksheet_r26_da":  "修正記入欄借方合計。",
                            "worksheet_r26_ca":  "修正記入欄貸方合計。",
                            "worksheet_r26_dp":  "当期純損益を含むP/L借方合計。",
                            "worksheet_r26_cp":  "当期純損益を含むP/L貸方合計。",
                            "worksheet_r26_db":  "当期純損益を含むB/S借方合計。",
                            "worksheet_r26_cb":  "当期純損益を含むB/S貸方合計。"
                        },
        "scoreByCell":  {
                            "worksheet_r01_da":  0,
                            "worksheet_r01_ca":  0,
                            "worksheet_r01_dp":  0,
                            "worksheet_r01_cp":  0,
                            "worksheet_r01_db":  1,
                            "worksheet_r01_cb":  0,
                            "worksheet_r02_da":  0,
                            "worksheet_r02_ca":  2,
                            "worksheet_r02_dp":  0,
                            "worksheet_r02_cp":  0,
                            "worksheet_r02_db":  2,
                            "worksheet_r02_cb":  0,
                            "worksheet_r03_da":  0,
                            "worksheet_r03_ca":  0,
                            "worksheet_r03_dp":  0,
                            "worksheet_r03_cp":  0,
                            "worksheet_r03_db":  1,
                            "worksheet_r03_cb":  0,
                            "worksheet_r04_da":  0,
                            "worksheet_r04_ca":  0,
                            "worksheet_r04_dp":  0,
                            "worksheet_r04_cp":  0,
                            "worksheet_r04_db":  1,
                            "worksheet_r04_cb":  0,
                            "worksheet_r05_da":  2,
                            "worksheet_r05_ca":  2,
                            "worksheet_r05_dp":  0,
                            "worksheet_r05_cp":  0,
                            "worksheet_r05_db":  2,
                            "worksheet_r05_cb":  0,
                            "worksheet_r06_da":  0,
                            "worksheet_r06_ca":  0,
                            "worksheet_r06_dp":  0,
                            "worksheet_r06_cp":  0,
                            "worksheet_r06_db":  1,
                            "worksheet_r06_cb":  0,
                            "worksheet_r07_da":  0,
                            "worksheet_r07_ca":  2,
                            "worksheet_r07_dp":  0,
                            "worksheet_r07_cp":  0,
                            "worksheet_r07_db":  0,
                            "worksheet_r07_cb":  2,
                            "worksheet_r08_da":  0,
                            "worksheet_r08_ca":  2,
                            "worksheet_r08_dp":  0,
                            "worksheet_r08_cp":  0,
                            "worksheet_r08_db":  0,
                            "worksheet_r08_cb":  2,
                            "worksheet_r09_da":  0,
                            "worksheet_r09_ca":  0,
                            "worksheet_r09_dp":  0,
                            "worksheet_r09_cp":  0,
                            "worksheet_r09_db":  0,
                            "worksheet_r09_cb":  1,
                            "worksheet_r10_da":  0,
                            "worksheet_r10_ca":  0,
                            "worksheet_r10_dp":  0,
                            "worksheet_r10_cp":  0,
                            "worksheet_r10_db":  0,
                            "worksheet_r10_cb":  1,
                            "worksheet_r11_da":  0,
                            "worksheet_r11_ca":  0,
                            "worksheet_r11_dp":  0,
                            "worksheet_r11_cp":  0,
                            "worksheet_r11_db":  0,
                            "worksheet_r11_cb":  1,
                            "worksheet_r12_da":  0,
                            "worksheet_r12_ca":  0,
                            "worksheet_r12_dp":  0,
                            "worksheet_r12_cp":  0,
                            "worksheet_r12_db":  0,
                            "worksheet_r12_cb":  1,
                            "worksheet_r13_da":  0,
                            "worksheet_r13_ca":  0,
                            "worksheet_r13_dp":  0,
                            "worksheet_r13_cp":  1,
                            "worksheet_r13_db":  0,
                            "worksheet_r13_cb":  0,
                            "worksheet_r14_da":  2,
                            "worksheet_r14_ca":  2,
                            "worksheet_r14_dp":  2,
                            "worksheet_r14_cp":  0,
                            "worksheet_r14_db":  0,
                            "worksheet_r14_cb":  0,
                            "worksheet_r15_da":  0,
                            "worksheet_r15_ca":  0,
                            "worksheet_r15_dp":  1,
                            "worksheet_r15_cp":  0,
                            "worksheet_r15_db":  0,
                            "worksheet_r15_cb":  0,
                            "worksheet_r16_da":  0,
                            "worksheet_r16_ca":  0,
                            "worksheet_r16_dp":  1,
                            "worksheet_r16_cp":  0,
                            "worksheet_r16_db":  0,
                            "worksheet_r16_cb":  0,
                            "worksheet_r17_da":  2,
                            "worksheet_r17_ca":  0,
                            "worksheet_r17_dp":  2,
                            "worksheet_r17_cp":  0,
                            "worksheet_r17_db":  0,
                            "worksheet_r17_cb":  0,
                            "worksheet_r18_da":  0,
                            "worksheet_r18_ca":  0,
                            "worksheet_r18_dp":  1,
                            "worksheet_r18_cp":  0,
                            "worksheet_r18_db":  0,
                            "worksheet_r18_cb":  0,
                            "worksheet_r19_da":  2,
                            "worksheet_r19_ca":  0,
                            "worksheet_r19_dp":  2,
                            "worksheet_r19_cp":  0,
                            "worksheet_r19_db":  0,
                            "worksheet_r19_cb":  0,
                            "worksheet_r20_da":  2,
                            "worksheet_r20_ca":  0,
                            "worksheet_r20_dp":  0,
                            "worksheet_r20_cp":  2,
                            "worksheet_r20_db":  0,
                            "worksheet_r20_cb":  0,
                            "worksheet_r21_da":  2,
                            "worksheet_r21_ca":  0,
                            "worksheet_r21_dp":  2,
                            "worksheet_r21_cp":  0,
                            "worksheet_r21_db":  0,
                            "worksheet_r21_cb":  0,
                            "worksheet_r22_da":  2,
                            "worksheet_r22_ca":  0,
                            "worksheet_r22_dp":  2,
                            "worksheet_r22_cp":  0,
                            "worksheet_r22_db":  0,
                            "worksheet_r22_cb":  0,
                            "worksheet_r23_da":  0,
                            "worksheet_r23_ca":  2,
                            "worksheet_r23_dp":  0,
                            "worksheet_r23_cp":  0,
                            "worksheet_r23_db":  0,
                            "worksheet_r23_cb":  2,
                            "worksheet_r24_da":  0,
                            "worksheet_r24_ca":  2,
                            "worksheet_r24_dp":  0,
                            "worksheet_r24_cp":  0,
                            "worksheet_r24_db":  0,
                            "worksheet_r24_cb":  2,
                            "worksheet_r25_dp":  2,
                            "worksheet_r25_cp":  1,
                            "worksheet_r25_db":  1,
                            "worksheet_r25_cb":  2,
                            "worksheet_r26_da":  2,
                            "worksheet_r26_ca":  2,
                            "worksheet_r26_dp":  2,
                            "worksheet_r26_cp":  2,
                            "worksheet_r26_db":  2,
                            "worksheet_r26_cb":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三2",
                               "basis":  "8桁精算表"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1025000,
                           "beforeCredit":  1025000,
                           "adjustmentDebit":  133320,
                           "adjustmentCredit":  133320,
                           "afterDebit":  1059320,
                           "afterCredit":  1059320,
                           "profit":  33680,
                           "assetsNet":  513680,
                           "liabilitiesEquity":  513680
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  48000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  48000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  44000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  44000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  1120
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  1120
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  31200
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  31200
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "受取家賃",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "前受家賃",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "翌期収益を当期から取り除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "水道光熱費",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "普通預金",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "未処理の引落しの記帳"
                                }
                            ]
    },
    {
        "id":  "q3-004",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三2",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ",
                            "第二4カ"
                        ],
        "title":  "8桁精算表：食器店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、8桁精算表を完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は47,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 仮払金の全額について内容が判明した。従業員の当期の出張旅費である。\n5. 購入時に費用処理した消耗品に3,000円の未使用分がある。\n6. 支払家賃には翌期分3,000円が含まれる。\n7. 貸付ではなく普通預金の受取利息の当期分2,000円が未収・未記帳（税考慮不要）。\n8. 法人税、住民税及び事業税は9,000円と確定し、全額未払い・未記帳。中間納付なし。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  108000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  175000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  90000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  22000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  50000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  168000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  32000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  2000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  58000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  101000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  330000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  24000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  534000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  297000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  78000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  48000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  26000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  8000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  3000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "debit":  8000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1081000,
                                                           "credit":  1081000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "worksheet",
                           "title":  "解答：8桁精算表",
                           "columns":  [
                                           {
                                               "id":  "d0",
                                               "label":  "試算表 借方"
                                           },
                                           {
                                               "id":  "c0",
                                               "label":  "試算表 貸方"
                                           },
                                           {
                                               "id":  "da",
                                               "label":  "修正 借方"
                                           },
                                           {
                                               "id":  "ca",
                                               "label":  "修正 貸方"
                                           },
                                           {
                                               "id":  "dp",
                                               "label":  "P/L 借方"
                                           },
                                           {
                                               "id":  "cp",
                                               "label":  "P/L 貸方"
                                           },
                                           {
                                               "id":  "db",
                                               "label":  "B/S 借方"
                                           },
                                           {
                                               "id":  "cb",
                                               "label":  "B/S 貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "d0":  108000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r01_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r01_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r01_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r01_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r01_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r01_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "d0":  175000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r02_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r02_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r02_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r02_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r02_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r02_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "d0":  90000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r03_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r03_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r03_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r03_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r03_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r03_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "d0":  22000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r04_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r04_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r04_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r04_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r04_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r04_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "d0":  50000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r05_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r05_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r05_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r05_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r05_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r05_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "d0":  168000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r06_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r06_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r06_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r06_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r06_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r06_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  32000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r07_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r07_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r07_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r07_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r07_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r07_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  2000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r08_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r08_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r08_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r08_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r08_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r08_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  58000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r09_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r09_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r09_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r09_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r09_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r09_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  101000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r10_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r10_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r10_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r10_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r10_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r10_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  330000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r11_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r11_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r11_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r11_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r11_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r11_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  24000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r12_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r12_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r12_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r12_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r12_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r12_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  534000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r13_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r13_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r13_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r13_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r13_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r13_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "d0":  297000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r14_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r14_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r14_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r14_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r14_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r14_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "d0":  78000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r15_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r15_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r15_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r15_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r15_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r15_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "d0":  48000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r16_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r16_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r16_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r16_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r16_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r16_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "d0":  26000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r17_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r17_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r17_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r17_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r17_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r17_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "d0":  8000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r18_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r18_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r18_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r18_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r18_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r18_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "d0":  3000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r19_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r19_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r19_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r19_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r19_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r19_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "d0":  8000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r20_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r20_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r20_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r20_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r20_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r20_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r21_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r21_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r21_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r21_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r21_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r21_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r22_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r22_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r22_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r22_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r22_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r22_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "旅費交通費",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r23_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r23_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r23_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r23_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r23_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r23_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r24",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r24_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r24_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r24_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r24_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r24_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r24_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r25",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r25_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r25_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r25_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r25_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r25_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r25_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r26",
                                            "label":  "未収利息",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r26_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r26_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r26_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r26_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r26_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r26_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r27",
                                            "label":  "受取利息",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r27_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r27_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r27_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r27_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r27_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r27_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r28",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r28_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r28_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r28_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r28_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r28_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r28_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r29",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r29_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r29_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r29_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r29_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r29_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r29_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r30",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  0,
                                                           "ca":  0,
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r30_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r30_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r30_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r30_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r31",
                                            "label":  "合計",
                                            "values":  {
                                                           "d0":  1081000,
                                                           "c0":  1081000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r31_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r31_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r31_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r31_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r31_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r31_cb"
                                                                  }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "worksheet_r01_da",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_db",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_da",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_db",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_da",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_db",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_da",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_db",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_da",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_db",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_da",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_db",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_da",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_db",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_da",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_db",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_da",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_db",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_da",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_db",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_da",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_db",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_da",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_db",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_da",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_db",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_da",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_db",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_da",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_db",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_da",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_db",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_da",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_db",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_da",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_db",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_da",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_db",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_da",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_db",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_da",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_db",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_da",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_db",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_da",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_db",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_da",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_db",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_da",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_db",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_da",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_db",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_da",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_db",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_da",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_db",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_da",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_db",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_db",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_da",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_db",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "worksheet_r01_da":  0,
                          "worksheet_r01_ca":  0,
                          "worksheet_r01_dp":  0,
                          "worksheet_r01_cp":  0,
                          "worksheet_r01_db":  108000,
                          "worksheet_r01_cb":  0,
                          "worksheet_r02_da":  0,
                          "worksheet_r02_ca":  0,
                          "worksheet_r02_dp":  0,
                          "worksheet_r02_cp":  0,
                          "worksheet_r02_db":  175000,
                          "worksheet_r02_cb":  0,
                          "worksheet_r03_da":  0,
                          "worksheet_r03_ca":  0,
                          "worksheet_r03_dp":  0,
                          "worksheet_r03_cp":  0,
                          "worksheet_r03_db":  90000,
                          "worksheet_r03_cb":  0,
                          "worksheet_r04_da":  0,
                          "worksheet_r04_ca":  0,
                          "worksheet_r04_dp":  0,
                          "worksheet_r04_cp":  0,
                          "worksheet_r04_db":  22000,
                          "worksheet_r04_cb":  0,
                          "worksheet_r05_da":  47000,
                          "worksheet_r05_ca":  50000,
                          "worksheet_r05_dp":  0,
                          "worksheet_r05_cp":  0,
                          "worksheet_r05_db":  47000,
                          "worksheet_r05_cb":  0,
                          "worksheet_r06_da":  0,
                          "worksheet_r06_ca":  0,
                          "worksheet_r06_dp":  0,
                          "worksheet_r06_cp":  0,
                          "worksheet_r06_db":  168000,
                          "worksheet_r06_cb":  0,
                          "worksheet_r07_da":  0,
                          "worksheet_r07_ca":  33600,
                          "worksheet_r07_dp":  0,
                          "worksheet_r07_cp":  0,
                          "worksheet_r07_db":  0,
                          "worksheet_r07_cb":  65600,
                          "worksheet_r08_da":  0,
                          "worksheet_r08_ca":  240,
                          "worksheet_r08_dp":  0,
                          "worksheet_r08_cp":  0,
                          "worksheet_r08_db":  0,
                          "worksheet_r08_cb":  2240,
                          "worksheet_r09_da":  0,
                          "worksheet_r09_ca":  0,
                          "worksheet_r09_dp":  0,
                          "worksheet_r09_cp":  0,
                          "worksheet_r09_db":  0,
                          "worksheet_r09_cb":  58000,
                          "worksheet_r10_da":  0,
                          "worksheet_r10_ca":  0,
                          "worksheet_r10_dp":  0,
                          "worksheet_r10_cp":  0,
                          "worksheet_r10_db":  0,
                          "worksheet_r10_cb":  101000,
                          "worksheet_r11_da":  0,
                          "worksheet_r11_ca":  0,
                          "worksheet_r11_dp":  0,
                          "worksheet_r11_cp":  0,
                          "worksheet_r11_db":  0,
                          "worksheet_r11_cb":  330000,
                          "worksheet_r12_da":  0,
                          "worksheet_r12_ca":  0,
                          "worksheet_r12_dp":  0,
                          "worksheet_r12_cp":  0,
                          "worksheet_r12_db":  0,
                          "worksheet_r12_cb":  24000,
                          "worksheet_r13_da":  0,
                          "worksheet_r13_ca":  0,
                          "worksheet_r13_dp":  0,
                          "worksheet_r13_cp":  534000,
                          "worksheet_r13_db":  0,
                          "worksheet_r13_cb":  0,
                          "worksheet_r14_da":  50000,
                          "worksheet_r14_ca":  47000,
                          "worksheet_r14_dp":  300000,
                          "worksheet_r14_cp":  0,
                          "worksheet_r14_db":  0,
                          "worksheet_r14_cb":  0,
                          "worksheet_r15_da":  0,
                          "worksheet_r15_ca":  0,
                          "worksheet_r15_dp":  78000,
                          "worksheet_r15_cp":  0,
                          "worksheet_r15_db":  0,
                          "worksheet_r15_cb":  0,
                          "worksheet_r16_da":  0,
                          "worksheet_r16_ca":  3000,
                          "worksheet_r16_dp":  45000,
                          "worksheet_r16_cp":  0,
                          "worksheet_r16_db":  0,
                          "worksheet_r16_cb":  0,
                          "worksheet_r17_da":  0,
                          "worksheet_r17_ca":  0,
                          "worksheet_r17_dp":  26000,
                          "worksheet_r17_cp":  0,
                          "worksheet_r17_db":  0,
                          "worksheet_r17_cb":  0,
                          "worksheet_r18_da":  0,
                          "worksheet_r18_ca":  3000,
                          "worksheet_r18_dp":  5000,
                          "worksheet_r18_cp":  0,
                          "worksheet_r18_db":  0,
                          "worksheet_r18_cb":  0,
                          "worksheet_r19_da":  0,
                          "worksheet_r19_ca":  0,
                          "worksheet_r19_dp":  3000,
                          "worksheet_r19_cp":  0,
                          "worksheet_r19_db":  0,
                          "worksheet_r19_cb":  0,
                          "worksheet_r20_da":  0,
                          "worksheet_r20_ca":  8000,
                          "worksheet_r20_dp":  0,
                          "worksheet_r20_cp":  0,
                          "worksheet_r20_db":  0,
                          "worksheet_r20_cb":  0,
                          "worksheet_r21_da":  240,
                          "worksheet_r21_ca":  0,
                          "worksheet_r21_dp":  240,
                          "worksheet_r21_cp":  0,
                          "worksheet_r21_db":  0,
                          "worksheet_r21_cb":  0,
                          "worksheet_r22_da":  33600,
                          "worksheet_r22_ca":  0,
                          "worksheet_r22_dp":  33600,
                          "worksheet_r22_cp":  0,
                          "worksheet_r22_db":  0,
                          "worksheet_r22_cb":  0,
                          "worksheet_r23_da":  8000,
                          "worksheet_r23_ca":  0,
                          "worksheet_r23_dp":  8000,
                          "worksheet_r23_cp":  0,
                          "worksheet_r23_db":  0,
                          "worksheet_r23_cb":  0,
                          "worksheet_r24_da":  3000,
                          "worksheet_r24_ca":  0,
                          "worksheet_r24_dp":  0,
                          "worksheet_r24_cp":  0,
                          "worksheet_r24_db":  3000,
                          "worksheet_r24_cb":  0,
                          "worksheet_r25_da":  3000,
                          "worksheet_r25_ca":  0,
                          "worksheet_r25_dp":  0,
                          "worksheet_r25_cp":  0,
                          "worksheet_r25_db":  3000,
                          "worksheet_r25_cb":  0,
                          "worksheet_r26_da":  2000,
                          "worksheet_r26_ca":  0,
                          "worksheet_r26_dp":  0,
                          "worksheet_r26_cp":  0,
                          "worksheet_r26_db":  2000,
                          "worksheet_r26_cb":  0,
                          "worksheet_r27_da":  0,
                          "worksheet_r27_ca":  2000,
                          "worksheet_r27_dp":  0,
                          "worksheet_r27_cp":  2000,
                          "worksheet_r27_db":  0,
                          "worksheet_r27_cb":  0,
                          "worksheet_r28_da":  9000,
                          "worksheet_r28_ca":  0,
                          "worksheet_r28_dp":  9000,
                          "worksheet_r28_cp":  0,
                          "worksheet_r28_db":  0,
                          "worksheet_r28_cb":  0,
                          "worksheet_r29_da":  0,
                          "worksheet_r29_ca":  9000,
                          "worksheet_r29_dp":  0,
                          "worksheet_r29_cp":  0,
                          "worksheet_r29_db":  0,
                          "worksheet_r29_cb":  9000,
                          "worksheet_r30_dp":  28160,
                          "worksheet_r30_cp":  0,
                          "worksheet_r30_db":  0,
                          "worksheet_r30_cb":  28160,
                          "worksheet_r31_da":  155840,
                          "worksheet_r31_ca":  155840,
                          "worksheet_r31_dp":  536000,
                          "worksheet_r31_cp":  536000,
                          "worksheet_r31_db":  618000,
                          "worksheet_r31_cb":  618000
                      },
        "explanation":  {
                            "worksheet_r01_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r01_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r02_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r02_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r02_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r02_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r08_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r08_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r08_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r08_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r16_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r16_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r16_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r16_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r17_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r17_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r17_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r17_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_da":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r18_ca":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r18_dp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r18_cp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r18_db":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_cb":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r19_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r19_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r19_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r19_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_da":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "worksheet_r20_ca":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "worksheet_r20_dp":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r20_cp":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r20_db":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_cb":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r21_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "worksheet_r21_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r21_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。損益科目だけP/Lへ。",
                            "worksheet_r21_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r22_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r22_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r22_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r22_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_da":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "worksheet_r23_ca":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "worksheet_r23_dp":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r23_cp":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r23_db":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_cb":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_da":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r24_ca":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r24_dp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r24_cp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r24_db":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_cb":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r25_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r25_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r25_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r25_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r25_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r25_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r26_da":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "worksheet_r26_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "worksheet_r26_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。損益科目だけP/Lへ。",
                            "worksheet_r26_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。損益科目だけP/Lへ。",
                            "worksheet_r26_db":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r26_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r27_da":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "worksheet_r27_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "worksheet_r27_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。損益科目だけP/Lへ。",
                            "worksheet_r27_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。損益科目だけP/Lへ。",
                            "worksheet_r27_db":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r27_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r28_da":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r28_ca":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r28_dp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r28_cp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r28_db":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r28_cb":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r29_da":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r29_ca":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r29_dp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r29_cp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r29_db":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r29_cb":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r30_dp":  "P/L差額（貸方超過＝利益）",
                            "worksheet_r30_cp":  "P/L差額（借方超過＝損失）",
                            "worksheet_r30_db":  "B/Sでは損失は借方",
                            "worksheet_r30_cb":  "B/Sでは利益は貸方",
                            "worksheet_r31_da":  "修正記入欄借方合計。",
                            "worksheet_r31_ca":  "修正記入欄貸方合計。",
                            "worksheet_r31_dp":  "当期純損益を含むP/L借方合計。",
                            "worksheet_r31_cp":  "当期純損益を含むP/L貸方合計。",
                            "worksheet_r31_db":  "当期純損益を含むB/S借方合計。",
                            "worksheet_r31_cb":  "当期純損益を含むB/S貸方合計。"
                        },
        "scoreByCell":  {
                            "worksheet_r01_da":  0,
                            "worksheet_r01_ca":  0,
                            "worksheet_r01_dp":  0,
                            "worksheet_r01_cp":  0,
                            "worksheet_r01_db":  1,
                            "worksheet_r01_cb":  0,
                            "worksheet_r02_da":  0,
                            "worksheet_r02_ca":  0,
                            "worksheet_r02_dp":  0,
                            "worksheet_r02_cp":  0,
                            "worksheet_r02_db":  1,
                            "worksheet_r02_cb":  0,
                            "worksheet_r03_da":  0,
                            "worksheet_r03_ca":  0,
                            "worksheet_r03_dp":  0,
                            "worksheet_r03_cp":  0,
                            "worksheet_r03_db":  1,
                            "worksheet_r03_cb":  0,
                            "worksheet_r04_da":  0,
                            "worksheet_r04_ca":  0,
                            "worksheet_r04_dp":  0,
                            "worksheet_r04_cp":  0,
                            "worksheet_r04_db":  1,
                            "worksheet_r04_cb":  0,
                            "worksheet_r05_da":  2,
                            "worksheet_r05_ca":  2,
                            "worksheet_r05_dp":  0,
                            "worksheet_r05_cp":  0,
                            "worksheet_r05_db":  2,
                            "worksheet_r05_cb":  0,
                            "worksheet_r06_da":  0,
                            "worksheet_r06_ca":  0,
                            "worksheet_r06_dp":  0,
                            "worksheet_r06_cp":  0,
                            "worksheet_r06_db":  1,
                            "worksheet_r06_cb":  0,
                            "worksheet_r07_da":  0,
                            "worksheet_r07_ca":  2,
                            "worksheet_r07_dp":  0,
                            "worksheet_r07_cp":  0,
                            "worksheet_r07_db":  0,
                            "worksheet_r07_cb":  2,
                            "worksheet_r08_da":  0,
                            "worksheet_r08_ca":  2,
                            "worksheet_r08_dp":  0,
                            "worksheet_r08_cp":  0,
                            "worksheet_r08_db":  0,
                            "worksheet_r08_cb":  2,
                            "worksheet_r09_da":  0,
                            "worksheet_r09_ca":  0,
                            "worksheet_r09_dp":  0,
                            "worksheet_r09_cp":  0,
                            "worksheet_r09_db":  0,
                            "worksheet_r09_cb":  1,
                            "worksheet_r10_da":  0,
                            "worksheet_r10_ca":  0,
                            "worksheet_r10_dp":  0,
                            "worksheet_r10_cp":  0,
                            "worksheet_r10_db":  0,
                            "worksheet_r10_cb":  1,
                            "worksheet_r11_da":  0,
                            "worksheet_r11_ca":  0,
                            "worksheet_r11_dp":  0,
                            "worksheet_r11_cp":  0,
                            "worksheet_r11_db":  0,
                            "worksheet_r11_cb":  1,
                            "worksheet_r12_da":  0,
                            "worksheet_r12_ca":  0,
                            "worksheet_r12_dp":  0,
                            "worksheet_r12_cp":  0,
                            "worksheet_r12_db":  0,
                            "worksheet_r12_cb":  1,
                            "worksheet_r13_da":  0,
                            "worksheet_r13_ca":  0,
                            "worksheet_r13_dp":  0,
                            "worksheet_r13_cp":  1,
                            "worksheet_r13_db":  0,
                            "worksheet_r13_cb":  0,
                            "worksheet_r14_da":  2,
                            "worksheet_r14_ca":  2,
                            "worksheet_r14_dp":  2,
                            "worksheet_r14_cp":  0,
                            "worksheet_r14_db":  0,
                            "worksheet_r14_cb":  0,
                            "worksheet_r15_da":  0,
                            "worksheet_r15_ca":  0,
                            "worksheet_r15_dp":  1,
                            "worksheet_r15_cp":  0,
                            "worksheet_r15_db":  0,
                            "worksheet_r15_cb":  0,
                            "worksheet_r16_da":  0,
                            "worksheet_r16_ca":  2,
                            "worksheet_r16_dp":  2,
                            "worksheet_r16_cp":  0,
                            "worksheet_r16_db":  0,
                            "worksheet_r16_cb":  0,
                            "worksheet_r17_da":  0,
                            "worksheet_r17_ca":  0,
                            "worksheet_r17_dp":  1,
                            "worksheet_r17_cp":  0,
                            "worksheet_r17_db":  0,
                            "worksheet_r17_cb":  0,
                            "worksheet_r18_da":  0,
                            "worksheet_r18_ca":  2,
                            "worksheet_r18_dp":  2,
                            "worksheet_r18_cp":  0,
                            "worksheet_r18_db":  0,
                            "worksheet_r18_cb":  0,
                            "worksheet_r19_da":  0,
                            "worksheet_r19_ca":  0,
                            "worksheet_r19_dp":  1,
                            "worksheet_r19_cp":  0,
                            "worksheet_r19_db":  0,
                            "worksheet_r19_cb":  0,
                            "worksheet_r20_da":  0,
                            "worksheet_r20_ca":  2,
                            "worksheet_r20_dp":  0,
                            "worksheet_r20_cp":  0,
                            "worksheet_r20_db":  1,
                            "worksheet_r20_cb":  0,
                            "worksheet_r21_da":  2,
                            "worksheet_r21_ca":  0,
                            "worksheet_r21_dp":  2,
                            "worksheet_r21_cp":  0,
                            "worksheet_r21_db":  0,
                            "worksheet_r21_cb":  0,
                            "worksheet_r22_da":  2,
                            "worksheet_r22_ca":  0,
                            "worksheet_r22_dp":  2,
                            "worksheet_r22_cp":  0,
                            "worksheet_r22_db":  0,
                            "worksheet_r22_cb":  0,
                            "worksheet_r23_da":  2,
                            "worksheet_r23_ca":  0,
                            "worksheet_r23_dp":  2,
                            "worksheet_r23_cp":  0,
                            "worksheet_r23_db":  0,
                            "worksheet_r23_cb":  0,
                            "worksheet_r24_da":  2,
                            "worksheet_r24_ca":  0,
                            "worksheet_r24_dp":  0,
                            "worksheet_r24_cp":  0,
                            "worksheet_r24_db":  2,
                            "worksheet_r24_cb":  0,
                            "worksheet_r25_da":  2,
                            "worksheet_r25_ca":  0,
                            "worksheet_r25_dp":  0,
                            "worksheet_r25_cp":  0,
                            "worksheet_r25_db":  2,
                            "worksheet_r25_cb":  0,
                            "worksheet_r26_da":  2,
                            "worksheet_r26_ca":  0,
                            "worksheet_r26_dp":  0,
                            "worksheet_r26_cp":  0,
                            "worksheet_r26_db":  2,
                            "worksheet_r26_cb":  0,
                            "worksheet_r27_da":  0,
                            "worksheet_r27_ca":  2,
                            "worksheet_r27_dp":  0,
                            "worksheet_r27_cp":  2,
                            "worksheet_r27_db":  0,
                            "worksheet_r27_cb":  0,
                            "worksheet_r28_da":  2,
                            "worksheet_r28_ca":  0,
                            "worksheet_r28_dp":  2,
                            "worksheet_r28_cp":  0,
                            "worksheet_r28_db":  0,
                            "worksheet_r28_cb":  0,
                            "worksheet_r29_da":  0,
                            "worksheet_r29_ca":  2,
                            "worksheet_r29_dp":  0,
                            "worksheet_r29_cp":  0,
                            "worksheet_r29_db":  0,
                            "worksheet_r29_cb":  2,
                            "worksheet_r30_dp":  2,
                            "worksheet_r30_cp":  1,
                            "worksheet_r30_db":  1,
                            "worksheet_r30_cb":  2,
                            "worksheet_r31_da":  2,
                            "worksheet_r31_ca":  2,
                            "worksheet_r31_dp":  2,
                            "worksheet_r31_cp":  2,
                            "worksheet_r31_db":  2,
                            "worksheet_r31_cb":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三2",
                               "basis":  "8桁精算表"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
                               "syllabusId":  "第二4カ",
                               "basis":  "仮払金・仮受金"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1081000,
                           "beforeCredit":  1081000,
                           "adjustmentDebit":  155840,
                           "adjustmentCredit":  155840,
                           "afterDebit":  1125840,
                           "afterCredit":  1125840,
                           "profit":  28160,
                           "assetsNet":  550160,
                           "liabilitiesEquity":  550160
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  50000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  50000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  47000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  47000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  240
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  240
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  33600
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  33600
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "旅費交通費",
                                                      "amount":  8000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払金",
                                                       "amount":  8000
                                                   }
                                               ],
                                    "reason":  "仮払いを実際の当期費用へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "未収利息",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "受取利息",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "当期収益と未収債権を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  9000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  9000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                }
                            ]
    },
    {
        "id":  "q3-005",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三2",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ",
                            "第二21ウ"
                        ],
        "title":  "8桁精算表：園芸店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、8桁精算表を完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は50,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 消費税は税抜方式で処理している。仮払消費税と仮受消費税を相殺し、差額を未払消費税として計上する。\n5. 購入時に費用処理した消耗品に4,000円の未使用分がある。\n6. 支払家賃には翌期分4,000円が含まれる。\n7. 借入金利息の当期分4,000円が未払い・未記帳。\n8. 法人税、住民税及び事業税は5,000円と確定し、全額未払い・未記帳。中間納付なし。\n9. 当期水道光熱費6,000円の支払い（普通預金引き落とし）はあったが未記帳。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  111000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  180000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  95000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  23000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  52000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  180000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  34000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  3000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  61000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  105000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  413000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  26000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  464000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  310000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  82000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  51000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  28000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  9000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  4000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "debit":  24000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  43000
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1149000,
                                                           "credit":  1149000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "worksheet",
                           "title":  "解答：8桁精算表",
                           "columns":  [
                                           {
                                               "id":  "d0",
                                               "label":  "試算表 借方"
                                           },
                                           {
                                               "id":  "c0",
                                               "label":  "試算表 貸方"
                                           },
                                           {
                                               "id":  "da",
                                               "label":  "修正 借方"
                                           },
                                           {
                                               "id":  "ca",
                                               "label":  "修正 貸方"
                                           },
                                           {
                                               "id":  "dp",
                                               "label":  "P/L 借方"
                                           },
                                           {
                                               "id":  "cp",
                                               "label":  "P/L 貸方"
                                           },
                                           {
                                               "id":  "db",
                                               "label":  "B/S 借方"
                                           },
                                           {
                                               "id":  "cb",
                                               "label":  "B/S 貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "d0":  111000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r01_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r01_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r01_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r01_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r01_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r01_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "d0":  180000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r02_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r02_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r02_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r02_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r02_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r02_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "d0":  95000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r03_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r03_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r03_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r03_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r03_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r03_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "d0":  23000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r04_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r04_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r04_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r04_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r04_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r04_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "d0":  52000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r05_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r05_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r05_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r05_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r05_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r05_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "d0":  180000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r06_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r06_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r06_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r06_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r06_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r06_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  34000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r07_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r07_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r07_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r07_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r07_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r07_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  3000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r08_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r08_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r08_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r08_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r08_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r08_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  61000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r09_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r09_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r09_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r09_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r09_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r09_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  105000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r10_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r10_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r10_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r10_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r10_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r10_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  413000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r11_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r11_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r11_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r11_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r11_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r11_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  26000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r12_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r12_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r12_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r12_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r12_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r12_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  464000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r13_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r13_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r13_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r13_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r13_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r13_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "d0":  310000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r14_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r14_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r14_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r14_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r14_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r14_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "d0":  82000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r15_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r15_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r15_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r15_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r15_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r15_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "d0":  51000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r16_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r16_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r16_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r16_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r16_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r16_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "d0":  28000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r17_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r17_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r17_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r17_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r17_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r17_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "d0":  9000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r18_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r18_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r18_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r18_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r18_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r18_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "d0":  4000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r19_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r19_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r19_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r19_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r19_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r19_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "d0":  24000,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r20_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r20_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r20_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r20_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r20_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r20_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  43000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r21_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r21_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r21_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r21_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r21_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r21_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "貸倒引当金戻入",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r22_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r22_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r22_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r22_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r22_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r22_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r23_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r23_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r23_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r23_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r23_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r23_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r24",
                                            "label":  "未払消費税",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r24_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r24_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r24_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r24_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r24_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r24_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r25",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r25_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r25_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r25_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r25_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r25_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r25_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r26",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r26_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r26_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r26_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r26_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r26_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r26_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r27",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r27_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r27_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r27_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r27_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r27_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r27_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r28",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r28_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r28_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r28_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r28_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r28_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r28_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r29",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r29_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r29_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r29_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r29_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r29_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r29_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r30",
                                            "label":  "当期純損失",
                                            "values":  {
                                                           "d0":  0,
                                                           "c0":  0,
                                                           "da":  0,
                                                           "ca":  0,
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r30_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r30_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r30_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r30_cb"
                                                                  }
                                                       }
                                        },
                                        {
                                            "id":  "r31",
                                            "label":  "合計",
                                            "values":  {
                                                           "d0":  1149000,
                                                           "c0":  1149000,
                                                           "da":  {
                                                                      "cellId":  "worksheet_r31_da"
                                                                  },
                                                           "ca":  {
                                                                      "cellId":  "worksheet_r31_ca"
                                                                  },
                                                           "dp":  {
                                                                      "cellId":  "worksheet_r31_dp"
                                                                  },
                                                           "cp":  {
                                                                      "cellId":  "worksheet_r31_cp"
                                                                  },
                                                           "db":  {
                                                                      "cellId":  "worksheet_r31_db"
                                                                  },
                                                           "cb":  {
                                                                      "cellId":  "worksheet_r31_cb"
                                                                  }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "worksheet_r01_da",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_db",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r01_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r01",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_da",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_db",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r02_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r02",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_da",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_db",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r03_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r03",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_da",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_db",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r04_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r04",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_da",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_db",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r05_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r05",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_da",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_db",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r06_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r06",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_da",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_db",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r07_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r07",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_da",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_db",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r08_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r08",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_da",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_db",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r09_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r09",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_da",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_db",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r10_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r10",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_da",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_db",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r11_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r11",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_da",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_db",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r12_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r12",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_da",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_db",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r13_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r13",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_da",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_db",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r14_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r14",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_da",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_db",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r15_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r15",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_da",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_db",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r16_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r16",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_da",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_db",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r17_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r17",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_da",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_db",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r18_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r18",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_da",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_db",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r19_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r19",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_da",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_db",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r20_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r20",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_da",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_db",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r21_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r21",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_da",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_db",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r22_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r22",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_da",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_db",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r23_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r23",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_da",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_db",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r24_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r24",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_da",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_db",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r25_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r25",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_da",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_db",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r26_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r26",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_da",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_db",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r27_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r27",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_da",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_db",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r28_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r28",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_da",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_db",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r29_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r29",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_db",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r30_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r30",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_da",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "da",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_ca",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "ca",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_dp",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "dp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_cp",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "cp",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_db",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "db",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "worksheet_r31_cb",
                          "tableId":  "worksheet",
                          "rowId":  "r31",
                          "columnId":  "cb",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "worksheet_r01_da":  0,
                          "worksheet_r01_ca":  0,
                          "worksheet_r01_dp":  0,
                          "worksheet_r01_cp":  0,
                          "worksheet_r01_db":  111000,
                          "worksheet_r01_cb":  0,
                          "worksheet_r02_da":  0,
                          "worksheet_r02_ca":  6000,
                          "worksheet_r02_dp":  0,
                          "worksheet_r02_cp":  0,
                          "worksheet_r02_db":  174000,
                          "worksheet_r02_cb":  0,
                          "worksheet_r03_da":  0,
                          "worksheet_r03_ca":  0,
                          "worksheet_r03_dp":  0,
                          "worksheet_r03_cp":  0,
                          "worksheet_r03_db":  95000,
                          "worksheet_r03_cb":  0,
                          "worksheet_r04_da":  0,
                          "worksheet_r04_ca":  0,
                          "worksheet_r04_dp":  0,
                          "worksheet_r04_cp":  0,
                          "worksheet_r04_db":  23000,
                          "worksheet_r04_cb":  0,
                          "worksheet_r05_da":  50000,
                          "worksheet_r05_ca":  52000,
                          "worksheet_r05_dp":  0,
                          "worksheet_r05_cp":  0,
                          "worksheet_r05_db":  50000,
                          "worksheet_r05_cb":  0,
                          "worksheet_r06_da":  0,
                          "worksheet_r06_ca":  0,
                          "worksheet_r06_dp":  0,
                          "worksheet_r06_cp":  0,
                          "worksheet_r06_db":  180000,
                          "worksheet_r06_cb":  0,
                          "worksheet_r07_da":  0,
                          "worksheet_r07_ca":  36000,
                          "worksheet_r07_dp":  0,
                          "worksheet_r07_cp":  0,
                          "worksheet_r07_db":  0,
                          "worksheet_r07_cb":  70000,
                          "worksheet_r08_da":  640,
                          "worksheet_r08_ca":  0,
                          "worksheet_r08_dp":  0,
                          "worksheet_r08_cp":  0,
                          "worksheet_r08_db":  0,
                          "worksheet_r08_cb":  2360,
                          "worksheet_r09_da":  0,
                          "worksheet_r09_ca":  0,
                          "worksheet_r09_dp":  0,
                          "worksheet_r09_cp":  0,
                          "worksheet_r09_db":  0,
                          "worksheet_r09_cb":  61000,
                          "worksheet_r10_da":  0,
                          "worksheet_r10_ca":  0,
                          "worksheet_r10_dp":  0,
                          "worksheet_r10_cp":  0,
                          "worksheet_r10_db":  0,
                          "worksheet_r10_cb":  105000,
                          "worksheet_r11_da":  0,
                          "worksheet_r11_ca":  0,
                          "worksheet_r11_dp":  0,
                          "worksheet_r11_cp":  0,
                          "worksheet_r11_db":  0,
                          "worksheet_r11_cb":  413000,
                          "worksheet_r12_da":  0,
                          "worksheet_r12_ca":  0,
                          "worksheet_r12_dp":  0,
                          "worksheet_r12_cp":  0,
                          "worksheet_r12_db":  0,
                          "worksheet_r12_cb":  26000,
                          "worksheet_r13_da":  0,
                          "worksheet_r13_ca":  0,
                          "worksheet_r13_dp":  0,
                          "worksheet_r13_cp":  464000,
                          "worksheet_r13_db":  0,
                          "worksheet_r13_cb":  0,
                          "worksheet_r14_da":  52000,
                          "worksheet_r14_ca":  50000,
                          "worksheet_r14_dp":  312000,
                          "worksheet_r14_cp":  0,
                          "worksheet_r14_db":  0,
                          "worksheet_r14_cb":  0,
                          "worksheet_r15_da":  0,
                          "worksheet_r15_ca":  0,
                          "worksheet_r15_dp":  82000,
                          "worksheet_r15_cp":  0,
                          "worksheet_r15_db":  0,
                          "worksheet_r15_cb":  0,
                          "worksheet_r16_da":  0,
                          "worksheet_r16_ca":  4000,
                          "worksheet_r16_dp":  47000,
                          "worksheet_r16_cp":  0,
                          "worksheet_r16_db":  0,
                          "worksheet_r16_cb":  0,
                          "worksheet_r17_da":  6000,
                          "worksheet_r17_ca":  0,
                          "worksheet_r17_dp":  34000,
                          "worksheet_r17_cp":  0,
                          "worksheet_r17_db":  0,
                          "worksheet_r17_cb":  0,
                          "worksheet_r18_da":  0,
                          "worksheet_r18_ca":  4000,
                          "worksheet_r18_dp":  5000,
                          "worksheet_r18_cp":  0,
                          "worksheet_r18_db":  0,
                          "worksheet_r18_cb":  0,
                          "worksheet_r19_da":  4000,
                          "worksheet_r19_ca":  0,
                          "worksheet_r19_dp":  8000,
                          "worksheet_r19_cp":  0,
                          "worksheet_r19_db":  0,
                          "worksheet_r19_cb":  0,
                          "worksheet_r20_da":  0,
                          "worksheet_r20_ca":  24000,
                          "worksheet_r20_dp":  0,
                          "worksheet_r20_cp":  0,
                          "worksheet_r20_db":  0,
                          "worksheet_r20_cb":  0,
                          "worksheet_r21_da":  43000,
                          "worksheet_r21_ca":  0,
                          "worksheet_r21_dp":  0,
                          "worksheet_r21_cp":  0,
                          "worksheet_r21_db":  0,
                          "worksheet_r21_cb":  0,
                          "worksheet_r22_da":  0,
                          "worksheet_r22_ca":  640,
                          "worksheet_r22_dp":  0,
                          "worksheet_r22_cp":  640,
                          "worksheet_r22_db":  0,
                          "worksheet_r22_cb":  0,
                          "worksheet_r23_da":  36000,
                          "worksheet_r23_ca":  0,
                          "worksheet_r23_dp":  36000,
                          "worksheet_r23_cp":  0,
                          "worksheet_r23_db":  0,
                          "worksheet_r23_cb":  0,
                          "worksheet_r24_da":  0,
                          "worksheet_r24_ca":  19000,
                          "worksheet_r24_dp":  0,
                          "worksheet_r24_cp":  0,
                          "worksheet_r24_db":  0,
                          "worksheet_r24_cb":  19000,
                          "worksheet_r25_da":  4000,
                          "worksheet_r25_ca":  0,
                          "worksheet_r25_dp":  0,
                          "worksheet_r25_cp":  0,
                          "worksheet_r25_db":  4000,
                          "worksheet_r25_cb":  0,
                          "worksheet_r26_da":  4000,
                          "worksheet_r26_ca":  0,
                          "worksheet_r26_dp":  0,
                          "worksheet_r26_cp":  0,
                          "worksheet_r26_db":  4000,
                          "worksheet_r26_cb":  0,
                          "worksheet_r27_da":  0,
                          "worksheet_r27_ca":  4000,
                          "worksheet_r27_dp":  0,
                          "worksheet_r27_cp":  0,
                          "worksheet_r27_db":  0,
                          "worksheet_r27_cb":  4000,
                          "worksheet_r28_da":  5000,
                          "worksheet_r28_ca":  0,
                          "worksheet_r28_dp":  5000,
                          "worksheet_r28_cp":  0,
                          "worksheet_r28_db":  0,
                          "worksheet_r28_cb":  0,
                          "worksheet_r29_da":  0,
                          "worksheet_r29_ca":  5000,
                          "worksheet_r29_dp":  0,
                          "worksheet_r29_cp":  0,
                          "worksheet_r29_db":  0,
                          "worksheet_r29_cb":  5000,
                          "worksheet_r30_dp":  0,
                          "worksheet_r30_cp":  64360,
                          "worksheet_r30_db":  64360,
                          "worksheet_r30_cb":  0,
                          "worksheet_r31_da":  204640,
                          "worksheet_r31_ca":  204640,
                          "worksheet_r31_dp":  529000,
                          "worksheet_r31_cp":  529000,
                          "worksheet_r31_db":  705360,
                          "worksheet_r31_cb":  705360
                      },
        "explanation":  {
                            "worksheet_r01_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r01_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r01_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r01_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_da":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r02_ca":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r02_dp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r02_cp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r02_db":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r02_cb":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r03_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r03_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r03_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r04_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r04_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r04_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r05_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r05_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r05_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r06_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r06_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r06_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r07_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r07_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r07_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "worksheet_r08_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "worksheet_r08_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。損益科目だけP/Lへ。",
                            "worksheet_r08_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。損益科目だけP/Lへ。",
                            "worksheet_r08_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r08_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r09_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r09_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r09_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r10_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r10_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r10_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r11_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r11_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r11_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r12_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r12_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r12_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r13_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r13_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r13_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_da":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_ca":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "worksheet_r14_dp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_cp":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。損益科目だけP/Lへ。",
                            "worksheet_r14_db":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r14_cb":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_da":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_ca":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "worksheet_r15_dp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_cp":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。損益科目だけP/Lへ。",
                            "worksheet_r15_db":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r15_cb":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r16_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r16_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r16_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r16_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r16_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_da":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r17_ca":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "worksheet_r17_dp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r17_cp":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。損益科目だけP/Lへ。",
                            "worksheet_r17_db":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r17_cb":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_da":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r18_ca":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r18_dp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r18_cp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r18_db":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r18_cb":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_da":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r19_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r19_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r19_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r19_db":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r19_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_da":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "worksheet_r20_ca":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "worksheet_r20_dp":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。損益科目だけP/Lへ。",
                            "worksheet_r20_cp":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。損益科目だけP/Lへ。",
                            "worksheet_r20_db":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r20_cb":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_da":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "worksheet_r21_ca":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "worksheet_r21_dp":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。損益科目だけP/Lへ。",
                            "worksheet_r21_cp":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。損益科目だけP/Lへ。",
                            "worksheet_r21_db":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r21_cb":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_da":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "worksheet_r22_ca":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "worksheet_r22_dp":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。損益科目だけP/Lへ。",
                            "worksheet_r22_cp":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。損益科目だけP/Lへ。",
                            "worksheet_r22_db":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r22_cb":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_da":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r23_ca":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "worksheet_r23_dp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r23_cp":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。損益科目だけP/Lへ。",
                            "worksheet_r23_db":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r23_cb":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_da":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "worksheet_r24_ca":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "worksheet_r24_dp":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。損益科目だけP/Lへ。",
                            "worksheet_r24_cp":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。損益科目だけP/Lへ。",
                            "worksheet_r24_db":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r24_cb":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r25_da":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r25_ca":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "worksheet_r25_dp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r25_cp":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。損益科目だけP/Lへ。",
                            "worksheet_r25_db":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r25_cb":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r26_da":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r26_ca":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "worksheet_r26_dp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r26_cp":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。損益科目だけP/Lへ。",
                            "worksheet_r26_db":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r26_cb":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r27_da":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r27_ca":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "worksheet_r27_dp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r27_cp":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。損益科目だけP/Lへ。",
                            "worksheet_r27_db":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r27_cb":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r28_da":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r28_ca":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r28_dp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r28_cp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r28_db":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r28_cb":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r29_da":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r29_ca":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "worksheet_r29_dp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r29_cp":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。損益科目だけP/Lへ。",
                            "worksheet_r29_db":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r29_cb":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。資産・負債・純資産・控除勘定はB/Sへ。",
                            "worksheet_r30_dp":  "P/L差額（貸方超過＝利益）",
                            "worksheet_r30_cp":  "P/L差額（借方超過＝損失）",
                            "worksheet_r30_db":  "B/Sでは損失は借方",
                            "worksheet_r30_cb":  "B/Sでは利益は貸方",
                            "worksheet_r31_da":  "修正記入欄借方合計。",
                            "worksheet_r31_ca":  "修正記入欄貸方合計。",
                            "worksheet_r31_dp":  "当期純損益を含むP/L借方合計。",
                            "worksheet_r31_cp":  "当期純損益を含むP/L貸方合計。",
                            "worksheet_r31_db":  "当期純損益を含むB/S借方合計。",
                            "worksheet_r31_cb":  "当期純損益を含むB/S貸方合計。"
                        },
        "scoreByCell":  {
                            "worksheet_r01_da":  0,
                            "worksheet_r01_ca":  0,
                            "worksheet_r01_dp":  0,
                            "worksheet_r01_cp":  0,
                            "worksheet_r01_db":  1,
                            "worksheet_r01_cb":  0,
                            "worksheet_r02_da":  0,
                            "worksheet_r02_ca":  2,
                            "worksheet_r02_dp":  0,
                            "worksheet_r02_cp":  0,
                            "worksheet_r02_db":  2,
                            "worksheet_r02_cb":  0,
                            "worksheet_r03_da":  0,
                            "worksheet_r03_ca":  0,
                            "worksheet_r03_dp":  0,
                            "worksheet_r03_cp":  0,
                            "worksheet_r03_db":  1,
                            "worksheet_r03_cb":  0,
                            "worksheet_r04_da":  0,
                            "worksheet_r04_ca":  0,
                            "worksheet_r04_dp":  0,
                            "worksheet_r04_cp":  0,
                            "worksheet_r04_db":  1,
                            "worksheet_r04_cb":  0,
                            "worksheet_r05_da":  2,
                            "worksheet_r05_ca":  2,
                            "worksheet_r05_dp":  0,
                            "worksheet_r05_cp":  0,
                            "worksheet_r05_db":  2,
                            "worksheet_r05_cb":  0,
                            "worksheet_r06_da":  0,
                            "worksheet_r06_ca":  0,
                            "worksheet_r06_dp":  0,
                            "worksheet_r06_cp":  0,
                            "worksheet_r06_db":  1,
                            "worksheet_r06_cb":  0,
                            "worksheet_r07_da":  0,
                            "worksheet_r07_ca":  2,
                            "worksheet_r07_dp":  0,
                            "worksheet_r07_cp":  0,
                            "worksheet_r07_db":  0,
                            "worksheet_r07_cb":  2,
                            "worksheet_r08_da":  2,
                            "worksheet_r08_ca":  0,
                            "worksheet_r08_dp":  0,
                            "worksheet_r08_cp":  0,
                            "worksheet_r08_db":  0,
                            "worksheet_r08_cb":  2,
                            "worksheet_r09_da":  0,
                            "worksheet_r09_ca":  0,
                            "worksheet_r09_dp":  0,
                            "worksheet_r09_cp":  0,
                            "worksheet_r09_db":  0,
                            "worksheet_r09_cb":  1,
                            "worksheet_r10_da":  0,
                            "worksheet_r10_ca":  0,
                            "worksheet_r10_dp":  0,
                            "worksheet_r10_cp":  0,
                            "worksheet_r10_db":  0,
                            "worksheet_r10_cb":  1,
                            "worksheet_r11_da":  0,
                            "worksheet_r11_ca":  0,
                            "worksheet_r11_dp":  0,
                            "worksheet_r11_cp":  0,
                            "worksheet_r11_db":  0,
                            "worksheet_r11_cb":  1,
                            "worksheet_r12_da":  0,
                            "worksheet_r12_ca":  0,
                            "worksheet_r12_dp":  0,
                            "worksheet_r12_cp":  0,
                            "worksheet_r12_db":  0,
                            "worksheet_r12_cb":  1,
                            "worksheet_r13_da":  0,
                            "worksheet_r13_ca":  0,
                            "worksheet_r13_dp":  0,
                            "worksheet_r13_cp":  1,
                            "worksheet_r13_db":  0,
                            "worksheet_r13_cb":  0,
                            "worksheet_r14_da":  2,
                            "worksheet_r14_ca":  2,
                            "worksheet_r14_dp":  2,
                            "worksheet_r14_cp":  0,
                            "worksheet_r14_db":  0,
                            "worksheet_r14_cb":  0,
                            "worksheet_r15_da":  0,
                            "worksheet_r15_ca":  0,
                            "worksheet_r15_dp":  1,
                            "worksheet_r15_cp":  0,
                            "worksheet_r15_db":  0,
                            "worksheet_r15_cb":  0,
                            "worksheet_r16_da":  0,
                            "worksheet_r16_ca":  2,
                            "worksheet_r16_dp":  2,
                            "worksheet_r16_cp":  0,
                            "worksheet_r16_db":  0,
                            "worksheet_r16_cb":  0,
                            "worksheet_r17_da":  2,
                            "worksheet_r17_ca":  0,
                            "worksheet_r17_dp":  2,
                            "worksheet_r17_cp":  0,
                            "worksheet_r17_db":  0,
                            "worksheet_r17_cb":  0,
                            "worksheet_r18_da":  0,
                            "worksheet_r18_ca":  2,
                            "worksheet_r18_dp":  2,
                            "worksheet_r18_cp":  0,
                            "worksheet_r18_db":  0,
                            "worksheet_r18_cb":  0,
                            "worksheet_r19_da":  2,
                            "worksheet_r19_ca":  0,
                            "worksheet_r19_dp":  2,
                            "worksheet_r19_cp":  0,
                            "worksheet_r19_db":  0,
                            "worksheet_r19_cb":  0,
                            "worksheet_r20_da":  0,
                            "worksheet_r20_ca":  2,
                            "worksheet_r20_dp":  0,
                            "worksheet_r20_cp":  0,
                            "worksheet_r20_db":  1,
                            "worksheet_r20_cb":  0,
                            "worksheet_r21_da":  2,
                            "worksheet_r21_ca":  0,
                            "worksheet_r21_dp":  0,
                            "worksheet_r21_cp":  0,
                            "worksheet_r21_db":  0,
                            "worksheet_r21_cb":  1,
                            "worksheet_r22_da":  0,
                            "worksheet_r22_ca":  2,
                            "worksheet_r22_dp":  0,
                            "worksheet_r22_cp":  2,
                            "worksheet_r22_db":  0,
                            "worksheet_r22_cb":  0,
                            "worksheet_r23_da":  2,
                            "worksheet_r23_ca":  0,
                            "worksheet_r23_dp":  2,
                            "worksheet_r23_cp":  0,
                            "worksheet_r23_db":  0,
                            "worksheet_r23_cb":  0,
                            "worksheet_r24_da":  0,
                            "worksheet_r24_ca":  2,
                            "worksheet_r24_dp":  0,
                            "worksheet_r24_cp":  0,
                            "worksheet_r24_db":  0,
                            "worksheet_r24_cb":  2,
                            "worksheet_r25_da":  2,
                            "worksheet_r25_ca":  0,
                            "worksheet_r25_dp":  0,
                            "worksheet_r25_cp":  0,
                            "worksheet_r25_db":  2,
                            "worksheet_r25_cb":  0,
                            "worksheet_r26_da":  2,
                            "worksheet_r26_ca":  0,
                            "worksheet_r26_dp":  0,
                            "worksheet_r26_cp":  0,
                            "worksheet_r26_db":  2,
                            "worksheet_r26_cb":  0,
                            "worksheet_r27_da":  0,
                            "worksheet_r27_ca":  2,
                            "worksheet_r27_dp":  0,
                            "worksheet_r27_cp":  0,
                            "worksheet_r27_db":  0,
                            "worksheet_r27_cb":  2,
                            "worksheet_r28_da":  2,
                            "worksheet_r28_ca":  0,
                            "worksheet_r28_dp":  2,
                            "worksheet_r28_cp":  0,
                            "worksheet_r28_db":  0,
                            "worksheet_r28_cb":  0,
                            "worksheet_r29_da":  0,
                            "worksheet_r29_ca":  2,
                            "worksheet_r29_dp":  0,
                            "worksheet_r29_cp":  0,
                            "worksheet_r29_db":  0,
                            "worksheet_r29_cb":  2,
                            "worksheet_r30_dp":  1,
                            "worksheet_r30_cp":  2,
                            "worksheet_r30_db":  2,
                            "worksheet_r30_cb":  1,
                            "worksheet_r31_da":  2,
                            "worksheet_r31_ca":  2,
                            "worksheet_r31_dp":  2,
                            "worksheet_r31_cp":  2,
                            "worksheet_r31_db":  2,
                            "worksheet_r31_cb":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三2",
                               "basis":  "8桁精算表"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21ウ",
                               "basis":  "消費税（税抜方式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1149000,
                           "beforeCredit":  1149000,
                           "adjustmentDebit":  204640,
                           "adjustmentCredit":  204640,
                           "afterDebit":  1170000,
                           "afterCredit":  1170000,
                           "profit":  -64360,
                           "assetsNet":  568640,
                           "liabilitiesEquity":  568640
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  52000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  52000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  50000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  50000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金",
                                                      "amount":  640
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金戻入",
                                                       "amount":  640
                                                   }
                                               ],
                                    "reason":  "必要額より既存引当金が多いので差額を戻入"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  36000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  36000
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  24000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払消費税",
                                                       "amount":  24000
                                                   }
                                               ],
                                    "reason":  "仮受と仮払の相殺"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  19000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払消費税",
                                                       "amount":  19000
                                                   }
                                               ],
                                    "reason":  "差額を未払債務へ"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  5000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  5000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "水道光熱費",
                                                      "amount":  6000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "普通預金",
                                                       "amount":  6000
                                                   }
                                               ],
                                    "reason":  "未処理の引落しの記帳"
                                }
                            ]
    },
    {
        "id":  "q3-006",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三9",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二4カ"
                        ],
        "title":  "勘定式B/S・P/L：家具店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、勘定式B/S・P/Lを完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は53,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 仮払金の全額について内容が判明した。従業員の当期の出張旅費である。\n5. 購入時に費用処理した消耗品に2,000円の未使用分がある。\n6. 借入金利息の当期分2,000円が未払い・未記帳。\n7. 貸付ではなく普通預金の受取利息の当期分1,000円が未収・未記帳（税考慮不要）。\n8. 実際の現金有高は帳簿より3,000円少なく、原因不明のため雑損に処理する。\n損益計算書は売上原価を1行で記入し、B/Sの貸倒引当金・減価償却累計額は資産からの控除額を負の値で入力する。純利益・純損失を反映した期末繰越利益剰余金を使用し、残高が負なら負の値で入力する。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  114000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  185000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  100000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  24000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  54000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  192000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  36000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  1000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  64000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  109000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  347000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  28000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  596000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  323000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  86000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  54000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  30000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  10000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  2000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "debit":  7000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1181000,
                                                           "credit":  1181000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "pl",
                           "title":  "解答：損益計算書（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "expense",
                                               "label":  "借方（費用）"
                                           },
                                           {
                                               "id":  "revenue",
                                               "label":  "貸方（収益）"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "売上",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r01_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "売上原価",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r02_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "給料",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r03_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r04_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r05_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r06_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r07_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r08_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r09_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "旅費交通費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r10_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "受取利息",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r11_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "雑損",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r12_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r13_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r13_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "合計",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r14_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r14_revenue"
                                                                       }
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "bs",
                           "title":  "解答：貸借対照表（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "asset",
                                               "label":  "資産"
                                           },
                                           {
                                               "id":  "other",
                                               "label":  "負債・純資産"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r01_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r02_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r03_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r04_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r05_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r06_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r07_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r08_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r09_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r10_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r11_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r12_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r13_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r14_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r15_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "未収利息",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r16_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "合計",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r17_asset"
                                                                     },
                                                           "other":  {
                                                                         "cellId":  "bs_r17_other"
                                                                     }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "pl_r01_revenue",
                          "tableId":  "pl",
                          "rowId":  "r01",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r02_expense",
                          "tableId":  "pl",
                          "rowId":  "r02",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r03_expense",
                          "tableId":  "pl",
                          "rowId":  "r03",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r04_expense",
                          "tableId":  "pl",
                          "rowId":  "r04",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r05_expense",
                          "tableId":  "pl",
                          "rowId":  "r05",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r06_expense",
                          "tableId":  "pl",
                          "rowId":  "r06",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r07_expense",
                          "tableId":  "pl",
                          "rowId":  "r07",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r08_expense",
                          "tableId":  "pl",
                          "rowId":  "r08",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r09_expense",
                          "tableId":  "pl",
                          "rowId":  "r09",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r10_expense",
                          "tableId":  "pl",
                          "rowId":  "r10",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r11_revenue",
                          "tableId":  "pl",
                          "rowId":  "r11",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_expense",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_expense",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_revenue",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r14_expense",
                          "tableId":  "pl",
                          "rowId":  "r14",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r14_revenue",
                          "tableId":  "pl",
                          "rowId":  "r14",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r01_asset",
                          "tableId":  "bs",
                          "rowId":  "r01",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r02_asset",
                          "tableId":  "bs",
                          "rowId":  "r02",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r03_asset",
                          "tableId":  "bs",
                          "rowId":  "r03",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r04_asset",
                          "tableId":  "bs",
                          "rowId":  "r04",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r05_asset",
                          "tableId":  "bs",
                          "rowId":  "r05",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r06_asset",
                          "tableId":  "bs",
                          "rowId":  "r06",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r07_asset",
                          "tableId":  "bs",
                          "rowId":  "r07",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r08_asset",
                          "tableId":  "bs",
                          "rowId":  "r08",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r09_other",
                          "tableId":  "bs",
                          "rowId":  "r09",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r10_other",
                          "tableId":  "bs",
                          "rowId":  "r10",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r11_other",
                          "tableId":  "bs",
                          "rowId":  "r11",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r12_other",
                          "tableId":  "bs",
                          "rowId":  "r12",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r13_asset",
                          "tableId":  "bs",
                          "rowId":  "r13",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r14_asset",
                          "tableId":  "bs",
                          "rowId":  "r14",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r15_other",
                          "tableId":  "bs",
                          "rowId":  "r15",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_asset",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r17_asset",
                          "tableId":  "bs",
                          "rowId":  "r17",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r17_other",
                          "tableId":  "bs",
                          "rowId":  "r17",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "pl_r01_revenue":  596000,
                          "pl_r02_expense":  324000,
                          "pl_r03_expense":  86000,
                          "pl_r04_expense":  54000,
                          "pl_r05_expense":  30000,
                          "pl_r06_expense":  8000,
                          "pl_r07_expense":  4000,
                          "pl_r08_expense":  1480,
                          "pl_r09_expense":  38400,
                          "pl_r10_expense":  7000,
                          "pl_r11_revenue":  1000,
                          "pl_r12_expense":  3000,
                          "pl_r13_expense":  41120,
                          "pl_r13_revenue":  0,
                          "pl_r14_expense":  597000,
                          "pl_r14_revenue":  597000,
                          "bs_r01_asset":  111000,
                          "bs_r02_asset":  185000,
                          "bs_r03_asset":  100000,
                          "bs_r04_asset":  24000,
                          "bs_r05_asset":  53000,
                          "bs_r06_asset":  192000,
                          "bs_r07_asset":  -74400,
                          "bs_r08_asset":  -2480,
                          "bs_r09_other":  64000,
                          "bs_r10_other":  109000,
                          "bs_r11_other":  347000,
                          "bs_r12_other":  69120,
                          "bs_r13_asset":  0,
                          "bs_r14_asset":  2000,
                          "bs_r15_other":  2000,
                          "bs_r16_asset":  1000,
                          "bs_r17_asset":  591120,
                          "bs_r17_other":  591120
                      },
        "explanation":  {
                            "pl_r01_revenue":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r02_expense":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "pl_r03_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r04_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r05_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r06_expense":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "pl_r07_expense":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "pl_r08_expense":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "pl_r09_expense":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "pl_r10_expense":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "pl_r11_revenue":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "pl_r12_expense":  "整理前残高と決算整理仕訳による増減を合算する。決算で原因不明の現金不足を雑損へ。",
                            "pl_r13_expense":  "収益合計－費用合計。利益なら費用側に記入",
                            "pl_r13_revenue":  "費用合計－収益合計。損失なら収益側に記入",
                            "pl_r14_expense":  "損益計算書の借方合計",
                            "pl_r14_revenue":  "損益計算書の貸方合計",
                            "bs_r01_asset":  "整理前残高と決算整理仕訳による増減を合算する。決算で原因不明の現金不足を雑損へ。",
                            "bs_r02_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r03_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r04_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r05_asset":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "bs_r06_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r07_asset":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "bs_r08_asset":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "bs_r09_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r10_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r11_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r12_other":  "期首繰越利益剰余金＋当期純損益。",
                            "bs_r13_asset":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "bs_r14_asset":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "bs_r15_other":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "bs_r16_asset":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "bs_r17_asset":  "資産の合計（評価勘定控除後）",
                            "bs_r17_other":  "負債・純資産合計。資産と一致"
                        },
        "scoreByCell":  {
                            "pl_r01_revenue":  1,
                            "pl_r02_expense":  1,
                            "pl_r03_expense":  1,
                            "pl_r04_expense":  1,
                            "pl_r05_expense":  1,
                            "pl_r06_expense":  2,
                            "pl_r07_expense":  2,
                            "pl_r08_expense":  2,
                            "pl_r09_expense":  2,
                            "pl_r10_expense":  2,
                            "pl_r11_revenue":  2,
                            "pl_r12_expense":  2,
                            "pl_r13_expense":  2,
                            "pl_r13_revenue":  1,
                            "pl_r14_expense":  2,
                            "pl_r14_revenue":  2,
                            "bs_r01_asset":  2,
                            "bs_r02_asset":  1,
                            "bs_r03_asset":  1,
                            "bs_r04_asset":  1,
                            "bs_r05_asset":  2,
                            "bs_r06_asset":  1,
                            "bs_r07_asset":  2,
                            "bs_r08_asset":  2,
                            "bs_r09_other":  1,
                            "bs_r10_other":  1,
                            "bs_r11_other":  1,
                            "bs_r12_other":  1,
                            "bs_r13_asset":  1,
                            "bs_r14_asset":  2,
                            "bs_r15_other":  2,
                            "bs_r16_asset":  2,
                            "bs_r17_asset":  2,
                            "bs_r17_other":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三9",
                               "basis":  "貸借対照表・損益計算書（勘定式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
                               "syllabusId":  "第二4カ",
                               "basis":  "仮払金・仮受金"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1181000,
                           "beforeCredit":  1181000,
                           "adjustmentDebit":  161880,
                           "adjustmentCredit":  161880,
                           "afterDebit":  1223880,
                           "afterCredit":  1223880,
                           "profit":  41120,
                           "assetsNet":  591120,
                           "liabilitiesEquity":  591120
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  54000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  54000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  53000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  53000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  1480
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  1480
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  38400
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  38400
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "旅費交通費",
                                                      "amount":  7000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払金",
                                                       "amount":  7000
                                                   }
                                               ],
                                    "reason":  "仮払いを実際の当期費用へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "未収利息",
                                                      "amount":  1000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "受取利息",
                                                       "amount":  1000
                                                   }
                                               ],
                                    "reason":  "当期収益と未収債権を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "雑損",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "現金",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "決算で原因不明の現金不足を雑損へ"
                                }
                            ]
    },
    {
        "id":  "q3-007",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三9",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ"
                        ],
        "title":  "勘定式B/S・P/L：衣料品店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、勘定式B/S・P/Lを完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は56,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 受取家賃には翌期分4,000円が含まれている。\n5. 支払家賃には翌期分6,000円が含まれる。\n6. 法人税、住民税及び事業税は7,000円と確定し、全額未払い・未記帳。中間納付なし。\n7. 当期水道光熱費5,000円の支払い（普通預金引き落とし）はあったが未記帳。\n損益計算書は売上原価を1行で記入し、B/Sの貸倒引当金・減価償却累計額は資産からの控除額を負の値で入力する。純利益・純損失を反映した期末繰越利益剰余金を使用し、残高が負なら負の値で入力する。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  117000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  190000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  105000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  25000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  56000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  204000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  38000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  2000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  67000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  113000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  329000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  30000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  627000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  336000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  90000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  57000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  32000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  11000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  3000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  20000
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1226000,
                                                           "credit":  1226000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "pl",
                           "title":  "解答：損益計算書（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "expense",
                                               "label":  "借方（費用）"
                                           },
                                           {
                                               "id":  "revenue",
                                               "label":  "貸方（収益）"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "売上",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r01_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "売上原価",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r02_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "給料",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r03_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r04_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r05_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r06_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r07_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r08_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r09_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r10_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r11_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r12_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r12_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "合計",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r13_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r13_revenue"
                                                                       }
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "bs",
                           "title":  "解答：貸借対照表（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "asset",
                                               "label":  "資産"
                                           },
                                           {
                                               "id":  "other",
                                               "label":  "負債・純資産"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r01_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r02_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r03_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r04_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r05_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r06_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r07_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r08_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r09_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r10_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r11_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r12_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "前受家賃",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r13_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r14_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r15_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "合計",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r16_asset"
                                                                     },
                                                           "other":  {
                                                                         "cellId":  "bs_r16_other"
                                                                     }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "pl_r01_revenue",
                          "tableId":  "pl",
                          "rowId":  "r01",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r02_expense",
                          "tableId":  "pl",
                          "rowId":  "r02",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r03_expense",
                          "tableId":  "pl",
                          "rowId":  "r03",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r04_expense",
                          "tableId":  "pl",
                          "rowId":  "r04",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r05_expense",
                          "tableId":  "pl",
                          "rowId":  "r05",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r06_expense",
                          "tableId":  "pl",
                          "rowId":  "r06",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r07_expense",
                          "tableId":  "pl",
                          "rowId":  "r07",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r08_revenue",
                          "tableId":  "pl",
                          "rowId":  "r08",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r09_expense",
                          "tableId":  "pl",
                          "rowId":  "r09",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r10_expense",
                          "tableId":  "pl",
                          "rowId":  "r10",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r11_expense",
                          "tableId":  "pl",
                          "rowId":  "r11",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_expense",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_revenue",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_expense",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_revenue",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r01_asset",
                          "tableId":  "bs",
                          "rowId":  "r01",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r02_asset",
                          "tableId":  "bs",
                          "rowId":  "r02",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r03_asset",
                          "tableId":  "bs",
                          "rowId":  "r03",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r04_asset",
                          "tableId":  "bs",
                          "rowId":  "r04",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r05_asset",
                          "tableId":  "bs",
                          "rowId":  "r05",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r06_asset",
                          "tableId":  "bs",
                          "rowId":  "r06",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r07_asset",
                          "tableId":  "bs",
                          "rowId":  "r07",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r08_asset",
                          "tableId":  "bs",
                          "rowId":  "r08",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r09_other",
                          "tableId":  "bs",
                          "rowId":  "r09",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r10_other",
                          "tableId":  "bs",
                          "rowId":  "r10",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r11_other",
                          "tableId":  "bs",
                          "rowId":  "r11",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r12_other",
                          "tableId":  "bs",
                          "rowId":  "r12",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r13_other",
                          "tableId":  "bs",
                          "rowId":  "r13",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r14_asset",
                          "tableId":  "bs",
                          "rowId":  "r14",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r15_other",
                          "tableId":  "bs",
                          "rowId":  "r15",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_asset",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_other",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "pl_r01_revenue":  627000,
                          "pl_r02_expense":  336000,
                          "pl_r03_expense":  90000,
                          "pl_r04_expense":  51000,
                          "pl_r05_expense":  37000,
                          "pl_r06_expense":  11000,
                          "pl_r07_expense":  3000,
                          "pl_r08_revenue":  16000,
                          "pl_r09_expense":  600,
                          "pl_r10_expense":  40800,
                          "pl_r11_expense":  7000,
                          "pl_r12_expense":  66600,
                          "pl_r12_revenue":  0,
                          "pl_r13_expense":  643000,
                          "pl_r13_revenue":  643000,
                          "bs_r01_asset":  117000,
                          "bs_r02_asset":  185000,
                          "bs_r03_asset":  105000,
                          "bs_r04_asset":  25000,
                          "bs_r05_asset":  56000,
                          "bs_r06_asset":  204000,
                          "bs_r07_asset":  -78800,
                          "bs_r08_asset":  -2600,
                          "bs_r09_other":  67000,
                          "bs_r10_other":  113000,
                          "bs_r11_other":  329000,
                          "bs_r12_other":  96600,
                          "bs_r13_other":  4000,
                          "bs_r14_asset":  6000,
                          "bs_r15_other":  7000,
                          "bs_r16_asset":  616600,
                          "bs_r16_other":  616600
                      },
        "explanation":  {
                            "pl_r01_revenue":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r02_expense":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "pl_r03_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r04_expense":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "pl_r05_expense":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "pl_r06_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r07_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r08_revenue":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "pl_r09_expense":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "pl_r10_expense":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "pl_r11_expense":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "pl_r12_expense":  "収益合計－費用合計。利益なら費用側に記入",
                            "pl_r12_revenue":  "費用合計－収益合計。損失なら収益側に記入",
                            "pl_r13_expense":  "損益計算書の借方合計",
                            "pl_r13_revenue":  "損益計算書の貸方合計",
                            "bs_r01_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r02_asset":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "bs_r03_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r04_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r05_asset":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "bs_r06_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r07_asset":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "bs_r08_asset":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "bs_r09_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r10_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r11_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r12_other":  "期首繰越利益剰余金＋当期純損益。",
                            "bs_r13_other":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "bs_r14_asset":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "bs_r15_other":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "bs_r16_asset":  "資産の合計（評価勘定控除後）",
                            "bs_r16_other":  "負債・純資産合計。資産と一致"
                        },
        "scoreByCell":  {
                            "pl_r01_revenue":  1,
                            "pl_r02_expense":  1,
                            "pl_r03_expense":  1,
                            "pl_r04_expense":  2,
                            "pl_r05_expense":  2,
                            "pl_r06_expense":  1,
                            "pl_r07_expense":  1,
                            "pl_r08_revenue":  2,
                            "pl_r09_expense":  2,
                            "pl_r10_expense":  2,
                            "pl_r11_expense":  2,
                            "pl_r12_expense":  2,
                            "pl_r12_revenue":  1,
                            "pl_r13_expense":  2,
                            "pl_r13_revenue":  2,
                            "bs_r01_asset":  1,
                            "bs_r02_asset":  2,
                            "bs_r03_asset":  1,
                            "bs_r04_asset":  1,
                            "bs_r05_asset":  2,
                            "bs_r06_asset":  1,
                            "bs_r07_asset":  2,
                            "bs_r08_asset":  2,
                            "bs_r09_other":  1,
                            "bs_r10_other":  1,
                            "bs_r11_other":  1,
                            "bs_r12_other":  1,
                            "bs_r13_other":  2,
                            "bs_r14_asset":  2,
                            "bs_r15_other":  2,
                            "bs_r16_asset":  2,
                            "bs_r16_other":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三9",
                               "basis":  "貸借対照表・損益計算書（勘定式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1226000,
                           "beforeCredit":  1226000,
                           "adjustmentDebit":  175400,
                           "adjustmentCredit":  175400,
                           "afterDebit":  1274400,
                           "afterCredit":  1274400,
                           "profit":  66600,
                           "assetsNet":  616600,
                           "liabilitiesEquity":  616600
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  56000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  56000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  56000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  56000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  600
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  600
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  40800
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  40800
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "受取家賃",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "前受家賃",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "翌期収益を当期から取り除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  6000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  6000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  7000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  7000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "水道光熱費",
                                                      "amount":  5000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "普通預金",
                                                       "amount":  5000
                                                   }
                                               ],
                                    "reason":  "未処理の引落しの記帳"
                                }
                            ]
    },
    {
        "id":  "q3-008",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三9",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ",
                            "第二21ウ"
                        ],
        "title":  "勘定式B/S・P/L：玩具店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、勘定式B/S・P/Lを完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は59,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 消費税は税抜方式で処理している。仮払消費税と仮受消費税を相殺し、差額を未払消費税として計上する。\n5. 購入時に費用処理した消耗品に4,000円の未使用分がある。\n6. 支払家賃には翌期分3,000円が含まれる。\n7. 借入金利息の当期分4,000円が未払い・未記帳。\n8. 貸付ではなく普通預金の受取利息の当期分3,000円が未収・未記帳（税考慮不要）。\n9. 法人税、住民税及び事業税は8,000円と確定し、全額未払い・未記帳。中間納付なし。\n損益計算書は売上原価を1行で記入し、B/Sの貸倒引当金・減価償却累計額は資産からの控除額を負の値で入力する。純利益・純損失を反映した期末繰越利益剰余金を使用し、残高が負なら負の値で入力する。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  120000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  195000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  110000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  26000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  58000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  216000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  40000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  3000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  70000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  117000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  332000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  32000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  658000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  349000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  94000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  60000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  34000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  8000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  4000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "debit":  27000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  49000
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1301000,
                                                           "credit":  1301000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "pl",
                           "title":  "解答：損益計算書（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "expense",
                                               "label":  "借方（費用）"
                                           },
                                           {
                                               "id":  "revenue",
                                               "label":  "貸方（収益）"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "売上",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r01_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "売上原価",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r02_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "給料",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r03_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r04_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r05_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r06_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r07_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金戻入",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r08_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r09_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "受取利息",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r10_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r11_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r12_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r12_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "合計",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r13_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r13_revenue"
                                                                       }
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "bs",
                           "title":  "解答：貸借対照表（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "asset",
                                               "label":  "資産"
                                           },
                                           {
                                               "id":  "other",
                                               "label":  "負債・純資産"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r01_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r02_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r03_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r04_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r05_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r06_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r07_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r08_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r09_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r10_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r11_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r12_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r13_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r14_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "未払消費税",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r15_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r16_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r17_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r18_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "未収利息",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r19_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r20_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r21_asset"
                                                                     },
                                                           "other":  {
                                                                         "cellId":  "bs_r21_other"
                                                                     }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "pl_r01_revenue",
                          "tableId":  "pl",
                          "rowId":  "r01",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r02_expense",
                          "tableId":  "pl",
                          "rowId":  "r02",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r03_expense",
                          "tableId":  "pl",
                          "rowId":  "r03",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r04_expense",
                          "tableId":  "pl",
                          "rowId":  "r04",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r05_expense",
                          "tableId":  "pl",
                          "rowId":  "r05",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r06_expense",
                          "tableId":  "pl",
                          "rowId":  "r06",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r07_expense",
                          "tableId":  "pl",
                          "rowId":  "r07",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r08_revenue",
                          "tableId":  "pl",
                          "rowId":  "r08",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r09_expense",
                          "tableId":  "pl",
                          "rowId":  "r09",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r10_revenue",
                          "tableId":  "pl",
                          "rowId":  "r10",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r11_expense",
                          "tableId":  "pl",
                          "rowId":  "r11",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_expense",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_revenue",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_expense",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_revenue",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r01_asset",
                          "tableId":  "bs",
                          "rowId":  "r01",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r02_asset",
                          "tableId":  "bs",
                          "rowId":  "r02",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r03_asset",
                          "tableId":  "bs",
                          "rowId":  "r03",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r04_asset",
                          "tableId":  "bs",
                          "rowId":  "r04",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r05_asset",
                          "tableId":  "bs",
                          "rowId":  "r05",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r06_asset",
                          "tableId":  "bs",
                          "rowId":  "r06",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r07_asset",
                          "tableId":  "bs",
                          "rowId":  "r07",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r08_asset",
                          "tableId":  "bs",
                          "rowId":  "r08",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r09_other",
                          "tableId":  "bs",
                          "rowId":  "r09",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r10_other",
                          "tableId":  "bs",
                          "rowId":  "r10",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r11_other",
                          "tableId":  "bs",
                          "rowId":  "r11",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r12_other",
                          "tableId":  "bs",
                          "rowId":  "r12",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r13_asset",
                          "tableId":  "bs",
                          "rowId":  "r13",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r14_other",
                          "tableId":  "bs",
                          "rowId":  "r14",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r15_other",
                          "tableId":  "bs",
                          "rowId":  "r15",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_asset",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r17_asset",
                          "tableId":  "bs",
                          "rowId":  "r17",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r18_other",
                          "tableId":  "bs",
                          "rowId":  "r18",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r19_asset",
                          "tableId":  "bs",
                          "rowId":  "r19",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r20_other",
                          "tableId":  "bs",
                          "rowId":  "r20",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r21_asset",
                          "tableId":  "bs",
                          "rowId":  "r21",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r21_other",
                          "tableId":  "bs",
                          "rowId":  "r21",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "pl_r01_revenue":  658000,
                          "pl_r02_expense":  348000,
                          "pl_r03_expense":  94000,
                          "pl_r04_expense":  57000,
                          "pl_r05_expense":  34000,
                          "pl_r06_expense":  4000,
                          "pl_r07_expense":  8000,
                          "pl_r08_revenue":  280,
                          "pl_r09_expense":  43200,
                          "pl_r10_revenue":  3000,
                          "pl_r11_expense":  8000,
                          "pl_r12_expense":  65080,
                          "pl_r12_revenue":  0,
                          "pl_r13_expense":  661280,
                          "pl_r13_revenue":  661280,
                          "bs_r01_asset":  120000,
                          "bs_r02_asset":  195000,
                          "bs_r03_asset":  110000,
                          "bs_r04_asset":  26000,
                          "bs_r05_asset":  59000,
                          "bs_r06_asset":  216000,
                          "bs_r07_asset":  -83200,
                          "bs_r08_asset":  -2720,
                          "bs_r09_other":  70000,
                          "bs_r10_other":  117000,
                          "bs_r11_other":  332000,
                          "bs_r12_other":  97080,
                          "bs_r13_asset":  0,
                          "bs_r14_other":  0,
                          "bs_r15_other":  22000,
                          "bs_r16_asset":  4000,
                          "bs_r17_asset":  3000,
                          "bs_r18_other":  4000,
                          "bs_r19_asset":  3000,
                          "bs_r20_other":  8000,
                          "bs_r21_asset":  650080,
                          "bs_r21_other":  650080
                      },
        "explanation":  {
                            "pl_r01_revenue":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r02_expense":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "pl_r03_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r04_expense":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "pl_r05_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r06_expense":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "pl_r07_expense":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "pl_r08_revenue":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "pl_r09_expense":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "pl_r10_revenue":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "pl_r11_expense":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "pl_r12_expense":  "収益合計－費用合計。利益なら費用側に記入",
                            "pl_r12_revenue":  "費用合計－収益合計。損失なら収益側に記入",
                            "pl_r13_expense":  "損益計算書の借方合計",
                            "pl_r13_revenue":  "損益計算書の貸方合計",
                            "bs_r01_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r02_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r03_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r04_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r05_asset":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "bs_r06_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r07_asset":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "bs_r08_asset":  "整理前残高と決算整理仕訳による増減を合算する。必要額より既存引当金が多いので差額を戻入。",
                            "bs_r09_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r10_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r11_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r12_other":  "期首繰越利益剰余金＋当期純損益。",
                            "bs_r13_asset":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "bs_r14_other":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "bs_r15_other":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "bs_r16_asset":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "bs_r17_asset":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "bs_r18_other":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "bs_r19_asset":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "bs_r20_other":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "bs_r21_asset":  "資産の合計（評価勘定控除後）",
                            "bs_r21_other":  "負債・純資産合計。資産と一致"
                        },
        "scoreByCell":  {
                            "pl_r01_revenue":  1,
                            "pl_r02_expense":  1,
                            "pl_r03_expense":  1,
                            "pl_r04_expense":  2,
                            "pl_r05_expense":  1,
                            "pl_r06_expense":  2,
                            "pl_r07_expense":  2,
                            "pl_r08_revenue":  2,
                            "pl_r09_expense":  2,
                            "pl_r10_revenue":  2,
                            "pl_r11_expense":  2,
                            "pl_r12_expense":  2,
                            "pl_r12_revenue":  1,
                            "pl_r13_expense":  2,
                            "pl_r13_revenue":  2,
                            "bs_r01_asset":  1,
                            "bs_r02_asset":  1,
                            "bs_r03_asset":  1,
                            "bs_r04_asset":  1,
                            "bs_r05_asset":  2,
                            "bs_r06_asset":  1,
                            "bs_r07_asset":  2,
                            "bs_r08_asset":  2,
                            "bs_r09_other":  1,
                            "bs_r10_other":  1,
                            "bs_r11_other":  1,
                            "bs_r12_other":  1,
                            "bs_r13_asset":  1,
                            "bs_r14_other":  1,
                            "bs_r15_other":  2,
                            "bs_r16_asset":  2,
                            "bs_r17_asset":  2,
                            "bs_r18_other":  2,
                            "bs_r19_asset":  2,
                            "bs_r20_other":  2,
                            "bs_r21_asset":  2,
                            "bs_r21_other":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三9",
                               "basis":  "貸借対照表・損益計算書（勘定式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21ウ",
                               "basis":  "消費税（税抜方式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1301000,
                           "beforeCredit":  1301000,
                           "adjustmentDebit":  231480,
                           "adjustmentCredit":  231480,
                           "afterDebit":  1332200,
                           "afterCredit":  1332200,
                           "profit":  65080,
                           "assetsNet":  650080,
                           "liabilitiesEquity":  650080
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  58000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  58000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  59000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  59000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金",
                                                      "amount":  280
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金戻入",
                                                       "amount":  280
                                                   }
                                               ],
                                    "reason":  "必要額より既存引当金が多いので差額を戻入"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  43200
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  43200
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  27000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払消費税",
                                                       "amount":  27000
                                                   }
                                               ],
                                    "reason":  "仮受と仮払の相殺"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  22000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払消費税",
                                                       "amount":  22000
                                                   }
                                               ],
                                    "reason":  "差額を未払債務へ"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "未収利息",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "受取利息",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "当期収益と未収債権を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  8000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  8000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                }
                            ]
    },
    {
        "id":  "q3-009",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三9",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二4カ"
                        ],
        "title":  "勘定式B/S・P/L：書店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、勘定式B/S・P/Lを完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は62,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 仮払金の全額について内容が判明した。従業員の当期の出張旅費である。\n5. 購入時に費用処理した消耗品に2,000円の未使用分がある。\n6. 借入金利息の当期分2,000円が未払い・未記帳。\n7. 当期水道光熱費4,000円の支払い（普通預金引き落とし）はあったが未記帳。\n8. 実際の現金有高は帳簿より3,000円少なく、原因不明のため雑損に処理する。\n損益計算書は売上原価を1行で記入し、B/Sの貸倒引当金・減価償却累計額は資産からの控除額を負の値で入力する。純利益・純損失を反映した期末繰越利益剰余金を使用し、残高が負なら負の値で入力する。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  123000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  200000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  115000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  27000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  60000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  228000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  42000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  1000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  73000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  121000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  513000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  34000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  546000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  362000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  98000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  63000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  36000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  9000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  2000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "debit":  7000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1330000,
                                                           "credit":  1330000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "pl",
                           "title":  "解答：損益計算書（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "expense",
                                               "label":  "借方（費用）"
                                           },
                                           {
                                               "id":  "revenue",
                                               "label":  "貸方（収益）"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "売上",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r01_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "売上原価",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r02_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "給料",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r03_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r04_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r05_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r06_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r07_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r08_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r09_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "旅費交通費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r10_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "雑損",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r11_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "当期純損失",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r12_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r12_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "合計",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r13_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r13_revenue"
                                                                       }
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "bs",
                           "title":  "解答：貸借対照表（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "asset",
                                               "label":  "資産"
                                           },
                                           {
                                               "id":  "other",
                                               "label":  "負債・純資産"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r01_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r02_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r03_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r04_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r05_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r06_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r07_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r08_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r09_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r10_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r11_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r12_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "仮払金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r13_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r14_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "未払利息",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r15_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "合計",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r16_asset"
                                                                     },
                                                           "other":  {
                                                                         "cellId":  "bs_r16_other"
                                                                     }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "pl_r01_revenue",
                          "tableId":  "pl",
                          "rowId":  "r01",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r02_expense",
                          "tableId":  "pl",
                          "rowId":  "r02",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r03_expense",
                          "tableId":  "pl",
                          "rowId":  "r03",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r04_expense",
                          "tableId":  "pl",
                          "rowId":  "r04",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r05_expense",
                          "tableId":  "pl",
                          "rowId":  "r05",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r06_expense",
                          "tableId":  "pl",
                          "rowId":  "r06",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r07_expense",
                          "tableId":  "pl",
                          "rowId":  "r07",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r08_expense",
                          "tableId":  "pl",
                          "rowId":  "r08",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r09_expense",
                          "tableId":  "pl",
                          "rowId":  "r09",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r10_expense",
                          "tableId":  "pl",
                          "rowId":  "r10",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r11_expense",
                          "tableId":  "pl",
                          "rowId":  "r11",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_expense",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_revenue",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_expense",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_revenue",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r01_asset",
                          "tableId":  "bs",
                          "rowId":  "r01",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r02_asset",
                          "tableId":  "bs",
                          "rowId":  "r02",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r03_asset",
                          "tableId":  "bs",
                          "rowId":  "r03",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r04_asset",
                          "tableId":  "bs",
                          "rowId":  "r04",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r05_asset",
                          "tableId":  "bs",
                          "rowId":  "r05",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r06_asset",
                          "tableId":  "bs",
                          "rowId":  "r06",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r07_asset",
                          "tableId":  "bs",
                          "rowId":  "r07",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r08_asset",
                          "tableId":  "bs",
                          "rowId":  "r08",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r09_other",
                          "tableId":  "bs",
                          "rowId":  "r09",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r10_other",
                          "tableId":  "bs",
                          "rowId":  "r10",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r11_other",
                          "tableId":  "bs",
                          "rowId":  "r11",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r12_other",
                          "tableId":  "bs",
                          "rowId":  "r12",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r13_asset",
                          "tableId":  "bs",
                          "rowId":  "r13",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r14_asset",
                          "tableId":  "bs",
                          "rowId":  "r14",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r15_other",
                          "tableId":  "bs",
                          "rowId":  "r15",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_asset",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_other",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "pl_r01_revenue":  546000,
                          "pl_r02_expense":  360000,
                          "pl_r03_expense":  98000,
                          "pl_r04_expense":  63000,
                          "pl_r05_expense":  40000,
                          "pl_r06_expense":  7000,
                          "pl_r07_expense":  4000,
                          "pl_r08_expense":  1840,
                          "pl_r09_expense":  45600,
                          "pl_r10_expense":  7000,
                          "pl_r11_expense":  3000,
                          "pl_r12_expense":  0,
                          "pl_r12_revenue":  83440,
                          "pl_r13_expense":  629440,
                          "pl_r13_revenue":  629440,
                          "bs_r01_asset":  120000,
                          "bs_r02_asset":  196000,
                          "bs_r03_asset":  115000,
                          "bs_r04_asset":  27000,
                          "bs_r05_asset":  62000,
                          "bs_r06_asset":  228000,
                          "bs_r07_asset":  -87600,
                          "bs_r08_asset":  -2840,
                          "bs_r09_other":  73000,
                          "bs_r10_other":  121000,
                          "bs_r11_other":  513000,
                          "bs_r12_other":  -49440,
                          "bs_r13_asset":  0,
                          "bs_r14_asset":  2000,
                          "bs_r15_other":  2000,
                          "bs_r16_asset":  659560,
                          "bs_r16_other":  659560
                      },
        "explanation":  {
                            "pl_r01_revenue":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r02_expense":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "pl_r03_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r04_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r05_expense":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "pl_r06_expense":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "pl_r07_expense":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "pl_r08_expense":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "pl_r09_expense":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "pl_r10_expense":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "pl_r11_expense":  "整理前残高と決算整理仕訳による増減を合算する。決算で原因不明の現金不足を雑損へ。",
                            "pl_r12_expense":  "収益合計－費用合計。利益なら費用側に記入",
                            "pl_r12_revenue":  "費用合計－収益合計。損失なら収益側に記入",
                            "pl_r13_expense":  "損益計算書の借方合計",
                            "pl_r13_revenue":  "損益計算書の貸方合計",
                            "bs_r01_asset":  "整理前残高と決算整理仕訳による増減を合算する。決算で原因不明の現金不足を雑損へ。",
                            "bs_r02_asset":  "整理前残高と決算整理仕訳による増減を合算する。未処理の引落しの記帳。",
                            "bs_r03_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r04_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r05_asset":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "bs_r06_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r07_asset":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "bs_r08_asset":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "bs_r09_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r10_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r11_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r12_other":  "期首繰越利益剰余金＋当期純損益。",
                            "bs_r13_asset":  "整理前残高と決算整理仕訳による増減を合算する。仮払いを実際の当期費用へ振り替える。",
                            "bs_r14_asset":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "bs_r15_other":  "整理前残高と決算整理仕訳による増減を合算する。当期費用と未払債務を認識。",
                            "bs_r16_asset":  "資産の合計（評価勘定控除後）",
                            "bs_r16_other":  "負債・純資産合計。資産と一致"
                        },
        "scoreByCell":  {
                            "pl_r01_revenue":  1,
                            "pl_r02_expense":  1,
                            "pl_r03_expense":  1,
                            "pl_r04_expense":  1,
                            "pl_r05_expense":  2,
                            "pl_r06_expense":  2,
                            "pl_r07_expense":  2,
                            "pl_r08_expense":  2,
                            "pl_r09_expense":  2,
                            "pl_r10_expense":  2,
                            "pl_r11_expense":  2,
                            "pl_r12_expense":  1,
                            "pl_r12_revenue":  2,
                            "pl_r13_expense":  2,
                            "pl_r13_revenue":  2,
                            "bs_r01_asset":  2,
                            "bs_r02_asset":  2,
                            "bs_r03_asset":  1,
                            "bs_r04_asset":  1,
                            "bs_r05_asset":  2,
                            "bs_r06_asset":  1,
                            "bs_r07_asset":  2,
                            "bs_r08_asset":  2,
                            "bs_r09_other":  1,
                            "bs_r10_other":  1,
                            "bs_r11_other":  1,
                            "bs_r12_other":  1,
                            "bs_r13_asset":  1,
                            "bs_r14_asset":  2,
                            "bs_r15_other":  2,
                            "bs_r16_asset":  2,
                            "bs_r16_other":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三9",
                               "basis":  "貸借対照表・損益計算書（勘定式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
                               "syllabusId":  "第二4カ",
                               "basis":  "仮払金・仮受金"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1330000,
                           "beforeCredit":  1330000,
                           "adjustmentDebit":  187440,
                           "adjustmentCredit":  187440,
                           "afterDebit":  1379440,
                           "afterCredit":  1379440,
                           "profit":  -83440,
                           "assetsNet":  659560,
                           "liabilitiesEquity":  659560
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  60000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  60000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  62000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  62000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  1840
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  1840
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  45600
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  45600
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "旅費交通費",
                                                      "amount":  7000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払金",
                                                       "amount":  7000
                                                   }
                                               ],
                                    "reason":  "仮払いを実際の当期費用へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "支払利息",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払利息",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "当期費用と未払債務を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "水道光熱費",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "普通預金",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "未処理の引落しの記帳"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "雑損",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "現金",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "決算で原因不明の現金不足を雑損へ"
                                }
                            ]
    },
    {
        "id":  "q3-010",
        "kind":  "q3",
        "blockIds":  [
                         "K07",
                         "K09",
                         "K11",
                         "K12",
                         "K14",
                         "K15"
                     ],
        "syllabusIds":  [
                            "第三3",
                            "第三9",
                            "第二9ア",
                            "第二7ア",
                            "第二12オ",
                            "第二21イ",
                            "第二21ウ"
                        ],
        "title":  "勘定式B/S・P/L：時計店",
        "scenario":  "架空の株式会社（会計期間1年）の決算。資料表は決算整理前残高試算表である。以下の整理事項に従い、勘定式B/S・P/Lを完成させよ。金額はすべて円。消費税は明示の整理事項以外は考慮しない。該当なしは0。繰越利益剰余金は期首残高。\n1. 期末商品棚卸高は65,000円。売上原価は仕入勘定で算定する。\n2. 売掛金・受取手形の期末合計の2%を貸倒引当金として差額補充法で設定する。\n3. 備品は全額を期首以前に取得済み。当期1年分を定額法・間接法（耐用年数5年、残存価額0円）で償却する。\n4. 消費税は税抜方式で処理している。仮払消費税と仮受消費税を相殺し、差額を未払消費税として計上する。\n5. 受取家賃には翌期分4,000円が含まれている。\n6. 購入時に費用処理した消耗品に3,000円の未使用分がある。\n7. 支払家賃には翌期分5,000円が含まれる。\n8. 貸付ではなく普通預金の受取利息の当期分2,000円が未収・未記帳（税考慮不要）。\n9. 法人税、住民税及び事業税は5,000円と確定し、全額未払い・未記帳。中間納付なし。\n損益計算書は売上原価を1行で記入し、B/Sの貸倒引当金・減価償却累計額は資産からの控除額を負の値で入力する。純利益・純損失を反映した期末繰越利益剰余金を使用し、残高が負なら負の値で入力する。",
        "tables":  [
                       {
                           "id":  "tb0",
                           "title":  "資料：決算整理前残高試算表",
                           "columns":  [
                                           {
                                               "id":  "debit",
                                               "label":  "借方"
                                           },
                                           {
                                               "id":  "credit",
                                               "label":  "貸方"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "debit":  126000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "debit":  205000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "debit":  120000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "debit":  28000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "debit":  62000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "debit":  240000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  44000
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  2000
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  76000
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  125000
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  325000
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  36000
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "売上",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  720000
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仕入",
                                            "values":  {
                                                           "debit":  375000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "給料",
                                            "values":  {
                                                           "debit":  102000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "debit":  66000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "debit":  38000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "debit":  10000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "debit":  3000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "debit":  29000,
                                                           "credit":  0
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  53000
                                                       }
                                        },
                                        {
                                            "id":  "r22",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "debit":  0,
                                                           "credit":  23000
                                                       }
                                        },
                                        {
                                            "id":  "r23",
                                            "label":  "合計",
                                            "values":  {
                                                           "debit":  1404000,
                                                           "credit":  1404000
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "pl",
                           "title":  "解答：損益計算書（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "expense",
                                               "label":  "借方（費用）"
                                           },
                                           {
                                               "id":  "revenue",
                                               "label":  "貸方（収益）"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "売上",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r01_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "売上原価",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r02_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "給料",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r03_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "支払家賃",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r04_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "水道光熱費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r05_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "消耗品費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r06_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "支払利息",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r07_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "受取家賃",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r08_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "貸倒引当金繰入",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r09_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "減価償却費",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r10_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "受取利息",
                                            "values":  {
                                                           "expense":  "―",
                                                           "revenue":  {
                                                                           "cellId":  "pl_r11_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "法人税等",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r12_expense"
                                                                       },
                                                           "revenue":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "当期純利益",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r13_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r13_revenue"
                                                                       }
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "合計",
                                            "values":  {
                                                           "expense":  {
                                                                           "cellId":  "pl_r14_expense"
                                                                       },
                                                           "revenue":  {
                                                                           "cellId":  "pl_r14_revenue"
                                                                       }
                                                       }
                                        }
                                    ]
                       },
                       {
                           "id":  "bs",
                           "title":  "解答：貸借対照表（勘定式）",
                           "columns":  [
                                           {
                                               "id":  "asset",
                                               "label":  "資産"
                                           },
                                           {
                                               "id":  "other",
                                               "label":  "負債・純資産"
                                           }
                                       ],
                           "rows":  [
                                        {
                                            "id":  "r01",
                                            "label":  "現金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r01_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r02",
                                            "label":  "普通預金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r02_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r03",
                                            "label":  "売掛金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r03_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r04",
                                            "label":  "受取手形",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r04_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r05",
                                            "label":  "繰越商品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r05_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r06",
                                            "label":  "備品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r06_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r07",
                                            "label":  "備品減価償却累計額",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r07_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r08",
                                            "label":  "貸倒引当金",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r08_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r09",
                                            "label":  "買掛金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r09_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r10",
                                            "label":  "借入金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r10_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r11",
                                            "label":  "資本金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r11_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r12",
                                            "label":  "繰越利益剰余金",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r12_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r13",
                                            "label":  "仮払消費税",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r13_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r14",
                                            "label":  "仮受消費税",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r14_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r15",
                                            "label":  "未払消費税",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r15_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r16",
                                            "label":  "前受家賃",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r16_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r17",
                                            "label":  "貯蔵品",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r17_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r18",
                                            "label":  "前払家賃",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r18_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r19",
                                            "label":  "未収利息",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r19_asset"
                                                                     },
                                                           "other":  "―"
                                                       }
                                        },
                                        {
                                            "id":  "r20",
                                            "label":  "未払法人税等",
                                            "values":  {
                                                           "asset":  "―",
                                                           "other":  {
                                                                         "cellId":  "bs_r20_other"
                                                                     }
                                                       }
                                        },
                                        {
                                            "id":  "r21",
                                            "label":  "合計",
                                            "values":  {
                                                           "asset":  {
                                                                         "cellId":  "bs_r21_asset"
                                                                     },
                                                           "other":  {
                                                                         "cellId":  "bs_r21_other"
                                                                     }
                                                       }
                                        }
                                    ]
                       }
                   ],
        "cells":  [
                      {
                          "id":  "pl_r01_revenue",
                          "tableId":  "pl",
                          "rowId":  "r01",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r02_expense",
                          "tableId":  "pl",
                          "rowId":  "r02",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r03_expense",
                          "tableId":  "pl",
                          "rowId":  "r03",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r04_expense",
                          "tableId":  "pl",
                          "rowId":  "r04",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r05_expense",
                          "tableId":  "pl",
                          "rowId":  "r05",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r06_expense",
                          "tableId":  "pl",
                          "rowId":  "r06",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r07_expense",
                          "tableId":  "pl",
                          "rowId":  "r07",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r08_revenue",
                          "tableId":  "pl",
                          "rowId":  "r08",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r09_expense",
                          "tableId":  "pl",
                          "rowId":  "r09",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r10_expense",
                          "tableId":  "pl",
                          "rowId":  "r10",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r11_revenue",
                          "tableId":  "pl",
                          "rowId":  "r11",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r12_expense",
                          "tableId":  "pl",
                          "rowId":  "r12",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_expense",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r13_revenue",
                          "tableId":  "pl",
                          "rowId":  "r13",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r14_expense",
                          "tableId":  "pl",
                          "rowId":  "r14",
                          "columnId":  "expense",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "pl_r14_revenue",
                          "tableId":  "pl",
                          "rowId":  "r14",
                          "columnId":  "revenue",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r01_asset",
                          "tableId":  "bs",
                          "rowId":  "r01",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r02_asset",
                          "tableId":  "bs",
                          "rowId":  "r02",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r03_asset",
                          "tableId":  "bs",
                          "rowId":  "r03",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r04_asset",
                          "tableId":  "bs",
                          "rowId":  "r04",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r05_asset",
                          "tableId":  "bs",
                          "rowId":  "r05",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r06_asset",
                          "tableId":  "bs",
                          "rowId":  "r06",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r07_asset",
                          "tableId":  "bs",
                          "rowId":  "r07",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r08_asset",
                          "tableId":  "bs",
                          "rowId":  "r08",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r09_other",
                          "tableId":  "bs",
                          "rowId":  "r09",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r10_other",
                          "tableId":  "bs",
                          "rowId":  "r10",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r11_other",
                          "tableId":  "bs",
                          "rowId":  "r11",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r12_other",
                          "tableId":  "bs",
                          "rowId":  "r12",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r13_asset",
                          "tableId":  "bs",
                          "rowId":  "r13",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r14_other",
                          "tableId":  "bs",
                          "rowId":  "r14",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r15_other",
                          "tableId":  "bs",
                          "rowId":  "r15",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r16_other",
                          "tableId":  "bs",
                          "rowId":  "r16",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r17_asset",
                          "tableId":  "bs",
                          "rowId":  "r17",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r18_asset",
                          "tableId":  "bs",
                          "rowId":  "r18",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r19_asset",
                          "tableId":  "bs",
                          "rowId":  "r19",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r20_other",
                          "tableId":  "bs",
                          "rowId":  "r20",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r21_asset",
                          "tableId":  "bs",
                          "rowId":  "r21",
                          "columnId":  "asset",
                          "inputType":  "number",
                          "unit":  "円"
                      },
                      {
                          "id":  "bs_r21_other",
                          "tableId":  "bs",
                          "rowId":  "r21",
                          "columnId":  "other",
                          "inputType":  "number",
                          "unit":  "円"
                      }
                  ],
        "answerKey":  {
                          "pl_r01_revenue":  720000,
                          "pl_r02_expense":  372000,
                          "pl_r03_expense":  102000,
                          "pl_r04_expense":  61000,
                          "pl_r05_expense":  38000,
                          "pl_r06_expense":  7000,
                          "pl_r07_expense":  3000,
                          "pl_r08_revenue":  19000,
                          "pl_r09_expense":  960,
                          "pl_r10_expense":  48000,
                          "pl_r11_revenue":  2000,
                          "pl_r12_expense":  5000,
                          "pl_r13_expense":  104040,
                          "pl_r13_revenue":  0,
                          "pl_r14_expense":  741000,
                          "pl_r14_revenue":  741000,
                          "bs_r01_asset":  126000,
                          "bs_r02_asset":  205000,
                          "bs_r03_asset":  120000,
                          "bs_r04_asset":  28000,
                          "bs_r05_asset":  65000,
                          "bs_r06_asset":  240000,
                          "bs_r07_asset":  -92000,
                          "bs_r08_asset":  -2960,
                          "bs_r09_other":  76000,
                          "bs_r10_other":  125000,
                          "bs_r11_other":  325000,
                          "bs_r12_other":  140040,
                          "bs_r13_asset":  0,
                          "bs_r14_other":  0,
                          "bs_r15_other":  24000,
                          "bs_r16_other":  4000,
                          "bs_r17_asset":  3000,
                          "bs_r18_asset":  5000,
                          "bs_r19_asset":  2000,
                          "bs_r20_other":  5000,
                          "bs_r21_asset":  699040,
                          "bs_r21_other":  699040
                      },
        "explanation":  {
                            "pl_r01_revenue":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r02_expense":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "pl_r03_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r04_expense":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "pl_r05_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r06_expense":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "pl_r07_expense":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "pl_r08_revenue":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "pl_r09_expense":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "pl_r10_expense":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "pl_r11_revenue":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "pl_r12_expense":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "pl_r13_expense":  "収益合計－費用合計。利益なら費用側に記入",
                            "pl_r13_revenue":  "費用合計－収益合計。損失なら収益側に記入",
                            "pl_r14_expense":  "損益計算書の借方合計",
                            "pl_r14_revenue":  "損益計算書の貸方合計",
                            "bs_r01_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r02_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r03_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r04_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r05_asset":  "整理前残高と決算整理仕訳による増減を合算する。期首繰越商品を仕入へ振替／期末商品を仕入から繰越商品へ振替。",
                            "bs_r06_asset":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r07_asset":  "整理前残高と決算整理仕訳による増減を合算する。取得原価÷耐用年数。",
                            "bs_r08_asset":  "整理前残高と決算整理仕訳による増減を合算する。必要額と既存引当金の差額。",
                            "bs_r09_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r10_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r11_other":  "整理前残高と決算整理仕訳による増減を合算する。この科目に対する調整はない。",
                            "bs_r12_other":  "期首繰越利益剰余金＋当期純損益。",
                            "bs_r13_asset":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺。",
                            "bs_r14_other":  "整理前残高と決算整理仕訳による増減を合算する。仮受と仮払の相殺／差額を未払債務へ。",
                            "bs_r15_other":  "整理前残高と決算整理仕訳による増減を合算する。差額を未払債務へ。",
                            "bs_r16_other":  "整理前残高と決算整理仕訳による増減を合算する。翌期収益を当期から取り除く。",
                            "bs_r17_asset":  "整理前残高と決算整理仕訳による増減を合算する。未使用分を資産へ振り替える。",
                            "bs_r18_asset":  "整理前残高と決算整理仕訳による増減を合算する。翌期の費用を当期から除く。",
                            "bs_r19_asset":  "整理前残高と決算整理仕訳による増減を合算する。当期収益と未収債権を認識。",
                            "bs_r20_other":  "整理前残高と決算整理仕訳による増減を合算する。確定した税金を費用・負債に計上。",
                            "bs_r21_asset":  "資産の合計（評価勘定控除後）",
                            "bs_r21_other":  "負債・純資産合計。資産と一致"
                        },
        "scoreByCell":  {
                            "pl_r01_revenue":  1,
                            "pl_r02_expense":  1,
                            "pl_r03_expense":  1,
                            "pl_r04_expense":  2,
                            "pl_r05_expense":  1,
                            "pl_r06_expense":  2,
                            "pl_r07_expense":  1,
                            "pl_r08_revenue":  2,
                            "pl_r09_expense":  2,
                            "pl_r10_expense":  2,
                            "pl_r11_revenue":  2,
                            "pl_r12_expense":  2,
                            "pl_r13_expense":  2,
                            "pl_r13_revenue":  1,
                            "pl_r14_expense":  2,
                            "pl_r14_revenue":  2,
                            "bs_r01_asset":  1,
                            "bs_r02_asset":  1,
                            "bs_r03_asset":  1,
                            "bs_r04_asset":  1,
                            "bs_r05_asset":  2,
                            "bs_r06_asset":  1,
                            "bs_r07_asset":  2,
                            "bs_r08_asset":  2,
                            "bs_r09_other":  1,
                            "bs_r10_other":  1,
                            "bs_r11_other":  1,
                            "bs_r12_other":  1,
                            "bs_r13_asset":  1,
                            "bs_r14_other":  1,
                            "bs_r15_other":  2,
                            "bs_r16_other":  2,
                            "bs_r17_asset":  2,
                            "bs_r18_asset":  2,
                            "bs_r19_asset":  2,
                            "bs_r20_other":  2,
                            "bs_r21_asset":  2,
                            "bs_r21_other":  2
                        },
        "sourceType":  "original",
        "sourceRefs":  [
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三3",
                               "basis":  "決算整理"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第三9",
                               "basis":  "貸借対照表・損益計算書（勘定式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二9ア",
                               "basis":  "商品売買（三分法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二7ア",
                               "basis":  "貸倒引当金（実績法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
                               "syllabusId":  "第二12オ",
                               "basis":  "減価償却（定額法・間接法）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21イ",
                               "basis":  "法人税・住民税・事業税（簡易）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                               "syllabusId":  "第二21ウ",
                               "basis":  "消費税（税抜方式）"
                           },
                           {
                               "url":  "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
                               "basis":  "標準・許容勘定科目表（科目名の参照）"
                           }
                       ],
        "scoringNote":  "教材独自の重要度別セル採点（Ver.0.6.1）：決算整理・重要計算・当期純損益・合計は各2点、通常転記と判断が必要な0回答（相殺消去後の残高0等）は各1点。構造上不要な空欄（—）は採点対象外。公式試験の採点基準ではない。数値は円。",
        "validation":  {
                           "beforeDebit":  1404000,
                           "beforeCredit":  1404000,
                           "adjustmentDebit":  247960,
                           "adjustmentCredit":  247960,
                           "afterDebit":  1430960,
                           "afterCredit":  1430960,
                           "profit":  104040,
                           "assetsNet":  699040,
                           "liabilitiesEquity":  699040
                       },
        "solutionJournal":  [
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仕入",
                                                      "amount":  62000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "繰越商品",
                                                       "amount":  62000
                                                   }
                                               ],
                                    "reason":  "期首繰越商品を仕入へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "繰越商品",
                                                      "amount":  65000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仕入",
                                                       "amount":  65000
                                                   }
                                               ],
                                    "reason":  "期末商品を仕入から繰越商品へ振替"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貸倒引当金繰入",
                                                      "amount":  960
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "貸倒引当金",
                                                       "amount":  960
                                                   }
                                               ],
                                    "reason":  "必要額と既存引当金の差額"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "減価償却費",
                                                      "amount":  48000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "備品減価償却累計額",
                                                       "amount":  48000
                                                   }
                                               ],
                                    "reason":  "取得原価÷耐用年数"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  29000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "仮払消費税",
                                                       "amount":  29000
                                                   }
                                               ],
                                    "reason":  "仮受と仮払の相殺"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "仮受消費税",
                                                      "amount":  24000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払消費税",
                                                       "amount":  24000
                                                   }
                                               ],
                                    "reason":  "差額を未払債務へ"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "受取家賃",
                                                      "amount":  4000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "前受家賃",
                                                       "amount":  4000
                                                   }
                                               ],
                                    "reason":  "翌期収益を当期から取り除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "貯蔵品",
                                                      "amount":  3000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "消耗品費",
                                                       "amount":  3000
                                                   }
                                               ],
                                    "reason":  "未使用分を資産へ振り替える"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "前払家賃",
                                                      "amount":  5000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "支払家賃",
                                                       "amount":  5000
                                                   }
                                               ],
                                    "reason":  "翌期の費用を当期から除く"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "未収利息",
                                                      "amount":  2000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "受取利息",
                                                       "amount":  2000
                                                   }
                                               ],
                                    "reason":  "当期収益と未収債権を認識"
                                },
                                {
                                    "debit":  [
                                                  {
                                                      "account":  "法人税等",
                                                      "amount":  5000
                                                  }
                                              ],
                                    "credit":  [
                                                   {
                                                       "account":  "未払法人税等",
                                                       "amount":  5000
                                                   }
                                               ],
                                    "reason":  "確定した税金を費用・負債に計上"
                                }
                            ]
    }
];
})(window);

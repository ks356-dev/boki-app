/**
 * Stage 2 第2問データ（Dot制作 40問：q2-001〜q2-040）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  app.q2 = [
  {
    "id": "q2-001",
    "kind": "q2",
    "blockIds": [
      "K01"
    ],
    "syllabusIds": [
      "第一3ア"
    ],
    "title": "勘定の5分類",
    "scenario": "各勘定の分類を「資産」「負債」「純資産」「収益」「費用」のいずれかで答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "勘定の5分類",
        "columns": [
          {
            "id": "entry",
            "label": "分類"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "普通預金",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "前受金",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "資本金",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "受取手数料",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "通信費",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          },
          {
            "id": "r06",
            "label": "未収入金",
            "values": {
              "entry": {
                "cellId": "t1_r06_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r06_entry",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "資産",
      "t1_r02_entry": "負債",
      "t1_r03_entry": "純資産",
      "t1_r04_entry": "収益",
      "t1_r05_entry": "費用",
      "t1_r06_entry": "資産"
    },
    "explanation": {
      "t1_r01_entry": "預金債権は会社の財産。",
      "t1_r02_entry": "将来商品を引き渡す義務。",
      "t1_r03_entry": "出資による元手。",
      "t1_r04_entry": "当期に得た手数料。",
      "t1_r05_entry": "事業活動で使った通信代。",
      "t1_r06_entry": "商品以外の売却等の未回収債権。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1,
      "t1_r06_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ア",
        "basis": "勘定の意味・分類"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-002",
    "kind": "q2",
    "blockIds": [
      "K01"
    ],
    "syllabusIds": [
      "第一3イ",
      "第一2イ"
    ],
    "title": "増える勘定と借貸の位置",
    "scenario": "各取引について、指定された勘定を増加又は減少させる側を「借方」または「貸方」で答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "増える勘定と借貸の位置",
        "columns": [
          {
            "id": "entry",
            "label": "側"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "現金で商品を売った：現金",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "借入金を返済：借入金",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "水道料支払：水道光熱費",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "株式発行：資本金",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "商品を掛売り：売上",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          },
          {
            "id": "r06",
            "label": "売掛金の回収：売掛金",
            "values": {
              "entry": {
                "cellId": "t1_r06_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r06_entry",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "借方",
      "t1_r02_entry": "借方",
      "t1_r03_entry": "借方",
      "t1_r04_entry": "貸方",
      "t1_r05_entry": "貸方",
      "t1_r06_entry": "貸方"
    },
    "explanation": {
      "t1_r01_entry": "資産の増加は借方。",
      "t1_r02_entry": "負債の減少は借方。",
      "t1_r03_entry": "費用の発生は借方。",
      "t1_r04_entry": "純資産増加は貸方。",
      "t1_r05_entry": "収益発生は貸方。",
      "t1_r06_entry": "資産減少は貸方。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1,
      "t1_r06_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3イ",
        "basis": "勘定記入規則"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2イ",
        "basis": "取引8要素・結合関係"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-003",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一5ア"
    ],
    "title": "証憑の選択",
    "scenario": "証憑の名称を「請求書」「領収書」「納品書」「契約書」のいずれかで答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "証憑の選択",
        "columns": [
          {
            "id": "entry",
            "label": "名称"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "購入代金の支払いを証明する",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "代金の支払いを求める",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "商品の納入内容を示す",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "賃貸借の条件を取り決めた書面",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "領収書",
      "t1_r02_entry": "請求書",
      "t1_r03_entry": "納品書",
      "t1_r04_entry": "契約書"
    },
    "explanation": {
      "t1_r01_entry": "支払を受けたことを示す。",
      "t1_r02_entry": "請求金額・期日等を示す。",
      "t1_r03_entry": "引き渡された商品の内容を示す。",
      "t1_r04_entry": "契約の合意内容を示す。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ア",
        "basis": "証憑"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-004",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一5イ"
    ],
    "title": "三伝票制：伝票の選択",
    "scenario": "現金の受入れは入金伝票、支払は出金伝票、現金を伴わないものは振替伝票。各取引に対応する伝票を「入金伝票」「出金伝票」「振替伝票」で答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "三伝票制：伝票の選択",
        "columns": [
          {
            "id": "entry",
            "label": "伝票"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "現金売上",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "現金による家賃支払い",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "掛け仕入",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "売掛金を普通預金で回収",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "借入を現金で受け取る",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "入金伝票",
      "t1_r02_entry": "出金伝票",
      "t1_r03_entry": "振替伝票",
      "t1_r04_entry": "振替伝票",
      "t1_r05_entry": "入金伝票"
    },
    "explanation": {
      "t1_r01_entry": "現金が増える。",
      "t1_r02_entry": "現金が減る。",
      "t1_r03_entry": "現金の増減がない。",
      "t1_r04_entry": "現金勘定が動かない。",
      "t1_r05_entry": "現金が増える。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5イ",
        "basis": "入金・出金・振替伝票"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-005",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一4ア"
    ],
    "title": "仕訳帳から現金勘定へ転記",
    "scenario": "現金の期首残高は28,000円。9/3現金売上19,000円、9/6現金で旅費3,200円支払い、9/10現金で仕入8,400円。現金勘定の残高式元帳を埋めよ。",
    "tables": [
      {
        "id": "t1",
        "title": "現金元帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 28000
            }
          },
          {
            "id": "r02",
            "label": "9/3",
            "values": {
              "desc": "売上",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "9/6",
            "values": {
              "desc": "旅費交通費",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "9/10",
            "values": {
              "desc": "仕入",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 19000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 47000,
      "t1_r03_inc": 0,
      "t1_r03_dec": 3200,
      "t1_r03_balance": 43800,
      "t1_r04_inc": 0,
      "t1_r04_dec": 8400,
      "t1_r04_balance": 35400
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4ア",
        "basis": "主要簿（仕訳帳・総勘定元帳）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-006",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一4イ"
    ],
    "title": "補助簿の選択",
    "scenario": "各取引の記録先を指定選択肢「現金出納帳」「当座預金出納帳」「売掛金元帳」「買掛金元帳」「商品有高帳」から1つずつ答えよ（他の帳簿も使うことはあるが、ここでは示された記録の目的に合うもの）。",
    "tables": [
      {
        "id": "t1",
        "title": "補助簿の選択",
        "columns": [
          {
            "id": "entry",
            "label": "補助簿"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "現金残高の推移を管理",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "得意先別の債権残高",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "仕入先別の債務残高",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "小切手発行による当座残高",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "商品別の数量・取得原価",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "現金出納帳",
      "t1_r02_entry": "売掛金元帳",
      "t1_r03_entry": "買掛金元帳",
      "t1_r04_entry": "当座預金出納帳",
      "t1_r05_entry": "商品有高帳"
    },
    "explanation": {
      "t1_r01_entry": "現金の受入・支出を記録。",
      "t1_r02_entry": "得意先ごとの債権管理。",
      "t1_r03_entry": "仕入先ごとの債務管理。",
      "t1_r04_entry": "当座預金の入出金管理。",
      "t1_r05_entry": "数量と単価・金額の管理。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4イ",
        "basis": "補助簿"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-007",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一5ウ"
    ],
    "title": "入金・出金伝票の日計",
    "scenario": "7/8、入金伝票：売上12,000円、売掛金回収21,000円。出金伝票：仕入7,000円、通信費2,800円、買掛金支払14,000円。同日の現金勘定の借方・貸方への転記合計を求めよ。",
    "tables": [
      {
        "id": "day",
        "title": "現金勘定への日計",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "借方合計",
            "values": {
              "amount": {
                "cellId": "day_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "貸方合計",
            "values": {
              "amount": {
                "cellId": "day_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "現金の純増額",
            "values": {
              "amount": {
                "cellId": "day_r03_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "day_r01_amount",
        "tableId": "day",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "day_r02_amount",
        "tableId": "day",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "day_r03_amount",
        "tableId": "day",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "day_r01_amount": 33000,
      "day_r02_amount": 23800,
      "day_r03_amount": 9200
    },
    "explanation": {
      "day_r01_amount": "12,000＋21,000",
      "day_r02_amount": "7,000＋2,800＋14,000",
      "day_r03_amount": "33,000－23,800"
    },
    "scoreByCell": {
      "day_r01_amount": 1,
      "day_r02_amount": 1,
      "day_r03_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ウ",
        "basis": "伝票の集計管理"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-008",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一5ア",
      "第二9ア"
    ],
    "title": "請求額から掛け仕入を読み取る",
    "scenario": "架空請求書の明細：商品A 16個×700円、商品B 12個×450円、引取運賃900円（当店負担、商品代金に含めて先方へ支払う）。消費税は考慮せず全額掛けとする。",
    "tables": [
      {
        "id": "t1",
        "title": "仕訳帳への記入",
        "columns": [
          {
            "id": "account",
            "label": "科目"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "借方",
            "values": {
              "account": {
                "cellId": "t1_r01_account"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "貸方",
            "values": {
              "account": {
                "cellId": "t1_r02_account"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_account",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_account",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_account": "仕入",
      "t1_r01_amount": 17500,
      "t1_r02_account": "買掛金",
      "t1_r02_amount": 17500
    },
    "explanation": {
      "t1_r01_account": "仕入諸掛は取得原価に含める。",
      "t1_r01_amount": "16×700＋12×450＋900",
      "t1_r02_account": "代金は全額後払い。",
      "t1_r02_amount": "借方と同額。"
    },
    "scoreByCell": {
      "t1_r01_account": 1,
      "t1_r01_amount": 1,
      "t1_r02_account": 1,
      "t1_r02_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ア",
        "basis": "証憑"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9ア",
        "basis": "商品売買（三分法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-009",
    "kind": "q2",
    "blockIds": [
      "K02"
    ],
    "syllabusIds": [
      "第一5イ",
      "第一5ウ"
    ],
    "title": "現金を含む一部掛け取引の伝票",
    "scenario": "商品48,000円を売り上げ、現金18,000円を受領し残り掛け。取引を現金売上部分と掛売上部分に分割する方法で伝票を作成する。入金伝票・振替伝票に記入する勘定を答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "伝票記入",
        "columns": [
          {
            "id": "debit",
            "label": "借方"
          },
          {
            "id": "credit",
            "label": "貸方"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "入金伝票",
            "values": {
              "debit": "現金",
              "credit": {
                "cellId": "t1_r01_credit"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "振替伝票",
            "values": {
              "debit": {
                "cellId": "t1_r02_debit"
              },
              "credit": {
                "cellId": "t1_r02_credit"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_credit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_debit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_credit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_credit": "売上",
      "t1_r01_amount": 18000,
      "t1_r02_debit": "売掛金",
      "t1_r02_credit": "売上",
      "t1_r02_amount": 30000
    },
    "explanation": {
      "t1_r01_credit": "現金売上部分。",
      "t1_r01_amount": "実際に受領した額。",
      "t1_r02_debit": "未回収部分。",
      "t1_r02_credit": "売上全体のうち未回収部分。",
      "t1_r02_amount": "48,000－18,000"
    },
    "scoreByCell": {
      "t1_r01_credit": 1,
      "t1_r01_amount": 1,
      "t1_r02_debit": 1,
      "t1_r02_credit": 1,
      "t1_r02_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5イ",
        "basis": "入金・出金・振替伝票"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ウ",
        "basis": "伝票の集計管理"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-010",
    "kind": "q2",
    "blockIds": [
      "K03"
    ],
    "syllabusIds": [
      "第二1イ"
    ],
    "title": "現金出納帳：連続記帳",
    "scenario": "6/1繰越額36,000円。6/2現金売上14,000円、6/4通信費3,500円を現金支払、6/8売掛金9,600円を現金回収、6/10普通預金へ現金20,000円預入。",
    "tables": [
      {
        "id": "t1",
        "title": "現金出納帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 36000
            }
          },
          {
            "id": "r02",
            "label": "6/2",
            "values": {
              "desc": "売上",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "6/4",
            "values": {
              "desc": "通信費",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "6/8",
            "values": {
              "desc": "売掛金",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          },
          {
            "id": "r05",
            "label": "6/10",
            "values": {
              "desc": "普通預金",
              "inc": {
                "cellId": "t1_r05_inc"
              },
              "dec": {
                "cellId": "t1_r05_dec"
              },
              "balance": {
                "cellId": "t1_r05_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_inc",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_dec",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balance",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 14000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 50000,
      "t1_r03_inc": 0,
      "t1_r03_dec": 3500,
      "t1_r03_balance": 46500,
      "t1_r04_inc": 9600,
      "t1_r04_dec": 0,
      "t1_r04_balance": 56100,
      "t1_r05_inc": 0,
      "t1_r05_dec": 20000,
      "t1_r05_balance": 36100
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。",
      "t1_r05_inc": "残高を増やす取引の金額。",
      "t1_r05_dec": "残高を減らす取引の金額。",
      "t1_r05_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1,
      "t1_r05_inc": 1,
      "t1_r05_dec": 1,
      "t1_r05_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1イ",
        "basis": "現金出納帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-011",
    "kind": "q2",
    "blockIds": [
      "K03"
    ],
    "syllabusIds": [
      "第二1オ"
    ],
    "title": "当座預金出納帳",
    "scenario": "11/1当座預金残高92,000円。11/5現金29,000円を当座預金へ預入、11/8買掛金36,000円を自己振出小切手で支払、11/12売掛金25,000円が当座預金に入金。",
    "tables": [
      {
        "id": "t1",
        "title": "当座預金出納帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 92000
            }
          },
          {
            "id": "r02",
            "label": "11/5",
            "values": {
              "desc": "現金",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "11/8",
            "values": {
              "desc": "買掛金",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "11/12",
            "values": {
              "desc": "売掛金",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 29000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 121000,
      "t1_r03_inc": 0,
      "t1_r03_dec": 36000,
      "t1_r03_balance": 85000,
      "t1_r04_inc": 25000,
      "t1_r04_dec": 0,
      "t1_r04_balance": 110000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1オ",
        "basis": "当座預金出納帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-012",
    "kind": "q2",
    "blockIds": [
      "K03"
    ],
    "syllabusIds": [
      "第二1ク",
      "第二1キ"
    ],
    "title": "小口現金出納帳と補給",
    "scenario": "小口現金の定額資金前渡法。10/1前月末残高20,000円。10/3旅費交通費1,300円、10/8通信費2,400円、10/17消耗品費3,200円を支払い、10/31係へ当月支出を報告してその日のうちに全額補給を受けた。",
    "tables": [
      {
        "id": "t1",
        "title": "小口現金出納帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 20000
            }
          },
          {
            "id": "r02",
            "label": "10/3",
            "values": {
              "desc": "旅費交通費",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "10/8",
            "values": {
              "desc": "通信費",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "10/17",
            "values": {
              "desc": "消耗品費",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          },
          {
            "id": "r05",
            "label": "10/31",
            "values": {
              "desc": "補給",
              "inc": {
                "cellId": "t1_r05_inc"
              },
              "dec": {
                "cellId": "t1_r05_dec"
              },
              "balance": {
                "cellId": "t1_r05_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_inc",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_dec",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balance",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 0,
      "t1_r02_dec": 1300,
      "t1_r02_balance": 18700,
      "t1_r03_inc": 0,
      "t1_r03_dec": 2400,
      "t1_r03_balance": 16300,
      "t1_r04_inc": 0,
      "t1_r04_dec": 3200,
      "t1_r04_balance": 13100,
      "t1_r05_inc": 6900,
      "t1_r05_dec": 0,
      "t1_r05_balance": 20000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。",
      "t1_r05_inc": "残高を増やす取引の金額。",
      "t1_r05_dec": "残高を減らす取引の金額。",
      "t1_r05_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1,
      "t1_r05_inc": 1,
      "t1_r05_dec": 1,
      "t1_r05_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ク",
        "basis": "小口現金出納帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1キ",
        "basis": "小口現金"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-013",
    "kind": "q2",
    "blockIds": [
      "K03"
    ],
    "syllabusIds": [
      "第二1ウ"
    ],
    "title": "現金過不足の原因判明と決算",
    "scenario": "決算前、現金の帳簿残高52,000円に対し実際有高は49,100円。調査の結果、現金で支払った通信費1,700円が未記帳と判明し、残りは原因不明だった。発見時・判明時・決算時の仕訳を求めよ。",
    "tables": [
      {
        "id": "t1",
        "title": "仕訳の一部を補完",
        "columns": [
          {
            "id": "debit",
            "label": "借方勘定"
          },
          {
            "id": "credit",
            "label": "貸方勘定"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "不足発見",
            "values": {
              "debit": {
                "cellId": "t1_r01_debit"
              },
              "credit": {
                "cellId": "t1_r01_credit"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "原因判明",
            "values": {
              "debit": {
                "cellId": "t1_r02_debit"
              },
              "credit": {
                "cellId": "t1_r02_credit"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "決算",
            "values": {
              "debit": {
                "cellId": "t1_r03_debit"
              },
              "credit": {
                "cellId": "t1_r03_credit"
              },
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_debit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_credit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_debit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_credit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_debit",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_credit",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_debit": "現金過不足",
      "t1_r01_credit": "現金",
      "t1_r01_amount": 2900,
      "t1_r02_debit": "通信費",
      "t1_r02_credit": "現金過不足",
      "t1_r02_amount": 1700,
      "t1_r03_debit": "雑損",
      "t1_r03_credit": "現金過不足",
      "t1_r03_amount": 1200
    },
    "explanation": {
      "t1_r01_debit": "不足は一時借方に記録。",
      "t1_r01_credit": "実在高に合わせて減額。",
      "t1_r01_amount": "52,000－49,100",
      "t1_r02_debit": "当期の実際の費用。",
      "t1_r02_credit": "不足の原因が判明した分を消す。",
      "t1_r02_amount": "未記帳の通信費。",
      "t1_r03_debit": "原因不明の不足は雑損。",
      "t1_r03_credit": "現金過不足をゼロにする。",
      "t1_r03_amount": "2,900－1,700"
    },
    "scoreByCell": {
      "t1_r01_debit": 1,
      "t1_r01_credit": 1,
      "t1_r01_amount": 1,
      "t1_r02_debit": 1,
      "t1_r02_credit": 1,
      "t1_r02_amount": 1,
      "t1_r03_debit": 1,
      "t1_r03_credit": 1,
      "t1_r03_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ウ",
        "basis": "現金過不足"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-014",
    "kind": "q2",
    "blockIds": [
      "K04"
    ],
    "syllabusIds": [
      "第二3イ"
    ],
    "title": "売掛金元帳（得意先別）",
    "scenario": "得意先甲商店の売掛金前残58,000円。11/4甲に掛売29,000円、11/12甲から普通預金に45,000円入金、11/20甲から返品5,000円分。",
    "tables": [
      {
        "id": "t1",
        "title": "甲商店売掛金元帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 58000
            }
          },
          {
            "id": "r02",
            "label": "11/4",
            "values": {
              "desc": "売上",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "11/12",
            "values": {
              "desc": "普通預金",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "11/20",
            "values": {
              "desc": "売上（返品）",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 29000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 87000,
      "t1_r03_inc": 0,
      "t1_r03_dec": 45000,
      "t1_r03_balance": 42000,
      "t1_r04_inc": 0,
      "t1_r04_dec": 5000,
      "t1_r04_balance": 37000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3イ",
        "basis": "売掛金元帳・買掛金元帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-015",
    "kind": "q2",
    "blockIds": [
      "K04"
    ],
    "syllabusIds": [
      "第二3イ"
    ],
    "title": "買掛金元帳（仕入先別）",
    "scenario": "仕入先乙の買掛金前残43,000円。8/2乙から掛け仕入37,000円、8/9品違い返品6,000円、8/25普通預金から50,000円支払。",
    "tables": [
      {
        "id": "t1",
        "title": "乙商店買掛金元帳",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（貸方）"
          },
          {
            "id": "dec",
            "label": "減少（借方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 43000
            }
          },
          {
            "id": "r02",
            "label": "8/2",
            "values": {
              "desc": "仕入",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "8/9",
            "values": {
              "desc": "仕入（返品）",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "8/25",
            "values": {
              "desc": "普通預金",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 37000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 80000,
      "t1_r03_inc": 0,
      "t1_r03_dec": 6000,
      "t1_r03_balance": 74000,
      "t1_r04_inc": 0,
      "t1_r04_dec": 50000,
      "t1_r04_balance": 24000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3イ",
        "basis": "売掛金元帳・買掛金元帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-016",
    "kind": "q2",
    "blockIds": [
      "K04"
    ],
    "syllabusIds": [
      "第二9カ",
      "第二9エ"
    ],
    "title": "仕入帳と純仕入高",
    "scenario": "当月仕入は6/2商品20個＠600円、6/8商品15個＠720円。6/10に6/8分から品違いの3個を返品。商品の数量と単価から金額を記入し、総仕入高・返品高・純仕入高を求めよ。",
    "tables": [
      {
        "id": "t1",
        "title": "仕入帳",
        "columns": [
          {
            "id": "qty",
            "label": "数量"
          },
          {
            "id": "unit",
            "label": "単価"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "6/2 仕入",
            "values": {
              "qty": 20,
              "unit": 600,
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "6/8 仕入",
            "values": {
              "qty": 15,
              "unit": 720,
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "6/10 返品",
            "values": {
              "qty": 3,
              "unit": 720,
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "総仕入高",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          },
          {
            "id": "r05",
            "label": "返品高",
            "values": {
              "amount": {
                "cellId": "t1_r05_amount"
              }
            }
          },
          {
            "id": "r06",
            "label": "純仕入高",
            "values": {
              "amount": {
                "cellId": "t1_r06_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_amount",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_amount",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 12000,
      "t1_r02_amount": 10800,
      "t1_r03_amount": 2160,
      "t1_r04_amount": 22800,
      "t1_r05_amount": 2160,
      "t1_r06_amount": 20640
    },
    "explanation": {
      "t1_r01_amount": "20×600",
      "t1_r02_amount": "15×720",
      "t1_r03_amount": "3×720",
      "t1_r04_amount": "12,000＋10,800",
      "t1_r05_amount": "返品額",
      "t1_r06_amount": "22,800－2,160"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1,
      "t1_r05_amount": 1,
      "t1_r06_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9カ",
        "basis": "仕入帳・売上帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9エ",
        "basis": "仕入返品・売上返品"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-017",
    "kind": "q2",
    "blockIds": [
      "K04"
    ],
    "syllabusIds": [
      "第二9カ",
      "第二9エ"
    ],
    "title": "売上帳と純売上高",
    "scenario": "4/3商品8個＠2,400円、4/12商品11個＠2,600円を販売。4/15は4/12分の2個を返品された。税考慮不要。",
    "tables": [
      {
        "id": "t1",
        "title": "売上帳",
        "columns": [
          {
            "id": "qty",
            "label": "数量"
          },
          {
            "id": "unit",
            "label": "単価"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "4/3 売上",
            "values": {
              "qty": 8,
              "unit": 2400,
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "4/12 売上",
            "values": {
              "qty": 11,
              "unit": 2600,
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "4/15 返品",
            "values": {
              "qty": 2,
              "unit": 2600,
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "総売上高",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          },
          {
            "id": "r05",
            "label": "返品高",
            "values": {
              "amount": {
                "cellId": "t1_r05_amount"
              }
            }
          },
          {
            "id": "r06",
            "label": "純売上高",
            "values": {
              "amount": {
                "cellId": "t1_r06_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_amount",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_amount",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 19200,
      "t1_r02_amount": 28600,
      "t1_r03_amount": 5200,
      "t1_r04_amount": 47800,
      "t1_r05_amount": 5200,
      "t1_r06_amount": 42600
    },
    "explanation": {
      "t1_r01_amount": "8×2,400",
      "t1_r02_amount": "11×2,600",
      "t1_r03_amount": "2×2,600",
      "t1_r04_amount": "19,200＋28,600",
      "t1_r05_amount": "返品額",
      "t1_r06_amount": "47,800－5,200"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1,
      "t1_r05_amount": 1,
      "t1_r06_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9カ",
        "basis": "仕入帳・売上帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9エ",
        "basis": "仕入返品・売上返品"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-018",
    "kind": "q2",
    "blockIds": [
      "K05"
    ],
    "syllabusIds": [
      "第二4ア"
    ],
    "title": "貸付金と受取利息の元帳",
    "scenario": "7/1に貸付180,000円、年利4%、期間6か月。12/31に利息とともに全額普通預金で回収した。月割、税なし。",
    "tables": [
      {
        "id": "t1",
        "title": "仕訳と残高",
        "columns": [
          {
            "id": "account",
            "label": "勘定"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "7/1貸付金増加",
            "values": {
              "account": {
                "cellId": "t1_r01_account"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "12/31受取利息",
            "values": {
              "account": {
                "cellId": "t1_r02_account"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "12/31普通預金増加",
            "values": {
              "account": {
                "cellId": "t1_r03_account"
              },
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "12/31貸付金残高",
            "values": {
              "account": "貸付金",
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_account",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_account",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_account",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_account": "貸付金",
      "t1_r01_amount": 180000,
      "t1_r02_account": "受取利息",
      "t1_r02_amount": 3600,
      "t1_r03_account": "普通預金",
      "t1_r03_amount": 183600,
      "t1_r04_amount": 0
    },
    "explanation": {
      "t1_r01_account": "貸付債権の増加。",
      "t1_r01_amount": "元本",
      "t1_r02_account": "利息収益の発生。",
      "t1_r02_amount": "180,000×4%×6/12",
      "t1_r03_account": "元利合計を回収。",
      "t1_r03_amount": "180,000＋3,600",
      "t1_r04_amount": "全額回収。"
    },
    "scoreByCell": {
      "t1_r01_account": 1,
      "t1_r01_amount": 1,
      "t1_r02_account": 1,
      "t1_r02_amount": 1,
      "t1_r03_account": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ア",
        "basis": "貸付金・借入金"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-019",
    "kind": "q2",
    "blockIds": [
      "K06"
    ],
    "syllabusIds": [
      "第二5オ",
      "第二5ア"
    ],
    "title": "受取手形記入帳",
    "scenario": "満期日記載済みの受取手形：5/8甲から売上分65,000円（満期7/31）、5/15乙から売掛金回収分38,000円（満期8/15）。7/31に甲分が当座預金に入金。期首残高0。各手形の受入・決済を記録し残高を求めよ。",
    "tables": [
      {
        "id": "t1",
        "title": "受取手形記入帳（残高式集計）",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（借方）"
          },
          {
            "id": "dec",
            "label": "減少（貸方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 0
            }
          },
          {
            "id": "r02",
            "label": "5/8（満期7/31）",
            "values": {
              "desc": "甲商店：売上",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "5/15（満期8/15）",
            "values": {
              "desc": "乙商店：売掛金",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "7/31",
            "values": {
              "desc": "甲商店：当座預金入金",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 65000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 65000,
      "t1_r03_inc": 38000,
      "t1_r03_dec": 0,
      "t1_r03_balance": 103000,
      "t1_r04_inc": 0,
      "t1_r04_dec": 65000,
      "t1_r04_balance": 38000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5オ",
        "basis": "受取手形記入帳・支払手形記入帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "手形の振出・受入・取立・支払"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-020",
    "kind": "q2",
    "blockIds": [
      "K06"
    ],
    "syllabusIds": [
      "第二5オ",
      "第二5ア"
    ],
    "title": "支払手形記入帳",
    "scenario": "9/4に仕入68,000円の支払手形（満期11/30）振出、9/21に買掛金42,000円の決済として支払手形（満期12/28）振出。11/30に68,000円が当座預金から引き落とされた。期首残高0。",
    "tables": [
      {
        "id": "t1",
        "title": "支払手形記入帳（残高式集計）",
        "columns": [
          {
            "id": "desc",
            "label": "摘要"
          },
          {
            "id": "inc",
            "label": "増加（貸方）"
          },
          {
            "id": "dec",
            "label": "減少（借方）"
          },
          {
            "id": "balance",
            "label": "残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "前期繰越",
            "values": {
              "desc": "前期繰越",
              "inc": 0,
              "dec": 0,
              "balance": 0
            }
          },
          {
            "id": "r02",
            "label": "9/4（満期11/30）",
            "values": {
              "desc": "仕入",
              "inc": {
                "cellId": "t1_r02_inc"
              },
              "dec": {
                "cellId": "t1_r02_dec"
              },
              "balance": {
                "cellId": "t1_r02_balance"
              }
            }
          },
          {
            "id": "r03",
            "label": "9/21（満期12/28）",
            "values": {
              "desc": "買掛金",
              "inc": {
                "cellId": "t1_r03_inc"
              },
              "dec": {
                "cellId": "t1_r03_dec"
              },
              "balance": {
                "cellId": "t1_r03_balance"
              }
            }
          },
          {
            "id": "r04",
            "label": "11/30",
            "values": {
              "desc": "当座預金",
              "inc": {
                "cellId": "t1_r04_inc"
              },
              "dec": {
                "cellId": "t1_r04_dec"
              },
              "balance": {
                "cellId": "t1_r04_balance"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_inc",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_dec",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balance",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_inc",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_dec",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balance",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_inc",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "inc",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_dec",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "dec",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balance",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balance",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_inc": 68000,
      "t1_r02_dec": 0,
      "t1_r02_balance": 68000,
      "t1_r03_inc": 42000,
      "t1_r03_dec": 0,
      "t1_r03_balance": 110000,
      "t1_r04_inc": 0,
      "t1_r04_dec": 68000,
      "t1_r04_balance": 42000
    },
    "explanation": {
      "t1_r02_inc": "残高を増やす取引の金額。",
      "t1_r02_dec": "残高を減らす取引の金額。",
      "t1_r02_balance": "直前残高＋増加－減少。",
      "t1_r03_inc": "残高を増やす取引の金額。",
      "t1_r03_dec": "残高を減らす取引の金額。",
      "t1_r03_balance": "直前残高＋増加－減少。",
      "t1_r04_inc": "残高を増やす取引の金額。",
      "t1_r04_dec": "残高を減らす取引の金額。",
      "t1_r04_balance": "直前残高＋増加－減少。"
    },
    "scoreByCell": {
      "t1_r02_inc": 1,
      "t1_r02_dec": 1,
      "t1_r02_balance": 1,
      "t1_r03_inc": 1,
      "t1_r03_dec": 1,
      "t1_r03_balance": 1,
      "t1_r04_inc": 1,
      "t1_r04_dec": 1,
      "t1_r04_balance": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5オ",
        "basis": "受取手形記入帳・支払手形記入帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "手形の振出・受入・取立・支払"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-021",
    "kind": "q2",
    "blockIds": [
      "K06"
    ],
    "syllabusIds": [
      "第二5エ",
      "第二5ア",
      "第二5カ"
    ],
    "title": "手形・電子記録の区別",
    "scenario": "取引ごとの指定勘定（増減の対象）を答えよ。選択肢「受取手形」「支払手形」「電子記録債権」「電子記録債務」「手形貸付金」「手形借入金」。",
    "tables": [
      {
        "id": "t1",
        "title": "手形・電子記録の区別",
        "columns": [
          {
            "id": "entry",
            "label": "勘定"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "商品を手形で販売：増える債権",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "商品の掛け代金を電子記録した：自社の債務",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "現金借入に伴い手形を振出：債務",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "貸付に伴い手形を受領：債権",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "売掛債権を電子記録：資産",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "受取手形",
      "t1_r02_entry": "電子記録債務",
      "t1_r03_entry": "手形借入金",
      "t1_r04_entry": "手形貸付金",
      "t1_r05_entry": "電子記録債権"
    },
    "explanation": {
      "t1_r01_entry": "営業上の手形受領。",
      "t1_r02_entry": "電子的に記録された支払義務。",
      "t1_r03_entry": "金銭貸借の手形。",
      "t1_r04_entry": "商品売買ではない金銭貸借。",
      "t1_r05_entry": "電子的に記録された回収権。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5エ",
        "basis": "電子記録債権・債務"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "手形の振出・受入・取立・支払"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5カ",
        "basis": "手形貸付金・手形借入金"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-022",
    "kind": "q2",
    "blockIds": [
      "K07"
    ],
    "syllabusIds": [
      "第二12ク",
      "第二12ア",
      "第二12オ"
    ],
    "title": "固定資産台帳：取得年の償却1",
    "scenario": "備品を240,000円で購入し運送・設置費12,000円を支払った。会計期間は4/1〜3/31、当期使用月数12か月。残存価額0、耐用年数6年、定額法、間接法。",
    "tables": [
      {
        "id": "t1",
        "title": "備品台帳",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "取得原価",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "年額償却費",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "当期償却費・累計額",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "期末帳簿価額",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 252000,
      "t1_r02_amount": 42000,
      "t1_r03_amount": 42000,
      "t1_r04_amount": 210000
    },
    "explanation": {
      "t1_r01_amount": "購入代金＋付随費用",
      "t1_r02_amount": "取得原価÷耐用年数",
      "t1_r03_amount": "年額×使用月数÷12（取得年）",
      "t1_r04_amount": "取得原価－累計額"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "固定資産台帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ア",
        "basis": "有形固定資産取得"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "減価償却（定額法・間接法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-023",
    "kind": "q2",
    "blockIds": [
      "K07"
    ],
    "syllabusIds": [
      "第二12ク",
      "第二12ア",
      "第二12オ"
    ],
    "title": "固定資産台帳：取得年の償却2",
    "scenario": "備品を312,000円で購入し運送・設置費24,000円を支払った。会計期間は4/1〜3/31、当期使用月数9か月。残存価額0、耐用年数7年、定額法、間接法。",
    "tables": [
      {
        "id": "t1",
        "title": "備品台帳",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "取得原価",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "年額償却費",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "当期償却費・累計額",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "期末帳簿価額",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 336000,
      "t1_r02_amount": 48000,
      "t1_r03_amount": 36000,
      "t1_r04_amount": 300000
    },
    "explanation": {
      "t1_r01_amount": "購入代金＋付随費用",
      "t1_r02_amount": "取得原価÷耐用年数",
      "t1_r03_amount": "年額×使用月数÷12（取得年）",
      "t1_r04_amount": "取得原価－累計額"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "固定資産台帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ア",
        "basis": "有形固定資産取得"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "減価償却（定額法・間接法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-024",
    "kind": "q2",
    "blockIds": [
      "K07"
    ],
    "syllabusIds": [
      "第二12ク",
      "第二12イ",
      "第二12オ"
    ],
    "title": "固定資産台帳：期中売却1",
    "scenario": "備品の取得原価288,000円、前期末減価償却累計額96,000円、耐用年数6年、残存価額0、定額法・間接法。当期使用3か月の後187,000円で売却した。売却時まで月割償却。",
    "tables": [
      {
        "id": "t1",
        "title": "固定資産台帳と売却損益",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          },
          {
            "id": "label",
            "label": "勘定"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "当期償却額",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "売却直前累計額",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "売却時帳簿価額",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "売却損益",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              },
              "label": {
                "cellId": "t1_r04_label"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_label",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "label",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_amount": 12000,
      "t1_r02_amount": 108000,
      "t1_r03_amount": 180000,
      "t1_r04_amount": 7000,
      "t1_r04_label": "固定資産売却益"
    },
    "explanation": {
      "t1_r01_amount": "取得原価÷耐用年数×当期月数÷12",
      "t1_r02_amount": "前期末累計額＋当期償却額",
      "t1_r03_amount": "取得原価－売却直前累計額",
      "t1_r04_amount": "売却代金と帳簿価額の差",
      "t1_r04_label": "売却額が帳簿価額を上回れば益、下回れば損。"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1,
      "t1_r04_label": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "固定資産台帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "有形固定資産売却"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "減価償却（定額法・間接法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-025",
    "kind": "q2",
    "blockIds": [
      "K07"
    ],
    "syllabusIds": [
      "第二12ク",
      "第二12イ",
      "第二12オ"
    ],
    "title": "固定資産台帳：期中売却2",
    "scenario": "備品の取得原価360,000円、前期末減価償却累計額120,000円、耐用年数6年、残存価額0、定額法・間接法。当期使用6か月の後202,000円で売却した。売却時まで月割償却。",
    "tables": [
      {
        "id": "t1",
        "title": "固定資産台帳と売却損益",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          },
          {
            "id": "label",
            "label": "勘定"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "当期償却額",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "売却直前累計額",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "売却時帳簿価額",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "売却損益",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              },
              "label": {
                "cellId": "t1_r04_label"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_label",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "label",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_amount": 30000,
      "t1_r02_amount": 150000,
      "t1_r03_amount": 210000,
      "t1_r04_amount": 8000,
      "t1_r04_label": "固定資産売却損"
    },
    "explanation": {
      "t1_r01_amount": "取得原価÷耐用年数×当期月数÷12",
      "t1_r02_amount": "前期末累計額＋当期償却額",
      "t1_r03_amount": "取得原価－売却直前累計額",
      "t1_r04_amount": "売却代金と帳簿価額の差",
      "t1_r04_label": "売却額が帳簿価額を上回れば益、下回れば損。"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1,
      "t1_r04_label": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "固定資産台帳"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "有形固定資産売却"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "減価償却（定額法・間接法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-026",
    "kind": "q2",
    "blockIds": [
      "K10"
    ],
    "syllabusIds": [
      "第四4ア",
      "第四3ア",
      "第四3イ"
    ],
    "title": "剰余金配当と利益準備金",
    "scenario": "株主総会で繰越利益剰余金から配当45,000円、利益準備金4,500円の積立を決議した。決議時の仕訳のほか、事前の繰越利益剰余金残高130,000円に対する決議直後残高を求めよ。",
    "tables": [
      {
        "id": "t1",
        "title": "決議時と残高",
        "columns": [
          {
            "id": "account",
            "label": "勘定"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "借方",
            "values": {
              "account": {
                "cellId": "t1_r01_account"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "貸方1",
            "values": {
              "account": {
                "cellId": "t1_r02_account"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "貸方2",
            "values": {
              "account": {
                "cellId": "t1_r03_account"
              },
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "決議後残高",
            "values": {
              "account": "繰越利益剰余金",
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_account",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_account",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_account",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "account",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_account": "繰越利益剰余金",
      "t1_r01_amount": 49500,
      "t1_r02_account": "未払配当金",
      "t1_r02_amount": 45000,
      "t1_r03_account": "利益準備金",
      "t1_r03_amount": 4500,
      "t1_r04_amount": 80500
    },
    "explanation": {
      "t1_r01_account": "利益剰余金の減少。",
      "t1_r01_amount": "45,000＋4,500",
      "t1_r02_account": "未払の配当義務。",
      "t1_r02_amount": "決議額",
      "t1_r03_account": "指定の積立額。",
      "t1_r03_amount": "決議額",
      "t1_r04_amount": "130,000－49,500"
    },
    "scoreByCell": {
      "t1_r01_account": 1,
      "t1_r01_amount": 1,
      "t1_r02_account": 1,
      "t1_r02_amount": 1,
      "t1_r03_account": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四4ア",
        "basis": "剰余金配当（簡易）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3ア",
        "basis": "利益準備金"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3イ",
        "basis": "その他利益剰余金（繰越利益剰余金）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-027",
    "kind": "q2",
    "blockIds": [
      "K10"
    ],
    "syllabusIds": [
      "第四1イ",
      "第四3ア",
      "第四3イ",
      "第四4ア"
    ],
    "title": "資本と利益剰余金の変動",
    "scenario": "期首資本金460,000円、繰越利益剰余金90,000円、利益準備金12,000円。増資150,000円を全額資本金に計上、配当30,000円と利益準備金3,000円の積立を決議、当期純利益42,000円を繰越利益剰余金へ振替。",
    "tables": [
      {
        "id": "t1",
        "title": "期末純資産",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "資本金",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "利益準備金",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "繰越利益剰余金",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "純資産合計",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 610000,
      "t1_r02_amount": 15000,
      "t1_r03_amount": 99000,
      "t1_r04_amount": 724000
    },
    "explanation": {
      "t1_r01_amount": "460,000＋150,000",
      "t1_r02_amount": "12,000＋3,000",
      "t1_r03_amount": "90,000－30,000－3,000＋42,000",
      "t1_r04_amount": "610,000＋15,000＋99,000"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1イ",
        "basis": "資本金（増資）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3ア",
        "basis": "利益準備金"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3イ",
        "basis": "その他利益剰余金（繰越利益剰余金）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四4ア",
        "basis": "剰余金配当（簡易）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-028",
    "kind": "q2",
    "blockIds": [
      "K11"
    ],
    "syllabusIds": [
      "第二9キ"
    ],
    "title": "商品有高帳：先入先出法1",
    "scenario": "期首在庫10個＠500円。5/3仕入8個＠700円、5/10売上12個、5/17仕入6個＠900円、5/22売上9個。先入先出法により払出原価と残高金額を計算する。売価は不要。数量の欄は個、金額は円。",
    "tables": [
      {
        "id": "t1",
        "title": "商品有高帳",
        "columns": [
          {
            "id": "receipt",
            "label": "受入金額"
          },
          {
            "id": "issueQty",
            "label": "払出数量"
          },
          {
            "id": "issueCost",
            "label": "払出原価"
          },
          {
            "id": "balQty",
            "label": "残数量"
          },
          {
            "id": "balCost",
            "label": "残高金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "期首",
            "values": {
              "receipt": 0,
              "issueQty": 0,
              "issueCost": 0,
              "balQty": 10,
              "balCost": 5000
            }
          },
          {
            "id": "r02",
            "label": "5/3",
            "values": {
              "receipt": 5600,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r02_issueCost"
              },
              "balQty": {
                "cellId": "t1_r02_balQty"
              },
              "balCost": {
                "cellId": "t1_r02_balCost"
              }
            }
          },
          {
            "id": "r03",
            "label": "5/10",
            "values": {
              "receipt": 0,
              "issueQty": 12,
              "issueCost": {
                "cellId": "t1_r03_issueCost"
              },
              "balQty": {
                "cellId": "t1_r03_balQty"
              },
              "balCost": {
                "cellId": "t1_r03_balCost"
              }
            }
          },
          {
            "id": "r04",
            "label": "5/17",
            "values": {
              "receipt": 5400,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r04_issueCost"
              },
              "balQty": {
                "cellId": "t1_r04_balQty"
              },
              "balCost": {
                "cellId": "t1_r04_balCost"
              }
            }
          },
          {
            "id": "r05",
            "label": "5/22",
            "values": {
              "receipt": 0,
              "issueQty": 9,
              "issueCost": {
                "cellId": "t1_r05_issueCost"
              },
              "balQty": {
                "cellId": "t1_r05_balQty"
              },
              "balCost": {
                "cellId": "t1_r05_balCost"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_issueCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balQty",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r02_balCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_issueCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balQty",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r03_balCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_issueCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balQty",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r04_balCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_issueCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balQty",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r05_balCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_issueCost": 0,
      "t1_r02_balQty": 18,
      "t1_r02_balCost": 10600,
      "t1_r03_issueCost": 6400,
      "t1_r03_balQty": 6,
      "t1_r03_balCost": 4200,
      "t1_r04_issueCost": 0,
      "t1_r04_balQty": 12,
      "t1_r04_balCost": 9600,
      "t1_r05_issueCost": 6900,
      "t1_r05_balQty": 3,
      "t1_r05_balCost": 2700
    },
    "explanation": {
      "t1_r02_issueCost": "入荷のみで払出なし。",
      "t1_r02_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r02_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r03_issueCost": "最古の取得層から数量×単価で払出原価を求める。",
      "t1_r03_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r03_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r04_issueCost": "入荷のみで払出なし。",
      "t1_r04_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r04_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r05_issueCost": "最古の取得層から数量×単価で払出原価を求める。",
      "t1_r05_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r05_balCost": "前残金額＋受入金額－払出原価。"
    },
    "scoreByCell": {
      "t1_r02_issueCost": 1,
      "t1_r02_balQty": 1,
      "t1_r02_balCost": 1,
      "t1_r03_issueCost": 1,
      "t1_r03_balQty": 1,
      "t1_r03_balCost": 1,
      "t1_r04_issueCost": 1,
      "t1_r04_balQty": 1,
      "t1_r04_balCost": 1,
      "t1_r05_issueCost": 1,
      "t1_r05_balQty": 1,
      "t1_r05_balCost": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "商品有高帳（先入先出法・移動平均法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-029",
    "kind": "q2",
    "blockIds": [
      "K11"
    ],
    "syllabusIds": [
      "第二9キ"
    ],
    "title": "商品有高帳：先入先出法2",
    "scenario": "期首在庫12個＠650円。5/3仕入8個＠750円、5/10売上15個、5/17仕入10個＠850円、5/22売上8個。先入先出法により払出原価と残高金額を計算する。売価は不要。数量の欄は個、金額は円。",
    "tables": [
      {
        "id": "t1",
        "title": "商品有高帳",
        "columns": [
          {
            "id": "receipt",
            "label": "受入金額"
          },
          {
            "id": "issueQty",
            "label": "払出数量"
          },
          {
            "id": "issueCost",
            "label": "払出原価"
          },
          {
            "id": "balQty",
            "label": "残数量"
          },
          {
            "id": "balCost",
            "label": "残高金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "期首",
            "values": {
              "receipt": 0,
              "issueQty": 0,
              "issueCost": 0,
              "balQty": 12,
              "balCost": 7800
            }
          },
          {
            "id": "r02",
            "label": "5/3",
            "values": {
              "receipt": 6000,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r02_issueCost"
              },
              "balQty": {
                "cellId": "t1_r02_balQty"
              },
              "balCost": {
                "cellId": "t1_r02_balCost"
              }
            }
          },
          {
            "id": "r03",
            "label": "5/10",
            "values": {
              "receipt": 0,
              "issueQty": 15,
              "issueCost": {
                "cellId": "t1_r03_issueCost"
              },
              "balQty": {
                "cellId": "t1_r03_balQty"
              },
              "balCost": {
                "cellId": "t1_r03_balCost"
              }
            }
          },
          {
            "id": "r04",
            "label": "5/17",
            "values": {
              "receipt": 8500,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r04_issueCost"
              },
              "balQty": {
                "cellId": "t1_r04_balQty"
              },
              "balCost": {
                "cellId": "t1_r04_balCost"
              }
            }
          },
          {
            "id": "r05",
            "label": "5/22",
            "values": {
              "receipt": 0,
              "issueQty": 8,
              "issueCost": {
                "cellId": "t1_r05_issueCost"
              },
              "balQty": {
                "cellId": "t1_r05_balQty"
              },
              "balCost": {
                "cellId": "t1_r05_balCost"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_issueCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balQty",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r02_balCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_issueCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balQty",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r03_balCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_issueCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balQty",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r04_balCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_issueCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balQty",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r05_balCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_issueCost": 0,
      "t1_r02_balQty": 20,
      "t1_r02_balCost": 13800,
      "t1_r03_issueCost": 10050,
      "t1_r03_balQty": 5,
      "t1_r03_balCost": 3750,
      "t1_r04_issueCost": 0,
      "t1_r04_balQty": 15,
      "t1_r04_balCost": 12250,
      "t1_r05_issueCost": 6300,
      "t1_r05_balQty": 7,
      "t1_r05_balCost": 5950
    },
    "explanation": {
      "t1_r02_issueCost": "入荷のみで払出なし。",
      "t1_r02_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r02_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r03_issueCost": "最古の取得層から数量×単価で払出原価を求める。",
      "t1_r03_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r03_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r04_issueCost": "入荷のみで払出なし。",
      "t1_r04_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r04_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r05_issueCost": "最古の取得層から数量×単価で払出原価を求める。",
      "t1_r05_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r05_balCost": "前残金額＋受入金額－払出原価。"
    },
    "scoreByCell": {
      "t1_r02_issueCost": 1,
      "t1_r02_balQty": 1,
      "t1_r02_balCost": 1,
      "t1_r03_issueCost": 1,
      "t1_r03_balQty": 1,
      "t1_r03_balCost": 1,
      "t1_r04_issueCost": 1,
      "t1_r04_balQty": 1,
      "t1_r04_balCost": 1,
      "t1_r05_issueCost": 1,
      "t1_r05_balQty": 1,
      "t1_r05_balCost": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "商品有高帳（先入先出法・移動平均法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-030",
    "kind": "q2",
    "blockIds": [
      "K11"
    ],
    "syllabusIds": [
      "第二9キ"
    ],
    "title": "商品有高帳：移動平均法1",
    "scenario": "期首在庫10個＠500円。5/3仕入10個＠700円、5/10売上10個、5/17仕入10個＠800円、5/22売上12個。移動平均法により払出原価と残高金額を計算する。売価は不要。数量の欄は個、金額は円。",
    "tables": [
      {
        "id": "t1",
        "title": "商品有高帳",
        "columns": [
          {
            "id": "receipt",
            "label": "受入金額"
          },
          {
            "id": "issueQty",
            "label": "払出数量"
          },
          {
            "id": "issueCost",
            "label": "払出原価"
          },
          {
            "id": "balQty",
            "label": "残数量"
          },
          {
            "id": "balCost",
            "label": "残高金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "期首",
            "values": {
              "receipt": 0,
              "issueQty": 0,
              "issueCost": 0,
              "balQty": 10,
              "balCost": 5000
            }
          },
          {
            "id": "r02",
            "label": "5/3",
            "values": {
              "receipt": 7000,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r02_issueCost"
              },
              "balQty": {
                "cellId": "t1_r02_balQty"
              },
              "balCost": {
                "cellId": "t1_r02_balCost"
              }
            }
          },
          {
            "id": "r03",
            "label": "5/10",
            "values": {
              "receipt": 0,
              "issueQty": 10,
              "issueCost": {
                "cellId": "t1_r03_issueCost"
              },
              "balQty": {
                "cellId": "t1_r03_balQty"
              },
              "balCost": {
                "cellId": "t1_r03_balCost"
              }
            }
          },
          {
            "id": "r04",
            "label": "5/17",
            "values": {
              "receipt": 8000,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r04_issueCost"
              },
              "balQty": {
                "cellId": "t1_r04_balQty"
              },
              "balCost": {
                "cellId": "t1_r04_balCost"
              }
            }
          },
          {
            "id": "r05",
            "label": "5/22",
            "values": {
              "receipt": 0,
              "issueQty": 12,
              "issueCost": {
                "cellId": "t1_r05_issueCost"
              },
              "balQty": {
                "cellId": "t1_r05_balQty"
              },
              "balCost": {
                "cellId": "t1_r05_balCost"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_issueCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balQty",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r02_balCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_issueCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balQty",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r03_balCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_issueCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balQty",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r04_balCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_issueCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balQty",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r05_balCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_issueCost": 0,
      "t1_r02_balQty": 20,
      "t1_r02_balCost": 12000,
      "t1_r03_issueCost": 6000,
      "t1_r03_balQty": 10,
      "t1_r03_balCost": 6000,
      "t1_r04_issueCost": 0,
      "t1_r04_balQty": 20,
      "t1_r04_balCost": 14000,
      "t1_r05_issueCost": 8400,
      "t1_r05_balQty": 8,
      "t1_r05_balCost": 5600
    },
    "explanation": {
      "t1_r02_issueCost": "入荷のみで払出なし。",
      "t1_r02_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r02_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r03_issueCost": "直前の残高金額÷直前数量×払出数量。",
      "t1_r03_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r03_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r04_issueCost": "入荷のみで払出なし。",
      "t1_r04_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r04_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r05_issueCost": "直前の残高金額÷直前数量×払出数量。",
      "t1_r05_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r05_balCost": "前残金額＋受入金額－払出原価。"
    },
    "scoreByCell": {
      "t1_r02_issueCost": 1,
      "t1_r02_balQty": 1,
      "t1_r02_balCost": 1,
      "t1_r03_issueCost": 1,
      "t1_r03_balQty": 1,
      "t1_r03_balCost": 1,
      "t1_r04_issueCost": 1,
      "t1_r04_balQty": 1,
      "t1_r04_balCost": 1,
      "t1_r05_issueCost": 1,
      "t1_r05_balQty": 1,
      "t1_r05_balCost": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "商品有高帳（先入先出法・移動平均法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-031",
    "kind": "q2",
    "blockIds": [
      "K11"
    ],
    "syllabusIds": [
      "第二9キ"
    ],
    "title": "商品有高帳：移動平均法2",
    "scenario": "期首在庫8個＠400円。5/3仕入12個＠600円、5/10売上10個、5/17仕入10個＠780円、5/22売上11個。移動平均法により払出原価と残高金額を計算する。売価は不要。数量の欄は個、金額は円。",
    "tables": [
      {
        "id": "t1",
        "title": "商品有高帳",
        "columns": [
          {
            "id": "receipt",
            "label": "受入金額"
          },
          {
            "id": "issueQty",
            "label": "払出数量"
          },
          {
            "id": "issueCost",
            "label": "払出原価"
          },
          {
            "id": "balQty",
            "label": "残数量"
          },
          {
            "id": "balCost",
            "label": "残高金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "期首",
            "values": {
              "receipt": 0,
              "issueQty": 0,
              "issueCost": 0,
              "balQty": 8,
              "balCost": 3200
            }
          },
          {
            "id": "r02",
            "label": "5/3",
            "values": {
              "receipt": 7200,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r02_issueCost"
              },
              "balQty": {
                "cellId": "t1_r02_balQty"
              },
              "balCost": {
                "cellId": "t1_r02_balCost"
              }
            }
          },
          {
            "id": "r03",
            "label": "5/10",
            "values": {
              "receipt": 0,
              "issueQty": 10,
              "issueCost": {
                "cellId": "t1_r03_issueCost"
              },
              "balQty": {
                "cellId": "t1_r03_balQty"
              },
              "balCost": {
                "cellId": "t1_r03_balCost"
              }
            }
          },
          {
            "id": "r04",
            "label": "5/17",
            "values": {
              "receipt": 7800,
              "issueQty": 0,
              "issueCost": {
                "cellId": "t1_r04_issueCost"
              },
              "balQty": {
                "cellId": "t1_r04_balQty"
              },
              "balCost": {
                "cellId": "t1_r04_balCost"
              }
            }
          },
          {
            "id": "r05",
            "label": "5/22",
            "values": {
              "receipt": 0,
              "issueQty": 11,
              "issueCost": {
                "cellId": "t1_r05_issueCost"
              },
              "balQty": {
                "cellId": "t1_r05_balQty"
              },
              "balCost": {
                "cellId": "t1_r05_balCost"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r02_issueCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_balQty",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r02_balCost",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_issueCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_balQty",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r03_balCost",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_issueCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_balQty",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r04_balCost",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_issueCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "issueCost",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_balQty",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balQty",
        "inputType": "number",
        "unit": "個"
      },
      {
        "id": "t1_r05_balCost",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "balCost",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r02_issueCost": 0,
      "t1_r02_balQty": 20,
      "t1_r02_balCost": 10400,
      "t1_r03_issueCost": 5200,
      "t1_r03_balQty": 10,
      "t1_r03_balCost": 5200,
      "t1_r04_issueCost": 0,
      "t1_r04_balQty": 20,
      "t1_r04_balCost": 13000,
      "t1_r05_issueCost": 7150,
      "t1_r05_balQty": 9,
      "t1_r05_balCost": 5850
    },
    "explanation": {
      "t1_r02_issueCost": "入荷のみで払出なし。",
      "t1_r02_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r02_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r03_issueCost": "直前の残高金額÷直前数量×払出数量。",
      "t1_r03_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r03_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r04_issueCost": "入荷のみで払出なし。",
      "t1_r04_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r04_balCost": "前残金額＋受入金額－払出原価。",
      "t1_r05_issueCost": "直前の残高金額÷直前数量×払出数量。",
      "t1_r05_balQty": "前残数量＋受入数量－払出数量。",
      "t1_r05_balCost": "前残金額＋受入金額－払出原価。"
    },
    "scoreByCell": {
      "t1_r02_issueCost": 1,
      "t1_r02_balQty": 1,
      "t1_r02_balCost": 1,
      "t1_r03_issueCost": 1,
      "t1_r03_balQty": 1,
      "t1_r03_balCost": 1,
      "t1_r04_issueCost": 1,
      "t1_r04_balQty": 1,
      "t1_r04_balCost": 1,
      "t1_r05_issueCost": 1,
      "t1_r05_balQty": 1,
      "t1_r05_balCost": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "商品有高帳（先入先出法・移動平均法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-032",
    "kind": "q2",
    "blockIds": [
      "K12"
    ],
    "syllabusIds": [
      "第二7ア"
    ],
    "title": "貸倒引当金勘定と貸倒損失",
    "scenario": "期首引当金残高4,800円。当期、前期発生の売掛金6,200円が貸倒れ。決算時点の売掛金残高230,000円（貸倒後）につき2%を差額補充法で設定する。",
    "tables": [
      {
        "id": "t1",
        "title": "貸倒処理と引当金勘定",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "貸倒時に取り崩す引当金",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "貸倒損失",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "貸倒後引当金残高",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "必要引当額",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          },
          {
            "id": "r05",
            "label": "貸倒引当金繰入",
            "values": {
              "amount": {
                "cellId": "t1_r05_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_amount",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 4800,
      "t1_r02_amount": 1400,
      "t1_r03_amount": 0,
      "t1_r04_amount": 4600,
      "t1_r05_amount": 4600
    },
    "explanation": {
      "t1_r01_amount": "引当金残高を上限に取り崩す。",
      "t1_r02_amount": "6,200－4,800",
      "t1_r03_amount": "全額取り崩し。",
      "t1_r04_amount": "230,000×2%",
      "t1_r05_amount": "必要額－現残高0"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1,
      "t1_r05_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "貸倒引当金（実績法）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-033",
    "kind": "q2",
    "blockIds": [
      "K13"
    ],
    "syllabusIds": [
      "第三1"
    ],
    "title": "合計試算表：元帳の借貸合計",
    "scenario": "以下の3取引のみを記帳した会社（期首残高なし）：普通預金に300,000円の設立払込、普通預金で商品55,000円仕入、掛売80,000円。合計試算表に各勘定の借貸合計を入れよ。",
    "tables": [
      {
        "id": "t1",
        "title": "合計試算表",
        "columns": [
          {
            "id": "d",
            "label": "借方合計"
          },
          {
            "id": "c",
            "label": "貸方合計"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "普通預金",
            "values": {
              "d": {
                "cellId": "t1_r01_d"
              },
              "c": {
                "cellId": "t1_r01_c"
              }
            }
          },
          {
            "id": "r02",
            "label": "資本金",
            "values": {
              "d": {
                "cellId": "t1_r02_d"
              },
              "c": {
                "cellId": "t1_r02_c"
              }
            }
          },
          {
            "id": "r03",
            "label": "仕入",
            "values": {
              "d": {
                "cellId": "t1_r03_d"
              },
              "c": {
                "cellId": "t1_r03_c"
              }
            }
          },
          {
            "id": "r04",
            "label": "売掛金",
            "values": {
              "d": {
                "cellId": "t1_r04_d"
              },
              "c": {
                "cellId": "t1_r04_c"
              }
            }
          },
          {
            "id": "r05",
            "label": "売上",
            "values": {
              "d": {
                "cellId": "t1_r05_d"
              },
              "c": {
                "cellId": "t1_r05_c"
              }
            }
          },
          {
            "id": "r06",
            "label": "合計",
            "values": {
              "d": {
                "cellId": "t1_r06_d"
              },
              "c": {
                "cellId": "t1_r06_c"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_d",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r01_c",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_d",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_c",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_d",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_c",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_d",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_c",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_d",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_c",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_d",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_c",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_d": 300000,
      "t1_r01_c": 55000,
      "t1_r02_d": 0,
      "t1_r02_c": 300000,
      "t1_r03_d": 55000,
      "t1_r03_c": 0,
      "t1_r04_d": 80000,
      "t1_r04_c": 0,
      "t1_r05_d": 0,
      "t1_r05_c": 80000,
      "t1_r06_d": 435000,
      "t1_r06_c": 435000
    },
    "explanation": {
      "t1_r01_d": "借方発生額を合計。",
      "t1_r01_c": "貸方発生額を合計。",
      "t1_r02_d": "借方発生額を合計。",
      "t1_r02_c": "貸方発生額を合計。",
      "t1_r03_d": "借方発生額を合計。",
      "t1_r03_c": "貸方発生額を合計。",
      "t1_r04_d": "借方発生額を合計。",
      "t1_r04_c": "貸方発生額を合計。",
      "t1_r05_d": "借方発生額を合計。",
      "t1_r05_c": "貸方発生額を合計。",
      "t1_r06_d": "借方発生額を合計。",
      "t1_r06_c": "貸方発生額を合計。"
    },
    "scoreByCell": {
      "t1_r01_d": 1,
      "t1_r01_c": 1,
      "t1_r02_d": 1,
      "t1_r02_c": 1,
      "t1_r03_d": 1,
      "t1_r03_c": 1,
      "t1_r04_d": 1,
      "t1_r04_c": 1,
      "t1_r05_d": 1,
      "t1_r05_c": 1,
      "t1_r06_d": 1,
      "t1_r06_c": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "試算表作成"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-034",
    "kind": "q2",
    "blockIds": [
      "K13"
    ],
    "syllabusIds": [
      "第三1"
    ],
    "title": "残高試算表：合計額から残高へ",
    "scenario": "与えられた合計試算表の借方・貸方合計から、各勘定の残高を求めよ（該当しない側は0）。",
    "tables": [
      {
        "id": "t1",
        "title": "合計残高試算表",
        "columns": [
          {
            "id": "d0",
            "label": "借方合計"
          },
          {
            "id": "c0",
            "label": "貸方合計"
          },
          {
            "id": "d",
            "label": "借方残高"
          },
          {
            "id": "c",
            "label": "貸方残高"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "現金",
            "values": {
              "d0": 100000,
              "c0": 44000,
              "d": {
                "cellId": "t1_r01_d"
              },
              "c": {
                "cellId": "t1_r01_c"
              }
            }
          },
          {
            "id": "r02",
            "label": "売掛金",
            "values": {
              "d0": 80000,
              "c0": 25000,
              "d": {
                "cellId": "t1_r02_d"
              },
              "c": {
                "cellId": "t1_r02_c"
              }
            }
          },
          {
            "id": "r03",
            "label": "仕入",
            "values": {
              "d0": 44000,
              "c0": 0,
              "d": {
                "cellId": "t1_r03_d"
              },
              "c": {
                "cellId": "t1_r03_c"
              }
            }
          },
          {
            "id": "r04",
            "label": "買掛金",
            "values": {
              "d0": 5000,
              "c0": 50000,
              "d": {
                "cellId": "t1_r04_d"
              },
              "c": {
                "cellId": "t1_r04_c"
              }
            }
          },
          {
            "id": "r05",
            "label": "売上",
            "values": {
              "d0": 0,
              "c0": 80000,
              "d": {
                "cellId": "t1_r05_d"
              },
              "c": {
                "cellId": "t1_r05_c"
              }
            }
          },
          {
            "id": "r06",
            "label": "資本金",
            "values": {
              "d0": 0,
              "c0": 30000,
              "d": {
                "cellId": "t1_r06_d"
              },
              "c": {
                "cellId": "t1_r06_c"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_d",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r01_c",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_d",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_c",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_d",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_c",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_d",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_c",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_d",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r05_c",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_d",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "d",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r06_c",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "c",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_d": 56000,
      "t1_r01_c": 0,
      "t1_r02_d": 55000,
      "t1_r02_c": 0,
      "t1_r03_d": 44000,
      "t1_r03_c": 0,
      "t1_r04_d": 0,
      "t1_r04_c": 45000,
      "t1_r05_d": 0,
      "t1_r05_c": 80000,
      "t1_r06_d": 0,
      "t1_r06_c": 30000
    },
    "explanation": {
      "t1_r01_d": "借方合計が多ければ差額は借方残高。",
      "t1_r01_c": "貸方合計が多ければ差額は貸方残高。",
      "t1_r02_d": "借方合計が多ければ差額は借方残高。",
      "t1_r02_c": "貸方合計が多ければ差額は貸方残高。",
      "t1_r03_d": "借方合計が多ければ差額は借方残高。",
      "t1_r03_c": "貸方合計が多ければ差額は貸方残高。",
      "t1_r04_d": "借方合計が多ければ差額は借方残高。",
      "t1_r04_c": "貸方合計が多ければ差額は貸方残高。",
      "t1_r05_d": "借方合計が多ければ差額は借方残高。",
      "t1_r05_c": "貸方合計が多ければ差額は貸方残高。",
      "t1_r06_d": "借方合計が多ければ差額は借方残高。",
      "t1_r06_c": "貸方合計が多ければ差額は貸方残高。"
    },
    "scoreByCell": {
      "t1_r01_d": 1,
      "t1_r01_c": 1,
      "t1_r02_d": 1,
      "t1_r02_c": 1,
      "t1_r03_d": 1,
      "t1_r03_c": 1,
      "t1_r04_d": 1,
      "t1_r04_c": 1,
      "t1_r05_d": 1,
      "t1_r05_c": 1,
      "t1_r06_d": 1,
      "t1_r06_c": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "試算表作成"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-035",
    "kind": "q2",
    "blockIds": [
      "K13"
    ],
    "syllabusIds": [
      "第三1"
    ],
    "title": "試算表の空欄を貸借等式から補う",
    "scenario": "決算整理前の残高試算表：現金76,000円、売掛金65,000円、備品110,000円、仕入95,000円、給料38,000円、買掛金41,000円、売上153,000円、借入金55,000円、資本金が不明。負債・純資産・収益は貸方、資産・費用は借方とする。",
    "tables": [
      {
        "id": "t1",
        "title": "残高試算表の空欄",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "借方計",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "資本金以外の貸方計",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "資本金",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          },
          {
            "id": "r04",
            "label": "貸方合計",
            "values": {
              "amount": {
                "cellId": "t1_r04_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r04_amount",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 384000,
      "t1_r02_amount": 249000,
      "t1_r03_amount": 135000,
      "t1_r04_amount": 384000
    },
    "explanation": {
      "t1_r01_amount": "76,000＋65,000＋110,000＋95,000＋38,000",
      "t1_r02_amount": "41,000＋153,000＋55,000",
      "t1_r03_amount": "384,000－249,000",
      "t1_r04_amount": "借方合計と一致する。"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1,
      "t1_r04_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "試算表作成"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-036",
    "kind": "q2",
    "blockIds": [
      "K13"
    ],
    "syllabusIds": [
      "第三1"
    ],
    "title": "買掛金と仕入先元帳の照合",
    "scenario": "総勘定元帳の買掛金残高76,000円。仕入先甲29,000円、乙18,000円、丙の残高が不明。丙からは前残20,000円、仕入28,000円、返品4,000円、支払15,000円の記録あり。全仕入先はこの3社。",
    "tables": [
      {
        "id": "t1",
        "title": "照合",
        "columns": [
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "丙の残高（全体との差）",
            "values": {
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "丙の残高（個別集計）",
            "values": {
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "照合差額",
            "values": {
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_amount": 29000,
      "t1_r02_amount": 29000,
      "t1_r03_amount": 0
    },
    "explanation": {
      "t1_r01_amount": "76,000－29,000－18,000",
      "t1_r02_amount": "20,000＋28,000－4,000－15,000",
      "t1_r03_amount": "個別合計と総勘定元帳の差。"
    },
    "scoreByCell": {
      "t1_r01_amount": 1,
      "t1_r02_amount": 1,
      "t1_r03_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "試算表作成"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-037",
    "kind": "q2",
    "blockIds": [
      "K14"
    ],
    "syllabusIds": [
      "第三3"
    ],
    "title": "前払保険料と未払利息の整理",
    "scenario": "会計期間4/1～3/31。当期10/1に翌年9/30までの保険料72,000円を支払い全額支払保険料とした。1/1借入120,000円、年利6%、利息後払い、3/31まで利息未記帳。月割。",
    "tables": [
      {
        "id": "t1",
        "title": "決算整理仕訳と当期額",
        "columns": [
          {
            "id": "debit",
            "label": "借方"
          },
          {
            "id": "credit",
            "label": "貸方"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "保険料繰延",
            "values": {
              "debit": {
                "cellId": "t1_r01_debit"
              },
              "credit": {
                "cellId": "t1_r01_credit"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "利息見越",
            "values": {
              "debit": {
                "cellId": "t1_r02_debit"
              },
              "credit": {
                "cellId": "t1_r02_credit"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_debit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_credit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_debit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_credit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_debit": "前払保険料",
      "t1_r01_credit": "支払保険料",
      "t1_r01_amount": 36000,
      "t1_r02_debit": "支払利息",
      "t1_r02_credit": "未払利息",
      "t1_r02_amount": 1800
    },
    "explanation": {
      "t1_r01_debit": "翌期分の資産。",
      "t1_r01_credit": "当期費用から取り除く。",
      "t1_r01_amount": "72,000×6/12",
      "t1_r02_debit": "当期発生費用。",
      "t1_r02_credit": "当期分の負債。",
      "t1_r02_amount": "120,000×6%×3/12"
    },
    "scoreByCell": {
      "t1_r01_debit": 1,
      "t1_r01_credit": 1,
      "t1_r01_amount": 1,
      "t1_r02_debit": 1,
      "t1_r02_credit": 1,
      "t1_r02_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "決算整理"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-038",
    "kind": "q2",
    "blockIds": [
      "K15"
    ],
    "syllabusIds": [
      "第三9"
    ],
    "title": "財務諸表の表示科目",
    "scenario": "次の勘定が現れる財務諸表を「B/S」「P/L」のいずれかで答えよ。評価勘定は資産の控除表示として考える。",
    "tables": [
      {
        "id": "t1",
        "title": "財務諸表の表示科目",
        "columns": [
          {
            "id": "entry",
            "label": "表示先"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "建物",
            "values": {
              "entry": {
                "cellId": "t1_r01_entry"
              }
            }
          },
          {
            "id": "r02",
            "label": "貸倒引当金",
            "values": {
              "entry": {
                "cellId": "t1_r02_entry"
              }
            }
          },
          {
            "id": "r03",
            "label": "未払法人税等",
            "values": {
              "entry": {
                "cellId": "t1_r03_entry"
              }
            }
          },
          {
            "id": "r04",
            "label": "繰越利益剰余金",
            "values": {
              "entry": {
                "cellId": "t1_r04_entry"
              }
            }
          },
          {
            "id": "r05",
            "label": "法人税等",
            "values": {
              "entry": {
                "cellId": "t1_r05_entry"
              }
            }
          },
          {
            "id": "r06",
            "label": "減価償却費",
            "values": {
              "entry": {
                "cellId": "t1_r06_entry"
              }
            }
          },
          {
            "id": "r07",
            "label": "受取家賃",
            "values": {
              "entry": {
                "cellId": "t1_r07_entry"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_entry",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_entry",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_entry",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r04_entry",
        "tableId": "t1",
        "rowId": "r04",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r05_entry",
        "tableId": "t1",
        "rowId": "r05",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r06_entry",
        "tableId": "t1",
        "rowId": "r06",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r07_entry",
        "tableId": "t1",
        "rowId": "r07",
        "columnId": "entry",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_entry": "B/S",
      "t1_r02_entry": "B/S",
      "t1_r03_entry": "B/S",
      "t1_r04_entry": "B/S",
      "t1_r05_entry": "P/L",
      "t1_r06_entry": "P/L",
      "t1_r07_entry": "P/L"
    },
    "explanation": {
      "t1_r01_entry": "資産。",
      "t1_r02_entry": "売掛金等の控除。",
      "t1_r03_entry": "負債。",
      "t1_r04_entry": "純資産。",
      "t1_r05_entry": "当期の費用。",
      "t1_r06_entry": "期間費用。",
      "t1_r07_entry": "収益。"
    },
    "scoreByCell": {
      "t1_r01_entry": 1,
      "t1_r02_entry": 1,
      "t1_r03_entry": 1,
      "t1_r04_entry": 1,
      "t1_r05_entry": 1,
      "t1_r06_entry": 1,
      "t1_r07_entry": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "貸借対照表・損益計算書（勘定式）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-039",
    "kind": "q2",
    "blockIds": [
      "K16"
    ],
    "syllabusIds": [
      "第三5",
      "第三6"
    ],
    "title": "損益勘定への振替と利益振替",
    "scenario": "収益残高：売上196,000円、受取利息4,000円。費用残高：仕入110,000円、給料42,000円、支払家賃15,000円。決算振替仕訳後に損益勘定の借方・貸方合計を記入し、純利益を繰越利益剰余金へ振り替えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "損益勘定と振替",
        "columns": [
          {
            "id": "debit",
            "label": "借方"
          },
          {
            "id": "credit",
            "label": "貸方"
          },
          {
            "id": "amount",
            "label": "金額"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "収益振替合計",
            "values": {
              "debit": "各収益勘定",
              "credit": {
                "cellId": "t1_r01_credit"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              }
            }
          },
          {
            "id": "r02",
            "label": "費用振替合計",
            "values": {
              "debit": {
                "cellId": "t1_r02_debit"
              },
              "credit": "各費用勘定",
              "amount": {
                "cellId": "t1_r02_amount"
              }
            }
          },
          {
            "id": "r03",
            "label": "純損益振替",
            "values": {
              "debit": {
                "cellId": "t1_r03_debit"
              },
              "credit": {
                "cellId": "t1_r03_credit"
              },
              "amount": {
                "cellId": "t1_r03_amount"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_credit",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_debit",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r03_debit",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "debit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_credit",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "credit",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r03_amount",
        "tableId": "t1",
        "rowId": "r03",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      }
    ],
    "answerKey": {
      "t1_r01_credit": "損益",
      "t1_r01_amount": 200000,
      "t1_r02_debit": "損益",
      "t1_r02_amount": 167000,
      "t1_r03_debit": "損益",
      "t1_r03_credit": "繰越利益剰余金",
      "t1_r03_amount": 33000
    },
    "explanation": {
      "t1_r01_credit": "収益勘定は借方に振替え、損益は貸方。",
      "t1_r01_amount": "196,000＋4,000",
      "t1_r02_debit": "費用勘定は貸方に振替え、損益は借方。",
      "t1_r02_amount": "110,000＋42,000＋15,000",
      "t1_r03_debit": "損益貸方残高を閉じる。",
      "t1_r03_credit": "純利益により純資産が増える。",
      "t1_r03_amount": "200,000－167,000"
    },
    "scoreByCell": {
      "t1_r01_credit": 1,
      "t1_r01_amount": 1,
      "t1_r02_debit": 1,
      "t1_r02_amount": 1,
      "t1_r03_debit": 1,
      "t1_r03_credit": 1,
      "t1_r03_amount": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三5",
        "basis": "収益・費用の損益への振替"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三6",
        "basis": "純損益の繰越利益剰余金への振替"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  },
  {
    "id": "q2-040",
    "kind": "q2",
    "blockIds": [
      "K16"
    ],
    "syllabusIds": [
      "第三8ア"
    ],
    "title": "英米式の帳簿締切",
    "scenario": "現金勘定の借方合計145,000円・貸方合計112,000円。買掛金勘定の借方合計38,000円・貸方合計56,000円。残高式ではなく英米式の締切記帳で、次期繰越を記入する側・金額、および翌期首前期繰越の側を「借方」「貸方」で答えよ。",
    "tables": [
      {
        "id": "t1",
        "title": "勘定締切",
        "columns": [
          {
            "id": "side1",
            "label": "次期繰越側"
          },
          {
            "id": "amount",
            "label": "繰越額"
          },
          {
            "id": "side2",
            "label": "翌期首側"
          }
        ],
        "rows": [
          {
            "id": "r01",
            "label": "現金",
            "values": {
              "side1": {
                "cellId": "t1_r01_side1"
              },
              "amount": {
                "cellId": "t1_r01_amount"
              },
              "side2": {
                "cellId": "t1_r01_side2"
              }
            }
          },
          {
            "id": "r02",
            "label": "買掛金",
            "values": {
              "side1": {
                "cellId": "t1_r02_side1"
              },
              "amount": {
                "cellId": "t1_r02_amount"
              },
              "side2": {
                "cellId": "t1_r02_side2"
              }
            }
          }
        ]
      }
    ],
    "cells": [
      {
        "id": "t1_r01_side1",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "side1",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r01_amount",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r01_side2",
        "tableId": "t1",
        "rowId": "r01",
        "columnId": "side2",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_side1",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "side1",
        "inputType": "text",
        "unit": null
      },
      {
        "id": "t1_r02_amount",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "amount",
        "inputType": "number",
        "unit": "円"
      },
      {
        "id": "t1_r02_side2",
        "tableId": "t1",
        "rowId": "r02",
        "columnId": "side2",
        "inputType": "text",
        "unit": null
      }
    ],
    "answerKey": {
      "t1_r01_side1": "貸方",
      "t1_r01_amount": 33000,
      "t1_r01_side2": "借方",
      "t1_r02_side1": "借方",
      "t1_r02_amount": 18000,
      "t1_r02_side2": "貸方"
    },
    "explanation": {
      "t1_r01_side1": "借方残高を締め切るため貸方に記入。",
      "t1_r01_amount": "145,000－112,000",
      "t1_r01_side2": "翌期首は資産残高の通常側。",
      "t1_r02_side1": "貸方残高を締め切るため借方に記入。",
      "t1_r02_amount": "56,000－38,000",
      "t1_r02_side2": "翌期首は負債残高の通常側。"
    },
    "scoreByCell": {
      "t1_r01_side1": 1,
      "t1_r01_amount": 1,
      "t1_r01_side2": 1,
      "t1_r02_side1": 1,
      "t1_r02_amount": 1,
      "t1_r02_side2": 1
    },
    "sourceType": "original",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8ア",
        "basis": "主要簿締切（英米式）"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
        "basis": "標準・許容勘定科目表（科目名の参照）"
      }
    ],
    "scoringNote": "教材独自のセル別採点：1セル1点。公式試験の採点基準ではない。数値は円（指定がある場合を除く）。文字は指定選択肢と完全一致。"
  }
];
})(window);
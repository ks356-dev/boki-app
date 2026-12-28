/**
 * 暗記カード188枚 非破壊拡張メタ情報（Ver.0.6 Reading Staging）
 * ---------------------------------------------------------
 * ・既存カード188枚（fc01〜fc32、fc033〜fc188）のID・件数を一切変えず、
 *   重要度(S/A/B/C)・覚える理由・試験での注意点・関連基礎テキストページ・関連問題IDを付与。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var META = {
    "fc01":  {
                 "importance":  "S",
                 "readingPageId":  "read-K01-01",
                 "readingPageTitle":  "資産・負債・資本",
                 "whyMemorize":  "資産・負債・資本の土台ルール（資産＝財産・権利）を迷わず判断するため。",
                 "examTrap":  "「借入金で現金が増えた」だけで利益が増えるわけではない。",
                 "relatedJournal":  [
                                        "q071",
                                        "q072"
                                    ],
                 "relatedCalc":  [
                                     "c021"
                                 ]
             },
    "fc02":  {
                 "importance":  "S",
                 "readingPageId":  "read-K01-03",
                 "readingPageTitle":  "B/SとP/Lの関係",
                 "whyMemorize":  "B/SとP/Lの関係の土台ルール（貸借対照表＝決算日時点の財政状態）を迷わず判断するため。",
                 "examTrap":  "利益だけで期末純資産が決まるとは限らない。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [
                                     "c023"
                                 ]
             },
    "fc03":  {
                 "importance":  "S",
                 "readingPageId":  "read-K01-07",
                 "readingPageTitle":  "勘定記入規則",
                 "whyMemorize":  "勘定記入規則の土台ルール（借方＝左）を迷わず判断するため。",
                 "examTrap":  "借方を現金獲得、貸方を現金流出と固定しない。",
                 "relatedJournal":  [
                                        "q071",
                                        "q072"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc04":  {
                 "importance":  "S",
                 "readingPageId":  "read-K01-04",
                 "readingPageTitle":  "簿記上の取引の意味・種類",
                 "whyMemorize":  "簿記上の取引の意味・種類の土台ルール（簿記上の取引＝記録対象となる財産等の変動）を迷わず判断するため。",
                 "examTrap":  "日常語の「取引契約」すべてが仕訳になるわけではない。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc05":  {
                 "importance":  "S",
                 "readingPageId":  "read-K01-08-x01",
                 "readingPageTitle":  "左右の決め方を4取引で練習",
                 "whyMemorize":  "左右の決め方を4取引で練習の土台ルール（資産・費用の増加は借方）を迷わず判断するため。",
                 "examTrap":  "借入金が増えるのは会社の負債で、売上ではない。",
                 "relatedJournal":  [
                                        "q071",
                                        "q072"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc06":  {
                 "importance":  "A",
                 "readingPageId":  "read-K02-01",
                 "readingPageTitle":  "主要簿（仕訳帳・総勘定元帳）",
                 "whyMemorize":  "主要簿（仕訳帳・総勘定元帳）の土台ルール（仕訳帳＝日付順）を迷わず判断するため。",
                 "examTrap":  "元帳の借方と貸方を転記時に逆にしない。",
                 "relatedJournal":  [
                                        "q090"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc07":  {
                 "importance":  "A",
                 "readingPageId":  "read-K02-02",
                 "readingPageTitle":  "補助簿",
                 "whyMemorize":  "補助簿の土台ルール（主要簿＝仕訳帳・総勘定元帳）を迷わず判断するため。",
                 "examTrap":  "1取引を補助簿1冊にしか記録できないとは限らない。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc08":  {
                 "importance":  "A",
                 "readingPageId":  "read-K02-04",
                 "readingPageTitle":  "入金・出金・振替伝票",
                 "whyMemorize":  "入金・出金・振替伝票の土台ルール（入金伝票＝現金借方の取引）を迷わず判断するため。",
                 "examTrap":  "普通預金への入出金は現金の入金・出金伝票と同じではない。",
                 "relatedJournal":  [
                                        "q088",
                                        "q089"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc09":  {
                 "importance":  "A",
                 "readingPageId":  "read-K02-03",
                 "readingPageTitle":  "証憑",
                 "whyMemorize":  "証憑の土台ルール（証憑＝取引の裏付け資料）を迷わず判断するため。",
                 "examTrap":  "請求書が来たことと現金で支払ったことを混同しない。",
                 "relatedJournal":  [
                                        "q086",
                                        "q087"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc10":  {
                 "importance":  "S",
                 "readingPageId":  "read-K03-01",
                 "readingPageTitle":  "現金",
                 "whyMemorize":  "現金の土台ルール（現金＝通貨・通貨代用証券）を迷わず判断するため。",
                 "examTrap":  "小切手は誰が振り出したかを確認する。",
                 "relatedJournal":  [
                                        "q01",
                                        "q11"
                                    ],
                 "relatedCalc":  [
                                     "c025"
                                 ]
             },
    "fc11":  {
                 "importance":  "S",
                 "readingPageId":  "read-K03-03",
                 "readingPageTitle":  "現金過不足",
                 "whyMemorize":  "現金過不足の土台ルール（現金過不足＝原因不明の差額を一時保留）を迷わず判断するため。",
                 "examTrap":  "不足を確認した後、同じ現金を再び減らさない。",
                 "relatedJournal":  [
                                        "q12",
                                        "q31"
                                    ],
                 "relatedCalc":  [
                                     "c02"
                                 ]
             },
    "fc12":  {
                 "importance":  "S",
                 "readingPageId":  "read-K04-04",
                 "readingPageTitle":  "商品売買（三分法）",
                 "whyMemorize":  "商品売買（三分法）の土台ルール（三分法＝仕入・売上・繰越商品）を迷わず判断するため。",
                 "examTrap":  "売上時に三分法の期中仕訳で売上原価を別途計上しない。",
                 "relatedJournal":  [
                                        "q02",
                                        "q13"
                                    ],
                 "relatedCalc":  [
                                     "c029"
                                 ]
             },
    "fc13":  {
                 "importance":  "S",
                 "readingPageId":  "read-K04-03",
                 "readingPageTitle":  "クレジット売掛金",
                 "whyMemorize":  "クレジット売掛金の土台ルール（クレジット売掛金＝信販会社等への債権）を迷わず判断するため。",
                 "examTrap":  "指定が販売時なら入金時に再び手数料を計上しない。",
                 "relatedJournal":  [
                                        "q37",
                                        "q115"
                                    ],
                 "relatedCalc":  [
                                     "c03"
                                 ]
             },
    "fc14":  {
                 "importance":  "A",
                 "readingPageId":  "read-K05-02",
                 "readingPageTitle":  "未収入金・未払金",
                 "whyMemorize":  "未収入金・未払金の土台ルール（未収入金＝商品売買以外の未回収代金）を迷わず判断するため。",
                 "examTrap":  "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。",
                 "relatedJournal":  [
                                        "q19",
                                        "q20"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc15":  {
                 "importance":  "A",
                 "readingPageId":  "read-K05-07",
                 "readingPageTitle":  "差入保証金（簡易）",
                 "whyMemorize":  "差入保証金（簡易）の土台ルール（差入保証金＝返還を受ける権利）を迷わず判断するため。",
                 "examTrap":  "保証金の全額を初回に支払家賃としない。",
                 "relatedJournal":  [
                                        "q41",
                                        "q135"
                                    ],
                 "relatedCalc":  [
                                     "c035"
                                 ]
             },
    "fc16":  {
                 "importance":  "A",
                 "readingPageId":  "read-K06-04",
                 "readingPageTitle":  "手形貸付金・手形借入金",
                 "whyMemorize":  "手形貸付金・手形借入金の土台ルール（手形貸付金＝資産）を迷わず判断するため。",
                 "examTrap":  "金銭貸借の手形を支払手形・受取手形で処理しない。",
                 "relatedJournal":  [
                                        "q66",
                                        "q144"
                                    ],
                 "relatedCalc":  [
                                     "c038"
                                 ]
             },
    "fc17":  {
                 "importance":  "A",
                 "readingPageId":  "read-K06-02",
                 "readingPageTitle":  "電子記録債権・債務",
                 "whyMemorize":  "電子記録債権・債務の土台ルール（電子記録債権＝資産）を迷わず判断するため。",
                 "examTrap":  "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。",
                 "relatedJournal":  [
                                        "q17",
                                        "q18"
                                    ],
                 "relatedCalc":  [
                                     "c037"
                                 ]
             },
    "fc18":  {
                 "importance":  "S",
                 "readingPageId":  "read-K07-01",
                 "readingPageTitle":  "有形固定資産取得",
                 "whyMemorize":  "有形固定資産取得の土台ルール（取得原価＝購入代価＋必要付随費用）を迷わず判断するため。",
                 "examTrap":  "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。",
                 "relatedJournal":  [
                                        "q04",
                                        "q25"
                                    ],
                 "relatedCalc":  [
                                     "c039"
                                 ]
             },
    "fc19":  {
                 "importance":  "S",
                 "readingPageId":  "read-K07-03",
                 "readingPageTitle":  "減価償却（定額法・間接法）",
                 "whyMemorize":  "減価償却（定額法・間接法）の土台ルール（減価償却費＝当期費用）を迷わず判断するため。",
                 "examTrap":  "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。",
                 "relatedJournal":  [
                                        "q28",
                                        "q67"
                                    ],
                 "relatedCalc":  [
                                     "c05"
                                 ]
             },
    "fc20":  {
                 "importance":  "A",
                 "readingPageId":  "read-K08-01",
                 "readingPageTitle":  "収益・費用の諸勘定",
                 "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                 "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                 "relatedJournal":  [
                                        "q05",
                                        "q07"
                                    ],
                 "relatedCalc":  [
                                     "c08"
                                 ]
             },
    "fc21":  {
                 "importance":  "A",
                 "readingPageId":  "read-K08-01",
                 "readingPageTitle":  "収益・費用の諸勘定",
                 "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                 "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                 "relatedJournal":  [
                                        "q05",
                                        "q07"
                                    ],
                 "relatedCalc":  [
                                     "c08"
                                 ]
             },
    "fc22":  {
                 "importance":  "A",
                 "readingPageId":  "read-K09-03",
                 "readingPageTitle":  "消費税（税抜方式）",
                 "whyMemorize":  "消費税（税抜方式）の土台ルール（仮受消費税＝負債）を迷わず判断するため。",
                 "examTrap":  "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
                 "relatedJournal":  [
                                        "q48",
                                        "q49"
                                    ],
                 "relatedCalc":  [
                                     "c09"
                                 ]
             },
    "fc23":  {
                 "importance":  "A",
                 "readingPageId":  "read-K09-01",
                 "readingPageTitle":  "固定資産税など",
                 "whyMemorize":  "固定資産税などの土台ルール（租税公課＝固定資産税・印紙税など）を迷わず判断するため。",
                 "examTrap":  "税金という名称だけで法人税等・消費税も租税公課にしない。",
                 "relatedJournal":  [
                                        "q68",
                                        "q177"
                                    ],
                 "relatedCalc":  [
                                     "c047"
                                 ]
             },
    "fc24":  {
                 "importance":  "A",
                 "readingPageId":  "read-K10-05",
                 "readingPageTitle":  "剰余金配当（簡易）",
                 "whyMemorize":  "剰余金配当（簡易）の土台ルール（未払配当金＝負債）を迷わず判断するため。",
                 "examTrap":  "決議と支払を区別し、支払時に剰余金を再度減らさない。",
                 "relatedJournal":  [
                                        "q52",
                                        "q193"
                                    ],
                 "relatedCalc":  [
                                     "c051"
                                 ]
             },
    "fc25":  {
                 "importance":  "S",
                 "readingPageId":  "read-K11-01",
                 "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                 "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                 "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                 "relatedJournal":  [
                                        "q201",
                                        "q202"
                                    ],
                 "relatedCalc":  [
                                     "c12"
                                 ]
             },
    "fc26":  {
                 "importance":  "S",
                 "readingPageId":  "read-K12-01",
                 "readingPageTitle":  "貸倒引当金（実績法）",
                 "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                 "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                 "relatedJournal":  [
                                        "q26",
                                        "q29"
                                    ],
                 "relatedCalc":  [
                                     "c16"
                                 ]
             },
    "fc27":  {
                 "importance":  "A",
                 "readingPageId":  "read-K13-01",
                 "readingPageTitle":  "試算表作成",
                 "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                 "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [
                                     "c17"
                                 ]
             },
    "fc28":  {
                 "importance":  "S",
                 "readingPageId":  "read-K11-01-x03",
                 "readingPageTitle":  "棚卸から売上原価・利益へ",
                 "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                 "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                 "relatedJournal":  [
                                        "q199",
                                        "q200"
                                    ],
                 "relatedCalc":  [
                                     "c055"
                                 ]
             },
    "fc29":  {
                 "importance":  "S",
                 "readingPageId":  "read-K11-01-x03",
                 "readingPageTitle":  "棚卸から売上原価・利益へ",
                 "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                 "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                 "relatedJournal":  [
                                        "q199",
                                        "q200"
                                    ],
                 "relatedCalc":  [
                                     "c055"
                                 ]
             },
    "fc30":  {
                 "importance":  "A",
                 "readingPageId":  "read-K15-01",
                 "readingPageTitle":  "8桁精算表",
                 "whyMemorize":  "8桁精算表の土台ルール（8桁精算表＝4組の借貸欄）を迷わず判断するため。",
                 "examTrap":  "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [
                                     "c071"
                                 ]
             },
    "fc31":  {
                 "importance":  "A",
                 "readingPageId":  "read-K16-01",
                 "readingPageTitle":  "収益・費用の損益への振替",
                 "whyMemorize":  "収益・費用の損益への振替の土台ルール（損益勘定＝収益費用の集計）を迷わず判断するため。",
                 "examTrap":  "費用を収益と逆の方向で振り替える。",
                 "relatedJournal":  [
                                        "q70",
                                        "q233"
                                    ],
                 "relatedCalc":  [

                                 ]
             },
    "fc32":  {
                 "importance":  "A",
                 "readingPageId":  "read-K16-03",
                 "readingPageTitle":  "主要簿締切（英米式）",
                 "whyMemorize":  "主要簿締切（英米式）の土台ルール（次期繰越＝当期末の残高を小さい側に記入）を迷わず判断するため。",
                 "examTrap":  "収益・費用は次期に残高を繰り越さない。",
                 "relatedJournal":  [

                                    ],
                 "relatedCalc":  [
                                     "c076"
                                 ]
             },
    "fc033":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-01",
                  "readingPageTitle":  "資産・負債・資本",
                  "whyMemorize":  "資産・負債・資本の土台ルール（資産＝財産・権利）を迷わず判断するため。",
                  "examTrap":  "「借入金で現金が増えた」だけで利益が増えるわけではない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [
                                      "c021"
                                  ]
              },
    "fc034":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-01",
                  "readingPageTitle":  "資産・負債・資本",
                  "whyMemorize":  "資産・負債・資本の土台ルール（資産＝財産・権利）を迷わず判断するため。",
                  "examTrap":  "「借入金で現金が増えた」だけで利益が増えるわけではない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [
                                      "c021"
                                  ]
              },
    "fc035":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-02",
                  "readingPageTitle":  "収益・費用",
                  "whyMemorize":  "収益・費用の土台ルール（収益＝当期に稼いだ価値）を迷わず判断するため。",
                  "examTrap":  "現金受領と収益発生は別。借入収入を売上にしない。",
                  "relatedJournal":  [
                                         "q075",
                                         "q076"
                                     ],
                  "relatedCalc":  [
                                      "c022"
                                  ]
              },
    "fc036":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-02",
                  "readingPageTitle":  "収益・費用",
                  "whyMemorize":  "収益・費用の土台ルール（収益＝当期に稼いだ価値）を迷わず判断するため。",
                  "examTrap":  "現金受領と収益発生は別。借入収入を売上にしない。",
                  "relatedJournal":  [
                                         "q075",
                                         "q076"
                                     ],
                  "relatedCalc":  [
                                      "c022"
                                  ]
              },
    "fc037":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-03",
                  "readingPageTitle":  "B/SとP/Lの関係",
                  "whyMemorize":  "B/SとP/Lの関係の土台ルール（貸借対照表＝決算日時点の財政状態）を迷わず判断するため。",
                  "examTrap":  "利益だけで期末純資産が決まるとは限らない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c023"
                                  ]
              },
    "fc038":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-04",
                  "readingPageTitle":  "簿記上の取引の意味・種類",
                  "whyMemorize":  "簿記上の取引の意味・種類の土台ルール（簿記上の取引＝記録対象となる財産等の変動）を迷わず判断するため。",
                  "examTrap":  "日常語の「取引契約」すべてが仕訳になるわけではない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc039":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-05",
                  "readingPageTitle":  "取引8要素・結合関係",
                  "whyMemorize":  "取引8要素・結合関係の土台ルール（借方4要素＝資産増・負債減・資本減・費用発生）を迷わず判断するため。",
                  "examTrap":  "収益・費用をそれぞれ増減2要素として数えない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [
                                      "c024"
                                  ]
              },
    "fc040":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-05",
                  "readingPageTitle":  "取引8要素・結合関係",
                  "whyMemorize":  "取引8要素・結合関係の土台ルール（借方4要素＝資産増・負債減・資本減・費用発生）を迷わず判断するため。",
                  "examTrap":  "収益・費用をそれぞれ増減2要素として数えない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [
                                      "c024"
                                  ]
              },
    "fc041":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-06",
                  "readingPageTitle":  "勘定の意味・分類",
                  "whyMemorize":  "勘定の意味・分類の土台ルール（勘定科目＝取引内容の分類名）を迷わず判断するため。",
                  "examTrap":  "科目名に「金」が入るから資産とは限らない。",
                  "relatedJournal":  [
                                         "q077",
                                         "q078"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc042":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-06",
                  "readingPageTitle":  "勘定の意味・分類",
                  "whyMemorize":  "勘定の意味・分類の土台ルール（勘定科目＝取引内容の分類名）を迷わず判断するため。",
                  "examTrap":  "科目名に「金」が入るから資産とは限らない。",
                  "relatedJournal":  [
                                         "q077",
                                         "q078"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc043":  {
                  "importance":  "S",
                  "readingPageId":  "read-K01-07",
                  "readingPageTitle":  "勘定記入規則",
                  "whyMemorize":  "勘定記入規則の土台ルール（借方＝左）を迷わず判断するため。",
                  "examTrap":  "借方を現金獲得、貸方を現金流出と固定しない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc044":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-04-x01",
                  "readingPageTitle":  "仕訳する？しない？ 3つの場面",
                  "whyMemorize":  "仕訳する？しない？ 3つの場面の土台ルール（注文のみ＝仕訳なし）を迷わず判断するため。",
                  "examTrap":  "注文時と引渡時に同じ仕入を二重計上しない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q079"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc045":  {
                  "importance":  "A",
                  "readingPageId":  "read-K01-08-x01",
                  "readingPageTitle":  "左右の決め方を4取引で練習",
                  "whyMemorize":  "左右の決め方を4取引で練習の土台ルール（資産・費用の増加は借方）を迷わず判断するため。",
                  "examTrap":  "借入金が増えるのは会社の負債で、売上ではない。",
                  "relatedJournal":  [
                                         "q071",
                                         "q072"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc046":  {
                  "importance":  "B",
                  "readingPageId":  "read-K02-01",
                  "readingPageTitle":  "主要簿（仕訳帳・総勘定元帳）",
                  "whyMemorize":  "主要簿（仕訳帳・総勘定元帳）の土台ルール（仕訳帳＝日付順）を迷わず判断するため。",
                  "examTrap":  "元帳の借方と貸方を転記時に逆にしない。",
                  "relatedJournal":  [
                                         "q090"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc047":  {
                  "importance":  "C",
                  "readingPageId":  "read-K02-01",
                  "readingPageTitle":  "主要簿（仕訳帳・総勘定元帳）",
                  "whyMemorize":  "主要簿（仕訳帳・総勘定元帳）の土台ルール（仕訳帳＝日付順）を迷わず判断するため。",
                  "examTrap":  "元帳の借方と貸方を転記時に逆にしない。",
                  "relatedJournal":  [
                                         "q090"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc048":  {
                  "importance":  "B",
                  "readingPageId":  "read-K02-02",
                  "readingPageTitle":  "補助簿",
                  "whyMemorize":  "補助簿の土台ルール（主要簿＝仕訳帳・総勘定元帳）を迷わず判断するため。",
                  "examTrap":  "1取引を補助簿1冊にしか記録できないとは限らない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc049":  {
                  "importance":  "C",
                  "readingPageId":  "read-K02-02",
                  "readingPageTitle":  "補助簿",
                  "whyMemorize":  "補助簿の土台ルール（主要簿＝仕訳帳・総勘定元帳）を迷わず判断するため。",
                  "examTrap":  "1取引を補助簿1冊にしか記録できないとは限らない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc050":  {
                  "importance":  "B",
                  "readingPageId":  "read-K02-03",
                  "readingPageTitle":  "証憑",
                  "whyMemorize":  "証憑の土台ルール（証憑＝取引の裏付け資料）を迷わず判断するため。",
                  "examTrap":  "請求書が来たことと現金で支払ったことを混同しない。",
                  "relatedJournal":  [
                                         "q086",
                                         "q087"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc051":  {
                  "importance":  "C",
                  "readingPageId":  "read-K02-03",
                  "readingPageTitle":  "証憑",
                  "whyMemorize":  "証憑の土台ルール（証憑＝取引の裏付け資料）を迷わず判断するため。",
                  "examTrap":  "請求書が来たことと現金で支払ったことを混同しない。",
                  "relatedJournal":  [
                                         "q086",
                                         "q087"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc052":  {
                  "importance":  "B",
                  "readingPageId":  "read-K02-04",
                  "readingPageTitle":  "入金・出金・振替伝票",
                  "whyMemorize":  "入金・出金・振替伝票の土台ルール（入金伝票＝現金借方の取引）を迷わず判断するため。",
                  "examTrap":  "普通預金への入出金は現金の入金・出金伝票と同じではない。",
                  "relatedJournal":  [
                                         "q088",
                                         "q089"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc053":  {
                  "importance":  "C",
                  "readingPageId":  "read-K02-04",
                  "readingPageTitle":  "入金・出金・振替伝票",
                  "whyMemorize":  "入金・出金・振替伝票の土台ルール（入金伝票＝現金借方の取引）を迷わず判断するため。",
                  "examTrap":  "普通預金への入出金は現金の入金・出金伝票と同じではない。",
                  "relatedJournal":  [
                                         "q088",
                                         "q089"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc054":  {
                  "importance":  "B",
                  "readingPageId":  "read-K02-05",
                  "readingPageTitle":  "伝票の集計管理",
                  "whyMemorize":  "伝票の集計管理の土台ルール（仕訳日計表＝伝票を一日単位で借貸別集計）を迷わず判断するため。",
                  "examTrap":  "日計表は総額を記録する。残高だけで取引明細を消さない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc055":  {
                  "importance":  "C",
                  "readingPageId":  "read-K02-05",
                  "readingPageTitle":  "伝票の集計管理",
                  "whyMemorize":  "伝票の集計管理の土台ルール（仕訳日計表＝伝票を一日単位で借貸別集計）を迷わず判断するため。",
                  "examTrap":  "日計表は総額を記録する。残高だけで取引明細を消さない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc056":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-01",
                  "readingPageTitle":  "現金",
                  "whyMemorize":  "現金の土台ルール（現金＝通貨・通貨代用証券）を迷わず判断するため。",
                  "examTrap":  "小切手は誰が振り出したかを確認する。",
                  "relatedJournal":  [
                                         "q01",
                                         "q11"
                                     ],
                  "relatedCalc":  [
                                      "c025"
                                  ]
              },
    "fc057":  {
                  "importance":  "A",
                  "readingPageId":  "read-K03-01",
                  "readingPageTitle":  "現金",
                  "whyMemorize":  "現金の土台ルール（現金＝通貨・通貨代用証券）を迷わず判断するため。",
                  "examTrap":  "小切手は誰が振り出したかを確認する。",
                  "relatedJournal":  [
                                         "q01",
                                         "q11"
                                     ],
                  "relatedCalc":  [
                                      "c025"
                                  ]
              },
    "fc058":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-02",
                  "readingPageTitle":  "現金出納帳",
                  "whyMemorize":  "現金出納帳の土台ルール（現金出納帳＝現金収入・支出・残高の明細）を迷わず判断するため。",
                  "examTrap":  "掛売上や普通預金だけの取引は現金出納帳の対象ではない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c01"
                                  ]
              },
    "fc059":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-03",
                  "readingPageTitle":  "現金過不足",
                  "whyMemorize":  "現金過不足の土台ルール（現金過不足＝原因不明の差額を一時保留）を迷わず判断するため。",
                  "examTrap":  "不足を確認した後、同じ現金を再び減らさない。",
                  "relatedJournal":  [
                                         "q12",
                                         "q31"
                                     ],
                  "relatedCalc":  [
                                      "c02"
                                  ]
              },
    "fc060":  {
                  "importance":  "A",
                  "readingPageId":  "read-K03-03",
                  "readingPageTitle":  "現金過不足",
                  "whyMemorize":  "現金過不足の土台ルール（現金過不足＝原因不明の差額を一時保留）を迷わず判断するため。",
                  "examTrap":  "不足を確認した後、同じ現金を再び減らさない。",
                  "relatedJournal":  [
                                         "q12",
                                         "q31"
                                     ],
                  "relatedCalc":  [
                                      "c02"
                                  ]
              },
    "fc061":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-04",
                  "readingPageTitle":  "当座預金・他の預貯金・複数口座管理",
                  "whyMemorize":  "当座預金・他の預貯金・複数口座管理の土台ルール（普通預金・当座預金・定期預金＝資産）を迷わず判断するため。",
                  "examTrap":  "普通預金を借入金扱いしない。借越は負債。",
                  "relatedJournal":  [
                                         "q08",
                                         "q092"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc062":  {
                  "importance":  "A",
                  "readingPageId":  "read-K03-04",
                  "readingPageTitle":  "当座預金・他の預貯金・複数口座管理",
                  "whyMemorize":  "当座預金・他の預貯金・複数口座管理の土台ルール（普通預金・当座預金・定期預金＝資産）を迷わず判断するため。",
                  "examTrap":  "普通預金を借入金扱いしない。借越は負債。",
                  "relatedJournal":  [
                                         "q08",
                                         "q092"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc063":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-05",
                  "readingPageTitle":  "当座預金出納帳",
                  "whyMemorize":  "当座預金出納帳の土台ルール（当座預金出納帳＝当座預金の増減明細）を迷わず判断するため。",
                  "examTrap":  "銀行勘定調整表はこの3級範囲には含めない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c027"
                                  ]
              },
    "fc064":  {
                  "importance":  "A",
                  "readingPageId":  "read-K03-05",
                  "readingPageTitle":  "当座預金出納帳",
                  "whyMemorize":  "当座預金出納帳の土台ルール（当座預金出納帳＝当座預金の増減明細）を迷わず判断するため。",
                  "examTrap":  "銀行勘定調整表はこの3級範囲には含めない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c027"
                                  ]
              },
    "fc065":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-06",
                  "readingPageTitle":  "小口現金",
                  "whyMemorize":  "小口現金の土台ルール（小口現金＝少額支払用の資産）を迷わず判断するため。",
                  "examTrap":  "既に報告した費用を補給時にも二重計上しない。",
                  "relatedJournal":  [
                                         "q33",
                                         "q63"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc066":  {
                  "importance":  "A",
                  "readingPageId":  "read-K03-06",
                  "readingPageTitle":  "小口現金",
                  "whyMemorize":  "小口現金の土台ルール（小口現金＝少額支払用の資産）を迷わず判断するため。",
                  "examTrap":  "既に報告した費用を補給時にも二重計上しない。",
                  "relatedJournal":  [
                                         "q33",
                                         "q63"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc067":  {
                  "importance":  "S",
                  "readingPageId":  "read-K03-07",
                  "readingPageTitle":  "小口現金出納帳",
                  "whyMemorize":  "小口現金出納帳の土台ルール（小口現金出納帳＝前渡・支払・用途・残高）を迷わず判断するため。",
                  "examTrap":  "内訳金額の合計と支出合計の一致を検算する。",
                  "relatedJournal":  [
                                         "q63"
                                     ],
                  "relatedCalc":  [
                                      "c028"
                                  ]
              },
    "fc068":  {
                  "importance":  "S",
                  "readingPageId":  "read-K04-01",
                  "readingPageTitle":  "売掛金・買掛金",
                  "whyMemorize":  "売掛金・買掛金の土台ルール（売掛金＝商品販売の未回収債権）を迷わず判断するため。",
                  "examTrap":  "回収は売上の再計上ではない。",
                  "relatedJournal":  [
                                         "q02",
                                         "q03"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc069":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-01",
                  "readingPageTitle":  "売掛金・買掛金",
                  "whyMemorize":  "売掛金・買掛金の土台ルール（売掛金＝商品販売の未回収債権）を迷わず判断するため。",
                  "examTrap":  "回収は売上の再計上ではない。",
                  "relatedJournal":  [
                                         "q02",
                                         "q03"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc070":  {
                  "importance":  "S",
                  "readingPageId":  "read-K04-02",
                  "readingPageTitle":  "売掛金元帳・買掛金元帳",
                  "whyMemorize":  "売掛金元帳・買掛金元帳の土台ルール（売掛金元帳＝得意先別）を迷わず判断するため。",
                  "examTrap":  "取引先ごとの相殺や集計を誤らない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c030"
                                  ]
              },
    "fc071":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-02",
                  "readingPageTitle":  "売掛金元帳・買掛金元帳",
                  "whyMemorize":  "売掛金元帳・買掛金元帳の土台ルール（売掛金元帳＝得意先別）を迷わず判断するため。",
                  "examTrap":  "取引先ごとの相殺や集計を誤らない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c030"
                                  ]
              },
    "fc072":  {
                  "importance":  "S",
                  "readingPageId":  "read-K04-03",
                  "readingPageTitle":  "クレジット売掛金",
                  "whyMemorize":  "クレジット売掛金の土台ルール（クレジット売掛金＝信販会社等への債権）を迷わず判断するため。",
                  "examTrap":  "指定が販売時なら入金時に再び手数料を計上しない。",
                  "relatedJournal":  [
                                         "q37",
                                         "q115"
                                     ],
                  "relatedCalc":  [
                                      "c03"
                                  ]
              },
    "fc073":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-03",
                  "readingPageTitle":  "クレジット売掛金",
                  "whyMemorize":  "クレジット売掛金の土台ルール（クレジット売掛金＝信販会社等への債権）を迷わず判断するため。",
                  "examTrap":  "指定が販売時なら入金時に再び手数料を計上しない。",
                  "relatedJournal":  [
                                         "q37",
                                         "q115"
                                     ],
                  "relatedCalc":  [
                                      "c03"
                                  ]
              },
    "fc074":  {
                  "importance":  "S",
                  "readingPageId":  "read-K04-04",
                  "readingPageTitle":  "商品売買（三分法）",
                  "whyMemorize":  "商品売買（三分法）の土台ルール（三分法＝仕入・売上・繰越商品）を迷わず判断するため。",
                  "examTrap":  "売上時に三分法の期中仕訳で売上原価を別途計上しない。",
                  "relatedJournal":  [
                                         "q02",
                                         "q13"
                                     ],
                  "relatedCalc":  [
                                      "c029"
                                  ]
              },
    "fc075":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-04",
                  "readingPageTitle":  "商品売買（三分法）",
                  "whyMemorize":  "商品売買（三分法）の土台ルール（三分法＝仕入・売上・繰越商品）を迷わず判断するため。",
                  "examTrap":  "売上時に三分法の期中仕訳で売上原価を別途計上しない。",
                  "relatedJournal":  [
                                         "q02",
                                         "q13"
                                     ],
                  "relatedCalc":  [
                                      "c029"
                                  ]
              },
    "fc076":  {
                  "importance":  "S",
                  "readingPageId":  "read-K04-05",
                  "readingPageTitle":  "仕入返品・売上返品",
                  "whyMemorize":  "仕入返品・売上返品の土台ルール（仕入返品＝仕入の取消）を迷わず判断するため。",
                  "examTrap":  "返品を新しい費用・収益にせず、元取引を逆にする。",
                  "relatedJournal":  [
                                         "q35",
                                         "q36"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc077":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-05",
                  "readingPageTitle":  "仕入返品・売上返品",
                  "whyMemorize":  "仕入返品・売上返品の土台ルール（仕入返品＝仕入の取消）を迷わず判断するため。",
                  "examTrap":  "返品を新しい費用・収益にせず、元取引を逆にする。",
                  "relatedJournal":  [
                                         "q35",
                                         "q36"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc078":  {
                  "importance":  "A",
                  "readingPageId":  "read-K04-05-x01",
                  "readingPageTitle":  "仕入諸掛・発送費・立替の対比",
                  "whyMemorize":  "仕入諸掛・発送費・立替の対比の土台ルール（仕入時の自社負担＝仕入原価）を迷わず判断するため。",
                  "examTrap":  "仕入運賃をすべて費用の発送費にしない。",
                  "relatedJournal":  [
                                         "q02",
                                         "q13"
                                     ],
                  "relatedCalc":  [
                                      "c029"
                                  ]
              },
    "fc079":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-01",
                  "readingPageTitle":  "貸付金・借入金",
                  "whyMemorize":  "貸付金・借入金の土台ルール（貸付金＝資産）を迷わず判断するため。",
                  "examTrap":  "元本返済と利息支払は別科目。",
                  "relatedJournal":  [
                                         "q06",
                                         "q21"
                                     ],
                  "relatedCalc":  [
                                      "c04"
                                  ]
              },
    "fc080":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-01",
                  "readingPageTitle":  "貸付金・借入金",
                  "whyMemorize":  "貸付金・借入金の土台ルール（貸付金＝資産）を迷わず判断するため。",
                  "examTrap":  "元本返済と利息支払は別科目。",
                  "relatedJournal":  [
                                         "q06",
                                         "q21"
                                     ],
                  "relatedCalc":  [
                                      "c04"
                                  ]
              },
    "fc081":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-02",
                  "readingPageTitle":  "未収入金・未払金",
                  "whyMemorize":  "未収入金・未払金の土台ルール（未収入金＝商品売買以外の未回収代金）を迷わず判断するため。",
                  "examTrap":  "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。",
                  "relatedJournal":  [
                                         "q19",
                                         "q20"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc082":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-02",
                  "readingPageTitle":  "未収入金・未払金",
                  "whyMemorize":  "未収入金・未払金の土台ルール（未収入金＝商品売買以外の未回収代金）を迷わず判断するため。",
                  "examTrap":  "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。",
                  "relatedJournal":  [
                                         "q19",
                                         "q20"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc083":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-03",
                  "readingPageTitle":  "前払金・前受金",
                  "whyMemorize":  "前払金・前受金の土台ルール（前払金＝渡した内金）を迷わず判断するため。",
                  "examTrap":  "前払金の支払時にまだ仕入を記録しない。",
                  "relatedJournal":  [
                                         "q09",
                                         "q14"
                                     ],
                  "relatedCalc":  [
                                      "c032"
                                  ]
              },
    "fc084":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-03",
                  "readingPageTitle":  "前払金・前受金",
                  "whyMemorize":  "前払金・前受金の土台ルール（前払金＝渡した内金）を迷わず判断するため。",
                  "examTrap":  "前払金の支払時にまだ仕入を記録しない。",
                  "relatedJournal":  [
                                         "q09",
                                         "q14"
                                     ],
                  "relatedCalc":  [
                                      "c032"
                                  ]
              },
    "fc085":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-04",
                  "readingPageTitle":  "立替金・預り金",
                  "whyMemorize":  "立替金・預り金の土台ルール（立替金＝他人負担を一時支払う資産）を迷わず判断するため。",
                  "examTrap":  "会社負担費用と他人負担分を分ける。",
                  "relatedJournal":  [
                                         "q64",
                                         "q131"
                                     ],
                  "relatedCalc":  [
                                      "c033"
                                  ]
              },
    "fc086":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-04",
                  "readingPageTitle":  "立替金・預り金",
                  "whyMemorize":  "立替金・預り金の土台ルール（立替金＝他人負担を一時支払う資産）を迷わず判断するため。",
                  "examTrap":  "会社負担費用と他人負担分を分ける。",
                  "relatedJournal":  [
                                         "q64",
                                         "q131"
                                     ],
                  "relatedCalc":  [
                                      "c033"
                                  ]
              },
    "fc087":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-05",
                  "readingPageTitle":  "仮払金・仮受金",
                  "whyMemorize":  "仮払金・仮受金の土台ルール（仮払金＝内容等未確定の支出）を迷わず判断するため。",
                  "examTrap":  "差額だけを費用にせず実際の費用全額を計上する。",
                  "relatedJournal":  [
                                         "q23",
                                         "q24"
                                     ],
                  "relatedCalc":  [
                                      "c034"
                                  ]
              },
    "fc088":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-05",
                  "readingPageTitle":  "仮払金・仮受金",
                  "whyMemorize":  "仮払金・仮受金の土台ルール（仮払金＝内容等未確定の支出）を迷わず判断するため。",
                  "examTrap":  "差額だけを費用にせず実際の費用全額を計上する。",
                  "relatedJournal":  [
                                         "q23",
                                         "q24"
                                     ],
                  "relatedCalc":  [
                                      "c034"
                                  ]
              },
    "fc089":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-05",
                  "readingPageTitle":  "仮払金・仮受金",
                  "whyMemorize":  "仮払金・仮受金の土台ルール（仮払金＝内容等未確定の支出）を迷わず判断するため。",
                  "examTrap":  "差額だけを費用にせず実際の費用全額を計上する。",
                  "relatedJournal":  [
                                         "q23",
                                         "q24"
                                     ],
                  "relatedCalc":  [
                                      "c034"
                                  ]
              },
    "fc090":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-06",
                  "readingPageTitle":  "受取商品券",
                  "whyMemorize":  "受取商品券の土台ルール（受取商品券＝他社券受取時の資産）を迷わず判断するため。",
                  "examTrap":  "自社商品券と他社発行の商品券は同じ取引ではない。本教材は受取商品券のみ。",
                  "relatedJournal":  [
                                         "q65",
                                         "q134"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc091":  {
                  "importance":  "B",
                  "readingPageId":  "read-K05-06",
                  "readingPageTitle":  "受取商品券",
                  "whyMemorize":  "受取商品券の土台ルール（受取商品券＝他社券受取時の資産）を迷わず判断するため。",
                  "examTrap":  "自社商品券と他社発行の商品券は同じ取引ではない。本教材は受取商品券のみ。",
                  "relatedJournal":  [
                                         "q65",
                                         "q134"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc092":  {
                  "importance":  "A",
                  "readingPageId":  "read-K05-07",
                  "readingPageTitle":  "差入保証金（簡易）",
                  "whyMemorize":  "差入保証金（簡易）の土台ルール（差入保証金＝返還を受ける権利）を迷わず判断するため。",
                  "examTrap":  "保証金の全額を初回に支払家賃としない。",
                  "relatedJournal":  [
                                         "q41",
                                         "q135"
                                     ],
                  "relatedCalc":  [
                                      "c035"
                                  ]
              },
    "fc093":  {
                  "importance":  "A",
                  "readingPageId":  "read-K06-01",
                  "readingPageTitle":  "手形の振出・受入・取立・支払",
                  "whyMemorize":  "手形の振出・受入・取立・支払の土台ルール（受取手形＝資産）を迷わず判断するため。",
                  "examTrap":  "手形を振り出す段階では現金・預金での支払いは未実行。",
                  "relatedJournal":  [
                                         "q15",
                                         "q16"
                                     ],
                  "relatedCalc":  [
                                      "c036"
                                  ]
              },
    "fc094":  {
                  "importance":  "B",
                  "readingPageId":  "read-K06-01",
                  "readingPageTitle":  "手形の振出・受入・取立・支払",
                  "whyMemorize":  "手形の振出・受入・取立・支払の土台ルール（受取手形＝資産）を迷わず判断するため。",
                  "examTrap":  "手形を振り出す段階では現金・預金での支払いは未実行。",
                  "relatedJournal":  [
                                         "q15",
                                         "q16"
                                     ],
                  "relatedCalc":  [
                                      "c036"
                                  ]
              },
    "fc095":  {
                  "importance":  "B",
                  "readingPageId":  "read-K06-01",
                  "readingPageTitle":  "手形の振出・受入・取立・支払",
                  "whyMemorize":  "手形の振出・受入・取立・支払の土台ルール（受取手形＝資産）を迷わず判断するため。",
                  "examTrap":  "手形を振り出す段階では現金・預金での支払いは未実行。",
                  "relatedJournal":  [
                                         "q15",
                                         "q16"
                                     ],
                  "relatedCalc":  [
                                      "c036"
                                  ]
              },
    "fc096":  {
                  "importance":  "A",
                  "readingPageId":  "read-K06-02",
                  "readingPageTitle":  "電子記録債権・債務",
                  "whyMemorize":  "電子記録債権・債務の土台ルール（電子記録債権＝資産）を迷わず判断するため。",
                  "examTrap":  "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。",
                  "relatedJournal":  [
                                         "q17",
                                         "q18"
                                     ],
                  "relatedCalc":  [
                                      "c037"
                                  ]
              },
    "fc097":  {
                  "importance":  "B",
                  "readingPageId":  "read-K06-02",
                  "readingPageTitle":  "電子記録債権・債務",
                  "whyMemorize":  "電子記録債権・債務の土台ルール（電子記録債権＝資産）を迷わず判断するため。",
                  "examTrap":  "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。",
                  "relatedJournal":  [
                                         "q17",
                                         "q18"
                                     ],
                  "relatedCalc":  [
                                      "c037"
                                  ]
              },
    "fc098":  {
                  "importance":  "A",
                  "readingPageId":  "read-K06-03",
                  "readingPageTitle":  "受取手形記入帳・支払手形記入帳",
                  "whyMemorize":  "受取手形記入帳・支払手形記入帳の土台ルール（受取手形記入帳＝受取手形別管理）を迷わず判断するため。",
                  "examTrap":  "手形の満期日と発生日を取り違えない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc099":  {
                  "importance":  "B",
                  "readingPageId":  "read-K06-03",
                  "readingPageTitle":  "受取手形記入帳・支払手形記入帳",
                  "whyMemorize":  "受取手形記入帳・支払手形記入帳の土台ルール（受取手形記入帳＝受取手形別管理）を迷わず判断するため。",
                  "examTrap":  "手形の満期日と発生日を取り違えない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc100":  {
                  "importance":  "A",
                  "readingPageId":  "read-K06-04",
                  "readingPageTitle":  "手形貸付金・手形借入金",
                  "whyMemorize":  "手形貸付金・手形借入金の土台ルール（手形貸付金＝資産）を迷わず判断するため。",
                  "examTrap":  "金銭貸借の手形を支払手形・受取手形で処理しない。",
                  "relatedJournal":  [
                                         "q66",
                                         "q144"
                                     ],
                  "relatedCalc":  [
                                      "c038"
                                  ]
              },
    "fc101":  {
                  "importance":  "S",
                  "readingPageId":  "read-K07-01",
                  "readingPageTitle":  "有形固定資産取得",
                  "whyMemorize":  "有形固定資産取得の土台ルール（取得原価＝購入代価＋必要付随費用）を迷わず判断するため。",
                  "examTrap":  "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。",
                  "relatedJournal":  [
                                         "q04",
                                         "q25"
                                     ],
                  "relatedCalc":  [
                                      "c039"
                                  ]
              },
    "fc102":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-01",
                  "readingPageTitle":  "有形固定資産取得",
                  "whyMemorize":  "有形固定資産取得の土台ルール（取得原価＝購入代価＋必要付随費用）を迷わず判断するため。",
                  "examTrap":  "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。",
                  "relatedJournal":  [
                                         "q04",
                                         "q25"
                                     ],
                  "relatedCalc":  [
                                      "c039"
                                  ]
              },
    "fc103":  {
                  "importance":  "S",
                  "readingPageId":  "read-K07-02",
                  "readingPageTitle":  "有形固定資産売却",
                  "whyMemorize":  "有形固定資産売却の土台ルール（帳簿価額＝取得原価－売却日までの累計額）を迷わず判断するため。",
                  "examTrap":  "売却額と購入額を直接比較しない。",
                  "relatedJournal":  [
                                         "q44",
                                         "q159"
                                     ],
                  "relatedCalc":  [
                                      "c07"
                                  ]
              },
    "fc104":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-02",
                  "readingPageTitle":  "有形固定資産売却",
                  "whyMemorize":  "有形固定資産売却の土台ルール（帳簿価額＝取得原価－売却日までの累計額）を迷わず判断するため。",
                  "examTrap":  "売却額と購入額を直接比較しない。",
                  "relatedJournal":  [
                                         "q44",
                                         "q159"
                                     ],
                  "relatedCalc":  [
                                      "c07"
                                  ]
              },
    "fc105":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-02",
                  "readingPageTitle":  "有形固定資産売却",
                  "whyMemorize":  "有形固定資産売却の土台ルール（帳簿価額＝取得原価－売却日までの累計額）を迷わず判断するため。",
                  "examTrap":  "売却額と購入額を直接比較しない。",
                  "relatedJournal":  [
                                         "q44",
                                         "q159"
                                     ],
                  "relatedCalc":  [
                                      "c07"
                                  ]
              },
    "fc106":  {
                  "importance":  "S",
                  "readingPageId":  "read-K07-03",
                  "readingPageTitle":  "減価償却（定額法・間接法）",
                  "whyMemorize":  "減価償却（定額法・間接法）の土台ルール（減価償却費＝当期費用）を迷わず判断するため。",
                  "examTrap":  "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。",
                  "relatedJournal":  [
                                         "q28",
                                         "q67"
                                     ],
                  "relatedCalc":  [
                                      "c05"
                                  ]
              },
    "fc107":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-03",
                  "readingPageTitle":  "減価償却（定額法・間接法）",
                  "whyMemorize":  "減価償却（定額法・間接法）の土台ルール（減価償却費＝当期費用）を迷わず判断するため。",
                  "examTrap":  "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。",
                  "relatedJournal":  [
                                         "q28",
                                         "q67"
                                     ],
                  "relatedCalc":  [
                                      "c05"
                                  ]
              },
    "fc108":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-03",
                  "readingPageTitle":  "減価償却（定額法・間接法）",
                  "whyMemorize":  "減価償却（定額法・間接法）の土台ルール（減価償却費＝当期費用）を迷わず判断するため。",
                  "examTrap":  "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。",
                  "relatedJournal":  [
                                         "q28",
                                         "q67"
                                     ],
                  "relatedCalc":  [
                                      "c05"
                                  ]
              },
    "fc109":  {
                  "importance":  "S",
                  "readingPageId":  "read-K07-04",
                  "readingPageTitle":  "固定資産台帳",
                  "whyMemorize":  "固定資産台帳の土台ルール（固定資産台帳＝資産別の取得・償却・売却明細）を迷わず判断するため。",
                  "examTrap":  "期中取得・売却した資産も保有期間に合わせて個別に計算する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c042"
                                  ]
              },
    "fc110":  {
                  "importance":  "A",
                  "readingPageId":  "read-K07-04",
                  "readingPageTitle":  "固定資産台帳",
                  "whyMemorize":  "固定資産台帳の土台ルール（固定資産台帳＝資産別の取得・償却・売却明細）を迷わず判断するため。",
                  "examTrap":  "期中取得・売却した資産も保有期間に合わせて個別に計算する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c042"
                                  ]
              },
    "fc111":  {
                  "importance":  "A",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc112":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc113":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc114":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc115":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc116":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc117":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc118":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc119":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc120":  {
                  "importance":  "B",
                  "readingPageId":  "read-K08-01",
                  "readingPageTitle":  "収益・費用の諸勘定",
                  "whyMemorize":  "収益・費用の諸勘定の土台ルール（受取手数料・受取家賃・受取地代・受取利息＝収益）を迷わず判断するため。",
                  "examTrap":  "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
                  "relatedJournal":  [
                                         "q05",
                                         "q07"
                                     ],
                  "relatedCalc":  [
                                      "c08"
                                  ]
              },
    "fc121":  {
                  "importance":  "A",
                  "readingPageId":  "read-K09-01",
                  "readingPageTitle":  "固定資産税など",
                  "whyMemorize":  "固定資産税などの土台ルール（租税公課＝固定資産税・印紙税など）を迷わず判断するため。",
                  "examTrap":  "税金という名称だけで法人税等・消費税も租税公課にしない。",
                  "relatedJournal":  [
                                         "q68",
                                         "q177"
                                     ],
                  "relatedCalc":  [
                                      "c047"
                                  ]
              },
    "fc122":  {
                  "importance":  "A",
                  "readingPageId":  "read-K09-02",
                  "readingPageTitle":  "法人税・住民税・事業税（簡易）",
                  "whyMemorize":  "法人税・住民税・事業税（簡易）の土台ルール（法人税等＝費用）を迷わず判断するため。",
                  "examTrap":  "納付時の二重計上に注意する。",
                  "relatedJournal":  [
                                         "q51",
                                         "q179"
                                     ],
                  "relatedCalc":  [
                                      "c11"
                                  ]
              },
    "fc123":  {
                  "importance":  "B",
                  "readingPageId":  "read-K09-02",
                  "readingPageTitle":  "法人税・住民税・事業税（簡易）",
                  "whyMemorize":  "法人税・住民税・事業税（簡易）の土台ルール（法人税等＝費用）を迷わず判断するため。",
                  "examTrap":  "納付時の二重計上に注意する。",
                  "relatedJournal":  [
                                         "q51",
                                         "q179"
                                     ],
                  "relatedCalc":  [
                                      "c11"
                                  ]
              },
    "fc124":  {
                  "importance":  "B",
                  "readingPageId":  "read-K09-02",
                  "readingPageTitle":  "法人税・住民税・事業税（簡易）",
                  "whyMemorize":  "法人税・住民税・事業税（簡易）の土台ルール（法人税等＝費用）を迷わず判断するため。",
                  "examTrap":  "納付時の二重計上に注意する。",
                  "relatedJournal":  [
                                         "q51",
                                         "q179"
                                     ],
                  "relatedCalc":  [
                                      "c11"
                                  ]
              },
    "fc125":  {
                  "importance":  "A",
                  "readingPageId":  "read-K09-03",
                  "readingPageTitle":  "消費税（税抜方式）",
                  "whyMemorize":  "消費税（税抜方式）の土台ルール（仮受消費税＝負債）を迷わず判断するため。",
                  "examTrap":  "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
                  "relatedJournal":  [
                                         "q48",
                                         "q49"
                                     ],
                  "relatedCalc":  [
                                      "c09"
                                  ]
              },
    "fc126":  {
                  "importance":  "B",
                  "readingPageId":  "read-K09-03",
                  "readingPageTitle":  "消費税（税抜方式）",
                  "whyMemorize":  "消費税（税抜方式）の土台ルール（仮受消費税＝負債）を迷わず判断するため。",
                  "examTrap":  "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
                  "relatedJournal":  [
                                         "q48",
                                         "q49"
                                     ],
                  "relatedCalc":  [
                                      "c09"
                                  ]
              },
    "fc127":  {
                  "importance":  "B",
                  "readingPageId":  "read-K09-03",
                  "readingPageTitle":  "消費税（税抜方式）",
                  "whyMemorize":  "消費税（税抜方式）の土台ルール（仮受消費税＝負債）を迷わず判断するため。",
                  "examTrap":  "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
                  "relatedJournal":  [
                                         "q48",
                                         "q49"
                                     ],
                  "relatedCalc":  [
                                      "c09"
                                  ]
              },
    "fc128":  {
                  "importance":  "B",
                  "readingPageId":  "read-K09-03",
                  "readingPageTitle":  "消費税（税抜方式）",
                  "whyMemorize":  "消費税（税抜方式）の土台ルール（仮受消費税＝負債）を迷わず判断するため。",
                  "examTrap":  "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
                  "relatedJournal":  [
                                         "q48",
                                         "q49"
                                     ],
                  "relatedCalc":  [
                                      "c09"
                                  ]
              },
    "fc129":  {
                  "importance":  "A",
                  "readingPageId":  "read-K10-01",
                  "readingPageTitle":  "資本金（設立）",
                  "whyMemorize":  "資本金（設立）の土台ルール（株主＝会社への出資者）を迷わず判断するため。",
                  "examTrap":  "資本金は収益ではない。",
                  "relatedJournal":  [
                                         "q10",
                                         "q27"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc130":  {
                  "importance":  "A",
                  "readingPageId":  "read-K10-02",
                  "readingPageTitle":  "資本金（増資）",
                  "whyMemorize":  "資本金（増資）の土台ルール（増資＝資本金の増加）を迷わず判断するため。",
                  "examTrap":  "売掛金回収や借入金受領と異なる。",
                  "relatedJournal":  [
                                         "q191",
                                         "q192"
                                     ],
                  "relatedCalc":  [
                                      "c050"
                                  ]
              },
    "fc131":  {
                  "importance":  "B",
                  "readingPageId":  "read-K10-02",
                  "readingPageTitle":  "資本金（増資）",
                  "whyMemorize":  "資本金（増資）の土台ルール（増資＝資本金の増加）を迷わず判断するため。",
                  "examTrap":  "売掛金回収や借入金受領と異なる。",
                  "relatedJournal":  [
                                         "q191",
                                         "q192"
                                     ],
                  "relatedCalc":  [
                                      "c050"
                                  ]
              },
    "fc132":  {
                  "importance":  "A",
                  "readingPageId":  "read-K10-03",
                  "readingPageTitle":  "利益準備金",
                  "whyMemorize":  "利益準備金の土台ルール（利益準備金＝純資産内の利益剰余金）を迷わず判断するため。",
                  "examTrap":  "積立は純資産内部の移動で現金を減らさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc133":  {
                  "importance":  "B",
                  "readingPageId":  "read-K10-03",
                  "readingPageTitle":  "利益準備金",
                  "whyMemorize":  "利益準備金の土台ルール（利益準備金＝純資産内の利益剰余金）を迷わず判断するため。",
                  "examTrap":  "積立は純資産内部の移動で現金を減らさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc134":  {
                  "importance":  "A",
                  "readingPageId":  "read-K10-04",
                  "readingPageTitle":  "その他利益剰余金（繰越利益剰余金）",
                  "whyMemorize":  "その他利益剰余金（繰越利益剰余金）の土台ルール（繰越利益剰余金＝利益等の蓄積）を迷わず判断するため。",
                  "examTrap":  "繰越利益剰余金を当期利益そのものとみなさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [
                                      "c052"
                                  ]
              },
    "fc135":  {
                  "importance":  "B",
                  "readingPageId":  "read-K10-04",
                  "readingPageTitle":  "その他利益剰余金（繰越利益剰余金）",
                  "whyMemorize":  "その他利益剰余金（繰越利益剰余金）の土台ルール（繰越利益剰余金＝利益等の蓄積）を迷わず判断するため。",
                  "examTrap":  "繰越利益剰余金を当期利益そのものとみなさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [
                                      "c052"
                                  ]
              },
    "fc136":  {
                  "importance":  "A",
                  "readingPageId":  "read-K10-05",
                  "readingPageTitle":  "剰余金配当（簡易）",
                  "whyMemorize":  "剰余金配当（簡易）の土台ルール（未払配当金＝負債）を迷わず判断するため。",
                  "examTrap":  "決議と支払を区別し、支払時に剰余金を再度減らさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [
                                      "c051"
                                  ]
              },
    "fc137":  {
                  "importance":  "B",
                  "readingPageId":  "read-K10-05",
                  "readingPageTitle":  "剰余金配当（簡易）",
                  "whyMemorize":  "剰余金配当（簡易）の土台ルール（未払配当金＝負債）を迷わず判断するため。",
                  "examTrap":  "決議と支払を区別し、支払時に剰余金を再度減らさない。",
                  "relatedJournal":  [
                                         "q52",
                                         "q193"
                                     ],
                  "relatedCalc":  [
                                      "c051"
                                  ]
              },
    "fc138":  {
                  "importance":  "S",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc139":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc140":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc141":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc142":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc143":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc144":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01",
                  "readingPageTitle":  "商品有高帳（先入先出法・移動平均法）",
                  "whyMemorize":  "商品有高帳（先入先出法・移動平均法）の土台ルール（受入・払出・残高）を迷わず判断するため。",
                  "examTrap":  "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
                  "relatedJournal":  [
                                         "q201",
                                         "q202"
                                     ],
                  "relatedCalc":  [
                                      "c12"
                                  ]
              },
    "fc145":  {
                  "importance":  "S",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc146":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc147":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc148":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc149":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc150":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc151":  {
                  "importance":  "A",
                  "readingPageId":  "read-K12-01",
                  "readingPageTitle":  "貸倒引当金（実績法）",
                  "whyMemorize":  "貸倒引当金（実績法）の土台ルール（貸倒損失＝実際の回収不能による費用）を迷わず判断するため。",
                  "examTrap":  "必要額と差額を混同しない。貸倒引当金は負債ではない。",
                  "relatedJournal":  [
                                         "q26",
                                         "q29"
                                     ],
                  "relatedCalc":  [
                                      "c16"
                                  ]
              },
    "fc152":  {
                  "importance":  "A",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc153":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc154":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc155":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc156":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc157":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc158":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc159":  {
                  "importance":  "B",
                  "readingPageId":  "read-K13-01",
                  "readingPageTitle":  "試算表作成",
                  "whyMemorize":  "試算表作成の土台ルール（合計試算表＝借方・貸方の各合計）を迷わず判断するため。",
                  "examTrap":  "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c17"
                                  ]
              },
    "fc160":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc161":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc162":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc163":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc164":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc165":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc166":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc167":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc168":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc169":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc170":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc171":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc172":  {
                  "importance":  "A",
                  "readingPageId":  "read-K11-01-x03",
                  "readingPageTitle":  "棚卸から売上原価・利益へ",
                  "whyMemorize":  "棚卸から売上原価・利益への土台ルール（期首商品＋純仕入－期末商品＝売上原価）を迷わず判断するため。",
                  "examTrap":  "売上原価と当期の仕入高は同じとは限らない。",
                  "relatedJournal":  [
                                         "q199",
                                         "q200"
                                     ],
                  "relatedCalc":  [
                                      "c055"
                                  ]
              },
    "fc173":  {
                  "importance":  "A",
                  "readingPageId":  "read-K15-01",
                  "readingPageTitle":  "8桁精算表",
                  "whyMemorize":  "8桁精算表の土台ルール（8桁精算表＝4組の借貸欄）を迷わず判断するため。",
                  "examTrap":  "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c071"
                                  ]
              },
    "fc174":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-01",
                  "readingPageTitle":  "8桁精算表",
                  "whyMemorize":  "8桁精算表の土台ルール（8桁精算表＝4組の借貸欄）を迷わず判断するため。",
                  "examTrap":  "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c071"
                                  ]
              },
    "fc175":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-01",
                  "readingPageTitle":  "8桁精算表",
                  "whyMemorize":  "8桁精算表の土台ルール（8桁精算表＝4組の借貸欄）を迷わず判断するため。",
                  "examTrap":  "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c071"
                                  ]
              },
    "fc176":  {
                  "importance":  "A",
                  "readingPageId":  "read-K15-02",
                  "readingPageTitle":  "決算整理後残高試算表",
                  "whyMemorize":  "決算整理後残高試算表の土台ルール（整理前残高）を迷わず判断するため。",
                  "examTrap":  "決算整理前の数値をそのまま決算書に転記しない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c072"
                                  ]
              },
    "fc177":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-02",
                  "readingPageTitle":  "決算整理後残高試算表",
                  "whyMemorize":  "決算整理後残高試算表の土台ルール（整理前残高）を迷わず判断するため。",
                  "examTrap":  "決算整理前の数値をそのまま決算書に転記しない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c072"
                                  ]
              },
    "fc178":  {
                  "importance":  "A",
                  "readingPageId":  "read-K15-03",
                  "readingPageTitle":  "貸借対照表・損益計算書（勘定式）",
                  "whyMemorize":  "貸借対照表・損益計算書（勘定式）の土台ルール（売上総利益＝純売上－売上原価）を迷わず判断するため。",
                  "examTrap":  "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c19"
                                  ]
              },
    "fc179":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-03",
                  "readingPageTitle":  "貸借対照表・損益計算書（勘定式）",
                  "whyMemorize":  "貸借対照表・損益計算書（勘定式）の土台ルール（売上総利益＝純売上－売上原価）を迷わず判断するため。",
                  "examTrap":  "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c19"
                                  ]
              },
    "fc180":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-03",
                  "readingPageTitle":  "貸借対照表・損益計算書（勘定式）",
                  "whyMemorize":  "貸借対照表・損益計算書（勘定式）の土台ルール（売上総利益＝純売上－売上原価）を迷わず判断するため。",
                  "examTrap":  "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c19"
                                  ]
              },
    "fc181":  {
                  "importance":  "B",
                  "readingPageId":  "read-K15-03",
                  "readingPageTitle":  "貸借対照表・損益計算書（勘定式）",
                  "whyMemorize":  "貸借対照表・損益計算書（勘定式）の土台ルール（売上総利益＝純売上－売上原価）を迷わず判断するため。",
                  "examTrap":  "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c19"
                                  ]
              },
    "fc182":  {
                  "importance":  "B",
                  "readingPageId":  "read-K16-01",
                  "readingPageTitle":  "収益・費用の損益への振替",
                  "whyMemorize":  "収益・費用の損益への振替の土台ルール（損益勘定＝収益費用の集計）を迷わず判断するため。",
                  "examTrap":  "費用を収益と逆の方向で振り替える。",
                  "relatedJournal":  [
                                         "q70",
                                         "q233"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc183":  {
                  "importance":  "C",
                  "readingPageId":  "read-K16-01",
                  "readingPageTitle":  "収益・費用の損益への振替",
                  "whyMemorize":  "収益・費用の損益への振替の土台ルール（損益勘定＝収益費用の集計）を迷わず判断するため。",
                  "examTrap":  "費用を収益と逆の方向で振り替える。",
                  "relatedJournal":  [
                                         "q70",
                                         "q233"
                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc184":  {
                  "importance":  "B",
                  "readingPageId":  "read-K16-02",
                  "readingPageTitle":  "純損益の繰越利益剰余金への振替",
                  "whyMemorize":  "純損益の繰越利益剰余金への振替の土台ルール（純利益振替＝損益／繰越利益剰余金）を迷わず判断するため。",
                  "examTrap":  "純損失は純資産を減らす方向に記帳する。",
                  "relatedJournal":  [
                                         "q62",
                                         "q238"
                                     ],
                  "relatedCalc":  [
                                      "c075"
                                  ]
              },
    "fc185":  {
                  "importance":  "C",
                  "readingPageId":  "read-K16-02",
                  "readingPageTitle":  "純損益の繰越利益剰余金への振替",
                  "whyMemorize":  "純損益の繰越利益剰余金への振替の土台ルール（純利益振替＝損益／繰越利益剰余金）を迷わず判断するため。",
                  "examTrap":  "純損失は純資産を減らす方向に記帳する。",
                  "relatedJournal":  [
                                         "q62",
                                         "q238"
                                     ],
                  "relatedCalc":  [
                                      "c075"
                                  ]
              },
    "fc186":  {
                  "importance":  "B",
                  "readingPageId":  "read-K16-03",
                  "readingPageTitle":  "主要簿締切（英米式）",
                  "whyMemorize":  "主要簿締切（英米式）の土台ルール（次期繰越＝当期末の残高を小さい側に記入）を迷わず判断するため。",
                  "examTrap":  "収益・費用は次期に残高を繰り越さない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [
                                      "c076"
                                  ]
              },
    "fc187":  {
                  "importance":  "B",
                  "readingPageId":  "read-K16-04",
                  "readingPageTitle":  "補助簿締切",
                  "whyMemorize":  "補助簿締切の土台ルール（補助簿の締切）を迷わず判断するため。",
                  "examTrap":  "元帳だけ繰り越して取引先別や在庫の明細を失わない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              },
    "fc188":  {
                  "importance":  "C",
                  "readingPageId":  "read-K16-04",
                  "readingPageTitle":  "補助簿締切",
                  "whyMemorize":  "補助簿締切の土台ルール（補助簿の締切）を迷わず判断するため。",
                  "examTrap":  "元帳だけ繰り越して取引先別や在庫の明細を失わない。",
                  "relatedJournal":  [

                                     ],
                  "relatedCalc":  [

                                  ]
              }
};

  var cards = app.flashcards || [];
  for (var i = 0; i < cards.length; i++) {
    var m = META[cards[i].id];
    if (m) {
      cards[i].importance = m.importance;
      cards[i].readingPageId = m.readingPageId;
      cards[i].readingPageTitle = m.readingPageTitle;
      cards[i].whyMemorize = m.whyMemorize;
      cards[i].examTrap = m.examTrap;
      cards[i].relatedJournal = m.relatedJournal;
      cards[i].relatedCalc = m.relatedCalc;
    }
  }

  app.cardMetaV06 = META;
})(window);
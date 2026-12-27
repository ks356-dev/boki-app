/**
 * Stage 2 基礎講義データ（Dot制作 16単元：lec-K01〜lec-K16）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  var list = [
  {
    "id": "lec-K01",
    "blockId": "K01",
    "title": "K01 簿記の基本・借貸",
    "syllabusIds": [
      "第一1ア",
      "第一1イ",
      "第一1ウ",
      "第一2ア",
      "第一2イ",
      "第一3ア",
      "第一3イ",
      "第一3ウ",
      "第一3エ"
    ],
    "goal": "用語を自分の言葉で説明し、単純取引を理由付きで5問連続正解。",
    "summary": "5分類と8要素を混同しない。取引文→勘定→分類→増減→借貸。",
    "sections": [
      {
        "id": "lec-K01-01",
        "syllabusId": "第一1ア",
        "title": "資産・負債・資本",
        "body": "会社が持つ財産・権利が資産、外部へ支払う義務が負債、差額が純資産です。資産が増えても借入れであれば純資産は増えません。貸借対照表は資産＝負債＋純資産でバランスします。",
        "workedExample": "現金30,000円、備品90,000円、借入金50,000円なら資産120,000円、負債50,000円、純資産70,000円。",
        "commonMistake": "「借入金で現金が増えた」だけで利益が増えるわけではない。",
        "practiceGoal": "分類選択・B/S穴埋め",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一1ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-02",
        "syllabusId": "第一1イ",
        "title": "収益・費用",
        "body": "収益は当期の営業活動等で得た価値、費用はそれを得るために消費した価値です。費用より収益が大きければ利益、逆なら損失。掛け取引や前払いがあるので現金の入出金額をそのまま利益とみなしません。",
        "workedExample": "収益60,000円、費用45,000円なら純利益15,000円。代金未回収の売上も販売時の収益に含める。",
        "commonMistake": "現金受領と収益発生は別。借入収入を売上にしない。",
        "practiceGoal": "利益・損失計算、収益費用分類",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一1イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-03",
        "syllabusId": "第一1ウ",
        "title": "B/SとP/Lの関係",
        "body": "B/Sは決算日の財産状態、P/Lは会計期間中の成績を表します。決算振替後、純損益は純資産の変動としてB/Sへつながります。出資や配当はこの他に純資産を変動させます。",
        "workedExample": "期首純資産200,000円、当期純利益30,000円、配当なし・出資なしなら期末純資産230,000円。",
        "commonMistake": "利益だけで期末純資産が決まるとは限らない。",
        "practiceGoal": "B/S・P/L科目選択と金額",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一1ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-04",
        "syllabusId": "第一2ア",
        "title": "簿記上の取引の意味・種類",
        "body": "仕訳する対象は会社の財産・権利・義務・純資産・収益・費用等に変動をもたらす簿記上の取引です。単に注文・約束された段階では一般に記帳をしませんが商品引渡しや前金の支払が実行されたときは記帳します。",
        "workedExample": "注文のみは仕訳なし。注文時に手付金3,000円を現金で渡したら借方前払金3,000／貸方現金3,000。",
        "commonMistake": "日常語の「取引契約」すべてが仕訳になるわけではない。",
        "practiceGoal": "取引か否か判定",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一2ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-05",
        "syllabusId": "第一2イ",
        "title": "取引8要素・結合関係",
        "body": "8要素は資産の増減、負債の増減、資本の増減、収益の発生、費用の発生です。借方側4要素と貸方側4要素を組み合わせて取引を表現します。分類（5つ）と動き（8つ）を別々に覚えると判断しやすくなります。",
        "workedExample": "普通預金に20,000円借入：資産増加（借方）／負債増加（貸方）。現金で水道代を支払う：費用発生（借方）／資産減少（貸方）。",
        "commonMistake": "収益・費用をそれぞれ増減2要素として数えない。",
        "practiceGoal": "8要素組合せ判定",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一2イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-06",
        "syllabusId": "第一3ア",
        "title": "勘定の意味・分類",
        "body": "勘定科目の名前は取引の性格を表し、勘定の記入欄はその科目の増減や残高を集計します。主要な分類は資産・負債・純資産・収益・費用。貸倒引当金など通常の資産とは貸借方向が異なる評価勘定もあります。",
        "workedExample": "現金＝資産、買掛金＝負債、資本金＝純資産、売上＝収益、給料＝費用。貸倒引当金は資産の控除項目。",
        "commonMistake": "科目名に「金」が入るから資産とは限らない。",
        "practiceGoal": "勘定分類とT勘定ミニ演習",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一3ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-07",
        "syllabusId": "第一3イ",
        "title": "勘定記入規則",
        "body": "借方は左、貸方は右です。資産・費用は通常、増加や発生が借方。負債・純資産・収益は通常、増加や発生が貸方です。減少はその逆。まず科目を特定し、次に分類と増減を判断します。",
        "workedExample": "現金9,000円で備品を購入：備品増加→借方9,000、現金減少→貸方9,000。",
        "commonMistake": "借方を現金獲得、貸方を現金流出と固定しない。",
        "practiceGoal": "金額を含む基本仕訳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一3イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-08",
        "syllabusId": "第一3ウ",
        "title": "仕訳の意味",
        "body": "仕訳では取引を借方と貸方の勘定・金額へ分解します。1行ずつの単純仕訳、複数行の複合仕訳があり、取引内容の摘要も記録できます。決め方は取引→勘定→分類→増減→借貸→合計検算の順。",
        "workedExample": "商品1,000円を販売し現金600円受領、残り掛け：借方現金600・売掛金400／貸方売上1,000。",
        "commonMistake": "片方の科目に複数金額があるとき、貸借を同じ行数にする必要はない。",
        "practiceGoal": "簡単な取引→仕訳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一3ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K01-09",
        "syllabusId": "第一3エ",
        "title": "貸借平均の原理",
        "body": "複式簿記は1取引を借方・貸方に同額で記録する原理を持ちます。総勘定元帳、試算表でも金額の一致を確認できます。ただし同額で両側を誤記した場合や完全な記帳漏れはこの検査だけでは発見できません。",
        "workedExample": "誤って現金売上5,000を借方売掛金5,000／貸方売上5,000にしても合計は一致。正しい科目の再確認も必要。",
        "commonMistake": "貸借が合うことと正答であることは別。",
        "practiceGoal": "借貸合計・誤記判定",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一3エ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "資産・負債・資本",
      "収益・費用",
      "B/SとP/Lの関係",
      "簿記上の取引の意味・種類",
      "取引8要素・結合関係",
      "勘定の意味・分類",
      "勘定記入規則",
      "仕訳の意味",
      "貸借平均の原理"
    ],
    "workedExamples": [
      {
        "syllabusId": "第一1ア",
        "text": "現金30,000円、備品90,000円、借入金50,000円なら資産120,000円、負債50,000円、純資産70,000円。"
      },
      {
        "syllabusId": "第一1イ",
        "text": "収益60,000円、費用45,000円なら純利益15,000円。代金未回収の売上も販売時の収益に含める。"
      },
      {
        "syllabusId": "第一1ウ",
        "text": "期首純資産200,000円、当期純利益30,000円、配当なし・出資なしなら期末純資産230,000円。"
      },
      {
        "syllabusId": "第一2ア",
        "text": "注文のみは仕訳なし。注文時に手付金3,000円を現金で渡したら借方前払金3,000／貸方現金3,000。"
      },
      {
        "syllabusId": "第一2イ",
        "text": "普通預金に20,000円借入：資産増加（借方）／負債増加（貸方）。現金で水道代を支払う：費用発生（借方）／資産減少（貸方）。"
      },
      {
        "syllabusId": "第一3ア",
        "text": "現金＝資産、買掛金＝負債、資本金＝純資産、売上＝収益、給料＝費用。貸倒引当金は資産の控除項目。"
      },
      {
        "syllabusId": "第一3イ",
        "text": "現金9,000円で備品を購入：備品増加→借方9,000、現金減少→貸方9,000。"
      },
      {
        "syllabusId": "第一3ウ",
        "text": "商品1,000円を販売し現金600円受領、残り掛け：借方現金600・売掛金400／貸方売上1,000。"
      },
      {
        "syllabusId": "第一3エ",
        "text": "誤って現金売上5,000を借方売掛金5,000／貸方売上5,000にしても合計は一致。正しい科目の再確認も必要。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第一1ア",
        "text": "「借入金で現金が増えた」だけで利益が増えるわけではない。"
      },
      {
        "syllabusId": "第一1イ",
        "text": "現金受領と収益発生は別。借入収入を売上にしない。"
      },
      {
        "syllabusId": "第一1ウ",
        "text": "利益だけで期末純資産が決まるとは限らない。"
      },
      {
        "syllabusId": "第一2ア",
        "text": "日常語の「取引契約」すべてが仕訳になるわけではない。"
      },
      {
        "syllabusId": "第一2イ",
        "text": "収益・費用をそれぞれ増減2要素として数えない。"
      },
      {
        "syllabusId": "第一3ア",
        "text": "科目名に「金」が入るから資産とは限らない。"
      },
      {
        "syllabusId": "第一3イ",
        "text": "借方を現金獲得、貸方を現金流出と固定しない。"
      },
      {
        "syllabusId": "第一3ウ",
        "text": "片方の科目に複数金額があるとき、貸借を同じ行数にする必要はない。"
      },
      {
        "syllabusId": "第一3エ",
        "text": "貸借が合うことと正答であることは別。"
      }
    ],
    "checks": [
      {
        "id": "check-fc033",
        "syllabusId": "第一1ア",
        "prompt": "資産の例を3つ挙げると？",
        "answer": "現金・売掛金・備品。",
        "explanation": "会社が支配し経済的価値をもつ財産や権利。売掛金も将来の受取権なので資産。",
        "relatedCardId": "fc033"
      },
      {
        "id": "check-fc035",
        "syllabusId": "第一1イ",
        "prompt": "売上30,000円、費用12,000円なら利益はいくら？",
        "answer": "18,000円。",
        "explanation": "収益－費用＝利益。現金が実際に増えた額とは限らない。",
        "relatedCardId": "fc035"
      },
      {
        "id": "check-fc037",
        "syllabusId": "第一1ウ",
        "prompt": "出資・配当などがなければ利益はB/Sの何を増やす？",
        "answer": "純資産。",
        "explanation": "当期利益は決算振替によって繰越利益剰余金に反映される。",
        "relatedCardId": "fc037"
      },
      {
        "id": "check-fc038",
        "syllabusId": "第一2ア",
        "prompt": "注文したが、まだ商品も受け取らず支払もしていない。仕訳は？",
        "answer": "一般に仕訳なし。",
        "explanation": "まだ資産・負債・純資産・収益・費用に記録すべき増減がない。",
        "relatedCardId": "fc038"
      },
      {
        "id": "check-fc039",
        "syllabusId": "第一2イ",
        "prompt": "取引の8要素は？",
        "answer": "資産増減、負債増減、資本増減、収益発生、費用発生。",
        "explanation": "8つは取引で起こる変化。5分類とは別の整理方法。",
        "relatedCardId": "fc039"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3エ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K02",
    "blockId": "K02",
    "title": "K02 帳簿・証憑・伝票",
    "syllabusIds": [
      "第一4ア",
      "第一4イ",
      "第一5ア",
      "第一5イ",
      "第一5ウ"
    ],
    "goal": "架空証憑から記帳、転記、日計・補助簿選択が自力でできる。",
    "summary": "証憑の読み方、仕訳帳→元帳、3伝票・補助簿相互関係。",
    "sections": [
      {
        "id": "lec-K02-01",
        "syllabusId": "第一4ア",
        "title": "主要簿（仕訳帳・総勘定元帳）",
        "body": "仕訳帳は仕訳を発生順に記録し、総勘定元帳はその仕訳を勘定別に集約します。転記時、借方の勘定は元帳借方へ、貸方は元帳貸方へ記録します。摘要に相手科目を記入する問題ではどの勘定が相手かに注意します。",
        "workedExample": "現金売上700：現金勘定借方に売上700、売上勘定貸方に現金700と転記。",
        "commonMistake": "元帳の借方と貸方を転記時に逆にしない。",
        "practiceGoal": "T勘定・元帳穴埋め",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一4ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K02-02",
        "syllabusId": "第一4イ",
        "title": "補助簿",
        "body": "補助簿には取引明細を時系列に記録する補助記入帳、特定科目の内訳を取引先や資産別に集める補助元帳があります。仕入帳、売上帳、現金出納帳、受取手形記入帳、売掛金元帳、固定資産台帳などを用途別に使います。",
        "workedExample": "掛け仕入れ：仕入帳に商品内容、買掛金元帳に仕入先への債務、商品有高帳に受入原価と数量を記録。",
        "commonMistake": "1取引を補助簿1冊にしか記録できないとは限らない。",
        "practiceGoal": "取引→補助簿複数選択",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一4イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K02-03",
        "syllabusId": "第一5ア",
        "title": "証憑",
        "body": "証憑は取引の裏付けです。領収書は受領、請求書は請求、納品書は引渡し、振込控は振込を確認します。自社が発行者か受取人か、取引日・名目・金額・税や支払条件の順に読み取ると、借貸判断が安定します。",
        "workedExample": "自社宛の備品納品・後日払請求書12,000円：借方備品12,000／貸方未払金12,000。",
        "commonMistake": "請求書が来たことと現金で支払ったことを混同しない。",
        "practiceGoal": "架空証憑から仕訳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K02-04",
        "syllabusId": "第一5イ",
        "title": "入金・出金・振替伝票",
        "body": "3伝票制では現金入金は入金伝票、現金出金は出金伝票、それ以外は振替伝票です。現金と掛けを含む取引の記録方法は問題指定に従います。入金伝票の相手科目は貸方、出金伝票の相手科目は借方です。",
        "workedExample": "売掛金4,000回収は入金伝票（売掛金4,000）。普通預金から買掛金を決済したときは振替伝票。",
        "commonMistake": "普通預金への入出金は現金の入金・出金伝票と同じではない。",
        "practiceGoal": "伝票の選択・記入",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K02-05",
        "syllabusId": "第一5ウ",
        "title": "伝票の集計管理",
        "body": "各伝票を集計する仕訳日計表を用いれば、同日内の取引を勘定別・貸借別にまとめて元帳へ転記できます。個別伝票の日付や相手科目、金額と集計値を照合して記帳漏れ・二重計上を防ぎます。",
        "workedExample": "現金売上500、回収800、通信費支払200なら日計表の現金は借方1,300、貸方200。差額1,100を直接両側合計欄に入れない。",
        "commonMistake": "日計表は総額を記録する。残高だけで取引明細を消さない。",
        "practiceGoal": "集計表・元帳転記",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第一5ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "主要簿（仕訳帳・総勘定元帳）",
      "補助簿",
      "証憑",
      "入金・出金・振替伝票",
      "伝票の集計管理"
    ],
    "workedExamples": [
      {
        "syllabusId": "第一4ア",
        "text": "現金売上700：現金勘定借方に売上700、売上勘定貸方に現金700と転記。"
      },
      {
        "syllabusId": "第一4イ",
        "text": "掛け仕入れ：仕入帳に商品内容、買掛金元帳に仕入先への債務、商品有高帳に受入原価と数量を記録。"
      },
      {
        "syllabusId": "第一5ア",
        "text": "自社宛の備品納品・後日払請求書12,000円：借方備品12,000／貸方未払金12,000。"
      },
      {
        "syllabusId": "第一5イ",
        "text": "売掛金4,000回収は入金伝票（売掛金4,000）。普通預金から買掛金を決済したときは振替伝票。"
      },
      {
        "syllabusId": "第一5ウ",
        "text": "現金売上500、回収800、通信費支払200なら日計表の現金は借方1,300、貸方200。差額1,100を直接両側合計欄に入れない。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第一4ア",
        "text": "元帳の借方と貸方を転記時に逆にしない。"
      },
      {
        "syllabusId": "第一4イ",
        "text": "1取引を補助簿1冊にしか記録できないとは限らない。"
      },
      {
        "syllabusId": "第一5ア",
        "text": "請求書が来たことと現金で支払ったことを混同しない。"
      },
      {
        "syllabusId": "第一5イ",
        "text": "普通預金への入出金は現金の入金・出金伝票と同じではない。"
      },
      {
        "syllabusId": "第一5ウ",
        "text": "日計表は総額を記録する。残高だけで取引明細を消さない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc046",
        "syllabusId": "第一4ア",
        "prompt": "仕訳帳と総勘定元帳では、取引をどの順でまとめる？",
        "answer": "仕訳帳は日付順、総勘定元帳は勘定科目別。",
        "explanation": "仕訳帳から元帳へ転記して科目別残高を求める。",
        "relatedCardId": "fc046"
      },
      {
        "id": "check-fc048",
        "syllabusId": "第一4イ",
        "prompt": "商品の掛売上では、どの補助簿が関係する？",
        "answer": "売上帳・売掛金元帳・商品有高帳。",
        "explanation": "それぞれ販売明細、得意先別債権、商品在庫数量等を管理する。",
        "relatedCardId": "fc048"
      },
      {
        "id": "check-fc050",
        "syllabusId": "第一5ア",
        "prompt": "納品書と領収書の役割の違いは？",
        "answer": "納品書は引渡しの明細、領収書は代金受領の証拠。",
        "explanation": "発行者・宛先・日付・内容・金額を見て自社の取引として読む。",
        "relatedCardId": "fc050"
      },
      {
        "id": "check-fc052",
        "syllabusId": "第一5イ",
        "prompt": "現金の増加を記録する3伝票制の伝票と記入相手は？",
        "answer": "入金伝票。相手は貸方勘定。",
        "explanation": "現金は借方となるので、入金伝票には相手勘定と金額を記入する。",
        "relatedCardId": "fc052"
      },
      {
        "id": "check-fc054",
        "syllabusId": "第一5ウ",
        "prompt": "仕訳日計表は何をまとめる？",
        "answer": "一定日の伝票を勘定科目別の借方・貸方金額に集計する。",
        "explanation": "作成した集計額を用いて総勘定元帳へ転記する。",
        "relatedCardId": "fc054"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K03",
    "blockId": "K03",
    "title": "K03 現金・預金・小口現金",
    "syllabusIds": [
      "第二1ア",
      "第二1イ",
      "第二1ウ",
      "第二1エ",
      "第二1オ",
      "第二1キ",
      "第二1ク"
    ],
    "goal": "不足・超過と原因判明の両方向、残高算出・補給を正答。",
    "summary": "現金/預金・小切手・過不足・小口の流れを図解。",
    "sections": [
      {
        "id": "lec-K03-01",
        "syllabusId": "第二1ア",
        "title": "現金",
        "body": "現金は硬貨・紙幣と簿記上の通貨代用証券（他人振出小切手など）を含みます。自己振出小切手は通常、当座預金からの支払です。自己振出小切手を受け戻した場合は元の当座預金減少を取り消します。",
        "workedExample": "得意先振出小切手5,000円受領なら借方現金5,000。自己振出小切手で支払えば貸方当座預金5,000。",
        "commonMistake": "小切手は誰が振り出したかを確認する。",
        "practiceGoal": "小切手・現金仕訳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-02",
        "syllabusId": "第二1イ",
        "title": "現金出納帳",
        "body": "現金出納帳は現金の増減を日付順に記入し、取引のつど現在の残高を把握します。前期繰越残高に収入を足し、支出を引くと期末残高が得られます。",
        "workedExample": "繰越4,000、現金売上1,500、交通費500なら4,000＋1,500－500＝5,000円。",
        "commonMistake": "掛売上や普通預金だけの取引は現金出納帳の対象ではない。",
        "practiceGoal": "出納帳複数行",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-03",
        "syllabusId": "第二1ウ",
        "title": "現金過不足",
        "body": "実際有高と帳簿残高が一致しない場合、実際有高に合わせて現金帳簿を修正し差額を現金過不足へ入れます。原因判明時は該当科目、決算で原因不明の残額は雑損・雑益へ振り替えます。",
        "workedExample": "帳簿8,000、実際7,500：借方現金過不足500／貸方現金500。後に交通費300の未記帳が判明：借方旅費交通費300／貸方現金過不足300。決算残額200は雑損へ。",
        "commonMistake": "不足を確認した後、同じ現金を再び減らさない。",
        "practiceGoal": "超過・不足・一部原因・残差",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-04",
        "syllabusId": "第二1エ",
        "title": "当座預金・他の預貯金・複数口座管理",
        "body": "当座・普通・定期などの銀行預金は資産です。口座別の指定があるときは銀行名付き科目等で管理します。当座借越契約で残高以上に支払った場合、負債の当座借越の処理や期末振替を問題の方法に従って行います。",
        "workedExample": "普通預金10,000を当座預金へ移動：借方当座預金10,000／貸方普通預金10,000。借越契約は預金のマイナスを負債として把握するための仕組み。",
        "commonMistake": "普通預金を借入金扱いしない。借越は負債。",
        "practiceGoal": "口座別入出金・借越・返済",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1エ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-05",
        "syllabusId": "第二1オ",
        "title": "当座預金出納帳",
        "body": "当座預金出納帳は当座預金の入出金と残高を記録します。小切手振出、預入、振込などを日付順に追い、複数口座があれば口座別の取引を混同しないようにします。",
        "workedExample": "前残高18,000、入金3,000、自己振出小切手による支払5,000なら残高16,000円。",
        "commonMistake": "銀行勘定調整表はこの3級範囲には含めない。",
        "practiceGoal": "当座預金出納帳穴埋め",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1オ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-06",
        "syllabusId": "第二1キ",
        "title": "小口現金",
        "body": "少額経費を支払う専用の資金です。設定時には小口現金を増やし、係の報告により使用内容を費用へ振り替えます。定額資金前渡法では使用額と同じだけを補給します。報告と補給が同時か後日かで仕訳が変わります。",
        "workedExample": "資金前渡10,000、報告交通費3,000・通信費1,000なら補給4,000。報告のみでは小口現金を4,000減らし、補給で4,000増やす。",
        "commonMistake": "既に報告した費用を補給時にも二重計上しない。",
        "practiceGoal": "補給同時/後日分け",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1キ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K03-07",
        "syllabusId": "第二1ク",
        "title": "小口現金出納帳",
        "body": "小口現金出納帳は担当者の受領額と支出額に加え、支払内容を交通費・通信費・消耗品費など用途別に整理できます。用途別集計額から仕訳を作り、残高を確認します。",
        "workedExample": "受け取った定額8,000円、交通費1,200、通信費800の場合、支払合計2,000、残額6,000円。",
        "commonMistake": "内訳金額の合計と支出合計の一致を検算する。",
        "practiceGoal": "小口現金出納帳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二1ク",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "現金",
      "現金出納帳",
      "現金過不足",
      "当座預金・他の預貯金・複数口座管理",
      "当座預金出納帳",
      "小口現金",
      "小口現金出納帳"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二1ア",
        "text": "得意先振出小切手5,000円受領なら借方現金5,000。自己振出小切手で支払えば貸方当座預金5,000。"
      },
      {
        "syllabusId": "第二1イ",
        "text": "繰越4,000、現金売上1,500、交通費500なら4,000＋1,500－500＝5,000円。"
      },
      {
        "syllabusId": "第二1ウ",
        "text": "帳簿8,000、実際7,500：借方現金過不足500／貸方現金500。後に交通費300の未記帳が判明：借方旅費交通費300／貸方現金過不足300。決算残額200は雑損へ。"
      },
      {
        "syllabusId": "第二1エ",
        "text": "普通預金10,000を当座預金へ移動：借方当座預金10,000／貸方普通預金10,000。借越契約は預金のマイナスを負債として把握するための仕組み。"
      },
      {
        "syllabusId": "第二1オ",
        "text": "前残高18,000、入金3,000、自己振出小切手による支払5,000なら残高16,000円。"
      },
      {
        "syllabusId": "第二1キ",
        "text": "資金前渡10,000、報告交通費3,000・通信費1,000なら補給4,000。報告のみでは小口現金を4,000減らし、補給で4,000増やす。"
      },
      {
        "syllabusId": "第二1ク",
        "text": "受け取った定額8,000円、交通費1,200、通信費800の場合、支払合計2,000、残額6,000円。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二1ア",
        "text": "小切手は誰が振り出したかを確認する。"
      },
      {
        "syllabusId": "第二1イ",
        "text": "掛売上や普通預金だけの取引は現金出納帳の対象ではない。"
      },
      {
        "syllabusId": "第二1ウ",
        "text": "不足を確認した後、同じ現金を再び減らさない。"
      },
      {
        "syllabusId": "第二1エ",
        "text": "普通預金を借入金扱いしない。借越は負債。"
      },
      {
        "syllabusId": "第二1オ",
        "text": "銀行勘定調整表はこの3級範囲には含めない。"
      },
      {
        "syllabusId": "第二1キ",
        "text": "既に報告した費用を補給時にも二重計上しない。"
      },
      {
        "syllabusId": "第二1ク",
        "text": "内訳金額の合計と支出合計の一致を検算する。"
      }
    ],
    "checks": [
      {
        "id": "check-fc056",
        "syllabusId": "第二1ア",
        "prompt": "以前自社が振り出した小切手を得意先から受け戻した場合、どの勘定が増える？",
        "answer": "当座預金。",
        "explanation": "まだ支払われていない自己振出小切手を回収すれば、以前の当座預金減少を取り消す。",
        "relatedCardId": "fc056"
      },
      {
        "id": "check-fc058",
        "syllabusId": "第二1イ",
        "prompt": "現金出納帳の期末残高はどう求める？",
        "answer": "前残高＋入金－出金。",
        "explanation": "帳簿と実際有高の差があれば現金過不足処理を行う。",
        "relatedCardId": "fc058"
      },
      {
        "id": "check-fc059",
        "syllabusId": "第二1ウ",
        "prompt": "帳簿現金10,000円、実際現金10,400円。発見時の仕訳は？",
        "answer": "借方：現金400／貸方：現金過不足400。",
        "explanation": "超過分だけ帳簿残高を実際額へ増やし、差の原因が判明するまで仮記録する。",
        "relatedCardId": "fc059"
      },
      {
        "id": "check-fc061",
        "syllabusId": "第二1エ",
        "prompt": "普通預金口座から当座預金へ1,000円を移した仕訳は？",
        "answer": "借方：当座預金1,000／貸方：普通預金1,000。",
        "explanation": "資産内の移動。複数口座の勘定科目が指定されれば口座別に用いる。",
        "relatedCardId": "fc061"
      },
      {
        "id": "check-fc063",
        "syllabusId": "第二1オ",
        "prompt": "当座預金出納帳で自己振出小切手の支払いはどの欄？",
        "answer": "支出欄。",
        "explanation": "当座預金から支払われる予定なので帳簿残高から減らす。",
        "relatedCardId": "fc063"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1エ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1オ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1キ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ク",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K04",
    "blockId": "K04",
    "title": "K04 商品売買・掛取引",
    "syllabusIds": [
      "第二3ア",
      "第二3イ",
      "第二6ア",
      "第二9ア",
      "第二9エ",
      "第二9カ"
    ],
    "goal": "掛売買・返品・回収支払に加え元帳一致を確認。",
    "summary": "三分法と商品代金、諸掛、カード手数料条件。",
    "sections": [
      {
        "id": "lec-K04-01",
        "syllabusId": "第二3ア",
        "title": "売掛金・買掛金",
        "body": "商品取引の代金を後日決済する掛け取引では、販売時に売掛金（資産）、仕入時に買掛金（負債）を使います。回収・支払時は対応する債権債務が減少します。",
        "workedExample": "掛け販売5,000：借方売掛金5,000／貸方売上5,000。3,000を振込回収：借方普通預金3,000／貸方売掛金3,000。残額2,000円。",
        "commonMistake": "回収は売上の再計上ではない。",
        "practiceGoal": "掛け売買、回収/支払・一部",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K04-02",
        "syllabusId": "第二3イ",
        "title": "売掛金元帳・買掛金元帳",
        "body": "売掛金元帳は得意先別に売掛金の発生・回収・残高、買掛金元帳は仕入先別に買掛金の発生・支払・残高を記録します。各取引先残高の合計は通常、総勘定元帳の対応科目残高に一致します。",
        "workedExample": "得意先Aの掛売3,000・回収1,000、Bの掛売4,000なら売掛金合計6,000円（A2,000＋B4,000）。",
        "commonMistake": "取引先ごとの相殺や集計を誤らない。",
        "practiceGoal": "取引先元帳記入・差額逆算",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二3イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K04-03",
        "syllabusId": "第二6ア",
        "title": "クレジット売掛金",
        "body": "カード販売では顧客でなく信販会社等から受け取る代金なのでクレジット売掛金を使います。手数料を販売時に差し引くか入金時に計上するかは問題指定によります。",
        "workedExample": "税なし、売上30,000、販売時手数料2%なら借方クレジット売掛金29,400・支払手数料600／貸方売上30,000。入金で債権の残高を消す。",
        "commonMistake": "指定が販売時なら入金時に再び手数料を計上しない。",
        "practiceGoal": "カード売上・決済、手数料計算",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二6ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K04-04",
        "syllabusId": "第二9ア",
        "title": "商品売買（三分法）",
        "body": "三分法は商品売買に仕入、売上、繰越商品を使います。通常の仕入・販売時は仕入勘定と売上勘定に記録し、決算時に期首・期末棚卸により売上原価を求めます。仕入付随費用で当社負担のものは取得原価に含めます。",
        "workedExample": "商品本体10,000＋自社負担の引取運賃500を現金購入：借方仕入10,500／貸方現金10,500。",
        "commonMistake": "売上時に三分法の期中仕訳で売上原価を別途計上しない。",
        "practiceGoal": "現金/掛け/複合、手数料・運賃",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K04-05",
        "syllabusId": "第二9エ",
        "title": "仕入返品・売上返品",
        "body": "返品時は返品額に対応する元の取引を取り消します。仕入返品では仕入の減少、売上返品では売上の減少。決済済みか掛けのままか、税抜方式かどうかも確認します。",
        "workedExample": "掛け売上2,000のうち500返品：借方売上500／貸方売掛金500。税が別指定なら税額の取消しも行う。",
        "commonMistake": "返品を新しい費用・収益にせず、元取引を逆にする。",
        "practiceGoal": "返品とその決済",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9エ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K04-06",
        "syllabusId": "第二9カ",
        "title": "仕入帳・売上帳",
        "body": "仕入帳は仕入商品の明細、売上帳は販売商品の明細を日付や相手先とともに記録します。現金・掛けの両方が対象で、返品なども記録して純額を求めます。",
        "workedExample": "仕入帳でA社より6,000、B社より4,000仕入、A社へ800返品なら純仕入9,200円。",
        "commonMistake": "商品有高帳では原価数量、売上帳では売上金額を追うため同じ数値にならないことがある。",
        "practiceGoal": "補助記入帳の記入と総額",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9カ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "売掛金・買掛金",
      "売掛金元帳・買掛金元帳",
      "クレジット売掛金",
      "商品売買（三分法）",
      "仕入返品・売上返品",
      "仕入帳・売上帳"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二3ア",
        "text": "掛け販売5,000：借方売掛金5,000／貸方売上5,000。3,000を振込回収：借方普通預金3,000／貸方売掛金3,000。残額2,000円。"
      },
      {
        "syllabusId": "第二3イ",
        "text": "得意先Aの掛売3,000・回収1,000、Bの掛売4,000なら売掛金合計6,000円（A2,000＋B4,000）。"
      },
      {
        "syllabusId": "第二6ア",
        "text": "税なし、売上30,000、販売時手数料2%なら借方クレジット売掛金29,400・支払手数料600／貸方売上30,000。入金で債権の残高を消す。"
      },
      {
        "syllabusId": "第二9ア",
        "text": "商品本体10,000＋自社負担の引取運賃500を現金購入：借方仕入10,500／貸方現金10,500。"
      },
      {
        "syllabusId": "第二9エ",
        "text": "掛け売上2,000のうち500返品：借方売上500／貸方売掛金500。税が別指定なら税額の取消しも行う。"
      },
      {
        "syllabusId": "第二9カ",
        "text": "仕入帳でA社より6,000、B社より4,000仕入、A社へ800返品なら純仕入9,200円。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二3ア",
        "text": "回収は売上の再計上ではない。"
      },
      {
        "syllabusId": "第二3イ",
        "text": "取引先ごとの相殺や集計を誤らない。"
      },
      {
        "syllabusId": "第二6ア",
        "text": "指定が販売時なら入金時に再び手数料を計上しない。"
      },
      {
        "syllabusId": "第二9ア",
        "text": "売上時に三分法の期中仕訳で売上原価を別途計上しない。"
      },
      {
        "syllabusId": "第二9エ",
        "text": "返品を新しい費用・収益にせず、元取引を逆にする。"
      },
      {
        "syllabusId": "第二9カ",
        "text": "商品有高帳では原価数量、売上帳では売上金額を追うため同じ数値にならないことがある。"
      }
    ],
    "checks": [
      {
        "id": "check-fc068",
        "syllabusId": "第二3ア",
        "prompt": "現金ではなく掛けで商品を売ったときの資産は？",
        "answer": "売掛金。",
        "explanation": "売上代金の受取権。代金を受け取ると売掛金を減らす。",
        "relatedCardId": "fc068"
      },
      {
        "id": "check-fc070",
        "syllabusId": "第二3イ",
        "prompt": "売掛金元帳の得意先別残高合計は、通常どの元帳残高と一致する？",
        "answer": "総勘定元帳の売掛金残高。",
        "explanation": "個別明細の合計を管理科目の残高と照合する。",
        "relatedCardId": "fc070"
      },
      {
        "id": "check-fc072",
        "syllabusId": "第二6ア",
        "prompt": "販売時にクレジット手数料を差し引く方式で、売上10,000円・手数料2%のクレジット売掛金は？",
        "answer": "9,800円。",
        "explanation": "借方：クレジット売掛金9,800、支払手数料200／貸方：売上10,000（税考慮なし）。",
        "relatedCardId": "fc072"
      },
      {
        "id": "check-fc074",
        "syllabusId": "第二9ア",
        "prompt": "当社が仕入時の引取運賃を負担した。どの科目？",
        "answer": "仕入。",
        "explanation": "商品取得に直接必要な費用は取得原価に含める。販売側で負担した発送費とは区別する。",
        "relatedCardId": "fc074"
      },
      {
        "id": "check-fc076",
        "syllabusId": "第二9エ",
        "prompt": "掛け仕入れの返品300円の仕訳は？",
        "answer": "借方：買掛金300／貸方：仕入300。",
        "explanation": "仕入時の仕訳を返品分だけ逆にする。",
        "relatedCardId": "fc076"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二6ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9エ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9カ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K05",
    "blockId": "K05",
    "title": "K05 その他の債権債務",
    "syllabusIds": [
      "第二4ア",
      "第二4イ",
      "第二4ウ",
      "第二4オ",
      "第二4カ",
      "第二4キ",
      "第二4ク"
    ],
    "goal": "元本利息、貸借の両側、保証金・商品券・精算まで解ける。",
    "summary": "前払/前受・未収/未払・立替/預り・仮払/仮受の比較。",
    "sections": [
      {
        "id": "lec-K05-01",
        "syllabusId": "第二4ア",
        "title": "貸付金・借入金",
        "body": "貸付金は貸した元本を回収する権利、借入金は借りた元本を返す義務です。利息は元本と分けて収益・費用に記録します。月割指定では元本×年利率×月数÷12です。",
        "workedExample": "元本80,000円、年利3%、3か月なら利息600円。会社が借り手なら返済時に借入金80,000と支払利息600を借方。",
        "commonMistake": "元本返済と利息支払は別科目。",
        "practiceGoal": "月割・一部返済・貸付/借入",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-02",
        "syllabusId": "第二4イ",
        "title": "未収入金・未払金",
        "body": "未収入金は商品以外の資産売却等の代金が未回収の場合、未払金は商品以外の購入等の代金が未払いの場合に使います。通常の掛け商品売買では売掛金・買掛金です。",
        "workedExample": "備品を10,000円で購入し代金後日払：借方備品10,000／貸方未払金10,000。",
        "commonMistake": "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。",
        "practiceGoal": "掛け以外の代金回収・支払",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-03",
        "syllabusId": "第二4ウ",
        "title": "前払金・前受金",
        "body": "前払金は受取前に渡した代金、前受金は引渡前に受け取った代金を示します。引渡時に売上や仕入を全額認識し、既存の前払・前受の残高を消します。",
        "workedExample": "商品代8,000、前払2,000、残額掛け：借方仕入8,000／貸方前払金2,000・買掛金6,000。",
        "commonMistake": "前払金の支払時にまだ仕入を記録しない。",
        "practiceGoal": "予約→引渡→残額支払",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-04",
        "syllabusId": "第二4オ",
        "title": "立替金・預り金",
        "body": "立替金は他人の負担額を会社が一時的に支払ったことで生じる資産、預り金は他人のために受け取った金額で負債です。精算・納付時に対応する残高を減らします。",
        "workedExample": "従業員の負担する金額1,200円を会社が現金で立替：借方立替金1,200／貸方現金1,200。後日回収すれば逆方向。",
        "commonMistake": "会社負担費用と他人負担分を分ける。",
        "practiceGoal": "立替回収・預り受領/送金",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4オ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-05",
        "syllabusId": "第二4カ",
        "title": "仮払金・仮受金",
        "body": "仮払金は用途・金額の内訳確定前に支払った金額、仮受金は内容不明の受領額です。精算・内容判明時には仮勘定を消去し、実際の科目に振り替え、差額を支払う・受け取る仕訳を行います。",
        "workedExample": "出張前に6,000円仮払、実費6,700円：借方旅費交通費6,700／貸方仮払金6,000・現金700。",
        "commonMistake": "差額だけを費用にせず実際の費用全額を計上する。",
        "practiceGoal": "出張仮払の返金・追加、仮受返還",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4カ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-06",
        "syllabusId": "第二4キ",
        "title": "受取商品券",
        "body": "他社発行の商品券を売上代金として受け取った場合、現金に換える等の権利を受取商品券（資産）に記帳します。発行会社等との精算でその資産を減らします。",
        "workedExample": "商品販売3,000円、商品券2,000と現金1,000受取：借方受取商品券2,000・現金1,000／貸方売上3,000。",
        "commonMistake": "自社商品券と他社発行の商品券は同じ取引ではない。本教材は受取商品券のみ。",
        "practiceGoal": "販売→換金、差額現金",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4キ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K05-07",
        "syllabusId": "第二4ク",
        "title": "差入保証金（簡易）",
        "body": "敷金など、返還を見込む保証金の差入れは資産として記録します。退去時に返還・控除等が決まったときは指定内容に従って仕訳します。本範囲は簡易な処理のみです。",
        "workedExample": "差入保証金20,000円、返還18,000円、原状回復費の控除2,000円：借方普通預金18,000・修繕費2,000／貸方差入保証金20,000（問題条件による）。",
        "commonMistake": "保証金の全額を初回に支払家賃としない。",
        "practiceGoal": "差入→退去時返還・控除（簡易）",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二4ク",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "貸付金・借入金",
      "未収入金・未払金",
      "前払金・前受金",
      "立替金・預り金",
      "仮払金・仮受金",
      "受取商品券",
      "差入保証金（簡易）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二4ア",
        "text": "元本80,000円、年利3%、3か月なら利息600円。会社が借り手なら返済時に借入金80,000と支払利息600を借方。"
      },
      {
        "syllabusId": "第二4イ",
        "text": "備品を10,000円で購入し代金後日払：借方備品10,000／貸方未払金10,000。"
      },
      {
        "syllabusId": "第二4ウ",
        "text": "商品代8,000、前払2,000、残額掛け：借方仕入8,000／貸方前払金2,000・買掛金6,000。"
      },
      {
        "syllabusId": "第二4オ",
        "text": "従業員の負担する金額1,200円を会社が現金で立替：借方立替金1,200／貸方現金1,200。後日回収すれば逆方向。"
      },
      {
        "syllabusId": "第二4カ",
        "text": "出張前に6,000円仮払、実費6,700円：借方旅費交通費6,700／貸方仮払金6,000・現金700。"
      },
      {
        "syllabusId": "第二4キ",
        "text": "商品販売3,000円、商品券2,000と現金1,000受取：借方受取商品券2,000・現金1,000／貸方売上3,000。"
      },
      {
        "syllabusId": "第二4ク",
        "text": "差入保証金20,000円、返還18,000円、原状回復費の控除2,000円：借方普通預金18,000・修繕費2,000／貸方差入保証金20,000（問題条件による）。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二4ア",
        "text": "元本返済と利息支払は別科目。"
      },
      {
        "syllabusId": "第二4イ",
        "text": "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。"
      },
      {
        "syllabusId": "第二4ウ",
        "text": "前払金の支払時にまだ仕入を記録しない。"
      },
      {
        "syllabusId": "第二4オ",
        "text": "会社負担費用と他人負担分を分ける。"
      },
      {
        "syllabusId": "第二4カ",
        "text": "差額だけを費用にせず実際の費用全額を計上する。"
      },
      {
        "syllabusId": "第二4キ",
        "text": "自社商品券と他社発行の商品券は同じ取引ではない。本教材は受取商品券のみ。"
      },
      {
        "syllabusId": "第二4ク",
        "text": "保証金の全額を初回に支払家賃としない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc079",
        "syllabusId": "第二4ア",
        "prompt": "貸付金と借入金の分類は？",
        "answer": "貸付金は資産、借入金は負債。",
        "explanation": "貸す側は返してもらう権利、借りる側は返す義務をもつ。",
        "relatedCardId": "fc079"
      },
      {
        "id": "check-fc081",
        "syllabusId": "第二4イ",
        "prompt": "備品を売って代金を後日受け取る場合の債権は？",
        "answer": "未収入金。",
        "explanation": "商品売買の掛け代金ではないので売掛金を使用しない。",
        "relatedCardId": "fc081"
      },
      {
        "id": "check-fc083",
        "syllabusId": "第二4ウ",
        "prompt": "商品を受け取る前に代金の一部を渡した場合の資産は？",
        "answer": "前払金。",
        "explanation": "手付金等を先に渡したことで商品を受け取る権利をもつ。",
        "relatedCardId": "fc083"
      },
      {
        "id": "check-fc085",
        "syllabusId": "第二4オ",
        "prompt": "従業員が負担すべき金額を会社が立て替えた。何の勘定？",
        "answer": "立替金。",
        "explanation": "会社は従業員に対する回収権を得る。全額を会社費用にしない。",
        "relatedCardId": "fc085"
      },
      {
        "id": "check-fc087",
        "syllabusId": "第二4カ",
        "prompt": "出張前に概算5,000円を渡し費用が未確定なら何で記帳？",
        "answer": "仮払金。",
        "explanation": "精算時に実際の旅費交通費などの科目へ振り替える。",
        "relatedCardId": "fc087"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4オ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4カ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4キ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ク",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K06",
    "blockId": "K06",
    "title": "K06 手形・電子記録",
    "syllabusIds": [
      "第二5ア",
      "第二5エ",
      "第二5オ",
      "第二5カ"
    ],
    "goal": "振出/受入/満期と商品取引、金銭貸借の区別。",
    "summary": "紙手形と電子記録を残す。期間と決済の図。",
    "sections": [
      {
        "id": "lec-K06-01",
        "syllabusId": "第二5ア",
        "title": "手形の振出・受入・取立・支払",
        "body": "約束手形は将来期日に金額を支払う約束です。商品取引の受取側は受取手形（資産）、振出側は支払手形（負債）を記録します。期日には預金等と交換して手形残高を消します。",
        "workedExample": "買掛金6,000を自己振出手形で決済：借方買掛金6,000／貸方支払手形6,000。満期支払：借方支払手形6,000／貸方当座預金6,000。",
        "commonMistake": "手形を振り出す段階では現金・預金での支払いは未実行。",
        "practiceGoal": "受取/支払手形の満期決済",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K06-02",
        "syllabusId": "第二5エ",
        "title": "電子記録債権・債務",
        "body": "電子記録債権・債務は電子記録による決済債権・債務で、発生記録や切替・決済の指示に沿って仕訳します。債権側・債務側で科目を取り違えないようにします。",
        "workedExample": "売掛金7,000から電子記録債権に変更：借方電子記録債権7,000／貸方売掛金7,000。期日入金：借方普通預金7,000／貸方電子記録債権7,000。",
        "commonMistake": "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。",
        "practiceGoal": "債権側の期日入金、債務側決済",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5エ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K06-03",
        "syllabusId": "第二5オ",
        "title": "受取手形記入帳・支払手形記入帳",
        "body": "手形記入帳は個々の手形の発生と決済を管理します。取引先、金額、振出日、満期日などを確認し、受取手形・支払手形の区別を保ちます。期日が到来したものは入金・支払の事実と照合します。",
        "workedExample": "受取手形A30,000が満期決済されたなら、元帳の受取手形を30,000減らすとともに手形記入帳の該当明細を消込管理する。",
        "commonMistake": "手形の満期日と発生日を取り違えない。",
        "practiceGoal": "手形記入帳穴埋め",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5オ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K06-04",
        "syllabusId": "第二5カ",
        "title": "手形貸付金・手形借入金",
        "body": "商品代金の手形と金銭の貸し借りを証する手形を区別します。貸付時に手形を受け取ったら手形貸付金、借入時に手形を振り出したら手形借入金を用います。利息があれば別途計上します。",
        "workedExample": "手形で50,000借入：借方普通預金50,000／貸方手形借入金50,000。期日利息500と返済：借方手形借入金50,000・支払利息500／貸方普通預金50,500。",
        "commonMistake": "金銭貸借の手形を支払手形・受取手形で処理しない。",
        "practiceGoal": "金銭貸付と満期決済＋利息",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
            "syllabusId": "第二5カ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "手形の振出・受入・取立・支払",
      "電子記録債権・債務",
      "受取手形記入帳・支払手形記入帳",
      "手形貸付金・手形借入金"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二5ア",
        "text": "買掛金6,000を自己振出手形で決済：借方買掛金6,000／貸方支払手形6,000。満期支払：借方支払手形6,000／貸方当座預金6,000。"
      },
      {
        "syllabusId": "第二5エ",
        "text": "売掛金7,000から電子記録債権に変更：借方電子記録債権7,000／貸方売掛金7,000。期日入金：借方普通預金7,000／貸方電子記録債権7,000。"
      },
      {
        "syllabusId": "第二5オ",
        "text": "受取手形A30,000が満期決済されたなら、元帳の受取手形を30,000減らすとともに手形記入帳の該当明細を消込管理する。"
      },
      {
        "syllabusId": "第二5カ",
        "text": "手形で50,000借入：借方普通預金50,000／貸方手形借入金50,000。期日利息500と返済：借方手形借入金50,000・支払利息500／貸方普通預金50,500。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二5ア",
        "text": "手形を振り出す段階では現金・預金での支払いは未実行。"
      },
      {
        "syllabusId": "第二5エ",
        "text": "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。"
      },
      {
        "syllabusId": "第二5オ",
        "text": "手形の満期日と発生日を取り違えない。"
      },
      {
        "syllabusId": "第二5カ",
        "text": "金銭貸借の手形を支払手形・受取手形で処理しない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc093",
        "syllabusId": "第二5ア",
        "prompt": "商品を掛けで仕入れず、自社が約束手形を振り出して渡した場合の負債は？",
        "answer": "支払手形。",
        "explanation": "商品代金の支払いを約束する負債。現金で払ったわけではない。",
        "relatedCardId": "fc093"
      },
      {
        "id": "check-fc096",
        "syllabusId": "第二5エ",
        "prompt": "売掛金を電子記録債権に切り替えたときの仕訳は？",
        "answer": "借方：電子記録債権／貸方：売掛金。",
        "explanation": "同じ受取権が法的な決済手段の違いによって別勘定へ移る。",
        "relatedCardId": "fc096"
      },
      {
        "id": "check-fc098",
        "syllabusId": "第二5オ",
        "prompt": "受取手形記入帳・支払手形記入帳は何で管理する？",
        "answer": "手形ごとの取引先・手形番号・金額・満期日など。",
        "explanation": "満期回収や支払予定を個別に追跡する。",
        "relatedCardId": "fc098"
      },
      {
        "id": "check-fc100",
        "syllabusId": "第二5カ",
        "prompt": "現金を借り、借入の証拠として約束手形を振り出した。科目は？",
        "answer": "手形借入金。",
        "explanation": "商品代金の手形と金銭貸借の手形を区別する。",
        "relatedCardId": "fc100"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5エ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5オ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5カ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K07",
    "blockId": "K07",
    "title": "K07 固定資産・償却・売却",
    "syllabusIds": [
      "第二12ア",
      "第二12イ",
      "第二12オ",
      "第二12ク"
    ],
    "goal": "年額・月割、取得・売却、台帳残高を自力で再計算。",
    "summary": "取得原価→償却→帳簿価額→売却。定額・間接法のみ。",
    "sections": [
      {
        "id": "lec-K07-01",
        "syllabusId": "第二12ア",
        "title": "有形固定資産取得",
        "body": "有形固定資産は営業目的で長期間使用する建物・備品・車両などです。取得原価は購入代価と運送・据付等の直接必要な付随費用。価値増加・使用可能期間延長の支出は資産へ加え、維持・原状回復は修繕費等とします。",
        "workedExample": "備品50,000円、送料2,000円、据付1,000円＝取得原価53,000円。原状回復だけの修理6,000円は修繕費。",
        "commonMistake": "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。",
        "practiceGoal": "取得・支払/未払・資本的支出",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K07-02",
        "syllabusId": "第二12イ",
        "title": "有形固定資産売却",
        "body": "固定資産を売ったときは取得原価を帳簿から取り除き、間接法では対応する減価償却累計額も除きます。売却額と売却日時点の帳簿価額との差額が売却損益。期中売却では問題条件に応じ売却日までの当期償却分を計上します。",
        "workedExample": "取得原価100,000、累計60,000、売却代金35,000を後日受取：借方減価償却累計額60,000・未収入金35,000・固定資産売却損5,000／貸方備品100,000。",
        "commonMistake": "売却額と購入額を直接比較しない。",
        "practiceGoal": "期首/期中売却、売却益・損・同額",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K07-03",
        "syllabusId": "第二12オ",
        "title": "減価償却（定額法・間接法）",
        "body": "建物・備品・車両などの価値を利用期間にわたって費用配分する減価償却を学びます。定額法では（取得原価－残存価額）÷耐用年数、間接法では資産本体を減らさず累計額を別勘定で積み上げます。期中取得は指定月数を月割します。土地は通常減価償却しません。",
        "workedExample": "取得原価90,000、残存0、耐用3年、期中取得4か月なら年間30,000、当期10,000。借方減価償却費10,000／貸方減価償却累計額10,000。",
        "commonMistake": "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。",
        "practiceGoal": "残存価額指定・期中取得/売却",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12オ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K07-04",
        "syllabusId": "第二12ク",
        "title": "固定資産台帳",
        "body": "固定資産台帳で取得日、取得原価、耐用年数、償却額、累計額、帳簿価額、売却情報などを資産別に管理します。複数資産の決算整理では各資産の償却計算を個別に行った後に集計し、総勘定元帳の残高と照合します。",
        "workedExample": "備品Aの当期償却12,000円と備品Bの当期償却4,000円なら当期償却費合計16,000円。台帳の残高は取得原価から累計額を引く。",
        "commonMistake": "期中取得・売却した資産も保有期間に合わせて個別に計算する。",
        "practiceGoal": "台帳穴埋め・年別償却・期中売却",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二12ク",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "有形固定資産取得",
      "有形固定資産売却",
      "減価償却（定額法・間接法）",
      "固定資産台帳"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二12ア",
        "text": "備品50,000円、送料2,000円、据付1,000円＝取得原価53,000円。原状回復だけの修理6,000円は修繕費。"
      },
      {
        "syllabusId": "第二12イ",
        "text": "取得原価100,000、累計60,000、売却代金35,000を後日受取：借方減価償却累計額60,000・未収入金35,000・固定資産売却損5,000／貸方備品100,000。"
      },
      {
        "syllabusId": "第二12オ",
        "text": "取得原価90,000、残存0、耐用3年、期中取得4か月なら年間30,000、当期10,000。借方減価償却費10,000／貸方減価償却累計額10,000。"
      },
      {
        "syllabusId": "第二12ク",
        "text": "備品Aの当期償却12,000円と備品Bの当期償却4,000円なら当期償却費合計16,000円。台帳の残高は取得原価から累計額を引く。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二12ア",
        "text": "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。"
      },
      {
        "syllabusId": "第二12イ",
        "text": "売却額と購入額を直接比較しない。"
      },
      {
        "syllabusId": "第二12オ",
        "text": "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。"
      },
      {
        "syllabusId": "第二12ク",
        "text": "期中取得・売却した資産も保有期間に合わせて個別に計算する。"
      }
    ],
    "checks": [
      {
        "id": "check-fc101",
        "syllabusId": "第二12ア",
        "prompt": "固定資産購入時の運送・据付費2,000円はどう処理する？",
        "answer": "取得原価に加える。",
        "explanation": "本体価格に取得・使用開始のための付随費用を加えて備品などの勘定に計上する。",
        "relatedCardId": "fc101"
      },
      {
        "id": "check-fc103",
        "syllabusId": "第二12イ",
        "prompt": "取得原価50,000円、売却日までの累計額30,000円。帳簿価額は？",
        "answer": "20,000円。",
        "explanation": "取得原価－減価償却累計額。売却損益の基準にする。",
        "relatedCardId": "fc103"
      },
      {
        "id": "check-fc106",
        "syllabusId": "第二12オ",
        "prompt": "定額法で取得原価80,000円、残存価額0円、耐用年数4年。年間償却額は？",
        "answer": "20,000円。",
        "explanation": "（取得原価－残存価額）÷耐用年数。",
        "relatedCardId": "fc106"
      },
      {
        "id": "check-fc109",
        "syllabusId": "第二12ク",
        "prompt": "固定資産台帳には何を記録する？",
        "answer": "資産ごとの取得日・取得原価・耐用年数・減価償却・帳簿価額等。",
        "explanation": "備品の全体残高だけでは個々の計算・売却情報を管理できないため。",
        "relatedCardId": "fc109"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K08",
    "blockId": "K08",
    "title": "K08 収益・費用・給与",
    "syllabusIds": [
      "第二20"
    ],
    "goal": "諸経費の科目判断・給与支払と納付を自力処理。",
    "summary": "収益/費用と預り・立替、税や社会保険の会社負担。",
    "sections": [
      {
        "id": "lec-K08-01",
        "syllabusId": "第二20",
        "title": "収益・費用の諸勘定",
        "body": "収益科目には受取手数料・受取家賃・受取地代・受取利息・償却債権取立益など、費用科目には給料・法定福利費・広告宣伝費・旅費交通費・通信費・消耗品費・水道光熱費・支払家賃・支払地代・支払利息・雑費・貸倒損失などがあります。給料支給では総支給額を費用とし、本人負担の天引き分を所得税預り金等、会社負担の社会保険料を法定福利費に切り分けます。",
        "workedExample": "総支給120,000円、所得税5,000円と本人保険料8,000円を天引き、普通預金で支給：借方給料120,000／貸方所得税預り金5,000・社会保険料預り金8,000・普通預金107,000。会社負担保険料は別途法定福利費。",
        "commonMistake": "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。",
        "practiceGoal": "多様な日常経費・給与支払/納付・収益計上",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二20",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "収益・費用の諸勘定"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二20",
        "text": "総支給120,000円、所得税5,000円と本人保険料8,000円を天引き、普通預金で支給：借方給料120,000／貸方所得税預り金5,000・社会保険料預り金8,000・普通預金107,000。会社負担保険料は別途法定福利費。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二20",
        "text": "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。"
      }
    ],
    "checks": [
      {
        "id": "check-fc111",
        "syllabusId": "第二20",
        "prompt": "土地を貸して対価を得たときの収益勘定は？",
        "answer": "受取地代。",
        "explanation": "建物を貸す場合の受取家賃、金銭貸付の受取利息と区別する。",
        "relatedCardId": "fc111"
      },
      {
        "id": "check-fc112",
        "syllabusId": "第二20",
        "prompt": "店舗を借りて支払った対価は何の科目？",
        "answer": "支払家賃（指定に従う）。",
        "explanation": "土地の使用料は支払地代。返還される敷金・保証金とは別。",
        "relatedCardId": "fc112"
      },
      {
        "id": "check-fc113",
        "syllabusId": "第二20",
        "prompt": "銀行へ借入利息を支払った仕訳の借方は？",
        "answer": "支払利息。",
        "explanation": "借入金の返済額と借入利息を区別する。",
        "relatedCardId": "fc113"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K09",
    "blockId": "K09",
    "title": "K09 税金",
    "syllabusIds": [
      "第二21ア",
      "第二21イ",
      "第二21ウ"
    ],
    "goal": "税込から税抜へ、税額・仮払/仮受・未払を決算まで処理。",
    "summary": "3つの税の違いと税抜方式。",
    "sections": [
      {
        "id": "lec-K09-01",
        "syllabusId": "第二21ア",
        "title": "固定資産税など",
        "body": "固定資産税などの事業上の税金は租税公課で処理します。法人税等は別科目で、消費税は税抜方式なら仮払・仮受に分けます。郵便切手・収入印紙など未使用部分がある場合は決算整理も確認します。",
        "workedExample": "固定資産税8,000円を現金納付：借方租税公課8,000／貸方現金8,000。",
        "commonMistake": "税金という名称だけで法人税等・消費税も租税公課にしない。",
        "practiceGoal": "印紙税・固定資産税・経費支払",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K09-02",
        "syllabusId": "第二21イ",
        "title": "法人税・住民税・事業税（簡易）",
        "body": "法人税・住民税・事業税は法人税等として当期費用に記録します。中間納付で仮払法人税等を計上し、決算で確定額を費用にして中間分を取り崩し、差額を未払法人税等などに記録します。税務の専門計算ではなく簡易処理が範囲です。",
        "workedExample": "確定法人税等70,000円、中間納付30,000円：借方法人税等70,000／貸方仮払法人税等30,000・未払法人税等40,000。翌期納付時は未払を消す。",
        "commonMistake": "納付時の二重計上に注意する。",
        "practiceGoal": "中間納付/期末確定/翌期支払（簡易）",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K09-03",
        "syllabusId": "第二21ウ",
        "title": "消費税（税抜方式）",
        "body": "税抜方式では仕入・売上等の税抜本体金額と消費税を別々に記録します。支払った税は仮払消費税、預かった税は仮受消費税、決算で差し引きます。税込金額から税抜本体価額を出す際は税率を確認し1＋税率で割ります。",
        "workedExample": "税込仕入33,000円、税率10%：借方仕入30,000・仮払消費税3,000／貸方現金33,000。仮受6,000・仮払3,000なら決算で未払消費税3,000。",
        "commonMistake": "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。",
        "practiceGoal": "仕入/売上/返品/経費・精算・納付",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第二21ウ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "固定資産税など",
      "法人税・住民税・事業税（簡易）",
      "消費税（税抜方式）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二21ア",
        "text": "固定資産税8,000円を現金納付：借方租税公課8,000／貸方現金8,000。"
      },
      {
        "syllabusId": "第二21イ",
        "text": "確定法人税等70,000円、中間納付30,000円：借方法人税等70,000／貸方仮払法人税等30,000・未払法人税等40,000。翌期納付時は未払を消す。"
      },
      {
        "syllabusId": "第二21ウ",
        "text": "税込仕入33,000円、税率10%：借方仕入30,000・仮払消費税3,000／貸方現金33,000。仮受6,000・仮払3,000なら決算で未払消費税3,000。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二21ア",
        "text": "税金という名称だけで法人税等・消費税も租税公課にしない。"
      },
      {
        "syllabusId": "第二21イ",
        "text": "納付時の二重計上に注意する。"
      },
      {
        "syllabusId": "第二21ウ",
        "text": "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。"
      }
    ],
    "checks": [
      {
        "id": "check-fc121",
        "syllabusId": "第二21ア",
        "prompt": "固定資産税は通常どの費用科目に処理する？",
        "answer": "租税公課。",
        "explanation": "建物等の取得原価へ加えるのではなく通常の税金費用として記録する。",
        "relatedCardId": "fc121"
      },
      {
        "id": "check-fc122",
        "syllabusId": "第二21イ",
        "prompt": "法人税等を中間納付したときの借方は？",
        "answer": "仮払法人税等。",
        "explanation": "決算時の確定額と相殺する前払いで、すぐ全額を法人税等の費用にしない。",
        "relatedCardId": "fc122"
      },
      {
        "id": "check-fc125",
        "syllabusId": "第二21ウ",
        "prompt": "税抜仕入8,000円・消費税800円を現金で払った。借方は？",
        "answer": "仕入8,000、仮払消費税800。",
        "explanation": "税抜方式では本体と税を別勘定にする。",
        "relatedCardId": "fc125"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ウ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K10",
    "blockId": "K10",
    "title": "K10 株式会社会計",
    "syllabusIds": [
      "第四1ア",
      "第四1イ",
      "第四3ア",
      "第四3イ",
      "第四4ア"
    ],
    "goal": "株式会社の設立/増資、配当決議→支払と残高算出。",
    "summary": "設立/増資・利益剰余金の増減・配当と準備金。",
    "sections": [
      {
        "id": "lec-K10-01",
        "syllabusId": "第四1ア",
        "title": "資本金（設立）",
        "body": "株式会社設立時、設立に際する株主からの払込金を資本金として記帳します。本級の例では全額を資本金とする指示に従います。個人開業と株式会社の設立を混同せず、売上や借入れとして扱いません。",
        "workedExample": "株式を発行し全額500,000円を普通預金に払い込み：借方普通預金500,000／貸方資本金500,000。",
        "commonMistake": "資本金は収益ではない。",
        "practiceGoal": "会社設立、現金/預金払込",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第四1ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K10-02",
        "syllabusId": "第四1イ",
        "title": "資本金（増資）",
        "body": "増資は設立後に株式発行等で会社の出資額を増やすことです。全額資本金とする問題なら現金・預金等の資産増加と資本金増加を対にします。",
        "workedExample": "新株発行により150,000円の払込金を受領、全額資本金：借方当座預金150,000／貸方資本金150,000。",
        "commonMistake": "売掛金回収や借入金受領と異なる。",
        "practiceGoal": "増資の仕訳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第四1イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K10-03",
        "syllabusId": "第四3ア",
        "title": "利益準備金",
        "body": "利益準備金は利益剰余金の内訳で純資産に分類します。配当決議時に指定された積立額を繰越利益剰余金から振り替えます。3級では指定数値の簡易処理を優先し、法的限度額の複雑な計算を広げません。",
        "workedExample": "指定積立3,000円：借方繰越利益剰余金3,000／貸方利益準備金3,000。",
        "commonMistake": "積立は純資産内部の移動で現金を減らさない。",
        "practiceGoal": "配当と積立を分け計算",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K10-04",
        "syllabusId": "第四3イ",
        "title": "その他利益剰余金（繰越利益剰余金）",
        "body": "繰越利益剰余金には会社の過去の利益等が蓄積されます。決算時の当期純利益で増加、純損失や配当決議・利益準備金積立への振替などで減少します。",
        "workedExample": "期首貸方60,000、純利益10,000、配当8,000、準備金積立1,000の場合、期末貸方61,000円。",
        "commonMistake": "繰越利益剰余金を当期利益そのものとみなさない。",
        "practiceGoal": "残高逆算・T勘定",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四3イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K10-05",
        "syllabusId": "第四4ア",
        "title": "剰余金配当（簡易）",
        "body": "配当を決議すると株主への支払義務である未払配当金を計上し、同時に繰越利益剰余金を減額します。利益準備金積立指定があればそれも同時に振り替え、実際支払い時に未払配当金を消します。",
        "workedExample": "配当9,000、準備金900を決議：借方繰越利益剰余金9,900／貸方未払配当金9,000・利益準備金900。後日支払いでは借方未払配当金9,000／貸方普通預金9,000。",
        "commonMistake": "決議と支払を区別し、支払時に剰余金を再度減らさない。",
        "practiceGoal": "決議→支払、残額計算",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
            "syllabusId": "第四4ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "資本金（設立）",
      "資本金（増資）",
      "利益準備金",
      "その他利益剰余金（繰越利益剰余金）",
      "剰余金配当（簡易）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第四1ア",
        "text": "株式を発行し全額500,000円を普通預金に払い込み：借方普通預金500,000／貸方資本金500,000。"
      },
      {
        "syllabusId": "第四1イ",
        "text": "新株発行により150,000円の払込金を受領、全額資本金：借方当座預金150,000／貸方資本金150,000。"
      },
      {
        "syllabusId": "第四3ア",
        "text": "指定積立3,000円：借方繰越利益剰余金3,000／貸方利益準備金3,000。"
      },
      {
        "syllabusId": "第四3イ",
        "text": "期首貸方60,000、純利益10,000、配当8,000、準備金積立1,000の場合、期末貸方61,000円。"
      },
      {
        "syllabusId": "第四4ア",
        "text": "配当9,000、準備金900を決議：借方繰越利益剰余金9,900／貸方未払配当金9,000・利益準備金900。後日支払いでは借方未払配当金9,000／貸方普通預金9,000。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第四1ア",
        "text": "資本金は収益ではない。"
      },
      {
        "syllabusId": "第四1イ",
        "text": "売掛金回収や借入金受領と異なる。"
      },
      {
        "syllabusId": "第四3ア",
        "text": "積立は純資産内部の移動で現金を減らさない。"
      },
      {
        "syllabusId": "第四3イ",
        "text": "繰越利益剰余金を当期利益そのものとみなさない。"
      },
      {
        "syllabusId": "第四4ア",
        "text": "決議と支払を区別し、支払時に剰余金を再度減らさない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc129",
        "syllabusId": "第四1ア",
        "prompt": "株式会社を設立し株主から払込金を普通預金で受領したときの基本仕訳は？",
        "answer": "借方：普通預金／貸方：資本金。",
        "explanation": "全額を資本金とする指定の場合。株主出資は売上や借入金ではない。",
        "relatedCardId": "fc129"
      },
      {
        "id": "check-fc130",
        "syllabusId": "第四1イ",
        "prompt": "増資とは？",
        "answer": "設立後に追加出資を受け資本金を増やすこと。",
        "explanation": "新たな株式払込額を全額資本金にする問題では預金の増加と資本金の増加を記帳。",
        "relatedCardId": "fc130"
      },
      {
        "id": "check-fc132",
        "syllabusId": "第四3ア",
        "prompt": "利益準備金の分類は？",
        "answer": "純資産。",
        "explanation": "利益剰余金の内訳。配当時に問題指定額を積み立てる場合は繰越利益剰余金から振り替える。",
        "relatedCardId": "fc132"
      },
      {
        "id": "check-fc134",
        "syllabusId": "第四3イ",
        "prompt": "繰越利益剰余金が貸方40,000円で、当期純利益7,000円なら決算振替後は？",
        "answer": "貸方47,000円。",
        "explanation": "ほかに変動なしと仮定。利益で剰余金が増える。",
        "relatedCardId": "fc134"
      },
      {
        "id": "check-fc136",
        "syllabusId": "第四4ア",
        "prompt": "配当を決議したがまだ支払っていない場合の負債は？",
        "answer": "未払配当金。",
        "explanation": "支払いの義務が発生する。決議時に現金を減らさない。",
        "relatedCardId": "fc136"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四4ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K11",
    "blockId": "K11",
    "title": "K11 商品有高帳・棚卸",
    "syllabusIds": [
      "第二9キ"
    ],
    "goal": "表の残高原価と売上総利益を再現できる。",
    "summary": "仕入・払出・残高の流れ、FIFO/移動平均法。",
    "sections": [
      {
        "id": "lec-K11-01",
        "syllabusId": "第二9キ",
        "title": "商品有高帳（先入先出法・移動平均法）",
        "body": "商品有高帳では仕入・払出・残高を数量と原価で記録します。先入先出法は古い仕入単価から順に払出、移動平均法は仕入のつど既存在庫原価と新規仕入原価を合算し平均単価を更新します。期末残高原価を求めて売上原価（期首＋純仕入－期末）につなげます。",
        "workedExample": "在庫4個＠100円、追加6個＠150円、7個払出。先入先出法原価4×100＋3×150＝850円、残高3×150＝450円。移動平均法単価130円、払出910円、残高390円。",
        "commonMistake": "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。",
        "practiceGoal": "複数回の仕入払出・商品有高帳",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二9キ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "商品有高帳（先入先出法・移動平均法）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二9キ",
        "text": "在庫4個＠100円、追加6個＠150円、7個払出。先入先出法原価4×100＋3×150＝850円、残高3×150＝450円。移動平均法単価130円、払出910円、残高390円。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二9キ",
        "text": "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。"
      }
    ],
    "checks": [
      {
        "id": "check-fc138",
        "syllabusId": "第二9キ",
        "prompt": "先入先出法で10個＠100、次に5個＠120を仕入れ、12個払い出す場合の原価は？",
        "answer": "1,240円。",
        "explanation": "古い10個×100＋新しい2個×120。残り3個×120。",
        "relatedCardId": "fc138"
      },
      {
        "id": "check-fc139",
        "syllabusId": "第二9キ",
        "prompt": "移動平均法の平均単価はいつ更新する？",
        "answer": "原則として新しい仕入のたび。",
        "explanation": "直前の在庫原価と新規仕入原価の合計を、合計数量で割る。",
        "relatedCardId": "fc139"
      },
      {
        "id": "check-fc140",
        "syllabusId": "第二9キ",
        "prompt": "在庫5個＠200に5個＠240を仕入れた。移動平均単価は？",
        "answer": "220円。",
        "explanation": "（1,000＋1,200）÷10＝220。払い出した後も単価を維持する。",
        "relatedCardId": "fc140"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K12",
    "blockId": "K12",
    "title": "K12 貸倒・引当金",
    "syllabusIds": [
      "第二7ア"
    ],
    "goal": "貸倒発生・引当金増減・前期以前償却債権回収を判断。",
    "summary": "貸倒引当金の性格、当期/前期以前の区別。",
    "sections": [
      {
        "id": "lec-K12-01",
        "syllabusId": "第二7ア",
        "title": "貸倒引当金（実績法）",
        "body": "今期末の売上債権等について将来の貸倒額を実績率で見積り、差額補充法では必要引当額と整理前残高との差だけ繰入・戻入します。前期以前発生債権の貸倒は引当金を取り崩し不足を貸倒損失、当期発生債権は貸倒損失。前期以前の償却債権を回収すると償却債権取立益です。",
        "workedExample": "期末債権80,000、引当率3%なら必要2,400。整理前800なら繰入1,600。引当金の残高が3,000なら戻入600。",
        "commonMistake": "必要額と差額を混同しない。貸倒引当金は負債ではない。",
        "practiceGoal": "差額補充の増減・貸倒・取り立て",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
            "syllabusId": "第二7ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "貸倒引当金（実績法）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第二7ア",
        "text": "期末債権80,000、引当率3%なら必要2,400。整理前800なら繰入1,600。引当金の残高が3,000なら戻入600。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第二7ア",
        "text": "必要額と差額を混同しない。貸倒引当金は負債ではない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc145",
        "syllabusId": "第二7ア",
        "prompt": "貸倒引当金の目的は？",
        "answer": "将来の貸倒見込みを資産の評価に反映すること。",
        "explanation": "個々の債権が確実に貸し倒れると判明する前でも、見積額を計上する。",
        "relatedCardId": "fc145"
      },
      {
        "id": "check-fc146",
        "syllabusId": "第二7ア",
        "prompt": "期末売掛金100,000円、引当率2%、引当済残高500円。差額補充法で繰り入れる金額は？",
        "answer": "1,500円。",
        "explanation": "必要額2,000－残高500。借方：貸倒引当金繰入／貸方：貸倒引当金。",
        "relatedCardId": "fc146"
      },
      {
        "id": "check-fc147",
        "syllabusId": "第二7ア",
        "prompt": "必要引当額800円、すでに引当金貸方残高1,200円。処理は？",
        "answer": "400円を戻し入れる。",
        "explanation": "借方：貸倒引当金400／貸方：貸倒引当金戻入400（指定科目による）。",
        "relatedCardId": "fc147"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K13",
    "blockId": "K13",
    "title": "K13 試算表・集計",
    "syllabusIds": [
      "第三1"
    ],
    "goal": "複数勘定を転記し各試算表を完成・検算。",
    "summary": "仕訳と転記・3種類試算表・誤記訂正。",
    "sections": [
      {
        "id": "lec-K13-01",
        "syllabusId": "第三1",
        "title": "試算表作成",
        "body": "試算表は総勘定元帳の借貸合計・残高を集める表。合計試算表は借貸合計、残高試算表は借方または貸方差額、合計残高試算表は両者を並べます。複数取引は仕訳→元帳→表の順でまとめ、誤記訂正は正しい仕訳と誤った仕訳との差を反映します。",
        "workedExample": "現金借方合計60,000、貸方合計25,000なら合計欄に両方、残高欄は借方35,000だけ。売上・仕入など他の科目も同様に計算。",
        "commonMistake": "貸借合計一致は確認の一部。誤科目や漏れも確認する。",
        "practiceGoal": "複数勘定の表、誤記訂正",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三1",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "試算表作成"
    ],
    "workedExamples": [
      {
        "syllabusId": "第三1",
        "text": "現金借方合計60,000、貸方合計25,000なら合計欄に両方、残高欄は借方35,000だけ。売上・仕入など他の科目も同様に計算。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第三1",
        "text": "貸借合計一致は確認の一部。誤科目や漏れも確認する。"
      }
    ],
    "checks": [
      {
        "id": "check-fc152",
        "syllabusId": "第三1",
        "prompt": "合計試算表と残高試算表の違いは？",
        "answer": "合計試算表は科目ごとの借方・貸方合計、残高試算表はその差額を表示。",
        "explanation": "合計残高試算表は両方の情報を並べる。",
        "relatedCardId": "fc152"
      },
      {
        "id": "check-fc153",
        "syllabusId": "第三1",
        "prompt": "現金元帳の借方合計35,000円、貸方合計18,000円。残高試算表には？",
        "answer": "借方17,000円。",
        "explanation": "現金の差額が残高。元帳の借方合計全額を書くのではない。",
        "relatedCardId": "fc153"
      },
      {
        "id": "check-fc154",
        "syllabusId": "第三1",
        "prompt": "買掛金元帳の借方合計9,000円、貸方合計17,000円。残高は？",
        "answer": "貸方8,000円。",
        "explanation": "負債の貸方超過が残高になる。",
        "relatedCardId": "fc154"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K14",
    "blockId": "K14",
    "title": "K14 決算整理・経過勘定",
    "syllabusIds": [
      "第三3"
    ],
    "goal": "10内訳をそれぞれ自力で解き、複数整理と再振替を処理。",
    "summary": "前払・前受・未収・未払を期間軸、整理ごとの転記。",
    "sections": [
      {
        "id": "lec-K14-01",
        "syllabusId": "第三3",
        "title": "決算整理",
        "body": "決算整理は決算時点の残高を実際と対応させ、当期に帰属する費用・収益へ修正します。当座借越振替、商品棚卸、貸倒見積り、減価償却、貯蔵品棚卸、前受・前払・未収・未払、月次決算をそれぞれ確認し、誤記や未記帳取引があれば訂正します。翌期首の再振替は問題指示があれば行います。",
        "workedExample": "年払保険料24,000円（12か月）、うち翌期3か月分6,000：借方前払保険料6,000／貸方保険料6,000。逆に、当期未支払費用は借方費用／貸方未払費用。",
        "commonMistake": "「前払」「前受」「未収」「未払」は時期と資産・負債両方を判断する。",
        "practiceGoal": "全10内訳に単独/混合、表に反映",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三3",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ],
        "subtopics": [
          {
            "id": "lec-K14-adjust-01",
            "syllabusId": "第三3",
            "title": "当座借越振替",
            "body": "当座預金の貸方残高を当座借越へ振替し負債表示する方式が指定された場合",
            "workedExample": "貸方残高5,000円なら借方当座預金5,000／貸方当座借越5,000。",
            "commonMistake": "期中に既に借越科目で処理している場合に二重計上しない。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-02",
            "syllabusId": "第三3",
            "title": "商品棚卸",
            "body": "期首商品を費用へ振替し、期末商品を資産に戻す。仕入勘定で売上原価を算定する場合。",
            "workedExample": "期首8,000円、仕入40,000円、期末5,000円。借方仕入8,000／貸方繰越商品8,000、借方繰越商品5,000／貸方仕入5,000。売上原価43,000円。",
            "commonMistake": "三分法の繰越商品残高は期末棚卸額と一致させる。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-03",
            "syllabusId": "第三3",
            "title": "貸倒見積り",
            "body": "決算時の対象債権額×指定率が必要引当額。差額補充で整理前引当残高との差のみ計上。",
            "workedExample": "対象債権60,000×2%=1,200、残高300なら借方貸倒引当金繰入900／貸方貸倒引当金900。",
            "commonMistake": "前期設定額ではなく整理前の残高を使う。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-04",
            "syllabusId": "第三3",
            "title": "減価償却",
            "body": "定額法・間接法。取得原価と残存価額、耐用年数、指定された経過月数を確認。",
            "workedExample": "取得原価72,000円、残存0、耐用4年なら年18,000円。8か月使用で12,000円：借方減価償却費12,000／貸方減価償却累計額12,000。",
            "commonMistake": "期中取得・売却の月数を12か月と仮定しない。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-05",
            "syllabusId": "第三3",
            "title": "貯蔵品棚卸",
            "body": "購入時に全額費用処理した切手や収入印紙等の未使用分を資産化する。",
            "workedExample": "期末未使用の印紙700：借方貯蔵品700／貸方租税公課700（購入時費用科目に従う）。",
            "commonMistake": "未使用部分のみ整理し、使用分は費用のまま。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-06",
            "syllabusId": "第三3",
            "title": "前受収益",
            "body": "今期の収益とした受取金額のうち翌期分を負債に振り替え、当期の収益から除く。",
            "workedExample": "受取家賃のうち翌期分5,000円：借方受取家賃5,000／貸方前受家賃5,000。",
            "commonMistake": "先に受け取った額の翌期分。未収収益とは逆。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-07",
            "syllabusId": "第三3",
            "title": "前払費用",
            "body": "今期に費用処理した払金のうち翌期分を資産へ振り替え、当期費用から除く。",
            "workedExample": "年額36,000円で翌期4か月分12,000円：借方前払保険料12,000／貸方保険料12,000。",
            "commonMistake": "当期分ではなく翌期分を資産にする。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-08",
            "syllabusId": "第三3",
            "title": "未収収益",
            "body": "当期に発生済みだが未受取・未記帳の収益を追加計上。",
            "workedExample": "貸付利息の当期未受取600：借方未収利息600／貸方受取利息600。",
            "commonMistake": "未収は資産。前受ではない。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-09",
            "syllabusId": "第三3",
            "title": "未払費用",
            "body": "当期に発生済みだが未支払・未記帳の費用を追加計上。",
            "workedExample": "借入利息当期未払800：借方支払利息800／貸方未払利息800。",
            "commonMistake": "未払は負債。前払いした部分ではない。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          },
          {
            "id": "lec-K14-adjust-10",
            "syllabusId": "第三3",
            "title": "月次決算（簡易）",
            "body": "年度末だけでなく月末ごとに各月に帰属する収益・費用を把握する。年払・前払の期間配分を行う。",
            "workedExample": "12か月保険料60,000を前払保険料として計上済み、当月分を費用化：借方保険料5,000／貸方前払保険料5,000。",
            "commonMistake": "購入・支払の全額をその月の費用と決めつけない。",
            "sourceRefs": [
              {
                "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
                "syllabusId": "第三3",
                "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
              }
            ]
          }
        ]
      }
    ],
    "keyTerms": [
      "決算整理"
    ],
    "workedExamples": [
      {
        "syllabusId": "第三3",
        "text": "年払保険料24,000円（12か月）、うち翌期3か月分6,000：借方前払保険料6,000／貸方保険料6,000。逆に、当期未支払費用は借方費用／貸方未払費用。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第三3",
        "text": "「前払」「前受」「未収」「未払」は時期と資産・負債両方を判断する。"
      }
    ],
    "checks": [
      {
        "id": "check-fc160",
        "syllabusId": "第三3",
        "prompt": "決算整理とは？",
        "answer": "期末時点の正しい資産・負債と当期の収益・費用に修正する処理。",
        "explanation": "未処理取引や見積・繰延・見越等を整理し財務諸表へ反映する。",
        "relatedCardId": "fc160"
      },
      {
        "id": "check-fc161",
        "syllabusId": "第三3",
        "prompt": "当座預金勘定に貸方残高7,000円があり期末に借越へ振り替える。仕訳は？",
        "answer": "借方：当座預金7,000／貸方：当座借越7,000。",
        "explanation": "負の預金を負債として表示するため。処理方法は設問指示に従う。",
        "relatedCardId": "fc161"
      },
      {
        "id": "check-fc162",
        "syllabusId": "第三3",
        "prompt": "期首商品を仕入勘定に振り替える仕訳は？",
        "answer": "借方：仕入／貸方：繰越商品。",
        "explanation": "三分法で期首在庫を売上原価算定へ含める。",
        "relatedCardId": "fc162"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K15",
    "blockId": "K15",
    "title": "K15 精算表・財務諸表",
    "syllabusIds": [
      "第三2",
      "第三4",
      "第三9"
    ],
    "goal": "3形式の表を完成し当期純損益と貸借を一致させる。",
    "summary": "整理前→整理後→精算表→勘定式B/S・P/L。",
    "sections": [
      {
        "id": "lec-K15-01",
        "syllabusId": "第三2",
        "title": "8桁精算表",
        "body": "8桁精算表の4組は整理前試算表、修正記入、損益計算書、貸借対照表のそれぞれ借貸欄です。修正仕訳の金額を修正欄に記入後、各勘定の整理後残高を収益・費用ならP/L、資産・負債・純資産ならB/Sへ反映します。当期純損益は両表の差額で算出します。",
        "workedExample": "整理前保険料12,000、翌期分3,000を修正：保険料3,000貸方修正、前払保険料3,000借方修正。P/L保険料9,000・B/S前払保険料3,000。",
        "commonMistake": "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。",
        "practiceGoal": "表全体・損益の両ケース",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三2",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K15-02",
        "syllabusId": "第三4",
        "title": "決算整理後残高試算表",
        "body": "決算整理前試算表の各残高に整理仕訳を加減して、整理後残高試算表を作ります。例えば借方残高の資産へ借方修正を足し、貸方修正を引き、差額が反対側になった場合は残高の方向も修正します。なおこの表は収益費用の損益振替を行う前に作ります。",
        "workedExample": "売掛金借方80,000、未記帳売上5,000、前期債権貸倒2,000なら整理後売掛金83,000（＋5,000－2,000）。",
        "commonMistake": "決算整理前の数値をそのまま決算書に転記しない。",
        "practiceGoal": "全勘定の表完成",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三4",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K15-03",
        "syllabusId": "第三9",
        "title": "貸借対照表・損益計算書（勘定式）",
        "body": "勘定式貸借対照表では左に資産、右に負債・純資産を整理し、評価勘定は対応資産の控除項目として表示します。損益計算書では収益・費用を期間別に集計し純損益を算出。問題が指定する表示項目・勘定名・金額に従い、PLの純損益とBSの純資産変動を検算します。",
        "workedExample": "売上100,000、売上原価55,000、他費用30,000、他収益なしなら純利益15,000。資産80,000、負債25,000なら純資産55,000。",
        "commonMistake": "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。",
        "practiceGoal": "決算書一式・各利益・貸借一致",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三9",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "8桁精算表",
      "決算整理後残高試算表",
      "貸借対照表・損益計算書（勘定式）"
    ],
    "workedExamples": [
      {
        "syllabusId": "第三2",
        "text": "整理前保険料12,000、翌期分3,000を修正：保険料3,000貸方修正、前払保険料3,000借方修正。P/L保険料9,000・B/S前払保険料3,000。"
      },
      {
        "syllabusId": "第三4",
        "text": "売掛金借方80,000、未記帳売上5,000、前期債権貸倒2,000なら整理後売掛金83,000（＋5,000－2,000）。"
      },
      {
        "syllabusId": "第三9",
        "text": "売上100,000、売上原価55,000、他費用30,000、他収益なしなら純利益15,000。資産80,000、負債25,000なら純資産55,000。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第三2",
        "text": "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。"
      },
      {
        "syllabusId": "第三4",
        "text": "決算整理前の数値をそのまま決算書に転記しない。"
      },
      {
        "syllabusId": "第三9",
        "text": "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。"
      }
    ],
    "checks": [
      {
        "id": "check-fc173",
        "syllabusId": "第三2",
        "prompt": "8桁精算表はどの4組でできている？",
        "answer": "試算表、修正記入、損益計算書、貸借対照表の各借方・貸方。",
        "explanation": "金額欄が4組×2＝8。整理前から決算書に至る流れを1つの表で示す。",
        "relatedCardId": "fc173"
      },
      {
        "id": "check-fc176",
        "syllabusId": "第三4",
        "prompt": "決算整理後残高試算表はどう作成する？",
        "answer": "整理前残高に整理仕訳を加減し、各勘定の整理後残高を集計する。",
        "explanation": "決算書作成前の残高を示す。収益・費用の締切前。",
        "relatedCardId": "fc176"
      },
      {
        "id": "check-fc178",
        "syllabusId": "第三9",
        "prompt": "貸借対照表の目的は？",
        "answer": "決算日時点の財産・債務・純資産の状態を示す。",
        "explanation": "資産＝負債＋純資産という関係を表示する。",
        "relatedCardId": "fc178"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三2",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三4",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "lec-K16",
    "blockId": "K16",
    "title": "K16 決算振替・帳簿締切",
    "syllabusIds": [
      "第三5",
      "第三6",
      "第三8ア",
      "第三8イ"
    ],
    "goal": "利益/損失の振替、残高の次期繰越、補助簿照合。",
    "summary": "収益費用締切・純損益・英米式・補助簿。",
    "sections": [
      {
        "id": "lec-K16-01",
        "syllabusId": "第三5",
        "title": "収益・費用の損益への振替",
        "body": "収益・費用の各勘定を期末に損益勘定へ移してゼロにします。収益の通常の貸方残高を借方記入し損益の貸方へ、費用の通常の借方残高を貸方記入し損益の借方へ移します。",
        "workedExample": "売上40,000と受取利息1,000：借方売上40,000・受取利息1,000／貸方損益41,000。費用35,000の移転は借方損益35,000／貸方各費用。",
        "commonMistake": "費用を収益と逆の方向で振り替える。",
        "practiceGoal": "売上以外の複数収益・複数費用振替",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三5",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K16-02",
        "syllabusId": "第三6",
        "title": "純損益の繰越利益剰余金への振替",
        "body": "損益勘定の差額が当期純利益（貸方超過）または当期純損失（借方超過）です。利益なら借方損益／貸方繰越利益剰余金、損失なら逆。これで損益勘定の残高は消えます。",
        "workedExample": "収益41,000・費用35,000なら純利益6,000。借方損益6,000／貸方繰越利益剰余金6,000。",
        "commonMistake": "純損失は純資産を減らす方向に記帳する。",
        "practiceGoal": "純損失・純利益双方の振替",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三6",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K16-03",
        "syllabusId": "第三8ア",
        "title": "主要簿締切（英米式）",
        "body": "英米式決算法では収益費用と損益の締切後、残ったB/S勘定の借貸差額を小さい側に次期繰越として記入し締め切ります。翌期になったら元の残高側へ前期繰越を記入します。",
        "workedExample": "現金の借方残高12,000なら当期現金勘定貸方に次期繰越12,000、翌期の借方に前期繰越12,000。",
        "commonMistake": "収益・費用は次期に残高を繰り越さない。",
        "practiceGoal": "T勘定締切・開始",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三8ア",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      },
      {
        "id": "lec-K16-04",
        "syllabusId": "第三8イ",
        "title": "補助簿締切",
        "body": "補助簿でも締切りを行い、商品在庫や取引先別債権債務・手形明細等を翌期へ繰り越します。主要簿の締切と対応させ、補助元帳残高の合計と総勘定元帳残高を照合します。具体的な記入欄は問題の帳簿形式に従います。",
        "workedExample": "売掛金元帳A3,000・B8,000なら総勘定元帳11,000と照合し、AとBの個別残高もそれぞれ前期繰越とする。",
        "commonMistake": "元帳だけ繰り越して取引先別や在庫の明細を失わない。",
        "practiceGoal": "商品有高帳・売掛買掛元帳の締切",
        "sourceRefs": [
          {
            "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
            "syllabusId": "第三8イ",
            "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
          }
        ]
      }
    ],
    "keyTerms": [
      "収益・費用の損益への振替",
      "純損益の繰越利益剰余金への振替",
      "主要簿締切（英米式）",
      "補助簿締切"
    ],
    "workedExamples": [
      {
        "syllabusId": "第三5",
        "text": "売上40,000と受取利息1,000：借方売上40,000・受取利息1,000／貸方損益41,000。費用35,000の移転は借方損益35,000／貸方各費用。"
      },
      {
        "syllabusId": "第三6",
        "text": "収益41,000・費用35,000なら純利益6,000。借方損益6,000／貸方繰越利益剰余金6,000。"
      },
      {
        "syllabusId": "第三8ア",
        "text": "現金の借方残高12,000なら当期現金勘定貸方に次期繰越12,000、翌期の借方に前期繰越12,000。"
      },
      {
        "syllabusId": "第三8イ",
        "text": "売掛金元帳A3,000・B8,000なら総勘定元帳11,000と照合し、AとBの個別残高もそれぞれ前期繰越とする。"
      }
    ],
    "commonMistakes": [
      {
        "syllabusId": "第三5",
        "text": "費用を収益と逆の方向で振り替える。"
      },
      {
        "syllabusId": "第三6",
        "text": "純損失は純資産を減らす方向に記帳する。"
      },
      {
        "syllabusId": "第三8ア",
        "text": "収益・費用は次期に残高を繰り越さない。"
      },
      {
        "syllabusId": "第三8イ",
        "text": "元帳だけ繰り越して取引先別や在庫の明細を失わない。"
      }
    ],
    "checks": [
      {
        "id": "check-fc182",
        "syllabusId": "第三5",
        "prompt": "収益・費用勘定を締め切るとき、費用勘定は借方と貸方どちらでゼロにする？",
        "answer": "貸方に同額を記入し、借方に損益。",
        "explanation": "費用は通常借方残高なので、逆向きの仕訳で消す。",
        "relatedCardId": "fc182"
      },
      {
        "id": "check-fc184",
        "syllabusId": "第三6",
        "prompt": "当期純利益3,000円の振替仕訳は？",
        "answer": "借方：損益3,000／貸方：繰越利益剰余金3,000。",
        "explanation": "利益で純資産を増やし、損益勘定残高をゼロにする。",
        "relatedCardId": "fc184"
      },
      {
        "id": "check-fc186",
        "syllabusId": "第三8ア",
        "prompt": "英米式決算法で資産勘定の借方残高を翌期へ繰り越すとき、次期繰越はどちら側に記入？",
        "answer": "貸方。",
        "explanation": "当期の勘定を借貸一致させて締切り、翌期は借方へ前期繰越を記入する。",
        "relatedCardId": "fc186"
      },
      {
        "id": "check-fc187",
        "syllabusId": "第三8イ",
        "prompt": "売掛金元帳の未回収残高は期末にどうする？",
        "answer": "得意先別に次期繰越へ記入し翌期に引き継ぐ。",
        "explanation": "総勘定元帳の売掛金残高と合計を照合する。",
        "relatedCardId": "fc187"
      }
    ],
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三5",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三6",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8ア",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      },
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8イ",
        "basis": "日本商工会議所の現行3級出題区分を参照。説明・例示はオリジナル。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  }
];
  var byBlock = {};
  for (var i = 0; i < list.length; i++) {
    byBlock[list[i].blockId] = list[i];
  }
  app.lectures = {
    list: list,
    getByBlock: function (blockId) {
      return byBlock[blockId] || null;
    }
  };
})(window);
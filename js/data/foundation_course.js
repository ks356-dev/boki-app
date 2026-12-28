/**
 * 日商簿記3級 参考書型基礎テキスト（16章・全95ページ / Ver.0.6 Reading Staging）
 * ---------------------------------------------------------
 * ・2026年度適用（2022年度版）商業簿記出題区分表の独自62項目を全網羅（62基本＋33補足・例題）。
 * ・既存ID（K01〜K16、暗記188、仕訳240、計算76、Q2:40、Q3:10）を無改変で参照。
 * ・独立模試5回（mock-*）への参照は一切含みません。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var COURSE = {
  "schemaVersion": "1.0.0",
  "courseId": "boki3-foundation-reading-2026",
  "title": "ゼロから読む日商簿記3級",
  "examScope": "2026年度（2027年1月受験、2022年度版。紙の手形・小切手を含む）",
  "asOf": "2026-12-28",
  "status": "content_author_reviewed_not_implemented",
  "readingGuidance": [
    "まず基礎テキストをK01から順に読む。問題一覧から始めなくてよい。",
    "例題は解説を読む。確認は答えを隠して答える。",
    "同じ章のカードと基本演習へ。間違った時は該当ページへ戻る。",
    "本格的な第3問・模試はK16終了後。模試5回分は未見のまま。"
  ],
  "estimatesNote": "読了時間は説明・例・ページ確認を含む目安。暗記反復、通常問題、総合演習の時間は別。重要度は学習順の提案で、出題頻度の断定ではない。",
  "sources": {
    "scope": {
      "title": "日本商工会議所 出題区分表（2026年度適用確認）",
      "url": "https://www.kentei.ne.jp/bookkeeping/exam-list",
      "checked": "2026-12-28"
    },
    "scopePdf": {
      "title": "2022年度版（2026年度適用）商業簿記・会計学",
      "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf",
      "checked": "2026-12-28"
    },
    "accounts": {
      "title": "標準・許容勘定科目表",
      "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
      "checked": "2026-12-28"
    },
    "sample": {
      "title": "日本商工会議所 3級公式サンプル（形式・参考、転載なし）",
      "url": "https://www.kentei.ne.jp/bookkeeping/sample/sample_3",
      "checked": "2026-12-28"
    },
    "secondary": {
      "title": "ネットスクール独自解答・解説（公式解答ではない）",
      "url": "https://www.net-school.co.jp/special/jcci_bokisample_kaisetsu/index_3q.html",
      "checked": "2026-12-28"
    },
    "prior": {
      "title": "Dot作成済み Ver.0.5系 stage2講義・教材バンク・監査表",
      "description": "元資料の62区分対応・説明・既存IDを再利用。現行本番に対する最終ID照合は実装時に必要。"
    }
  },
  "chapters": [
    {
      "id": "K01",
      "order": 1,
      "title": "K01 簿記の基本・借貸",
      "headline": "簿記って何をするの？",
      "intro": "会社のお金の状態と成績を記録する方法を学ぶ。借方・貸方の理由が分かるところまで。",
      "priority": "最重要",
      "estimatedReadMinutes": 35,
      "goal": "5分類と左右の増減を何も見ず言い、5件の基本仕訳を理由付きで解ける。",
      "prerequisiteBlockIds": [],
      "previousBlockId": null,
      "nextBlockId": "K02",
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
      "pages": [
        {
          "id": "read-K01-01",
          "legacySectionId": "lec-K01-01",
          "type": "core",
          "title": "資産・負債・資本",
          "syllabusIds": [
            "第一1ア"
          ],
          "explanation": "たとえば店を始めるとき、銀行から借りた10万円も手元のお金としては財産です。しかし自分の取り分ではありません。返す義務を引いた残りを純資産と呼びます。資産には現金だけでなく、店の設備や代金を受け取る権利も入ります。負債には借金やまだ払っていない代金が入ります。株式会社の元手は資本金です。",
          "detailNote": "会社が持つ財産・権利が資産、外部へ支払う義務が負債、差額が純資産です。資産が増えても借入れであれば純資産は増えません。貸借対照表は資産＝負債＋純資産でバランスします。",
          "mustMemorize": [
            "資産＝財産・権利",
            "負債＝支払義務など",
            "純資産＝資産－負債",
            "資本金＝株主出資のうち資本金計上額"
          ],
          "workedExample": "現金30,000円、備品90,000円、借入金50,000円なら資産120,000円、負債50,000円、純資産70,000円。",
          "solvingSteps": [
            "資産を合計する",
            "負債を合計する",
            "資産から負債を引く"
          ],
          "commonMistakes": [
            "「借入金で現金が増えた」だけで利益が増えるわけではない。"
          ],
          "recall": {
            "prompt": "資産の例を3つ挙げると？",
            "answer": "現金・売掛金・備品。",
            "explanation": "会社が支配し経済的価値をもつ財産や権利。売掛金も将来の受取権なので資産。",
            "relatedCardId": "fc033"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc01",
              "fc033",
              "fc034"
            ],
            "journal": [
              "q071",
              "q072",
              "q073",
              "q074",
              "q077",
              "q078",
              "q081"
            ],
            "calculation": [
              "c021"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc01",
              "fc033",
              "fc034"
            ],
            "journal": [
              "q071",
              "q072",
              "q073"
            ],
            "calculation": [
              "c021"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一1ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K01-02"
        },
        {
          "id": "read-K01-02",
          "legacySectionId": "lec-K01-02",
          "type": "core",
          "title": "収益・費用",
          "syllabusIds": [
            "第一1イ"
          ],
          "explanation": "利益とは、一定期間にどれだけ成果を出せたかを示す数字です。10,000円の商品代金を後日受け取る場合も、販売が済めば収益となります。逆に100,000円借りても収益ではありません。現金の動きより、会社がその期間に何を得て何を使ったかを考えましょう。",
          "detailNote": "収益は当期の営業活動等で得た価値、費用はそれを得るために消費した価値です。費用より収益が大きければ利益、逆なら損失。掛け取引や前払いがあるので現金の入出金額をそのまま利益とみなしません。",
          "mustMemorize": [
            "収益＝当期に稼いだ価値",
            "費用＝当期に消費した価値",
            "利益＝収益－費用",
            "純損失＝費用が収益を上回る額"
          ],
          "workedExample": "収益60,000円、費用45,000円なら純利益15,000円。代金未回収の売上も販売時の収益に含める。",
          "solvingSteps": [
            "当期の収益を集める",
            "当期の費用を集める",
            "差額を求める"
          ],
          "commonMistakes": [
            "現金受領と収益発生は別。借入収入を売上にしない。"
          ],
          "recall": {
            "prompt": "売上30,000円、費用12,000円なら利益はいくら？",
            "answer": "18,000円。",
            "explanation": "収益－費用＝利益。現金が実際に増えた額とは限らない。",
            "relatedCardId": "fc035"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc035",
              "fc036"
            ],
            "journal": [
              "q075",
              "q076",
              "q079",
              "q080",
              "q082",
              "q083",
              "q084"
            ],
            "calculation": [
              "c022"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc035",
              "fc036"
            ],
            "journal": [
              "q075",
              "q076",
              "q079"
            ],
            "calculation": [
              "c022"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一1イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K01-01",
          "nextPageId": "read-K01-03"
        },
        {
          "id": "read-K01-03",
          "legacySectionId": "lec-K01-03",
          "type": "core",
          "title": "B/SとP/Lの関係",
          "syllabusIds": [
            "第一1ウ"
          ],
          "explanation": "B/Sは写真、P/Lは動画のイメージです。3月31日に会社が持つもの・返すものはB/S、4月1日から翌年3月31日までいくら稼いだかはP/Lで表します。当期に生じた利益は決算を通じて繰越利益剰余金に加わります。",
          "detailNote": "B/Sは決算日の財産状態、P/Lは会計期間中の成績を表します。決算振替後、純損益は純資産の変動としてB/Sへつながります。出資や配当はこの他に純資産を変動させます。",
          "mustMemorize": [
            "貸借対照表＝決算日時点の財政状態",
            "損益計算書＝会計期間の経営成績",
            "繰越利益剰余金＝利益等の蓄積"
          ],
          "workedExample": "期首純資産200,000円、当期純利益30,000円、配当なし・出資なしなら期末純資産230,000円。",
          "solvingSteps": [
            "各科目を5分類",
            "資産・負債・純資産をB/S",
            "収益・費用をP/L",
            "純利益を純資産へ反映"
          ],
          "commonMistakes": [
            "利益だけで期末純資産が決まるとは限らない。"
          ],
          "recall": {
            "prompt": "出資・配当などがなければ利益はB/Sの何を増やす？",
            "answer": "純資産。",
            "explanation": "当期利益は決算振替によって繰越利益剰余金に反映される。",
            "relatedCardId": "fc037"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc02",
              "fc037"
            ],
            "journal": [],
            "calculation": [
              "c023"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc02",
              "fc037"
            ],
            "journal": [],
            "calculation": [
              "c023"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一1ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K01-02",
          "nextPageId": "read-K01-04"
        },
        {
          "id": "read-K01-04",
          "legacySectionId": "lec-K01-04",
          "type": "core",
          "title": "簿記上の取引の意味・種類",
          "syllabusIds": [
            "第一2ア"
          ],
          "explanation": "簿記では「取引」という言葉が日常より狭い意味です。店長を採用すると決めただけでは金額を記録しません。一方、火災など営業外の出来事でも財産が減ることなら簿記上の取引になります。通常の仕入や費用支払は実際に財産・義務などが変わった時点を探します。",
          "detailNote": "仕訳する対象は会社の財産・権利・義務・純資産・収益・費用等に変動をもたらす簿記上の取引です。単に注文・約束された段階では一般に記帳をしませんが商品引渡しや前金の支払が実行されたときは記帳します。",
          "mustMemorize": [
            "簿記上の取引＝記録対象となる財産等の変動",
            "注文のみ＝通常仕訳なし",
            "現金取引＝現金を伴う取引",
            "掛取引＝代金の後日決済"
          ],
          "workedExample": "注文のみは仕訳なし。注文時に手付金3,000円を現金で渡したら借方前払金3,000／貸方現金3,000。",
          "solvingSteps": [
            "約束だけか実行済か",
            "変動した財産・権利・義務を探す",
            "変動があるなら記帳"
          ],
          "commonMistakes": [
            "日常語の「取引契約」すべてが仕訳になるわけではない。"
          ],
          "recall": {
            "prompt": "注文したが、まだ商品も受け取らず支払もしていない。仕訳は？",
            "answer": "一般に仕訳なし。",
            "explanation": "まだ資産・負債・純資産・収益・費用に記録すべき増減がない。",
            "relatedCardId": "fc038"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc04",
              "fc038"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc04",
              "fc038"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一2ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K01-03",
          "nextPageId": "read-K01-04-x01"
        },
        {
          "id": "read-K01-04-x01",
          "type": "worked",
          "title": "仕訳する？しない？ 3つの場面",
          "syllabusIds": [
            "第一2ア",
            "第一3ウ"
          ],
          "explanation": "取引が成立したという日常の表現ではなく、会社の財産や権利・義務が実際に変わったかを判断します。注文段階、受渡段階、決済段階を分けると、いつ何を書くべきか整理できます。",
          "mustMemorize": [
            "注文のみ＝仕訳なし",
            "商品引渡し＝売買を記帳",
            "代金回収＝債権を減額"
          ],
          "workedExample": "①5,000円の商品を注文だけした→仕訳なし。②商品を受け取り後日払→借方 仕入5,000／貸方 買掛金5,000。③普通預金から支払→借方 買掛金5,000／貸方 普通預金5,000。",
          "solvingSteps": [
            "注文・引渡し・決済を区別",
            "各時点の変化を判断",
            "仕訳の要否を決める"
          ],
          "commonMistakes": [
            "注文時と引渡時に同じ仕入を二重計上しない。"
          ],
          "recall": {
            "prompt": "注文した商品がまだ届かず、代金も未払い。仕訳は必要？",
            "answer": "不要。通常の注文契約のみでは帳簿に記録する変動がない。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc04",
              "fc038",
              "fc044"
            ],
            "journal": [
              "q071",
              "q079",
              "q080",
              "q081",
              "q082",
              "q085",
              "q086",
              "q087",
              "q088",
              "q089"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc038",
              "fc04"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一2ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 5,
          "previousPageId": "read-K01-04",
          "nextPageId": "read-K01-05"
        },
        {
          "id": "read-K01-05",
          "legacySectionId": "lec-K01-05",
          "type": "core",
          "title": "取引8要素・結合関係",
          "syllabusIds": [
            "第一2イ"
          ],
          "explanation": "取引の左右は、資産増加・負債減少・資本減少・費用発生が借方。資産減少・負債増加・資本増加・収益発生が貸方です。例えば借金を返すと負債が減り、現金も減ります。どちらも「減った」から同じ側、とはなりません。",
          "detailNote": "8要素は資産の増減、負債の増減、資本の増減、収益の発生、費用の発生です。借方側4要素と貸方側4要素を組み合わせて取引を表現します。分類（5つ）と動き（8つ）を別々に覚えると判断しやすくなります。",
          "mustMemorize": [
            "借方4要素＝資産増・負債減・資本減・費用発生",
            "貸方4要素＝資産減・負債増・資本増・収益発生"
          ],
          "workedExample": "普通預金に20,000円借入：資産増加（借方）／負債増加（貸方）。現金で水道代を支払う：費用発生（借方）／資産減少（貸方）。",
          "solvingSteps": [
            "何が変化したか2つ以上見つける",
            "分類を決める",
            "各変化を左右に配置"
          ],
          "commonMistakes": [
            "収益・費用をそれぞれ増減2要素として数えない。"
          ],
          "recall": {
            "prompt": "取引の8要素は？",
            "answer": "資産増減、負債増減、資本増減、収益発生、費用発生。",
            "explanation": "8つは取引で起こる変化。5分類とは別の整理方法。",
            "relatedCardId": "fc039"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc039",
              "fc040"
            ],
            "journal": [
              "q071",
              "q072",
              "q073",
              "q074",
              "q075",
              "q076",
              "q083"
            ],
            "calculation": [
              "c024"
            ],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc039",
              "fc040"
            ],
            "journal": [
              "q071",
              "q072",
              "q073"
            ],
            "calculation": [
              "c024"
            ],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一2イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 6,
          "previousPageId": "read-K01-04-x01",
          "nextPageId": "read-K01-06"
        },
        {
          "id": "read-K01-06",
          "legacySectionId": "lec-K01-06",
          "type": "core",
          "title": "勘定の意味・分類",
          "syllabusIds": [
            "第一3ア"
          ],
          "explanation": "勘定科目は家計簿のカテゴリをさらに正確にした名前です。備品は店で使うもの、商品は売るためのもの。名前を覚える際は分類を一緒に言えるようにします。たとえば貸付金と借入金は似ていても、前者は受け取る権利、後者は支払う義務です。",
          "detailNote": "勘定科目の名前は取引の性格を表し、勘定の記入欄はその科目の増減や残高を集計します。主要な分類は資産・負債・純資産・収益・費用。貸倒引当金など通常の資産とは貸借方向が異なる評価勘定もあります。",
          "mustMemorize": [
            "勘定科目＝取引内容の分類名",
            "勘定＝科目ごとの記録・集計単位",
            "評価勘定＝対応資産を控除する勘定"
          ],
          "workedExample": "現金＝資産、買掛金＝負債、資本金＝純資産、売上＝収益、給料＝費用。貸倒引当金は資産の控除項目。",
          "solvingSteps": [
            "名前から会社側の権利・義務を判断",
            "5分類へ置く",
            "増減を見て左右を決める"
          ],
          "commonMistakes": [
            "科目名に「金」が入るから資産とは限らない。"
          ],
          "recall": {
            "prompt": "勘定科目と勘定の違いは？",
            "answer": "勘定科目は名前、勘定は科目ごとの増減・残高を集計する場所。",
            "explanation": "「現金」という名前で、入出金と残高をT勘定や元帳に記録する。",
            "relatedCardId": "fc041"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc041",
              "fc042"
            ],
            "journal": [
              "q077",
              "q078",
              "q084"
            ],
            "calculation": [],
            "q2": [
              "q2-001"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc041",
              "fc042"
            ],
            "journal": [
              "q077",
              "q078",
              "q084"
            ],
            "calculation": [],
            "q2": [
              "q2-001"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 7,
          "previousPageId": "read-K01-05",
          "nextPageId": "read-K01-07"
        },
        {
          "id": "read-K01-07",
          "legacySectionId": "lec-K01-07",
          "type": "core",
          "title": "勘定記入規則",
          "syllabusIds": [
            "第一3イ"
          ],
          "explanation": "まず借方＝左、貸方＝右を固定してください。お金を借りる・貸すという日常語とは無関係です。左に増える資産と費用、右に増える負債・純資産・収益。残りの減少方向は逆と覚えます。収益や費用を取り消すときも増加と反対方向です。",
          "detailNote": "借方は左、貸方は右です。資産・費用は通常、増加や発生が借方。負債・純資産・収益は通常、増加や発生が貸方です。減少はその逆。まず科目を特定し、次に分類と増減を判断します。",
          "mustMemorize": [
            "借方＝左",
            "貸方＝右",
            "資産・費用の増加＝左",
            "負債・純資産・収益の増加＝右"
          ],
          "workedExample": "現金9,000円で備品を購入：備品増加→借方9,000、現金減少→貸方9,000。",
          "solvingSteps": [
            "科目名を決める",
            "5分類を決める",
            "増減を判断",
            "借方・貸方を決める"
          ],
          "commonMistakes": [
            "借方を現金獲得、貸方を現金流出と固定しない。"
          ],
          "recall": {
            "prompt": "借入金を現金200円で返済した場合の借貸は？",
            "answer": "借方：借入金200／貸方：現金200。",
            "explanation": "負債が減るので借方、資産が減るので貸方。",
            "relatedCardId": "fc043"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc03",
              "fc043"
            ],
            "journal": [
              "q071",
              "q072",
              "q073",
              "q074",
              "q075",
              "q076",
              "q077",
              "q078",
              "q079",
              "q080",
              "q081",
              "q082",
              "q083",
              "q084"
            ],
            "calculation": [],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc03",
              "fc043"
            ],
            "journal": [
              "q071",
              "q072",
              "q073"
            ],
            "calculation": [],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "miniTables": [
            {
              "title": "増加・発生と減少・取消の位置",
              "columns": [
                "分類",
                "増加・発生",
                "減少・取消"
              ],
              "rows": [
                [
                  "資産",
                  "借方",
                  "貸方"
                ],
                [
                  "負債",
                  "貸方",
                  "借方"
                ],
                [
                  "純資産",
                  "貸方",
                  "借方"
                ],
                [
                  "収益",
                  "貸方",
                  "借方"
                ],
                [
                  "費用",
                  "借方",
                  "貸方"
                ]
              ]
            }
          ],
          "order": 8,
          "previousPageId": "read-K01-06",
          "nextPageId": "read-K01-08"
        },
        {
          "id": "read-K01-08",
          "legacySectionId": "lec-K01-08",
          "type": "core",
          "title": "仕訳の意味",
          "syllabusIds": [
            "第一3ウ"
          ],
          "explanation": "取引文を読んだら最初から左右を当てようとしないこと。①何が増減したか、②科目、③分類、④左右、⑤金額の順に決めます。複数の支払手段が混じるときはそれぞれ別行に分け、左右の合計を合わせます。",
          "detailNote": "仕訳では取引を借方と貸方の勘定・金額へ分解します。1行ずつの単純仕訳、複数行の複合仕訳があり、取引内容の摘要も記録できます。決め方は取引→勘定→分類→増減→借貸→合計検算の順。",
          "mustMemorize": [
            "仕訳＝取引を借貸の科目と金額に分解",
            "単純仕訳＝借貸それぞれ1科目",
            "複合仕訳＝片側または両側に複数科目"
          ],
          "workedExample": "商品1,000円を販売し現金600円受領、残り掛け：借方現金600・売掛金400／貸方売上1,000。",
          "solvingSteps": [
            "取引文から科目候補を抜き出す",
            "分類と増減",
            "左右に書く",
            "両側の合計を確認"
          ],
          "commonMistakes": [
            "片方の科目に複数金額があるとき、貸借を同じ行数にする必要はない。"
          ],
          "recall": {
            "prompt": "仕訳でいう複合仕訳とは？",
            "answer": "借方または貸方に複数の勘定科目が並ぶ仕訳。",
            "explanation": "例：売掛金300と現金700で売上1,000。借方合計1,000＝貸方合計1,000。",
            "relatedCardId": "fc044"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc044"
            ],
            "journal": [
              "q071",
              "q079",
              "q080",
              "q081",
              "q082",
              "q085",
              "q086",
              "q087",
              "q088",
              "q089"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc044"
            ],
            "journal": [
              "q071",
              "q079",
              "q080"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 9,
          "previousPageId": "read-K01-07",
          "nextPageId": "read-K01-08-x01"
        },
        {
          "id": "read-K01-08-x01",
          "type": "worked",
          "title": "左右の決め方を4取引で練習",
          "syllabusIds": [
            "第一3イ",
            "第一3ウ",
            "第一3エ"
          ],
          "explanation": "最初はゆっくり「何が増減したか」を声に出すのがおすすめ。同じ現金の増加でも相手は売上、借入金、売掛金など変わります。借貸を丸暗記するより科目と増減を言えるようにします。",
          "mustMemorize": [
            "資産・費用の増加は借方",
            "負債・純資産・収益の増加は貸方",
            "減少・取消は逆"
          ],
          "workedExample": "①株主払込30,000円を普通預金で受領、全額資本金→普通預金30,000／資本金30,000。②銀行借入10,000円を普通預金受領→普通預金10,000／借入金10,000。③現金売上4,000円→現金4,000／売上4,000。④現金から通信費500円支払→通信費500／現金500。全例左が借方。",
          "solvingSteps": [
            "科目",
            "分類",
            "増減",
            "借貸",
            "同額"
          ],
          "commonMistakes": [
            "借入金が増えるのは会社の負債で、売上ではない。"
          ],
          "recall": {
            "prompt": "現金3,000円で広告代を支払った。借方・貸方は？",
            "answer": "借方 広告宣伝費3,000／貸方 現金3,000。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc03",
              "fc05",
              "fc043",
              "fc044",
              "fc045"
            ],
            "journal": [
              "q071",
              "q072",
              "q073",
              "q074",
              "q075",
              "q076",
              "q077",
              "q078",
              "q079",
              "q080",
              "q081",
              "q082",
              "q083",
              "q084",
              "q085",
              "q086",
              "q087",
              "q088",
              "q089"
            ],
            "calculation": [],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc03",
              "fc05",
              "fc043",
              "fc044"
            ],
            "journal": [
              "q071",
              "q072",
              "q073"
            ],
            "calculation": [],
            "q2": [
              "q2-002"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 10,
          "previousPageId": "read-K01-08",
          "nextPageId": "read-K01-09"
        },
        {
          "id": "read-K01-09",
          "legacySectionId": "lec-K01-09",
          "type": "core",
          "title": "貸借平均の原理",
          "syllabusIds": [
            "第一3エ"
          ],
          "explanation": "仕訳の左と右は必ず同額です。3,000円の支払いを2,000円と1,000円に分けても合計は3,000円。試算表では全科目の借貸の合計が等しいことを確認します。ただし同額の誤った科目や仕訳の丸ごと漏れは発見できません。",
          "detailNote": "複式簿記は1取引を借方・貸方に同額で記録する原理を持ちます。総勘定元帳、試算表でも金額の一致を確認できます。ただし同額で両側を誤記した場合や完全な記帳漏れはこの検査だけでは発見できません。",
          "mustMemorize": [
            "貸借平均＝借方合計と貸方合計の一致",
            "試算表＝全勘定を集計した表"
          ],
          "workedExample": "誤って現金売上5,000を借方売掛金5,000／貸方売上5,000にしても合計は一致。正しい科目の再確認も必要。",
          "solvingSteps": [
            "借方の各金額を足す",
            "貸方も足す",
            "差がないか照合",
            "原資料と科目も確認"
          ],
          "commonMistakes": [
            "貸借が合うことと正答であることは別。"
          ],
          "recall": {
            "prompt": "貸借合計が一致すれば科目も正しい？",
            "answer": "いいえ。",
            "explanation": "科目の選択誤りや記帳漏れがあっても貸借合計が一致することがある。",
            "relatedCardId": "fc045"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc05",
              "fc045"
            ],
            "journal": [
              "q085"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc05",
              "fc045"
            ],
            "journal": [
              "q085"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 11,
          "previousPageId": "read-K01-08-x01"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc01",
            "fc02",
            "fc03",
            "fc04",
            "fc05",
            "fc033",
            "fc034",
            "fc035",
            "fc036",
            "fc037",
            "fc038",
            "fc039",
            "fc040",
            "fc041",
            "fc042",
            "fc043",
            "fc044",
            "fc045"
          ],
          "journal": [
            "q071",
            "q072",
            "q073",
            "q074",
            "q075",
            "q076",
            "q077",
            "q078",
            "q079",
            "q080",
            "q081",
            "q082",
            "q083",
            "q084",
            "q085"
          ],
          "calculation": [
            "c021",
            "c022",
            "c023",
            "c024"
          ],
          "q2": [
            "q2-001",
            "q2-002"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "5分類と左右の増減を何も見ず言い、5件の基本仕訳を理由付きで解ける。"
    },
    {
      "id": "K02",
      "order": 2,
      "title": "K02 帳簿・証憑・伝票",
      "headline": "仕訳を帳簿に移す",
      "intro": "仕訳帳・元帳・補助簿の違いを学ぶ。最初は記録の流れを理解し、複雑な表は後で練習。",
      "priority": "重要",
      "estimatedReadMinutes": 25,
      "goal": "仕訳から2つの元帳に転記し、伝票の種類を判定できる。",
      "prerequisiteBlockIds": [
        "K01"
      ],
      "previousBlockId": "K01",
      "nextBlockId": "K03",
      "syllabusIds": [
        "第一4ア",
        "第一4イ",
        "第一5ア",
        "第一5イ",
        "第一5ウ"
      ],
      "pages": [
        {
          "id": "read-K02-01",
          "legacySectionId": "lec-K02-01",
          "type": "core",
          "title": "主要簿（仕訳帳・総勘定元帳）",
          "syllabusIds": [
            "第一4ア"
          ],
          "explanation": "仕訳帳は時系列の記録、総勘定元帳は科目別の記録です。現金で売り上げたら、仕訳帳に1取引を書き、現金勘定の借方と売上勘定の貸方に同額を転記します。元帳の摘要が相手科目なら、自分の科目名ではなく相手を書きます。",
          "detailNote": "仕訳帳は仕訳を発生順に記録し、総勘定元帳はその仕訳を勘定別に集約します。転記時、借方の勘定は元帳借方へ、貸方は元帳貸方へ記録します。摘要に相手科目を記入する問題ではどの勘定が相手かに注意します。",
          "mustMemorize": [
            "仕訳帳＝日付順",
            "総勘定元帳＝科目別",
            "転記＝仕訳を元帳に写す",
            "摘要＝内容や相手科目"
          ],
          "workedExample": "現金売上700：現金勘定借方に売上700、売上勘定貸方に現金700と転記。",
          "solvingSteps": [
            "仕訳作成",
            "左右の科目を開く",
            "同じ側に日付・金額・相手科目を記入",
            "差額で残高"
          ],
          "commonMistakes": [
            "元帳の借方と貸方を転記時に逆にしない。"
          ],
          "recall": {
            "prompt": "仕訳帳と総勘定元帳では、取引をどの順でまとめる？",
            "answer": "仕訳帳は日付順、総勘定元帳は勘定科目別。",
            "explanation": "仕訳帳から元帳へ転記して科目別残高を求める。",
            "relatedCardId": "fc046"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc06",
              "fc046",
              "fc047"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-005"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc06",
              "fc046",
              "fc047"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-005"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一4ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K02-02"
        },
        {
          "id": "read-K02-02",
          "legacySectionId": "lec-K02-02",
          "type": "core",
          "title": "補助簿",
          "syllabusIds": [
            "第一4イ"
          ],
          "explanation": "総勘定元帳の売掛金が10万円でも誰がいくら払うかは分かりません。そこで得意先別の売掛金元帳を使います。同様に全体の売上を日付順に詳しく追うのが売上帳、在庫の個数と原価を追うのが商品有高帳です。ひとつの取引が複数の補助簿に載ることがあります。",
          "detailNote": "補助簿には取引明細を時系列に記録する補助記入帳、特定科目の内訳を取引先や資産別に集める補助元帳があります。仕入帳、売上帳、現金出納帳、受取手形記入帳、売掛金元帳、固定資産台帳などを用途別に使います。",
          "mustMemorize": [
            "主要簿＝仕訳帳・総勘定元帳",
            "補助記入帳＝取引明細",
            "補助元帳＝内訳別の残高"
          ],
          "workedExample": "掛け仕入れ：仕入帳に商品内容、買掛金元帳に仕入先への債務、商品有高帳に受入原価と数量を記録。",
          "solvingSteps": [
            "何の内訳を知りたいか確認",
            "取引先・商品・資産などで選ぶ",
            "記帳後に元帳の残高と照合"
          ],
          "commonMistakes": [
            "1取引を補助簿1冊にしか記録できないとは限らない。"
          ],
          "recall": {
            "prompt": "商品の掛売上では、どの補助簿が関係する？",
            "answer": "売上帳・売掛金元帳・商品有高帳。",
            "explanation": "それぞれ販売明細、得意先別債権、商品在庫数量等を管理する。",
            "relatedCardId": "fc048"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc07",
              "fc048",
              "fc049"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-006"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc07",
              "fc048",
              "fc049"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-006"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一4イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K02-01",
          "nextPageId": "read-K02-02-x01"
        },
        {
          "id": "read-K02-02-x01",
          "type": "worked",
          "title": "一つの仕訳から帳簿へ",
          "syllabusIds": [
            "第一4ア",
            "第一4イ"
          ],
          "explanation": "仕訳を元帳へ移すと何が見えるか体験します。商品販売なら仕訳帳以外にも売上帳、売掛金元帳、商品有高帳を使える場面があります。",
          "mustMemorize": [
            "仕訳帳＝取引順",
            "元帳＝科目別",
            "補助簿＝詳細"
          ],
          "workedExample": "4/1現金売上2,000円、4/2交通費300円支払。現金元帳は4/1借方「売上」2,000、4/2貸方「旅費交通費」300、残高借方1,700。売上元帳貸方「現金」2,000。旅費交通費元帳借方「現金」300。",
          "solvingSteps": [
            "仕訳帳に2取引",
            "現金の増減を転記",
            "相手勘定にも転記",
            "残高を出す"
          ],
          "commonMistakes": [
            "現金元帳の摘要欄に現金と書かない。"
          ],
          "recall": {
            "prompt": "商品を掛けで販売した相手先ごとの未回収額はどの補助簿？",
            "answer": "売掛金元帳。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc06",
              "fc07",
              "fc046",
              "fc047",
              "fc048",
              "fc049"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-005",
              "q2-006"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc06",
              "fc07",
              "fc046",
              "fc047"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-005"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一4ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一4イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 3,
          "previousPageId": "read-K02-02",
          "nextPageId": "read-K02-03"
        },
        {
          "id": "read-K02-03",
          "legacySectionId": "lec-K02-03",
          "type": "core",
          "title": "証憑",
          "syllabusIds": [
            "第一5ア"
          ],
          "explanation": "証憑問題では、誰から誰へ発行した書類かを最初に見ます。自社宛の請求書は支払側、自社発行の領収証は受取側の可能性があります。納品や支払いの時点、消費税と合計欄も読みます。請求書が来ただけで二重に仕入を記録しないように、既に記帳済みか確認します。",
          "detailNote": "証憑は取引の裏付けです。領収書は受領、請求書は請求、納品書は引渡し、振込控は振込を確認します。自社が発行者か受取人か、取引日・名目・金額・税や支払条件の順に読み取ると、借貸判断が安定します。",
          "mustMemorize": [
            "証憑＝取引の裏付け資料",
            "請求書＝代金の請求",
            "領収書＝代金受領の証拠",
            "納品書＝引渡しの明細"
          ],
          "workedExample": "自社宛の備品納品・後日払請求書12,000円：借方備品12,000／貸方未払金12,000。",
          "solvingSteps": [
            "発行者・宛先",
            "取引日と内容",
            "税抜・税込",
            "支払手段",
            "既記帳の有無"
          ],
          "commonMistakes": [
            "請求書が来たことと現金で支払ったことを混同しない。"
          ],
          "recall": {
            "prompt": "納品書と領収書の役割の違いは？",
            "answer": "納品書は引渡しの明細、領収書は代金受領の証拠。",
            "explanation": "発行者・宛先・日付・内容・金額を見て自社の取引として読む。",
            "relatedCardId": "fc050"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc09",
              "fc050",
              "fc051"
            ],
            "journal": [
              "q086",
              "q087"
            ],
            "calculation": [],
            "q2": [
              "q2-003",
              "q2-008"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc09",
              "fc050",
              "fc051"
            ],
            "journal": [
              "q086",
              "q087"
            ],
            "calculation": [],
            "q2": [
              "q2-003"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一5ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K02-02-x01",
          "nextPageId": "read-K02-04"
        },
        {
          "id": "read-K02-04",
          "legacySectionId": "lec-K02-04",
          "type": "core",
          "title": "入金・出金・振替伝票",
          "syllabusIds": [
            "第一5イ"
          ],
          "explanation": "現金が入ったら入金伝票、現金が出たら出金伝票、現金が動かなければ振替伝票。伝票の相手科目から元の仕訳を復元できるようにします。現金と掛けが混在する商品販売は、全額掛けた後で一部回収する方法と分割する方法があるので指示を読みましょう。",
          "detailNote": "3伝票制では現金入金は入金伝票、現金出金は出金伝票、それ以外は振替伝票です。現金と掛けを含む取引の記録方法は問題指定に従います。入金伝票の相手科目は貸方、出金伝票の相手科目は借方です。",
          "mustMemorize": [
            "入金伝票＝現金借方の取引",
            "出金伝票＝現金貸方の取引",
            "振替伝票＝その他",
            "一部現金取引＝設問指示の方法"
          ],
          "workedExample": "売掛金4,000回収は入金伝票（売掛金4,000）。普通預金から買掛金を決済したときは振替伝票。",
          "solvingSteps": [
            "現金が増か減か不変か",
            "伝票を選ぶ",
            "相手科目を記入",
            "元の仕訳へ戻して検算"
          ],
          "commonMistakes": [
            "普通預金への入出金は現金の入金・出金伝票と同じではない。"
          ],
          "recall": {
            "prompt": "現金の増加を記録する3伝票制の伝票と記入相手は？",
            "answer": "入金伝票。相手は貸方勘定。",
            "explanation": "現金は借方となるので、入金伝票には相手勘定と金額を記入する。",
            "relatedCardId": "fc052"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc08",
              "fc052",
              "fc053"
            ],
            "journal": [
              "q088",
              "q089",
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-004",
              "q2-009"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc08",
              "fc052",
              "fc053"
            ],
            "journal": [
              "q088",
              "q089",
              "q090"
            ],
            "calculation": [],
            "q2": [
              "q2-004"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一5イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K02-03",
          "nextPageId": "read-K02-05"
        },
        {
          "id": "read-K02-05",
          "legacySectionId": "lec-K02-05",
          "type": "core",
          "title": "伝票の集計管理",
          "syllabusIds": [
            "第一5ウ"
          ],
          "explanation": "伝票が何十枚もあるとき、日付ごとに科目別の借方金額と貸方金額を集めると転記が減ります。現金が増えた額から減った額を引いた残高ではなく、それぞれを集計します。合計借方・合計貸方を一致させてから元帳へ移します。",
          "detailNote": "各伝票を集計する仕訳日計表を用いれば、同日内の取引を勘定別・貸借別にまとめて元帳へ転記できます。個別伝票の日付や相手科目、金額と集計値を照合して記帳漏れ・二重計上を防ぎます。",
          "mustMemorize": [
            "仕訳日計表＝伝票を一日単位で借貸別集計",
            "借方合計",
            "貸方合計"
          ],
          "workedExample": "現金売上500、回収800、通信費支払200なら日計表の現金は借方1,300、貸方200。差額1,100を直接両側合計欄に入れない。",
          "solvingSteps": [
            "伝票を仕訳に復元",
            "同じ勘定の同じ側を合算",
            "両側計を照合",
            "元帳へ転記"
          ],
          "commonMistakes": [
            "日計表は総額を記録する。残高だけで取引明細を消さない。"
          ],
          "recall": {
            "prompt": "仕訳日計表は何をまとめる？",
            "answer": "一定日の伝票を勘定科目別の借方・貸方金額に集計する。",
            "explanation": "作成した集計額を用いて総勘定元帳へ転記する。",
            "relatedCardId": "fc054"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc054",
              "fc055"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-007",
              "q2-009"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc054",
              "fc055"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-007"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一5ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 6,
          "previousPageId": "read-K02-04"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc06",
            "fc07",
            "fc08",
            "fc09",
            "fc046",
            "fc047",
            "fc048",
            "fc049",
            "fc050",
            "fc051",
            "fc052",
            "fc053",
            "fc054",
            "fc055"
          ],
          "journal": [
            "q086",
            "q087",
            "q088",
            "q089",
            "q090"
          ],
          "calculation": [],
          "q2": [
            "q2-003",
            "q2-004",
            "q2-005",
            "q2-006",
            "q2-007",
            "q2-008",
            "q2-009"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 0,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "仕訳から2つの元帳に転記し、伝票の種類を判定できる。"
    },
    {
      "id": "K03",
      "order": 3,
      "title": "K03 現金・預金・小口現金",
      "headline": "お金が動くときの記録",
      "intro": "現金・預金・小口現金の違いと、レジ締めで差額が出た場面を学ぶ。",
      "priority": "最重要",
      "estimatedReadMinutes": 30,
      "goal": "小切手の区別、過不足、報告・補給を説明できる。",
      "prerequisiteBlockIds": [
        "K02"
      ],
      "previousBlockId": "K02",
      "nextBlockId": "K04",
      "syllabusIds": [
        "第二1ア",
        "第二1イ",
        "第二1ウ",
        "第二1エ",
        "第二1オ",
        "第二1キ",
        "第二1ク"
      ],
      "pages": [
        {
          "id": "read-K03-01",
          "legacySectionId": "lec-K03-01",
          "type": "core",
          "title": "現金",
          "syllabusIds": [
            "第二1ア"
          ],
          "explanation": "簿記の現金は財布の紙幣・硬貨だけではありません。他人が振り出した小切手はすぐ換金できるため現金扱い。自社が小切手を発行して払うときは銀行の当座預金から引き落とされるため、当座預金の減少として処理します。2027年1月は手形・小切手を学習対象から外さないこと。",
          "detailNote": "現金は硬貨・紙幣と簿記上の通貨代用証券（他人振出小切手など）を含みます。自己振出小切手は通常、当座預金からの支払です。自己振出小切手を受け戻した場合は元の当座預金減少を取り消します。",
          "mustMemorize": [
            "現金＝通貨・通貨代用証券",
            "他人振出小切手＝現金",
            "自己振出小切手＝当座預金の支払",
            "自己振出小切手の受戻＝当座預金増"
          ],
          "workedExample": "得意先振出小切手5,000円受領なら借方現金5,000。自己振出小切手で支払えば貸方当座預金5,000。",
          "solvingSteps": [
            "振出人は誰か",
            "受領・支払・受戻のどれか",
            "該当する資産を増減"
          ],
          "commonMistakes": [
            "小切手は誰が振り出したかを確認する。"
          ],
          "recall": {
            "prompt": "以前自社が振り出した小切手を得意先から受け戻した場合、どの勘定が増える？",
            "answer": "当座預金。",
            "explanation": "まだ支払われていない自己振出小切手を回収すれば、以前の当座預金減少を取り消す。",
            "relatedCardId": "fc056"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc10",
              "fc056",
              "fc057"
            ],
            "journal": [
              "q01",
              "q11",
              "q091",
              "q092"
            ],
            "calculation": [
              "c025"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc10",
              "fc056",
              "fc057"
            ],
            "journal": [
              "q01",
              "q11",
              "q091"
            ],
            "calculation": [
              "c025"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K03-02"
        },
        {
          "id": "read-K03-02",
          "legacySectionId": "lec-K03-02",
          "type": "core",
          "title": "現金出納帳",
          "syllabusIds": [
            "第二1イ"
          ],
          "explanation": "出納帳を1行ずつ追う練習をします。開始時に3,000円、入金2,000円なら5,000円、支払800円なら4,200円。現金を伴わない掛売上は記入しません。現物の金額と比較して過不足を調べます。",
          "detailNote": "現金出納帳は現金の増減を日付順に記入し、取引のつど現在の残高を把握します。前期繰越残高に収入を足し、支出を引くと期末残高が得られます。",
          "mustMemorize": [
            "現金出納帳＝現金収入・支出・残高の明細",
            "前期繰越",
            "次期繰越"
          ],
          "workedExample": "繰越4,000、現金売上1,500、交通費500なら4,000＋1,500－500＝5,000円。",
          "solvingSteps": [
            "前残高確認",
            "現金の入金を加算",
            "出金を減算",
            "取引ごとに残高記入"
          ],
          "commonMistakes": [
            "掛売上や普通預金だけの取引は現金出納帳の対象ではない。"
          ],
          "recall": {
            "prompt": "現金出納帳の期末残高はどう求める？",
            "answer": "前残高＋入金－出金。",
            "explanation": "帳簿と実際有高の差があれば現金過不足処理を行う。",
            "relatedCardId": "fc058"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc058"
            ],
            "journal": [],
            "calculation": [
              "c01"
            ],
            "q2": [
              "q2-010"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc058"
            ],
            "journal": [],
            "calculation": [
              "c01"
            ],
            "q2": [
              "q2-010"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K03-01",
          "nextPageId": "read-K03-03"
        },
        {
          "id": "read-K03-03",
          "legacySectionId": "lec-K03-03",
          "type": "core",
          "title": "現金過不足",
          "syllabusIds": [
            "第二1ウ"
          ],
          "explanation": "レジ締めで実際が帳簿より少ないとき、現金を減らして差を現金過不足に預けます。原因が見つかればそこから本来の費用等へ移すだけです。原因不明のまま年度末になったら、足りない残りを雑損、多い残りを雑益とし、仮の現金過不足を消します。",
          "detailNote": "実際有高と帳簿残高が一致しない場合、実際有高に合わせて現金帳簿を修正し差額を現金過不足へ入れます。原因判明時は該当科目、決算で原因不明の残額は雑損・雑益へ振り替えます。",
          "mustMemorize": [
            "現金過不足＝原因不明の差額を一時保留",
            "現金不足＝現金を減額",
            "現金超過＝現金を増額",
            "雑損・雑益＝決算時不明残額"
          ],
          "workedExample": "帳簿8,000、実際7,500：借方現金過不足500／貸方現金500。後に交通費300の未記帳が判明：借方旅費交通費300／貸方現金過不足300。決算残額200は雑損へ。",
          "solvingSteps": [
            "実際－帳簿を計算",
            "実際に現金残高を合わせる",
            "原因分を振替",
            "決算不明残額を処理"
          ],
          "commonMistakes": [
            "不足を確認した後、同じ現金を再び減らさない。"
          ],
          "recall": {
            "prompt": "帳簿現金10,000円、実際現金10,400円。発見時の仕訳は？",
            "answer": "借方：現金400／貸方：現金過不足400。",
            "explanation": "超過分だけ帳簿残高を実際額へ増やし、差の原因が判明するまで仮記録する。",
            "relatedCardId": "fc059"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc11",
              "fc059",
              "fc060"
            ],
            "journal": [
              "q12",
              "q31",
              "q32",
              "q093",
              "q094",
              "q095"
            ],
            "calculation": [
              "c02",
              "c026"
            ],
            "q2": [
              "q2-013"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc11",
              "fc059",
              "fc060"
            ],
            "journal": [
              "q12",
              "q31",
              "q32"
            ],
            "calculation": [
              "c02",
              "c026"
            ],
            "q2": [
              "q2-013"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K03-02",
          "nextPageId": "read-K03-04"
        },
        {
          "id": "read-K03-04",
          "legacySectionId": "lec-K03-04",
          "type": "core",
          "title": "当座預金・他の預貯金・複数口座管理",
          "syllabusIds": [
            "第二1エ"
          ],
          "explanation": "普通預金は日常の振込み等、当座預金は小切手等の決済口座、定期預金は期間を定めて預ける預金です。同じ銀行でも科目が違えば区別します。当座借越契約で支払が残高を上回る場合、超過分は銀行から借りている状態。設問が一勘定制なら期中の貸方残高を決算で振り替えます。",
          "detailNote": "当座・普通・定期などの銀行預金は資産です。口座別の指定があるときは銀行名付き科目等で管理します。当座借越契約で残高以上に支払った場合、負債の当座借越の処理や期末振替を問題の方法に従って行います。",
          "mustMemorize": [
            "普通預金・当座預金・定期預金＝資産",
            "当座借越＝負債",
            "一勘定制＝期中は指定の預金勘定で処理"
          ],
          "workedExample": "普通預金10,000を当座預金へ移動：借方当座預金10,000／貸方普通預金10,000。借越契約は預金のマイナスを負債として把握するための仕組み。",
          "solvingSteps": [
            "対象口座確認",
            "振替元と先",
            "残高超過の有無",
            "指定方式で借越処理"
          ],
          "commonMistakes": [
            "普通預金を借入金扱いしない。借越は負債。"
          ],
          "recall": {
            "prompt": "普通預金口座から当座預金へ1,000円を移した仕訳は？",
            "answer": "借方：当座預金1,000／貸方：普通預金1,000。",
            "explanation": "資産内の移動。複数口座の勘定科目が指定されれば口座別に用いる。",
            "relatedCardId": "fc061"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc061",
              "fc062"
            ],
            "journal": [
              "q08",
              "q092",
              "q096",
              "q097",
              "q098",
              "q099",
              "q100",
              "q61"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc061",
              "fc062"
            ],
            "journal": [
              "q08",
              "q092",
              "q096"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K03-03",
          "nextPageId": "read-K03-05"
        },
        {
          "id": "read-K03-05",
          "legacySectionId": "lec-K03-05",
          "type": "core",
          "title": "当座預金出納帳",
          "syllabusIds": [
            "第二1オ"
          ],
          "explanation": "預金出納帳は口座の動きを日付順に並べる表です。小切手を振り出せば支払、現金を銀行に預ければ入金。帳簿上の記帳と銀行への実際の決済時期が異なる場合もあるので、問題文の記帳条件に沿います。",
          "detailNote": "当座預金出納帳は当座預金の入出金と残高を記録します。小切手振出、預入、振込などを日付順に追い、複数口座があれば口座別の取引を混同しないようにします。",
          "mustMemorize": [
            "当座預金出納帳＝当座預金の増減明細",
            "自己振出小切手＝出金の原因"
          ],
          "workedExample": "前残高18,000、入金3,000、自己振出小切手による支払5,000なら残高16,000円。",
          "solvingSteps": [
            "口座を特定",
            "入出金を分類",
            "前残高から順に加減",
            "当座借越か確認"
          ],
          "commonMistakes": [
            "銀行勘定調整表はこの3級範囲には含めない。"
          ],
          "recall": {
            "prompt": "当座預金出納帳で自己振出小切手の支払いはどの欄？",
            "answer": "支出欄。",
            "explanation": "当座預金から支払われる予定なので帳簿残高から減らす。",
            "relatedCardId": "fc063"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc063",
              "fc064"
            ],
            "journal": [],
            "calculation": [
              "c027"
            ],
            "q2": [
              "q2-011"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc063",
              "fc064"
            ],
            "journal": [],
            "calculation": [
              "c027"
            ],
            "q2": [
              "q2-011"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K03-04",
          "nextPageId": "read-K03-06"
        },
        {
          "id": "read-K03-06",
          "legacySectionId": "lec-K03-06",
          "type": "core",
          "title": "小口現金",
          "syllabusIds": [
            "第二1キ"
          ],
          "explanation": "小口現金は、細かい交通費などを担当者へ前渡しする資産です。担当者の報告を受けて費用を認識します。定額資金前渡法は毎回使った分を補給して所定の額に戻す方法。報告と補給が同時なら小口現金の減増が相殺され、費用／現金などの仕訳でまとめる場合もあります。",
          "detailNote": "少額経費を支払う専用の資金です。設定時には小口現金を増やし、係の報告により使用内容を費用へ振り替えます。定額資金前渡法では使用額と同じだけを補給します。報告と補給が同時か後日かで仕訳が変わります。",
          "mustMemorize": [
            "小口現金＝少額支払用の資産",
            "定額資金前渡法＝使用額を補給",
            "報告時＝費用計上"
          ],
          "workedExample": "資金前渡10,000、報告交通費3,000・通信費1,000なら補給4,000。報告のみでは小口現金を4,000減らし、補給で4,000増やす。",
          "solvingSteps": [
            "前渡時の資産増加",
            "使用内訳を集計",
            "報告時に費用計上",
            "補給時に資産増加"
          ],
          "commonMistakes": [
            "既に報告した費用を補給時にも二重計上しない。"
          ],
          "recall": {
            "prompt": "定額資金前渡法で資金10,000円、使用額2,700円。補給額は？",
            "answer": "2,700円。",
            "explanation": "使用額と同額を補給して定額へ戻す。",
            "relatedCardId": "fc065"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc065",
              "fc066"
            ],
            "journal": [
              "q33",
              "q63",
              "q101",
              "q102"
            ],
            "calculation": [],
            "q2": [
              "q2-012"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc065",
              "fc066"
            ],
            "journal": [
              "q33",
              "q63",
              "q101"
            ],
            "calculation": [],
            "q2": [
              "q2-012"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 6,
          "previousPageId": "read-K03-05",
          "nextPageId": "read-K03-07"
        },
        {
          "id": "read-K03-07",
          "legacySectionId": "lec-K03-07",
          "type": "core",
          "title": "小口現金出納帳",
          "syllabusIds": [
            "第二1ク"
          ],
          "explanation": "出納帳の支払総額と用途別の合計が一致するか確認します。交通費500円、消耗品200円、通信費100円なら支払800円。前渡3,000円なら残額2,200円です。報告に基づき用途ごとに費用へ振り替えます。",
          "detailNote": "小口現金出納帳は担当者の受領額と支出額に加え、支払内容を交通費・通信費・消耗品費など用途別に整理できます。用途別集計額から仕訳を作り、残高を確認します。",
          "mustMemorize": [
            "小口現金出納帳＝前渡・支払・用途・残高",
            "内訳欄＝費用別集計"
          ],
          "workedExample": "受け取った定額8,000円、交通費1,200、通信費800の場合、支払合計2,000、残額6,000円。",
          "solvingSteps": [
            "受入記入",
            "支払と用途を記録",
            "用途別合計＝支払合計",
            "残高・補給額算定"
          ],
          "commonMistakes": [
            "内訳金額の合計と支出合計の一致を検算する。"
          ],
          "recall": {
            "prompt": "小口現金出納帳の支払内訳欄に分けて記入する目的は？",
            "answer": "費用科目ごとの合計を求めるため。",
            "explanation": "交通費・通信費などへ分類し、報告時に仕訳へ反映できる。",
            "relatedCardId": "fc067"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc067"
            ],
            "journal": [
              "q63"
            ],
            "calculation": [
              "c028"
            ],
            "q2": [
              "q2-012"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc067"
            ],
            "journal": [
              "q63"
            ],
            "calculation": [
              "c028"
            ],
            "q2": [
              "q2-012"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1ク",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 7,
          "previousPageId": "read-K03-06"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc10",
            "fc11",
            "fc056",
            "fc057",
            "fc058",
            "fc059",
            "fc060",
            "fc061",
            "fc062",
            "fc063",
            "fc064",
            "fc065",
            "fc066",
            "fc067"
          ],
          "journal": [
            "q01",
            "q08",
            "q11",
            "q12",
            "q31",
            "q32",
            "q33",
            "q63",
            "q091",
            "q092",
            "q093",
            "q094",
            "q095",
            "q096",
            "q097",
            "q098",
            "q099",
            "q100",
            "q101",
            "q102"
          ],
          "calculation": [
            "c01",
            "c02",
            "c025",
            "c026",
            "c027",
            "c028"
          ],
          "q2": [
            "q2-010",
            "q2-011",
            "q2-012",
            "q2-013"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "小切手の区別、過不足、報告・補給を説明できる。"
    },
    {
      "id": "K04",
      "order": 4,
      "title": "K04 商品売買・掛取引",
      "headline": "商品を売る・買う",
      "intro": "店の一番基本の取引。三分法から掛取引、返品、カード売上へ。",
      "priority": "最重要",
      "estimatedReadMinutes": 30,
      "goal": "購入、販売、回収、支払、返品の基本仕訳を自力で作れる。",
      "prerequisiteBlockIds": [
        "K03"
      ],
      "previousBlockId": "K03",
      "nextBlockId": "K05",
      "syllabusIds": [
        "第二3ア",
        "第二3イ",
        "第二6ア",
        "第二9ア",
        "第二9エ",
        "第二9カ"
      ],
      "pages": [
        {
          "id": "read-K04-04",
          "legacySectionId": "lec-K04-04",
          "type": "core",
          "title": "商品売買（三分法）",
          "syllabusIds": [
            "第二9ア"
          ],
          "explanation": "商品を買うと仕入、売ると売上。決算まで商品勘定をその都度増減させないのが三分法です。期末に売れ残った商品は資産の繰越商品として残し、売れた分だけを売上原価にします。仕入の引取運賃が自社負担なら商品を手に入れるための原価、販売時の自社発送費は別の費用です。",
          "detailNote": "三分法は商品売買に仕入、売上、繰越商品を使います。通常の仕入・販売時は仕入勘定と売上勘定に記録し、決算時に期首・期末棚卸により売上原価を求めます。仕入付随費用で当社負担のものは取得原価に含めます。",
          "mustMemorize": [
            "三分法＝仕入・売上・繰越商品",
            "仕入諸掛＝取得に必要な自社負担費用",
            "売上原価＝期首商品＋純仕入－期末商品"
          ],
          "workedExample": "商品本体10,000＋自社負担の引取運賃500を現金購入：借方仕入10,500／貸方現金10,500。",
          "solvingSteps": [
            "購入と販売を仕入・売上に記帳",
            "返品等を差引",
            "期末在庫計算",
            "決算で原価算定"
          ],
          "commonMistakes": [
            "売上時に三分法の期中仕訳で売上原価を別途計上しない。"
          ],
          "recall": {
            "prompt": "当社が仕入時の引取運賃を負担した。どの科目？",
            "answer": "仕入。",
            "explanation": "商品取得に直接必要な費用は取得原価に含める。販売側で負担した発送費とは区別する。",
            "relatedCardId": "fc074"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc12",
              "fc074",
              "fc075"
            ],
            "journal": [
              "q02",
              "q13",
              "q34",
              "q103",
              "q104",
              "q105",
              "q106",
              "q119",
              "q107",
              "q108",
              "q30",
              "q53",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c029"
            ],
            "q2": [
              "q2-008"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc12",
              "fc074",
              "fc075"
            ],
            "journal": [
              "q02",
              "q13",
              "q34"
            ],
            "calculation": [
              "c029"
            ],
            "q2": [
              "q2-008"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K04-01"
        },
        {
          "id": "read-K04-01",
          "legacySectionId": "lec-K04-01",
          "type": "core",
          "title": "売掛金・買掛金",
          "syllabusIds": [
            "第二3ア"
          ],
          "explanation": "掛け販売は「商品を渡すのは今、代金を受け取るのは後」。販売時に売上と売掛金を記録し、入金時は売掛金を減らすだけです。掛け仕入も同様、仕入時点で仕入と買掛金、支払時は買掛金減少。二度売上や仕入を計上しません。",
          "detailNote": "商品取引の代金を後日決済する掛け取引では、販売時に売掛金（資産）、仕入時に買掛金（負債）を使います。回収・支払時は対応する債権債務が減少します。",
          "mustMemorize": [
            "売掛金＝商品販売の未回収債権",
            "買掛金＝商品仕入の未払債務"
          ],
          "workedExample": "掛け販売5,000：借方売掛金5,000／貸方売上5,000。3,000を振込回収：借方普通預金3,000／貸方売掛金3,000。残額2,000円。",
          "solvingSteps": [
            "販売・仕入時の仕訳",
            "回収・支払時に残高消去",
            "残額を計算"
          ],
          "commonMistakes": [
            "回収は売上の再計上ではない。"
          ],
          "recall": {
            "prompt": "現金ではなく掛けで商品を売ったときの資産は？",
            "answer": "売掛金。",
            "explanation": "売上代金の受取権。代金を受け取ると売掛金を減らす。",
            "relatedCardId": "fc068"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc068",
              "fc069"
            ],
            "journal": [
              "q02",
              "q03",
              "q34",
              "q103",
              "q104",
              "q113",
              "q114",
              "q120"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc068",
              "fc069"
            ],
            "journal": [
              "q02",
              "q03",
              "q34"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二3ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K04-04",
          "nextPageId": "read-K04-03"
        },
        {
          "id": "read-K04-03",
          "legacySectionId": "lec-K04-03",
          "type": "core",
          "title": "クレジット売掛金",
          "syllabusIds": [
            "第二6ア"
          ],
          "explanation": "カード決済は、客に売った代金が後で信販会社などから入る取引です。手数料が差し引かれても売上は商品の販売額です。販売時に手数料を計上する指示なら売上全額と手数料分、実際に受け取る債権額を分けます。",
          "detailNote": "カード販売では顧客でなく信販会社等から受け取る代金なのでクレジット売掛金を使います。手数料を販売時に差し引くか入金時に計上するかは問題指定によります。",
          "mustMemorize": [
            "クレジット売掛金＝信販会社等への債権",
            "支払手数料＝費用",
            "入金時＝債権消去"
          ],
          "workedExample": "税なし、売上30,000、販売時手数料2%なら借方クレジット売掛金29,400・支払手数料600／貸方売上30,000。入金で債権の残高を消す。",
          "solvingSteps": [
            "販売額×料率",
            "販売額－手数料",
            "売上全額を貸方",
            "入金時の処理"
          ],
          "commonMistakes": [
            "指定が販売時なら入金時に再び手数料を計上しない。"
          ],
          "recall": {
            "prompt": "販売時にクレジット手数料を差し引く方式で、売上10,000円・手数料2%のクレジット売掛金は？",
            "answer": "9,800円。",
            "explanation": "借方：クレジット売掛金9,800、支払手数料200／貸方：売上10,000（税考慮なし）。",
            "relatedCardId": "fc072"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc13",
              "fc072",
              "fc073"
            ],
            "journal": [
              "q37",
              "q115",
              "q116",
              "q117",
              "q118"
            ],
            "calculation": [
              "c03",
              "c031"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc13",
              "fc072",
              "fc073"
            ],
            "journal": [
              "q37",
              "q115",
              "q116"
            ],
            "calculation": [
              "c03",
              "c031"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二6ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K04-01",
          "nextPageId": "read-K04-02"
        },
        {
          "id": "read-K04-02",
          "legacySectionId": "lec-K04-02",
          "type": "core",
          "title": "売掛金元帳・買掛金元帳",
          "syllabusIds": [
            "第二3イ"
          ],
          "explanation": "A商店とB商店の売掛金は同じ資産ですが、どちらが支払ったのか区別します。Aの売掛金を振込回収したらAの残高だけを減らします。総勘定元帳の売掛金残高は、各得意先の残高を全部合わせた値と一致するはずです。買掛金は仕入先別で考えます。",
          "detailNote": "売掛金元帳は得意先別に売掛金の発生・回収・残高、買掛金元帳は仕入先別に買掛金の発生・支払・残高を記録します。各取引先残高の合計は通常、総勘定元帳の対応科目残高に一致します。",
          "mustMemorize": [
            "売掛金元帳＝得意先別",
            "買掛金元帳＝仕入先別",
            "統制勘定＝総勘定元帳の対応科目"
          ],
          "workedExample": "得意先Aの掛売3,000・回収1,000、Bの掛売4,000なら売掛金合計6,000円（A2,000＋B4,000）。",
          "solvingSteps": [
            "相手先を特定",
            "発生・決済を記入",
            "取引先別残高の合計",
            "総勘定元帳と照合"
          ],
          "commonMistakes": [
            "取引先ごとの相殺や集計を誤らない。"
          ],
          "recall": {
            "prompt": "売掛金元帳の得意先別残高合計は、通常どの元帳残高と一致する？",
            "answer": "総勘定元帳の売掛金残高。",
            "explanation": "個別明細の合計を管理科目の残高と照合する。",
            "relatedCardId": "fc070"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc070",
              "fc071"
            ],
            "journal": [],
            "calculation": [
              "c030"
            ],
            "q2": [
              "q2-014",
              "q2-015"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc070",
              "fc071"
            ],
            "journal": [],
            "calculation": [
              "c030"
            ],
            "q2": [
              "q2-014"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二3イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K04-03",
          "nextPageId": "read-K04-05"
        },
        {
          "id": "read-K04-05",
          "legacySectionId": "lec-K04-05",
          "type": "core",
          "title": "仕入返品・売上返品",
          "syllabusIds": [
            "第二9エ"
          ],
          "explanation": "掛け仕入の返品で代金を払わなくてよくなったなら、買掛金が減るので借方へ。仕入を取り消すので貸方へ。同じように掛け売上の返品は売上を借方、売掛金を貸方にします。すでに現金で支払済みなら返金方法に応じて相手科目を変えます。",
          "detailNote": "返品時は返品額に対応する元の取引を取り消します。仕入返品では仕入の減少、売上返品では売上の減少。決済済みか掛けのままか、税抜方式かどうかも確認します。",
          "mustMemorize": [
            "仕入返品＝仕入の取消",
            "売上返品＝売上の取消",
            "純仕入・純売上＝返品等控除後"
          ],
          "workedExample": "掛け売上2,000のうち500返品：借方売上500／貸方売掛金500。税が別指定なら税額の取消しも行う。",
          "solvingSteps": [
            "元の取引確認",
            "返品金額",
            "元の科目を反対側",
            "未決済・返金済みを確認"
          ],
          "commonMistakes": [
            "返品を新しい費用・収益にせず、元取引を逆にする。"
          ],
          "recall": {
            "prompt": "掛け仕入れの返品300円の仕訳は？",
            "answer": "借方：買掛金300／貸方：仕入300。",
            "explanation": "仕入時の仕訳を返品分だけ逆にする。",
            "relatedCardId": "fc076"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc076",
              "fc077"
            ],
            "journal": [
              "q35",
              "q36",
              "q109",
              "q110",
              "q111",
              "q112"
            ],
            "calculation": [],
            "q2": [
              "q2-016",
              "q2-017"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc076",
              "fc077"
            ],
            "journal": [
              "q35",
              "q36",
              "q109"
            ],
            "calculation": [],
            "q2": [
              "q2-016"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K04-02",
          "nextPageId": "read-K04-05-x01"
        },
        {
          "id": "read-K04-05-x01",
          "type": "worked",
          "title": "仕入諸掛・発送費・立替の対比",
          "syllabusIds": [
            "第二9ア",
            "第二9エ",
            "第二9カ"
          ],
          "explanation": "「送料」と書かれていても、いつ誰が負担するかで科目が違います。自社負担の仕入時引取運賃は取得原価に含める。販売時に自社が負担する発送費は費用（発送費など指定科目）、相手負担を立替えたら立替金等で処理します。",
          "mustMemorize": [
            "仕入時の自社負担＝仕入原価",
            "販売時の自社負担＝発送費等",
            "相手負担＝立替金等"
          ],
          "workedExample": "掛仕入10,000円、自社負担引取運賃500円を現金払い→借方 仕入10,500／貸方 買掛金10,000・現金500。販売時、自社負担発送費500円を現金払い→借方 発送費500／貸方 現金500。",
          "solvingSteps": [
            "仕入か販売か",
            "誰の負担か",
            "支払方法",
            "科目指定"
          ],
          "commonMistakes": [
            "仕入運賃をすべて費用の発送費にしない。"
          ],
          "recall": {
            "prompt": "商品の掛仕入8,000円に自社負担引取運賃300円を現金払いした。仕入額は？",
            "answer": "8,300円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc12",
              "fc074",
              "fc075",
              "fc076",
              "fc077",
              "fc078"
            ],
            "journal": [
              "q02",
              "q13",
              "q34",
              "q35",
              "q36",
              "q103",
              "q104",
              "q105",
              "q106",
              "q109",
              "q110",
              "q111",
              "q112",
              "q119",
              "q107",
              "q108",
              "q30",
              "q53",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c029"
            ],
            "q2": [
              "q2-016",
              "q2-017",
              "q2-008"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc12",
              "fc074",
              "fc075",
              "fc076"
            ],
            "journal": [
              "q02",
              "q13",
              "q34"
            ],
            "calculation": [
              "c029"
            ],
            "q2": [
              "q2-016"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9カ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 6,
          "previousPageId": "read-K04-05",
          "nextPageId": "read-K04-06"
        },
        {
          "id": "read-K04-06",
          "legacySectionId": "lec-K04-06",
          "type": "core",
          "title": "仕入帳・売上帳",
          "syllabusIds": [
            "第二9カ"
          ],
          "explanation": "売上帳・仕入帳は商品取引の明細を管理する帳簿です。現金売上も掛売上も売上帳に記載しますが、固定資産を売った場合は通常の商品販売ではないため売上帳の対象としません。返品を減額して純額を求めます。",
          "detailNote": "仕入帳は仕入商品の明細、売上帳は販売商品の明細を日付や相手先とともに記録します。現金・掛けの両方が対象で、返品なども記録して純額を求めます。",
          "mustMemorize": [
            "仕入帳＝商品仕入明細",
            "売上帳＝商品売上明細",
            "純額＝総額－返品等"
          ],
          "workedExample": "仕入帳でA社より6,000、B社より4,000仕入、A社へ800返品なら純仕入9,200円。",
          "solvingSteps": [
            "商品取引か確認",
            "数量×単価",
            "返品を別記",
            "純額集計"
          ],
          "commonMistakes": [
            "商品有高帳では原価数量、売上帳では売上金額を追うため同じ数値にならないことがある。"
          ],
          "recall": {
            "prompt": "仕入帳・売上帳に掛け取引のみを記入する？",
            "answer": "通常、現金取引も掛け取引も記入する。",
            "explanation": "仕入・販売の内訳を記録する補助記入帳であり、決済方法は摘要等で区別する。",
            "relatedCardId": "fc078"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc078"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-016",
              "q2-017"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc078"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-016"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9カ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 7,
          "previousPageId": "read-K04-05-x01"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc12",
            "fc13",
            "fc068",
            "fc069",
            "fc070",
            "fc071",
            "fc072",
            "fc073",
            "fc074",
            "fc075",
            "fc076",
            "fc077",
            "fc078"
          ],
          "journal": [
            "q02",
            "q03",
            "q13",
            "q34",
            "q35",
            "q36",
            "q37",
            "q103",
            "q104",
            "q105",
            "q106",
            "q107",
            "q108",
            "q109",
            "q110",
            "q111",
            "q112",
            "q113",
            "q114",
            "q115",
            "q116",
            "q117",
            "q118",
            "q119",
            "q120"
          ],
          "calculation": [
            "c03",
            "c029",
            "c030",
            "c031"
          ],
          "q2": [
            "q2-014",
            "q2-015",
            "q2-016",
            "q2-017"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "購入、販売、回収、支払、返品の基本仕訳を自力で作れる。"
    },
    {
      "id": "K05",
      "order": 5,
      "title": "K05 その他の債権債務",
      "headline": "商品以外の後払い・先払い",
      "intro": "似た名前を相手側・目的・確定時期で見分ける。",
      "priority": "最重要",
      "estimatedReadMinutes": 30,
      "goal": "6つの仮・前・立替/預り勘定と未収未払を区別し、利息を計算できる。",
      "prerequisiteBlockIds": [
        "K04"
      ],
      "previousBlockId": "K04",
      "nextBlockId": "K06",
      "syllabusIds": [
        "第二4ア",
        "第二4イ",
        "第二4ウ",
        "第二4オ",
        "第二4カ",
        "第二4キ",
        "第二4ク"
      ],
      "pages": [
        {
          "id": "read-K05-01",
          "legacySectionId": "lec-K05-01",
          "type": "core",
          "title": "貸付金・借入金",
          "syllabusIds": [
            "第二4ア"
          ],
          "explanation": "貸す側は将来元本を返してもらう権利、借りる側は返す義務。利息を受け取るのは収益、払うのは費用です。元本を返した分は利益計算に入りません。月割条件なら1年の利息を出して12で割り、経過月数を掛けます。",
          "detailNote": "貸付金は貸した元本を回収する権利、借入金は借りた元本を返す義務です。利息は元本と分けて収益・費用に記録します。月割指定では元本×年利率×月数÷12です。",
          "mustMemorize": [
            "貸付金＝資産",
            "借入金＝負債",
            "受取利息＝収益",
            "支払利息＝費用",
            "元本×年利×月数÷12"
          ],
          "workedExample": "元本80,000円、年利3%、3か月なら利息600円。会社が借り手なら返済時に借入金80,000と支払利息600を借方。",
          "solvingSteps": [
            "会社が貸手か借手か",
            "元本と利息を分ける",
            "利息計算",
            "各科目記帳"
          ],
          "commonMistakes": [
            "元本返済と利息支払は別科目。"
          ],
          "recall": {
            "prompt": "貸付金と借入金の分類は？",
            "answer": "貸付金は資産、借入金は負債。",
            "explanation": "貸す側は返してもらう権利、借りる側は返す義務をもつ。",
            "relatedCardId": "fc079"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc079",
              "fc080"
            ],
            "journal": [
              "q06",
              "q21",
              "q22",
              "q121",
              "q122",
              "q123"
            ],
            "calculation": [
              "c04"
            ],
            "q2": [
              "q2-018"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc079",
              "fc080"
            ],
            "journal": [
              "q06",
              "q21",
              "q22"
            ],
            "calculation": [
              "c04"
            ],
            "q2": [
              "q2-018"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K05-02"
        },
        {
          "id": "read-K05-02",
          "legacySectionId": "lec-K05-02",
          "type": "core",
          "title": "未収入金・未払金",
          "syllabusIds": [
            "第二4イ"
          ],
          "explanation": "同じ後払いでも「商品そのものの売買か」が判断の分かれ目です。売るための商品なら売掛金・買掛金、店で使う備品の売却・購入なら未収入金・未払金。なお継続的な家賃や利息の当期分未回収・未払はK14で経過勘定として学びます。",
          "detailNote": "未収入金は商品以外の資産売却等の代金が未回収の場合、未払金は商品以外の購入等の代金が未払いの場合に使います。通常の掛け商品売買では売掛金・買掛金です。",
          "mustMemorize": [
            "未収入金＝商品売買以外の未回収代金",
            "未払金＝商品売買以外の未払代金",
            "売掛金・買掛金との区別"
          ],
          "workedExample": "備品を10,000円で購入し代金後日払：借方備品10,000／貸方未払金10,000。",
          "solvingSteps": [
            "対象物の用途確認",
            "受取権か支払義務か",
            "決済時に消す"
          ],
          "commonMistakes": [
            "未払金と未払費用は別。前者は購入債務等、後者は期間費用の未払分。"
          ],
          "recall": {
            "prompt": "備品を売って代金を後日受け取る場合の債権は？",
            "answer": "未収入金。",
            "explanation": "商品売買の掛け代金ではないので売掛金を使用しない。",
            "relatedCardId": "fc081"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc14",
              "fc081",
              "fc082"
            ],
            "journal": [
              "q19",
              "q20",
              "q124",
              "q125",
              "q126"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc14",
              "fc081",
              "fc082"
            ],
            "journal": [
              "q19",
              "q20",
              "q124"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K05-01",
          "nextPageId": "read-K05-03"
        },
        {
          "id": "read-K05-03",
          "legacySectionId": "lec-K05-03",
          "type": "core",
          "title": "前払金・前受金",
          "syllabusIds": [
            "第二4ウ"
          ],
          "explanation": "商品を注文して内金だけ渡した時点で商品はまだ手に入りません。支払額は前払金という資産。売手が内金を受け取ったなら、まだ商品を渡す義務があるので前受金という負債です。商品受け渡しで初めて全額の仕入・売上にし、内金を差し引きます。",
          "detailNote": "前払金は受取前に渡した代金、前受金は引渡前に受け取った代金を示します。引渡時に売上や仕入を全額認識し、既存の前払・前受の残高を消します。",
          "mustMemorize": [
            "前払金＝渡した内金",
            "前受金＝受け取った内金",
            "前払費用・前受収益とは区別"
          ],
          "workedExample": "商品代8,000、前払2,000、残額掛け：借方仕入8,000／貸方前払金2,000・買掛金6,000。",
          "solvingSteps": [
            "先に内金を記帳",
            "引渡時に売上・仕入全額",
            "内金を反対側で消す",
            "残額の決済"
          ],
          "commonMistakes": [
            "前払金の支払時にまだ仕入を記録しない。"
          ],
          "recall": {
            "prompt": "商品を受け取る前に代金の一部を渡した場合の資産は？",
            "answer": "前払金。",
            "explanation": "手付金等を先に渡したことで商品を受け取る権利をもつ。",
            "relatedCardId": "fc083"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc083",
              "fc084"
            ],
            "journal": [
              "q09",
              "q14",
              "q38",
              "q39",
              "q127",
              "q128",
              "q129",
              "q130"
            ],
            "calculation": [
              "c032"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc083",
              "fc084"
            ],
            "journal": [
              "q09",
              "q14",
              "q38"
            ],
            "calculation": [
              "c032"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K05-02",
          "nextPageId": "read-K05-04"
        },
        {
          "id": "read-K05-04",
          "legacySectionId": "lec-K05-04",
          "type": "core",
          "title": "立替金・預り金",
          "syllabusIds": [
            "第二4オ"
          ],
          "explanation": "従業員本人が負担する代金を会社が先に払えば、会社は返してもらえるので立替金。給与から従業員の税金を預かれば、後で納付する義務があるので預り金です。会社の費用と本人負担の金額を分けます。",
          "detailNote": "立替金は他人の負担額を会社が一時的に支払ったことで生じる資産、預り金は他人のために受け取った金額で負債です。精算・納付時に対応する残高を減らします。",
          "mustMemorize": [
            "立替金＝他人負担を一時支払う資産",
            "預り金＝他人への納付等の義務",
            "従業員立替金・所得税預り金"
          ],
          "workedExample": "従業員の負担する金額1,200円を会社が現金で立替：借方立替金1,200／貸方現金1,200。後日回収すれば逆方向。",
          "solvingSteps": [
            "誰の負担か決める",
            "先に払ったか預かったか",
            "立替回収・預り納付で消去"
          ],
          "commonMistakes": [
            "会社負担費用と他人負担分を分ける。"
          ],
          "recall": {
            "prompt": "従業員が負担すべき金額を会社が立て替えた。何の勘定？",
            "answer": "立替金。",
            "explanation": "会社は従業員に対する回収権を得る。全額を会社費用にしない。",
            "relatedCardId": "fc085"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc085",
              "fc086"
            ],
            "journal": [
              "q64",
              "q131",
              "q132"
            ],
            "calculation": [
              "c033"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc085",
              "fc086"
            ],
            "journal": [
              "q64",
              "q131",
              "q132"
            ],
            "calculation": [
              "c033"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K05-03",
          "nextPageId": "read-K05-05"
        },
        {
          "id": "read-K05-05",
          "legacySectionId": "lec-K05-05",
          "type": "core",
          "title": "仮払金・仮受金",
          "syllabusIds": [
            "第二4カ"
          ],
          "explanation": "分からない金額を無理に費用や売上へ入れないための一時的な科目です。出張前の概算払は仮払金、振込の内容が不明なら仮受金。目的が分かったとき、正しい勘定科目に全額を移します。実費が概算より少なければ返金を受けます。",
          "detailNote": "仮払金は用途・金額の内訳確定前に支払った金額、仮受金は内容不明の受領額です。精算・内容判明時には仮勘定を消去し、実際の科目に振り替え、差額を支払う・受け取る仕訳を行います。",
          "mustMemorize": [
            "仮払金＝内容等未確定の支出",
            "仮受金＝内容未確定の受入",
            "精算＝仮勘定を消す"
          ],
          "workedExample": "出張前に6,000円仮払、実費6,700円：借方旅費交通費6,700／貸方仮払金6,000・現金700。",
          "solvingSteps": [
            "概算・不明額を保留",
            "確定額を求める",
            "仮勘定を消す",
            "過不足を現金等で処理"
          ],
          "commonMistakes": [
            "差額だけを費用にせず実際の費用全額を計上する。"
          ],
          "recall": {
            "prompt": "出張前に概算5,000円を渡し費用が未確定なら何で記帳？",
            "answer": "仮払金。",
            "explanation": "精算時に実際の旅費交通費などの科目へ振り替える。",
            "relatedCardId": "fc087"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc087",
              "fc088",
              "fc089"
            ],
            "journal": [
              "q23",
              "q24",
              "q40",
              "q133"
            ],
            "calculation": [
              "c034"
            ],
            "q2": [],
            "q3": [
              "q3-004",
              "q3-006",
              "q3-009"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc087",
              "fc088",
              "fc089"
            ],
            "journal": [
              "q23",
              "q24",
              "q40"
            ],
            "calculation": [
              "c034"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4カ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K05-04",
          "nextPageId": "read-K05-05-x01"
        },
        {
          "id": "read-K05-05-x01",
          "type": "worked",
          "title": "似た名前の6科目を見分ける",
          "syllabusIds": [
            "第二4ウ",
            "第二4オ",
            "第二4カ"
          ],
          "explanation": "商品引渡前の内金→前払金・前受金。他人が負担する金額→立替金・預り金。用途や内訳が未確定→仮払金・仮受金。資産側と負債側をペアで覚えます。",
          "mustMemorize": [
            "前払・立替・仮払＝資産",
            "前受・預り・仮受＝負債"
          ],
          "workedExample": "①商品内金1,000円を渡す：前払金／現金。②従業員負担500円を会社が支払う：立替金／現金。③出張の概算3,000円：仮払金／現金。いずれも金額は左右同額。",
          "solvingSteps": [
            "商品引渡の前か",
            "負担者が他人か",
            "内容未確定か",
            "受取側か支払側か"
          ],
          "commonMistakes": [
            "前払金を前払費用と混同しない（K14）。"
          ],
          "recall": {
            "prompt": "出張前に用途の内訳が未確定の5,000円を渡した。借方科目は？",
            "answer": "仮払金。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc083",
              "fc084",
              "fc085",
              "fc086",
              "fc087",
              "fc088",
              "fc089"
            ],
            "journal": [
              "q09",
              "q14",
              "q23",
              "q24",
              "q38",
              "q39",
              "q40",
              "q64",
              "q127",
              "q128",
              "q129",
              "q130",
              "q131",
              "q132",
              "q133"
            ],
            "calculation": [
              "c032",
              "c033",
              "c034"
            ],
            "q2": [],
            "q3": [
              "q3-004",
              "q3-006",
              "q3-009"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc083",
              "fc084",
              "fc085",
              "fc086"
            ],
            "journal": [
              "q09",
              "q14",
              "q23"
            ],
            "calculation": [
              "c032",
              "c033"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4カ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 6,
          "previousPageId": "read-K05-05",
          "nextPageId": "read-K05-06"
        },
        {
          "id": "read-K05-06",
          "legacySectionId": "lec-K05-06",
          "type": "core",
          "title": "受取商品券",
          "syllabusIds": [
            "第二4キ"
          ],
          "explanation": "他社商品券はお客が現金の代わりに渡したものでも、自社にとっては商品券の発行会社等へ代金を請求する権利です。受取商品券として記録します。後日換金できたら預金の増加と受取商品券の減少。商品券の額面を現金と混同しないこと。",
          "detailNote": "他社発行の商品券を売上代金として受け取った場合、現金に換える等の権利を受取商品券（資産）に記帳します。発行会社等との精算でその資産を減らします。",
          "mustMemorize": [
            "受取商品券＝他社券受取時の資産",
            "換金＝債権消去"
          ],
          "workedExample": "商品販売3,000円、商品券2,000と現金1,000受取：借方受取商品券2,000・現金1,000／貸方売上3,000。",
          "solvingSteps": [
            "販売額を確認",
            "現金と商品券に分ける",
            "換金時に反対側で消す"
          ],
          "commonMistakes": [
            "自社商品券と他社発行の商品券は同じ取引ではない。本教材は受取商品券のみ。"
          ],
          "recall": {
            "prompt": "他社発行の商品券で商品代を受け取った場合の科目は？",
            "answer": "受取商品券。",
            "explanation": "発行会社等との決済により現金化できる債権で、資産として扱う。",
            "relatedCardId": "fc090"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc090",
              "fc091"
            ],
            "journal": [
              "q65",
              "q134"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc090",
              "fc091"
            ],
            "journal": [
              "q65",
              "q134"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 7,
          "previousPageId": "read-K05-05-x01",
          "nextPageId": "read-K05-07"
        },
        {
          "id": "read-K05-07",
          "legacySectionId": "lec-K05-07",
          "type": "core",
          "title": "差入保証金（簡易）",
          "syllabusIds": [
            "第二4ク"
          ],
          "explanation": "事務所を借りるとき、退去時に返還される敷金のような保証金を渡した場合は会社の資産です。支払家賃とは異なります。退去時に返ってくる金額と修繕費等として控除される金額を設問に従って分け、差入保証金を全額消します。",
          "detailNote": "敷金など、返還を見込む保証金の差入れは資産として記録します。退去時に返還・控除等が決まったときは指定内容に従って仕訳します。本範囲は簡易な処理のみです。",
          "mustMemorize": [
            "差入保証金＝返還を受ける権利",
            "返還額",
            "控除額"
          ],
          "workedExample": "差入保証金20,000円、返還18,000円、原状回復費の控除2,000円：借方普通預金18,000・修繕費2,000／貸方差入保証金20,000（問題条件による）。",
          "solvingSteps": [
            "支払時の資産計上",
            "返還条件確認",
            "現金・費用などに分ける",
            "保証金消去"
          ],
          "commonMistakes": [
            "保証金の全額を初回に支払家賃としない。"
          ],
          "recall": {
            "prompt": "差入保証金は支払時に全額費用になる？",
            "answer": "返還される部分は資産。",
            "explanation": "契約に基づき返還を受ける権利。退去時に返還不能が確定した部分は条件に沿い費用等へ振り替える。",
            "relatedCardId": "fc092"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc15",
              "fc092"
            ],
            "journal": [
              "q41",
              "q135"
            ],
            "calculation": [
              "c035"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc15",
              "fc092"
            ],
            "journal": [
              "q41",
              "q135"
            ],
            "calculation": [
              "c035"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4ク",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 8,
          "previousPageId": "read-K05-06"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc14",
            "fc15",
            "fc079",
            "fc080",
            "fc081",
            "fc082",
            "fc083",
            "fc084",
            "fc085",
            "fc086",
            "fc087",
            "fc088",
            "fc089",
            "fc090",
            "fc091",
            "fc092"
          ],
          "journal": [
            "q06",
            "q09",
            "q14",
            "q19",
            "q20",
            "q21",
            "q22",
            "q23",
            "q24",
            "q38",
            "q39",
            "q40",
            "q41",
            "q64",
            "q65",
            "q121",
            "q122",
            "q123",
            "q124",
            "q125",
            "q126",
            "q127",
            "q128",
            "q129",
            "q130",
            "q131",
            "q132",
            "q133",
            "q134",
            "q135"
          ],
          "calculation": [
            "c04",
            "c032",
            "c033",
            "c034",
            "c035"
          ],
          "q2": [
            "q2-018"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "6つの仮・前・立替/預り勘定と未収未払を区別し、利息を計算できる。"
    },
    {
      "id": "K06",
      "order": 6,
      "title": "K06 手形・電子記録",
      "headline": "約束手形と電子決済",
      "intro": "代金の後日支払を、手形や電子記録へ切り替える。1月受験では紙の手形も対象。",
      "priority": "重要",
      "estimatedReadMinutes": 20,
      "goal": "発生・切替・満期の各仕訳と手形貸付・借入を区別できる。",
      "prerequisiteBlockIds": [
        "K05"
      ],
      "previousBlockId": "K05",
      "nextBlockId": "K07",
      "syllabusIds": [
        "第二5ア",
        "第二5エ",
        "第二5オ",
        "第二5カ"
      ],
      "pages": [
        {
          "id": "read-K06-01",
          "legacySectionId": "lec-K06-01",
          "type": "core",
          "title": "手形の振出・受入・取立・支払",
          "syllabusIds": [
            "第二5ア"
          ],
          "explanation": "約束手形は「将来の決まった日に払います」という約束で、小切手とは異なります。商品取引を原因として相手の手形を受け取ると受取手形、自社が手形を振り出すと支払手形。掛け代金を手形に替える時は売上・仕入を再計上しません。",
          "detailNote": "約束手形は将来期日に金額を支払う約束です。商品取引の受取側は受取手形（資産）、振出側は支払手形（負債）を記録します。期日には預金等と交換して手形残高を消します。",
          "mustMemorize": [
            "受取手形＝資産",
            "支払手形＝負債",
            "振出＝自社が支払約束",
            "取立＝満期入金"
          ],
          "workedExample": "買掛金6,000を自己振出手形で決済：借方買掛金6,000／貸方支払手形6,000。満期支払：借方支払手形6,000／貸方当座預金6,000。",
          "solvingSteps": [
            "商品か貸借か",
            "受取・振出を確認",
            "既存掛金を消去",
            "満期で手形を消す"
          ],
          "commonMistakes": [
            "手形を振り出す段階では現金・預金での支払いは未実行。"
          ],
          "recall": {
            "prompt": "商品を掛けで仕入れず、自社が約束手形を振り出して渡した場合の負債は？",
            "answer": "支払手形。",
            "explanation": "商品代金の支払いを約束する負債。現金で払ったわけではない。",
            "relatedCardId": "fc093"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc093",
              "fc094",
              "fc095"
            ],
            "journal": [
              "q15",
              "q16",
              "q42",
              "q136",
              "q137",
              "q138",
              "q139",
              "q140"
            ],
            "calculation": [
              "c036"
            ],
            "q2": [
              "q2-019",
              "q2-020",
              "q2-021"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc093",
              "fc094",
              "fc095"
            ],
            "journal": [
              "q15",
              "q16",
              "q42"
            ],
            "calculation": [
              "c036"
            ],
            "q2": [
              "q2-019"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二5ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K06-02"
        },
        {
          "id": "read-K06-02",
          "legacySectionId": "lec-K06-02",
          "type": "core",
          "title": "電子記録債権・債務",
          "syllabusIds": [
            "第二5エ"
          ],
          "explanation": "電子記録債権・債務は、電子的な記録により生じる債権・債務です。売掛金を電子記録債権に切り替えても総資産は変わらず、資産の種類が変わります。買掛金を電子記録債務へ切り替える側は負債同士の振替です。",
          "detailNote": "電子記録債権・債務は電子記録による決済債権・債務で、発生記録や切替・決済の指示に沿って仕訳します。債権側・債務側で科目を取り違えないようにします。",
          "mustMemorize": [
            "電子記録債権＝資産",
            "電子記録債務＝負債",
            "発生記録",
            "決済"
          ],
          "workedExample": "売掛金7,000から電子記録債権に変更：借方電子記録債権7,000／貸方売掛金7,000。期日入金：借方普通預金7,000／貸方電子記録債権7,000。",
          "solvingSteps": [
            "債権側か債務側か",
            "発生時の振替",
            "満期時の入出金",
            "残高を消す"
          ],
          "commonMistakes": [
            "紙の手形は2027年1月試験範囲に残る。電子記録だけに絞らない。"
          ],
          "recall": {
            "prompt": "売掛金を電子記録債権に切り替えたときの仕訳は？",
            "answer": "借方：電子記録債権／貸方：売掛金。",
            "explanation": "同じ受取権が法的な決済手段の違いによって別勘定へ移る。",
            "relatedCardId": "fc096"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc17",
              "fc096",
              "fc097"
            ],
            "journal": [
              "q17",
              "q18",
              "q43",
              "q141",
              "q142",
              "q143"
            ],
            "calculation": [
              "c037"
            ],
            "q2": [
              "q2-021"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc17",
              "fc096",
              "fc097"
            ],
            "journal": [
              "q17",
              "q18",
              "q43"
            ],
            "calculation": [
              "c037"
            ],
            "q2": [
              "q2-021"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二5エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K06-01",
          "nextPageId": "read-K06-03"
        },
        {
          "id": "read-K06-03",
          "legacySectionId": "lec-K06-03",
          "type": "core",
          "title": "受取手形記入帳・支払手形記入帳",
          "syllabusIds": [
            "第二5オ"
          ],
          "explanation": "複数手形の支払予定や回収予定を管理するには、それぞれの手形番号、金額、取引先、満期日が必要です。手形記入帳の未決済明細の合計を総勘定元帳の手形残高と照合します。満期到来と実際に決済されたことは区別します。",
          "detailNote": "手形記入帳は個々の手形の発生と決済を管理します。取引先、金額、振出日、満期日などを確認し、受取手形・支払手形の区別を保ちます。期日が到来したものは入金・支払の事実と照合します。",
          "mustMemorize": [
            "受取手形記入帳＝受取手形別管理",
            "支払手形記入帳＝支払手形別管理",
            "満期日"
          ],
          "workedExample": "受取手形A30,000が満期決済されたなら、元帳の受取手形を30,000減らすとともに手形記入帳の該当明細を消込管理する。",
          "solvingSteps": [
            "明細登録",
            "期日と実行を確認",
            "決済記録",
            "未決済額集計"
          ],
          "commonMistakes": [
            "手形の満期日と発生日を取り違えない。"
          ],
          "recall": {
            "prompt": "受取手形記入帳・支払手形記入帳は何で管理する？",
            "answer": "手形ごとの取引先・手形番号・金額・満期日など。",
            "explanation": "満期回収や支払予定を個別に追跡する。",
            "relatedCardId": "fc098"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc098",
              "fc099"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-019",
              "q2-020"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc098",
              "fc099"
            ],
            "journal": [],
            "calculation": [],
            "q2": [
              "q2-019"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二5オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K06-02",
          "nextPageId": "read-K06-04"
        },
        {
          "id": "read-K06-04",
          "legacySectionId": "lec-K06-04",
          "type": "core",
          "title": "手形貸付金・手形借入金",
          "syllabusIds": [
            "第二5カ"
          ],
          "explanation": "手形を受け取ったから必ず受取手形というわけではありません。金銭を貸す際に受け取る手形は手形貸付金、借りる際に振り出す手形は手形借入金です。元本と利息を区別する方法はK05と同じです。",
          "detailNote": "商品代金の手形と金銭の貸し借りを証する手形を区別します。貸付時に手形を受け取ったら手形貸付金、借入時に手形を振り出したら手形借入金を用います。利息があれば別途計上します。",
          "mustMemorize": [
            "手形貸付金＝資産",
            "手形借入金＝負債",
            "商品手形との区別"
          ],
          "workedExample": "手形で50,000借入：借方普通預金50,000／貸方手形借入金50,000。期日利息500と返済：借方手形借入金50,000・支払利息500／貸方普通預金50,500。",
          "solvingSteps": [
            "発生原因を確認",
            "貸付・借入を記帳",
            "利息別計上",
            "元本の返済・回収"
          ],
          "commonMistakes": [
            "金銭貸借の手形を支払手形・受取手形で処理しない。"
          ],
          "recall": {
            "prompt": "現金を借り、借入の証拠として約束手形を振り出した。科目は？",
            "answer": "手形借入金。",
            "explanation": "商品代金の手形と金銭貸借の手形を区別する。",
            "relatedCardId": "fc100"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc16",
              "fc100"
            ],
            "journal": [
              "q66",
              "q144",
              "q145",
              "q146"
            ],
            "calculation": [
              "c038"
            ],
            "q2": [
              "q2-021"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc16",
              "fc100"
            ],
            "journal": [
              "q66",
              "q144",
              "q145"
            ],
            "calculation": [
              "c038"
            ],
            "q2": [
              "q2-021"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二5カ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K06-03"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc16",
            "fc17",
            "fc093",
            "fc094",
            "fc095",
            "fc096",
            "fc097",
            "fc098",
            "fc099",
            "fc100"
          ],
          "journal": [
            "q15",
            "q16",
            "q17",
            "q18",
            "q42",
            "q43",
            "q66",
            "q136",
            "q137",
            "q138",
            "q139",
            "q140",
            "q141",
            "q142",
            "q143",
            "q144",
            "q145",
            "q146"
          ],
          "calculation": [
            "c036",
            "c037",
            "c038"
          ],
          "q2": [
            "q2-019",
            "q2-020",
            "q2-021"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "発生・切替・満期の各仕訳と手形貸付・借入を区別できる。"
    },
    {
      "id": "K07",
      "order": 7,
      "title": "K07 固定資産・償却・売却",
      "headline": "設備を買って使って売る",
      "intro": "取得から減価償却、売却までを順番に理解する。",
      "priority": "最重要",
      "estimatedReadMinutes": 30,
      "goal": "取得原価、定額法・月割、売却損益と売却仕訳を作れる。",
      "prerequisiteBlockIds": [
        "K06"
      ],
      "previousBlockId": "K06",
      "nextBlockId": "K08",
      "syllabusIds": [
        "第二12ア",
        "第二12イ",
        "第二12オ",
        "第二12ク"
      ],
      "pages": [
        {
          "id": "read-K07-01",
          "legacySectionId": "lec-K07-01",
          "type": "core",
          "title": "有形固定資産取得",
          "syllabusIds": [
            "第二12ア"
          ],
          "explanation": "店で使うパソコン、車、建物は販売商品ではなく固定資産です。購入額と設置までに必要な支出を取得原価にします。後から壊れた部分を元に戻す修理は費用、性能向上や耐用年数の延長をもたらす改良は資産への加算。設問の修理・改良割合が指定されれば分けます。",
          "detailNote": "有形固定資産は営業目的で長期間使用する建物・備品・車両などです。取得原価は購入代価と運送・据付等の直接必要な付随費用。価値増加・使用可能期間延長の支出は資産へ加え、維持・原状回復は修繕費等とします。",
          "mustMemorize": [
            "取得原価＝購入代価＋必要付随費用",
            "資本的支出＝資産へ加算",
            "収益的支出＝費用",
            "修繕費"
          ],
          "workedExample": "備品50,000円、送料2,000円、据付1,000円＝取得原価53,000円。原状回復だけの修理6,000円は修繕費。",
          "solvingSteps": [
            "用途を確認",
            "購入関連費用を足す",
            "改良・修繕を区別",
            "支払方法を記帳"
          ],
          "commonMistakes": [
            "購入代価だけを原価としない。同じ工事でも内容の指定を確認する。"
          ],
          "recall": {
            "prompt": "固定資産購入時の運送・据付費2,000円はどう処理する？",
            "answer": "取得原価に加える。",
            "explanation": "本体価格に取得・使用開始のための付随費用を加えて備品などの勘定に計上する。",
            "relatedCardId": "fc101"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc18",
              "fc101",
              "fc102"
            ],
            "journal": [
              "q04",
              "q25",
              "q45",
              "q147",
              "q148",
              "q149",
              "q150",
              "q151",
              "q152"
            ],
            "calculation": [
              "c039"
            ],
            "q2": [
              "q2-022",
              "q2-023"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc18",
              "fc101",
              "fc102"
            ],
            "journal": [
              "q04",
              "q25",
              "q45"
            ],
            "calculation": [
              "c039"
            ],
            "q2": [
              "q2-022"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K07-03"
        },
        {
          "id": "read-K07-03",
          "legacySectionId": "lec-K07-03",
          "type": "core",
          "title": "減価償却（定額法・間接法）",
          "syllabusIds": [
            "第二12オ"
          ],
          "explanation": "設備は長く使うため購入年に全額を費用にせず、利用期間に分けて費用化します。定額法は同じ年額を配分する方法。間接法は買った時の金額をそのまま資産勘定に残し、償却した総額を貸方の減価償却累計額にためます。土地は通常この処理をしません。",
          "detailNote": "建物・備品・車両などの価値を利用期間にわたって費用配分する減価償却を学びます。定額法では（取得原価－残存価額）÷耐用年数、間接法では資産本体を減らさず累計額を別勘定で積み上げます。期中取得は指定月数を月割します。土地は通常減価償却しません。",
          "mustMemorize": [
            "減価償却費＝当期費用",
            "減価償却累計額＝資産控除",
            "定額法＝均等配分",
            "間接法＝累計額で控除"
          ],
          "workedExample": "取得原価90,000、残存0、耐用3年、期中取得4か月なら年間30,000、当期10,000。借方減価償却費10,000／貸方減価償却累計額10,000。",
          "solvingSteps": [
            "取得原価－残存価額",
            "耐用年数で割る",
            "指定月数で月割",
            "費用／累計額"
          ],
          "commonMistakes": [
            "2027年1月は定額法・間接法を重点とし、2027年度追加論点を混入しない。"
          ],
          "recall": {
            "prompt": "定額法で取得原価80,000円、残存価額0円、耐用年数4年。年間償却額は？",
            "answer": "20,000円。",
            "explanation": "（取得原価－残存価額）÷耐用年数。",
            "relatedCardId": "fc106"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc19",
              "fc106",
              "fc107",
              "fc108"
            ],
            "journal": [
              "q28",
              "q67",
              "q153",
              "q154",
              "q155",
              "q156",
              "q161",
              "q162"
            ],
            "calculation": [
              "c05",
              "c06",
              "c040"
            ],
            "q2": [
              "q2-022",
              "q2-023",
              "q2-024",
              "q2-025"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc19",
              "fc106",
              "fc107",
              "fc108"
            ],
            "journal": [
              "q28",
              "q67",
              "q153"
            ],
            "calculation": [
              "c05",
              "c06"
            ],
            "q2": [
              "q2-022"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K07-01",
          "nextPageId": "read-K07-02"
        },
        {
          "id": "read-K07-02",
          "legacySectionId": "lec-K07-02",
          "type": "core",
          "title": "有形固定資産売却",
          "syllabusIds": [
            "第二12イ"
          ],
          "explanation": "売却時は、今の帳簿価額を先に計算します。買った時の金額と売却額を直接比べないこと。期中売却で売却時までの償却が必要なら、その分も引きます。差額がプラスなら売却益、マイナスなら売却損です。資産本体と累計額を帳簿から両方外します。",
          "detailNote": "固定資産を売ったときは取得原価を帳簿から取り除き、間接法では対応する減価償却累計額も除きます。売却額と売却日時点の帳簿価額との差額が売却損益。期中売却では問題条件に応じ売却日までの当期償却分を計上します。",
          "mustMemorize": [
            "帳簿価額＝取得原価－売却日までの累計額",
            "固定資産売却益・損",
            "未収入金＝後日回収"
          ],
          "workedExample": "取得原価100,000、累計60,000、売却代金35,000を後日受取：借方減価償却累計額60,000・未収入金35,000・固定資産売却損5,000／貸方備品100,000。",
          "solvingSteps": [
            "当期償却",
            "売却時累計額",
            "帳簿価額",
            "売却額との差",
            "資産・累計額消去"
          ],
          "commonMistakes": [
            "売却額と購入額を直接比較しない。"
          ],
          "recall": {
            "prompt": "取得原価50,000円、売却日までの累計額30,000円。帳簿価額は？",
            "answer": "20,000円。",
            "explanation": "取得原価－減価償却累計額。売却損益の基準にする。",
            "relatedCardId": "fc103"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc103",
              "fc104",
              "fc105"
            ],
            "journal": [
              "q44",
              "q159",
              "q160",
              "q161",
              "q157",
              "q158",
              "q162"
            ],
            "calculation": [
              "c07",
              "c041",
              "c043"
            ],
            "q2": [
              "q2-024",
              "q2-025"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc103",
              "fc104",
              "fc105"
            ],
            "journal": [
              "q44",
              "q159",
              "q160"
            ],
            "calculation": [
              "c07",
              "c041"
            ],
            "q2": [
              "q2-024"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K07-03",
          "nextPageId": "read-K07-02-x01"
        },
        {
          "id": "read-K07-02-x01",
          "type": "worked",
          "title": "期中売却：3段階で解く",
          "syllabusIds": [
            "第二12オ",
            "第二12イ"
          ],
          "explanation": "売却日までの当期償却を計上し、売却時帳簿価額を求めてから売却仕訳を作る方法です。例は残存価額0、定額法、間接法。月割の月数は問題で指定されたとします。",
          "mustMemorize": [
            "年額＝取得原価÷耐用年数",
            "当期分＝年額×指定月数÷12",
            "売却損益＝売却額－帳簿価額"
          ],
          "workedExample": "取得120,000円、前期末累計48,000円、耐用5年、当期4か月分償却して売却、代金70,000円は普通預金。①年額24,000、月割8,000：減価償却費8,000／減価償却累計額8,000。②累計56,000、簿価64,000。③普通預金70,000・減価償却累計額56,000／備品120,000・固定資産売却益6,000。",
          "solvingSteps": [
            "当期償却8,000",
            "累計56,000",
            "簿価64,000",
            "売却益6,000",
            "貸借126,000ずつ"
          ],
          "commonMistakes": [
            "前期末の累計額だけで売却益を計算しない。"
          ],
          "recall": {
            "prompt": "取得60,000、累計36,000、追加償却不要。売却20,000円なら損益は？",
            "answer": "固定資産売却損4,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc19",
              "fc103",
              "fc104",
              "fc105",
              "fc106",
              "fc107",
              "fc108"
            ],
            "journal": [
              "q28",
              "q44",
              "q67",
              "q153",
              "q154",
              "q155",
              "q156",
              "q159",
              "q160",
              "q161",
              "q157",
              "q158",
              "q162"
            ],
            "calculation": [
              "c05",
              "c06",
              "c07",
              "c040",
              "c041",
              "c043"
            ],
            "q2": [
              "q2-022",
              "q2-023",
              "q2-024",
              "q2-025"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc19",
              "fc103",
              "fc104",
              "fc105"
            ],
            "journal": [
              "q28",
              "q44",
              "q67"
            ],
            "calculation": [
              "c05",
              "c06"
            ],
            "q2": [
              "q2-022"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K07-02",
          "nextPageId": "read-K07-04"
        },
        {
          "id": "read-K07-04",
          "legacySectionId": "lec-K07-04",
          "type": "core",
          "title": "固定資産台帳",
          "syllabusIds": [
            "第二12ク"
          ],
          "explanation": "台帳は資産ごとの履歴表です。複数備品を同じ勘定で管理する場合も、それぞれ取得日と耐用年数が異なります。まず資産ごとに償却額を計算し、合計を仕訳に反映します。売却済みの資産を次期の償却に含めないこと。",
          "detailNote": "固定資産台帳で取得日、取得原価、耐用年数、償却額、累計額、帳簿価額、売却情報などを資産別に管理します。複数資産の決算整理では各資産の償却計算を個別に行った後に集計し、総勘定元帳の残高と照合します。",
          "mustMemorize": [
            "固定資産台帳＝資産別の取得・償却・売却明細",
            "帳簿価額",
            "期末累計額"
          ],
          "workedExample": "備品Aの当期償却12,000円と備品Bの当期償却4,000円なら当期償却費合計16,000円。台帳の残高は取得原価から累計額を引く。",
          "solvingSteps": [
            "資産ごと条件を確認",
            "年額・月額",
            "累計額と帳簿価額",
            "総額を照合"
          ],
          "commonMistakes": [
            "期中取得・売却した資産も保有期間に合わせて個別に計算する。"
          ],
          "recall": {
            "prompt": "固定資産台帳には何を記録する？",
            "answer": "資産ごとの取得日・取得原価・耐用年数・減価償却・帳簿価額等。",
            "explanation": "備品の全体残高だけでは個々の計算・売却情報を管理できないため。",
            "relatedCardId": "fc109"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc109",
              "fc110"
            ],
            "journal": [],
            "calculation": [
              "c042"
            ],
            "q2": [
              "q2-022",
              "q2-023",
              "q2-024",
              "q2-025"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc109",
              "fc110"
            ],
            "journal": [],
            "calculation": [
              "c042"
            ],
            "q2": [
              "q2-022"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12ク",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K07-02-x01"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc18",
            "fc19",
            "fc101",
            "fc102",
            "fc103",
            "fc104",
            "fc105",
            "fc106",
            "fc107",
            "fc108",
            "fc109",
            "fc110"
          ],
          "journal": [
            "q04",
            "q25",
            "q28",
            "q44",
            "q45",
            "q67",
            "q147",
            "q148",
            "q149",
            "q150",
            "q151",
            "q152",
            "q153",
            "q154",
            "q155",
            "q156",
            "q157",
            "q158",
            "q159",
            "q160",
            "q161",
            "q162"
          ],
          "calculation": [
            "c05",
            "c06",
            "c07",
            "c039",
            "c040",
            "c041",
            "c042",
            "c043"
          ],
          "q2": [
            "q2-022",
            "q2-023",
            "q2-024",
            "q2-025"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "取得原価、定額法・月割、売却損益と売却仕訳を作れる。"
    },
    {
      "id": "K08",
      "order": 8,
      "title": "K08 収益・費用・給与",
      "headline": "給料と日常経費",
      "intro": "日常的な費用と収益を内容から選ぶ。給与明細から会社と本人の負担を区別。",
      "priority": "最重要",
      "estimatedReadMinutes": 25,
      "goal": "総支給・天引き・手取り、会社負担保険料の仕訳ができる。",
      "prerequisiteBlockIds": [
        "K07"
      ],
      "previousBlockId": "K07",
      "nextBlockId": "K09",
      "syllabusIds": [
        "第二20"
      ],
      "pages": [
        {
          "id": "read-K08-01",
          "legacySectionId": "lec-K08-01",
          "type": "core",
          "title": "収益・費用の諸勘定",
          "syllabusIds": [
            "第二20"
          ],
          "explanation": "会社の収益・費用は、商品売買だけではありません。建物を貸す受取家賃、土地を貸す受取地代、仲介の受取手数料、貸付の受取利息。支払側では店舗家賃、土地の地代、利息、広告、交通、通信、水道光熱、消耗品などを内容で区別します。給与と社会保険は会社と本人の負担を切り分けます。",
          "detailNote": "収益科目には受取手数料・受取家賃・受取地代・受取利息・償却債権取立益など、費用科目には給料・法定福利費・広告宣伝費・旅費交通費・通信費・消耗品費・水道光熱費・支払家賃・支払地代・支払利息・雑費・貸倒損失などがあります。給料支給では総支給額を費用とし、本人負担の天引き分を所得税預り金等、会社負担の社会保険料を法定福利費に切り分けます。",
          "mustMemorize": [
            "受取手数料・受取家賃・受取地代・受取利息＝収益",
            "給料・法定福利費・広告宣伝費・旅費交通費・通信費・消耗品費・水道光熱費・支払家賃・支払地代・支払利息・雑費・貸倒損失＝費用",
            "償却債権取立益＝収益"
          ],
          "workedExample": "総支給120,000円、所得税5,000円と本人保険料8,000円を天引き、普通預金で支給：借方給料120,000／貸方所得税預り金5,000・社会保険料預り金8,000・普通預金107,000。会社負担保険料は別途法定福利費。",
          "solvingSteps": [
            "何の対価か",
            "当期の収益・費用か",
            "科目を選ぶ",
            "入出金または債権債務を記帳"
          ],
          "commonMistakes": [
            "従業員負担を会社費用に二重計上しない。近い経費科目も問題指定に従う。"
          ],
          "recall": {
            "prompt": "土地を貸して対価を得たときの収益勘定は？",
            "answer": "受取地代。",
            "explanation": "建物を貸す場合の受取家賃、金銭貸付の受取利息と区別する。",
            "relatedCardId": "fc111"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120"
            ],
            "journal": [
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173",
              "q54",
              "q55",
              "q213"
            ],
            "calculation": [
              "c08",
              "c044",
              "c045",
              "c046"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112"
            ],
            "journal": [
              "q05",
              "q07",
              "q46"
            ],
            "calculation": [
              "c08",
              "c044"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K08-01-x01"
        },
        {
          "id": "read-K08-01-x01",
          "type": "worked",
          "title": "日常費用をひとつずつ選ぶ",
          "syllabusIds": [
            "第二20"
          ],
          "explanation": "日々の費用の分類は日本語の意味と結び付けると覚えやすいです。広告を出す費用、電車に乗る費用、電話代、電気水道代、少額の文房具など。借入金の利息と元本返済も区別します。",
          "mustMemorize": [
            "広告宣伝費＝広告",
            "旅費交通費＝交通・出張",
            "通信費＝郵便・電話等",
            "水道光熱費＝電気水道等",
            "消耗品費＝文房具等",
            "雑費＝他の科目に該当しない小額費用等"
          ],
          "workedExample": "電話代2,000円、広告代3,000円を現金払い→借方 通信費2,000・広告宣伝費3,000／貸方 現金5,000。",
          "solvingSteps": [
            "何を購入したか",
            "費用か資産か",
            "複数費用なら行を分ける"
          ],
          "commonMistakes": [
            "なんでも雑費にしない。"
          ],
          "recall": {
            "prompt": "会社の電気代3,800円を普通預金から払った。借方科目は？",
            "answer": "水道光熱費。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120"
            ],
            "journal": [
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173",
              "q54",
              "q55",
              "q213"
            ],
            "calculation": [
              "c08",
              "c044",
              "c045",
              "c046"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc115",
              "fc116",
              "fc117"
            ],
            "journal": [
              "q168",
              "q169",
              "q170",
              "q171"
            ],
            "calculation": [
              "c046"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 2,
          "previousPageId": "read-K08-01",
          "nextPageId": "read-K08-01-x02"
        },
        {
          "id": "read-K08-01-x02",
          "type": "worked",
          "title": "給与明細：手取りと会社の費用",
          "syllabusIds": [
            "第二20",
            "第二4オ"
          ],
          "explanation": "従業員への給料は天引き前の総額で費用にします。税や本人負担社会保険料は会社が預かって納付する負債です。手取りは総額から天引きを引いた金額だけ預金が減ります。",
          "mustMemorize": [
            "給料＝総支給額",
            "所得税預り金・社会保険料預り金＝負債",
            "手取額＝総額－天引き"
          ],
          "workedExample": "総額100,000、所得税4,000、本人負担社保11,000、振込85,000。借方 給料100,000／貸方 所得税預り金4,000・社会保険料預り金11,000・普通預金85,000。",
          "solvingSteps": [
            "総額を借方",
            "天引き額を貸方預り金",
            "残額を預金",
            "貸方合計検算"
          ],
          "commonMistakes": [
            "給料費用を手取り85,000円にしない。"
          ],
          "recall": {
            "prompt": "総支給90,000円、税3,000円、本人負担保険9,000円。手取りは？",
            "answer": "78,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120",
              "fc085",
              "fc086"
            ],
            "journal": [
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173",
              "q54",
              "q55",
              "q64",
              "q131",
              "q132",
              "q213"
            ],
            "calculation": [
              "c08",
              "c044",
              "c045",
              "c046",
              "c033"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc118"
            ],
            "journal": [
              "q172",
              "q173"
            ],
            "calculation": [
              "c044"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 3,
          "previousPageId": "read-K08-01-x01",
          "nextPageId": "read-K08-01-x03"
        },
        {
          "id": "read-K08-01-x03",
          "type": "worked",
          "title": "社会保険料の納付",
          "syllabusIds": [
            "第二20",
            "第二4オ"
          ],
          "explanation": "本人から預かった部分と、会社が負担する部分を一緒に納付する場合、本人分は預り金を減らし、会社負担分は未計上であれば法定福利費にします。所得税の預り金を納付する処理とは分けて考えます。",
          "mustMemorize": [
            "本人分＝預り金の消去",
            "会社分＝法定福利費（未計上の場合）",
            "納付＝預金減少"
          ],
          "workedExample": "本人負担11,000円を預かり済み。会社負担11,000円は未計上。双方22,000円を普通預金で納付。借方 社会保険料預り金11,000・法定福利費11,000／貸方 普通預金22,000。",
          "solvingSteps": [
            "本人分残高確認",
            "会社分が計上済か確認",
            "未計上なら費用",
            "合計納付額"
          ],
          "commonMistakes": [
            "本人負担まで会社費用にしない。既計上分は二重計上しない。"
          ],
          "recall": {
            "prompt": "所得税預り金4,000円を普通預金から納付。借方は？",
            "answer": "所得税預り金4,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120",
              "fc085",
              "fc086"
            ],
            "journal": [
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173",
              "q54",
              "q55",
              "q64",
              "q131",
              "q132",
              "q213"
            ],
            "calculation": [
              "c08",
              "c044",
              "c045",
              "c046",
              "c033"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc119"
            ],
            "journal": [
              "q174",
              "q175"
            ],
            "calculation": [
              "c045"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二4オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K08-01-x02"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc20",
            "fc21",
            "fc111",
            "fc112",
            "fc113",
            "fc114",
            "fc115",
            "fc116",
            "fc117",
            "fc118",
            "fc119",
            "fc120"
          ],
          "journal": [
            "q05",
            "q07",
            "q46",
            "q47",
            "q163",
            "q164",
            "q165",
            "q166",
            "q167",
            "q168",
            "q169",
            "q170",
            "q171",
            "q172",
            "q173",
            "q174",
            "q175",
            "q176"
          ],
          "calculation": [
            "c08",
            "c044",
            "c045",
            "c046"
          ],
          "q2": [],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 0,
          "q3": 0
        }
      },
      "exitCriterion": "総支給・天引き・手取り、会社負担保険料の仕訳ができる。"
    },
    {
      "id": "K09",
      "order": 9,
      "title": "K09 税金",
      "headline": "税金を帳簿に記録する",
      "intro": "三種類の税金を区別し、税抜方式の流れを理解する。",
      "priority": "最重要",
      "estimatedReadMinutes": 25,
      "goal": "租税公課・法人税等・消費税を区別し、中間納付・確定・納付を仕訳できる。",
      "prerequisiteBlockIds": [
        "K08"
      ],
      "previousBlockId": "K08",
      "nextBlockId": "K10",
      "syllabusIds": [
        "第二21ア",
        "第二21イ",
        "第二21ウ"
      ],
      "pages": [
        {
          "id": "read-K09-01",
          "legacySectionId": "lec-K09-01",
          "type": "core",
          "title": "固定資産税など",
          "syllabusIds": [
            "第二21ア"
          ],
          "explanation": "税金は一種類の勘定にまとめません。固定資産税や印紙税などは租税公課、法人税等は独立した費用。郵便切手を購入して通信費にした場合、決算で未使用分を貯蔵品へ。収入印紙の未使用分も当初の租税公課から貯蔵品へ振り替えます。",
          "detailNote": "固定資産税などの事業上の税金は租税公課で処理します。法人税等は別科目で、消費税は税抜方式なら仮払・仮受に分けます。郵便切手・収入印紙など未使用部分がある場合は決算整理も確認します。",
          "mustMemorize": [
            "租税公課＝固定資産税・印紙税など",
            "貯蔵品＝期末未使用の物品等",
            "法人税等との区別"
          ],
          "workedExample": "固定資産税8,000円を現金納付：借方租税公課8,000／貸方現金8,000。",
          "solvingSteps": [
            "税の種類を確認",
            "費用を計上",
            "期末未使用分があれば振替"
          ],
          "commonMistakes": [
            "税金という名称だけで法人税等・消費税も租税公課にしない。"
          ],
          "recall": {
            "prompt": "固定資産税は通常どの費用科目に処理する？",
            "answer": "租税公課。",
            "explanation": "建物等の取得原価へ加えるのではなく通常の税金費用として記録する。",
            "relatedCardId": "fc121"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc23",
              "fc121"
            ],
            "journal": [
              "q68",
              "q177",
              "q178"
            ],
            "calculation": [
              "c047"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc23",
              "fc121"
            ],
            "journal": [
              "q68",
              "q177",
              "q178"
            ],
            "calculation": [
              "c047"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K09-02"
        },
        {
          "id": "read-K09-02",
          "legacySectionId": "lec-K09-02",
          "type": "core",
          "title": "法人税・住民税・事業税（簡易）",
          "syllabusIds": [
            "第二21イ"
          ],
          "explanation": "法人税等は当期利益に関係する税で、3級では税額が与えられる簡易処理が中心です。中間に先払いした額は仮払法人税等としておきます。決算で確定した年間税額を全額費用にし、前払い済みを引いた残りを未払法人税等にします。",
          "detailNote": "法人税・住民税・事業税は法人税等として当期費用に記録します。中間納付で仮払法人税等を計上し、決算で確定額を費用にして中間分を取り崩し、差額を未払法人税等などに記録します。税務の専門計算ではなく簡易処理が範囲です。",
          "mustMemorize": [
            "法人税等＝費用",
            "仮払法人税等＝前払い",
            "未払法人税等＝負債",
            "確定額－中間納付額"
          ],
          "workedExample": "確定法人税等70,000円、中間納付30,000円：借方法人税等70,000／貸方仮払法人税等30,000・未払法人税等40,000。翌期納付時は未払を消す。",
          "solvingSteps": [
            "中間納付記帳",
            "確定額を借方",
            "仮払消去",
            "差額を未払",
            "後日納付で消去"
          ],
          "commonMistakes": [
            "納付時の二重計上に注意する。"
          ],
          "recall": {
            "prompt": "法人税等を中間納付したときの借方は？",
            "answer": "仮払法人税等。",
            "explanation": "決算時の確定額と相殺する前払いで、すぐ全額を法人税等の費用にしない。",
            "relatedCardId": "fc122"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc122",
              "fc123",
              "fc124"
            ],
            "journal": [
              "q51",
              "q179",
              "q180",
              "q181"
            ],
            "calculation": [
              "c11",
              "c048"
            ],
            "q2": [],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-004",
              "q3-005",
              "q3-007",
              "q3-008",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc122",
              "fc123",
              "fc124"
            ],
            "journal": [
              "q51",
              "q179",
              "q180"
            ],
            "calculation": [
              "c11",
              "c048"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K09-01",
          "nextPageId": "read-K09-03"
        },
        {
          "id": "read-K09-03",
          "legacySectionId": "lec-K09-03",
          "type": "core",
          "title": "消費税（税抜方式）",
          "syllabusIds": [
            "第二21ウ"
          ],
          "explanation": "消費税は税抜方式なら売上そのものではなく、売上に伴い預かった税と、仕入に伴い払った税を分けます。税込11,000円、税率10%なら本体10,000円、税1,000円。決算では仮受消費税と仮払消費税を両方消し、差が納付額になります。還付の場合は指定科目で債権を処理します。",
          "detailNote": "税抜方式では仕入・売上等の税抜本体金額と消費税を別々に記録します。支払った税は仮払消費税、預かった税は仮受消費税、決算で差し引きます。税込金額から税抜本体価額を出す際は税率を確認し1＋税率で割ります。",
          "mustMemorize": [
            "仮受消費税＝負債",
            "仮払消費税＝資産",
            "未払消費税＝納付額",
            "税込÷(1＋税率)＝本体"
          ],
          "workedExample": "税込仕入33,000円、税率10%：借方仕入30,000・仮払消費税3,000／貸方現金33,000。仮受6,000・仮払3,000なら決算で未払消費税3,000。",
          "solvingSteps": [
            "税込か税抜か確認",
            "本体・税を分ける",
            "仮受・仮払相殺",
            "納付額を算出"
          ],
          "commonMistakes": [
            "仮払・仮受消費税の借貸を逆にしない。端数処理は問題指定優先。"
          ],
          "recall": {
            "prompt": "税抜仕入8,000円・消費税800円を現金で払った。借方は？",
            "answer": "仕入8,000、仮払消費税800。",
            "explanation": "税抜方式では本体と税を別勘定にする。",
            "relatedCardId": "fc125"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc22",
              "fc125",
              "fc126",
              "fc127",
              "fc128"
            ],
            "journal": [
              "q48",
              "q49",
              "q50",
              "q182",
              "q183",
              "q184",
              "q185",
              "q186",
              "q187",
              "q188",
              "q189"
            ],
            "calculation": [
              "c09",
              "c10",
              "c049"
            ],
            "q2": [],
            "q3": [
              "q3-002",
              "q3-005",
              "q3-008",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc22",
              "fc125",
              "fc126",
              "fc127"
            ],
            "journal": [
              "q48",
              "q49",
              "q50"
            ],
            "calculation": [
              "c09",
              "c10"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K09-02",
          "nextPageId": "read-K09-03-x01"
        },
        {
          "id": "read-K09-03-x01",
          "type": "worked",
          "title": "消費税：売上と決算の流れ",
          "syllabusIds": [
            "第二21ウ"
          ],
          "explanation": "税率10%という設問の場合、税抜仕入20,000円なら税2,000円。税抜売上40,000円なら税4,000円。仮払消費税と仮受消費税は期末に相殺し、残りの納付義務を記録します。",
          "mustMemorize": [
            "税抜価格×税率＝税額",
            "税込／1.1＝税抜額（10%）",
            "仮受－仮払＝納付額"
          ],
          "workedExample": "現金仕入22,000→仕入20,000・仮払消費税2,000／現金22,000。現金売上44,000→現金44,000／売上40,000・仮受消費税4,000。決算→仮受消費税4,000／仮払消費税2,000・未払消費税2,000。",
          "solvingSteps": [
            "金額が税込か確認",
            "本体と税分離",
            "決算時に仮勘定両方を消す",
            "納付時に未払消去"
          ],
          "commonMistakes": [
            "税抜方式で税込金額をそのまま売上にしない。"
          ],
          "recall": {
            "prompt": "仮受消費税12,000、仮払消費税7,000。納付額は？",
            "answer": "5,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc22",
              "fc125",
              "fc126",
              "fc127",
              "fc128"
            ],
            "journal": [
              "q48",
              "q49",
              "q50",
              "q182",
              "q183",
              "q184",
              "q185",
              "q186",
              "q187",
              "q188",
              "q189"
            ],
            "calculation": [
              "c09",
              "c10",
              "c049"
            ],
            "q2": [],
            "q3": [
              "q3-002",
              "q3-005",
              "q3-008",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc22",
              "fc125",
              "fc126",
              "fc127"
            ],
            "journal": [
              "q48",
              "q49",
              "q50"
            ],
            "calculation": [
              "c09",
              "c10"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K09-03"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc22",
            "fc23",
            "fc121",
            "fc122",
            "fc123",
            "fc124",
            "fc125",
            "fc126",
            "fc127",
            "fc128"
          ],
          "journal": [
            "q48",
            "q49",
            "q50",
            "q51",
            "q68",
            "q177",
            "q178",
            "q179",
            "q180",
            "q181",
            "q182",
            "q183",
            "q184",
            "q185",
            "q186",
            "q187",
            "q188",
            "q189"
          ],
          "calculation": [
            "c09",
            "c10",
            "c11",
            "c047",
            "c048",
            "c049"
          ],
          "q2": [],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 0,
          "q3": 0
        }
      },
      "exitCriterion": "租税公課・法人税等・消費税を区別し、中間納付・確定・納付を仕訳できる。"
    },
    {
      "id": "K10",
      "order": 10,
      "title": "K10 株式会社会計",
      "headline": "株式会社の元手と利益",
      "intro": "資本金と利益剰余金、配当の違いを理解する。決算振替の詳細はK16で再確認。",
      "priority": "重要",
      "estimatedReadMinutes": 20,
      "goal": "出資・配当・積立を売上・費用と区別して仕訳できる。",
      "prerequisiteBlockIds": [
        "K09"
      ],
      "previousBlockId": "K09",
      "nextBlockId": "K11",
      "syllabusIds": [
        "第四1ア",
        "第四1イ",
        "第四3ア",
        "第四3イ",
        "第四4ア"
      ],
      "pages": [
        {
          "id": "read-K10-01",
          "legacySectionId": "lec-K10-01",
          "type": "core",
          "title": "資本金（設立）",
          "syllabusIds": [
            "第四1ア"
          ],
          "explanation": "株主が会社の元手を払い込むと資産と純資産が同時に増えます。商品を売った収益ではなく、銀行借入れのように返済義務がある負債でもありません。3級の設問で全額を資本金と指示されたら、そのとおり記帳します。",
          "detailNote": "株式会社設立時、設立に際する株主からの払込金を資本金として記帳します。本級の例では全額を資本金とする指示に従います。個人開業と株式会社の設立を混同せず、売上や借入れとして扱いません。",
          "mustMemorize": [
            "株主＝会社への出資者",
            "資本金＝純資産",
            "払込金＝出資として受領する資金"
          ],
          "workedExample": "株式を発行し全額500,000円を普通預金に払い込み：借方普通預金500,000／貸方資本金500,000。",
          "solvingSteps": [
            "払込額・支払先確認",
            "預金増加",
            "指定額を資本金へ"
          ],
          "commonMistakes": [
            "資本金は収益ではない。"
          ],
          "recall": {
            "prompt": "株式会社を設立し株主から払込金を普通預金で受領したときの基本仕訳は？",
            "answer": "借方：普通預金／貸方：資本金。",
            "explanation": "全額を資本金とする指定の場合。株主出資は売上や借入金ではない。",
            "relatedCardId": "fc129"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc129"
            ],
            "journal": [
              "q10",
              "q27",
              "q190"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc129"
            ],
            "journal": [
              "q10",
              "q27",
              "q190"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第四1ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K10-02"
        },
        {
          "id": "read-K10-02",
          "legacySectionId": "lec-K10-02",
          "type": "core",
          "title": "資本金（増資）",
          "syllabusIds": [
            "第四1イ"
          ],
          "explanation": "既にある会社が新たに株式を発行して払込みを受ける増資も、出資による純資産の増加です。既存株主から会社への払込みと、株主同士が株式を売買する取引を混同しないこと。設問で資本金とする金額を読みます。",
          "detailNote": "増資は設立後に株式発行等で会社の出資額を増やすことです。全額資本金とする問題なら現金・預金等の資産増加と資本金増加を対にします。",
          "mustMemorize": [
            "増資＝資本金の増加",
            "株式発行",
            "払込金"
          ],
          "workedExample": "新株発行により150,000円の払込金を受領、全額資本金：借方当座預金150,000／貸方資本金150,000。",
          "solvingSteps": [
            "会社が受け取る額確認",
            "資産増加",
            "資本金増加"
          ],
          "commonMistakes": [
            "売掛金回収や借入金受領と異なる。"
          ],
          "recall": {
            "prompt": "増資とは？",
            "answer": "設立後に追加出資を受け資本金を増やすこと。",
            "explanation": "新たな株式払込額を全額資本金にする問題では預金の増加と資本金の増加を記帳。",
            "relatedCardId": "fc130"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc130",
              "fc131"
            ],
            "journal": [
              "q191",
              "q192"
            ],
            "calculation": [
              "c050"
            ],
            "q2": [
              "q2-027"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc130",
              "fc131"
            ],
            "journal": [
              "q191",
              "q192"
            ],
            "calculation": [
              "c050"
            ],
            "q2": [
              "q2-027"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第四1イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K10-01",
          "nextPageId": "read-K10-03"
        },
        {
          "id": "read-K10-03",
          "legacySectionId": "lec-K10-03",
          "type": "core",
          "title": "利益準備金",
          "syllabusIds": [
            "第四3ア"
          ],
          "explanation": "利益準備金は負債や費用ではなく、利益剰余金の内訳です。配当時に一定額を積み立てる場合、繰越利益剰余金を減らして利益準備金を増やします。両方とも純資産なので積立だけでは純資産合計は変わりません。3級では積立額が指定された例を基本とし、複雑な法定上限計算と混同しません。",
          "detailNote": "利益準備金は利益剰余金の内訳で純資産に分類します。配当決議時に指定された積立額を繰越利益剰余金から振り替えます。3級では指定数値の簡易処理を優先し、法的限度額の複雑な計算を広げません。",
          "mustMemorize": [
            "利益準備金＝純資産内の利益剰余金",
            "積立＝純資産内振替",
            "配当時の積立額は指示優先"
          ],
          "workedExample": "株主総会等で利益準備金3,000円の積立を決議し、効力が生じた（指定額）。借方 繰越利益剰余金3,000／貸方 利益準備金3,000。",
          "solvingSteps": [
            "決議の事実・金額確認",
            "繰越利益剰余金減少",
            "利益準備金増加"
          ],
          "commonMistakes": [
            "積立は純資産内部の移動で現金を減らさない。"
          ],
          "recall": {
            "prompt": "利益準備金の分類は？",
            "answer": "純資産。",
            "explanation": "利益剰余金の内訳。配当時に問題指定額を積み立てる場合は繰越利益剰余金から振り替える。",
            "relatedCardId": "fc132"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc132",
              "fc133"
            ],
            "journal": [
              "q52",
              "q193",
              "q194",
              "q197"
            ],
            "calculation": [],
            "q2": [
              "q2-026",
              "q2-027"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc132",
              "fc133"
            ],
            "journal": [
              "q52",
              "q193",
              "q194"
            ],
            "calculation": [],
            "q2": [
              "q2-026"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
              "syllabusId": "第四3ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K10-02",
          "nextPageId": "read-K10-04"
        },
        {
          "id": "read-K10-04",
          "legacySectionId": "lec-K10-04",
          "type": "core",
          "title": "その他利益剰余金（繰越利益剰余金）",
          "syllabusIds": [
            "第四3イ"
          ],
          "explanation": "繰越利益剰余金は「過去の利益のうち、まだ残っている部分など」を表す純資産です。利益が出れば増え、損失が出れば減ります。配当を決議して株主に渡す分や利益準備金へ振り替える分も減少します。ただしその額の現金がそのまま残っているという意味ではありません。",
          "detailNote": "繰越利益剰余金には会社の過去の利益等が蓄積されます。決算時の当期純利益で増加、純損失や配当決議・利益準備金積立への振替などで減少します。",
          "mustMemorize": [
            "繰越利益剰余金＝利益等の蓄積",
            "純利益＝増加",
            "純損失・配当・積立＝減少"
          ],
          "workedExample": "期首貸方60,000、純利益10,000、配当8,000、準備金積立1,000の場合、期末貸方61,000円。",
          "solvingSteps": [
            "期首残高",
            "当期損益加減",
            "配当・積立控除",
            "期末残高"
          ],
          "commonMistakes": [
            "繰越利益剰余金を当期利益そのものとみなさない。"
          ],
          "recall": {
            "prompt": "繰越利益剰余金が貸方40,000円で、当期純利益7,000円なら決算振替後は？",
            "answer": "貸方47,000円。",
            "explanation": "ほかに変動なしと仮定。利益で剰余金が増える。",
            "relatedCardId": "fc134"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc134",
              "fc135"
            ],
            "journal": [
              "q52",
              "q193",
              "q197",
              "q198"
            ],
            "calculation": [
              "c052"
            ],
            "q2": [
              "q2-026",
              "q2-027"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc134",
              "fc135"
            ],
            "journal": [
              "q52",
              "q193",
              "q197"
            ],
            "calculation": [
              "c052"
            ],
            "q2": [
              "q2-026"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
              "syllabusId": "第四3イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 4,
          "previousPageId": "read-K10-03",
          "nextPageId": "read-K10-05"
        },
        {
          "id": "read-K10-05",
          "legacySectionId": "lec-K10-05",
          "type": "core",
          "title": "剰余金配当（簡易）",
          "syllabusIds": [
            "第四4ア"
          ],
          "explanation": "配当は利益の分配であって、会社の営業費用ではありません。株主総会等で配当が決まり効力が生じた時点で未払配当金を負債として記帳します。指定があれば準備金の積立も同時に反映。現金が出るのは実際の支払時です。",
          "detailNote": "配当を決議すると株主への支払義務である未払配当金を計上し、同時に繰越利益剰余金を減額します。利益準備金積立指定があればそれも同時に振り替え、実際支払い時に未払配当金を消します。",
          "mustMemorize": [
            "未払配当金＝負債",
            "配当決議時＝義務発生",
            "支払時＝未払配当金消去",
            "準備金積立"
          ],
          "workedExample": "株主総会で配当9,000円と利益準備金積立900円を決議し、その効力が生じた（積立額は問題指定）。借方 繰越利益剰余金9,900／貸方 未払配当金9,000・利益準備金900。後日支払：借方 未払配当金9,000／貸方 普通預金9,000。",
          "solvingSteps": [
            "決議額と積立額",
            "繰越利益剰余金を合計分減らす",
            "配当金・準備金を貸方",
            "実支払時に負債消去"
          ],
          "commonMistakes": [
            "決議と支払を区別し、支払時に剰余金を再度減らさない。"
          ],
          "recall": {
            "prompt": "配当を決議したがまだ支払っていない場合の負債は？",
            "answer": "未払配当金。",
            "explanation": "支払いの義務が発生する。決議時に現金を減らさない。",
            "relatedCardId": "fc136"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc24",
              "fc136",
              "fc137"
            ],
            "journal": [
              "q52",
              "q193",
              "q194",
              "q195",
              "q196"
            ],
            "calculation": [
              "c051"
            ],
            "q2": [
              "q2-026",
              "q2-027"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc24",
              "fc136",
              "fc137"
            ],
            "journal": [
              "q52",
              "q193",
              "q194"
            ],
            "calculation": [
              "c051"
            ],
            "q2": [
              "q2-026"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
              "syllabusId": "第四4ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K10-04"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc24",
            "fc129",
            "fc130",
            "fc131",
            "fc132",
            "fc133",
            "fc134",
            "fc135",
            "fc136",
            "fc137"
          ],
          "journal": [
            "q10",
            "q27",
            "q52",
            "q190",
            "q191",
            "q192",
            "q193",
            "q194",
            "q195",
            "q196",
            "q197",
            "q198"
          ],
          "calculation": [
            "c050",
            "c051",
            "c052"
          ],
          "q2": [
            "q2-026",
            "q2-027"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "出資・配当・積立を売上・費用と区別して仕訳できる。"
    },
    {
      "id": "K11",
      "order": 11,
      "title": "K11 商品有高帳・棚卸",
      "headline": "商品在庫と売上原価",
      "intro": "先入先出法・移動平均法から、売れ残りと売上総利益までつなげる。",
      "priority": "最重要",
      "estimatedReadMinutes": 25,
      "goal": "2種類の有高帳で数量と原価を計算し、原価・粗利を出せる。",
      "prerequisiteBlockIds": [
        "K10"
      ],
      "previousBlockId": "K10",
      "nextBlockId": "K12",
      "syllabusIds": [
        "第二9キ"
      ],
      "pages": [
        {
          "id": "read-K11-01",
          "legacySectionId": "lec-K11-01",
          "type": "core",
          "title": "商品有高帳（先入先出法・移動平均法）",
          "syllabusIds": [
            "第二9キ"
          ],
          "explanation": "商品有高帳は数量×仕入単価を管理する表で、売価ではなく原価を使います。同じ商品でも仕入日ごとに単価が違うため、払い出した商品の原価を求めるルールが必要です。先入先出法は古い原価から減らす、移動平均法は仕入のつど平均単価を更新する方法です。",
          "detailNote": "商品有高帳では仕入・払出・残高を数量と原価で記録します。先入先出法は古い仕入単価から順に払出、移動平均法は仕入のつど既存在庫原価と新規仕入原価を合算し平均単価を更新します。期末残高原価を求めて売上原価（期首＋純仕入－期末）につなげます。",
          "mustMemorize": [
            "受入・払出・残高",
            "先入先出法＝古い原価から",
            "移動平均法＝仕入ごとに平均",
            "売上原価＝売れた商品の原価"
          ],
          "workedExample": "在庫4個＠100円、追加6個＠150円、7個払出。先入先出法原価4×100＋3×150＝850円、残高3×150＝450円。移動平均法単価130円、払出910円、残高390円。",
          "solvingSteps": [
            "数量の動きを整理",
            "指定方法で単価決定",
            "払出金額",
            "期末残高",
            "原価計算"
          ],
          "commonMistakes": [
            "売上単価で商品有高帳を記入しない。平均単価の端数指示に注意。"
          ],
          "recall": {
            "prompt": "先入先出法で10個＠100、次に5個＠120を仕入れ、12個払い出す場合の原価は？",
            "answer": "1,240円。",
            "explanation": "古い10個×100＋新しい2個×120。残り3個×120。",
            "relatedCardId": "fc138"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc25",
              "fc138",
              "fc139",
              "fc140",
              "fc141",
              "fc142",
              "fc143",
              "fc144"
            ],
            "journal": [
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c12",
              "c13",
              "c14",
              "c15",
              "c053",
              "c054",
              "c055",
              "c056"
            ],
            "q2": [
              "q2-028",
              "q2-029",
              "q2-030",
              "q2-031"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc25",
              "fc138",
              "fc139",
              "fc140"
            ],
            "journal": [
              "q201",
              "q202",
              "q203"
            ],
            "calculation": [
              "c12",
              "c13"
            ],
            "q2": [
              "q2-028"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K11-01-x01"
        },
        {
          "id": "read-K11-01-x01",
          "type": "worked",
          "title": "先入先出法：在庫の層を並べる",
          "syllabusIds": [
            "第二9キ"
          ],
          "explanation": "先に仕入れた原価から払い出します。数量が一つの仕入分を超えるときは、次の仕入分の単価で残りの数量を計算します。店頭でいくらで売るかは商品有高帳の払出原価には使いません。",
          "mustMemorize": [
            "先入先出法＝古い単価層から消費",
            "残高＝残った層の数量と価格"
          ],
          "workedExample": "4/1 5個×100円。4/5 5個×140円を購入。4/7 7個を販売。払出は5×100＋2×140＝780円。残高は3×140＝420円。800円で売ったか1,000円で売ったかは無関係。",
          "solvingSteps": [
            "古い5個を全部払出",
            "残り2個を新しい層から",
            "払出原価を合算",
            "残り3個×140"
          ],
          "commonMistakes": [
            "数量だけ合っていても、単価が誤っていれば残高原価が違う。"
          ],
          "recall": {
            "prompt": "2個＠100、3個＠120。4個払い出す原価は？",
            "answer": "440円（2×100＋2×120）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc25",
              "fc138",
              "fc139",
              "fc140",
              "fc141",
              "fc142",
              "fc143",
              "fc144"
            ],
            "journal": [
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c12",
              "c13",
              "c14",
              "c15",
              "c053",
              "c054",
              "c055",
              "c056"
            ],
            "q2": [
              "q2-028",
              "q2-029",
              "q2-030",
              "q2-031"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc138",
              "fc141"
            ],
            "journal": [
              "q201",
              "q203"
            ],
            "calculation": [
              "c053"
            ],
            "q2": [
              "q2-028",
              "q2-029"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "数量と原価（例題）",
              "columns": [
                "区分",
                "数量と単価",
                "金額（円）"
              ],
              "rows": [
                [
                  "4/1在庫",
                  "5×100",
                  500
                ],
                [
                  "4/5仕入",
                  "5×140",
                  700
                ],
                [
                  "4/7払出",
                  "5×100＋2×140",
                  780
                ],
                [
                  "残高",
                  "3×140",
                  420
                ]
              ]
            }
          ],
          "order": 2,
          "previousPageId": "read-K11-01",
          "nextPageId": "read-K11-01-x02"
        },
        {
          "id": "read-K11-01-x02",
          "type": "worked",
          "title": "移動平均法：仕入ごとに平均を更新",
          "syllabusIds": [
            "第二9キ"
          ],
          "explanation": "仕入直前の在庫金額＋新しく仕入れた金額を、合わせた数量で割って新しい平均単価を求めます。販売だけなら単価は変えません。端数処理は問題の指定に従います。",
          "mustMemorize": [
            "平均単価＝在庫金額合計÷在庫数量合計",
            "払出額＝数量×平均単価"
          ],
          "workedExample": "5個＠100＝500円、5個＠140＝700円を追加。10個で1,200円→単価120円。7個払出840円、残3個360円。さらに3個＠160を仕入→840円÷6個＝140円。",
          "solvingSteps": [
            "仕入前金額",
            "新規金額",
            "数量計",
            "平均単価",
            "払出時は単価維持"
          ],
          "commonMistakes": [
            "100円と140円の単純平均は数量が違うと誤りになる。"
          ],
          "recall": {
            "prompt": "2個＠100に6個＠140を仕入。平均単価は？",
            "answer": "130円（（200＋840）÷8）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc25",
              "fc138",
              "fc139",
              "fc140",
              "fc141",
              "fc142",
              "fc143",
              "fc144"
            ],
            "journal": [
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c12",
              "c13",
              "c14",
              "c15",
              "c053",
              "c054",
              "c055",
              "c056"
            ],
            "q2": [
              "q2-028",
              "q2-029",
              "q2-030",
              "q2-031"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc139",
              "fc140"
            ],
            "journal": [
              "q202",
              "q204"
            ],
            "calculation": [
              "c054",
              "c056"
            ],
            "q2": [
              "q2-030",
              "q2-031"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "在庫の推移",
              "columns": [
                "時点",
                "残高数量",
                "原価・単価（円）"
              ],
              "rows": [
                [
                  "仕入前",
                  5,
                  "500（100）"
                ],
                [
                  "5個仕入後",
                  10,
                  "1,200（120）"
                ],
                [
                  "7個払出後",
                  3,
                  "360（120）"
                ],
                [
                  "3個仕入後",
                  6,
                  "840（140）"
                ]
              ]
            }
          ],
          "order": 3,
          "previousPageId": "read-K11-01-x01",
          "nextPageId": "read-K11-01-x03"
        },
        {
          "id": "read-K11-01-x03",
          "type": "worked",
          "title": "棚卸から売上原価・利益へ",
          "syllabusIds": [
            "第二9ア",
            "第二9キ",
            "第三3"
          ],
          "explanation": "三分法では期末に売れ残った商品を資産として残します。売れた商品に対応する原価だけが当期費用。商品有高帳の原価残高や決算棚卸資料から期末商品を求め、売上原価に接続します。",
          "mustMemorize": [
            "期首商品＋純仕入－期末商品＝売上原価",
            "売上－売上原価＝売上総利益"
          ],
          "workedExample": "期首10,000、当期純仕入50,000、期末15,000。原価45,000。純売上70,000なら売上総利益25,000。整理仕訳は繰越商品期首分を仕入へ、期末分を繰越商品へ（K14）。",
          "solvingSteps": [
            "期首と純仕入を合算",
            "期末を減算",
            "純売上との差",
            "棚卸原価と仕訳を照合"
          ],
          "commonMistakes": [
            "売上原価と当期の仕入高は同じとは限らない。"
          ],
          "recall": {
            "prompt": "期首8,000、仕入25,000、期末10,000。原価は？",
            "answer": "23,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc25",
              "fc138",
              "fc139",
              "fc140",
              "fc141",
              "fc142",
              "fc143",
              "fc144",
              "fc12",
              "fc28",
              "fc29",
              "fc074",
              "fc075",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q30",
              "q53",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q02",
              "q13",
              "q28",
              "q29",
              "q32",
              "q34",
              "q50",
              "q51",
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q67",
              "q69",
              "q103",
              "q104",
              "q105",
              "q106",
              "q119",
              "q209",
              "q210",
              "q211",
              "q212",
              "q107",
              "q108",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232"
            ],
            "calculation": [
              "c12",
              "c13",
              "c14",
              "c15",
              "c053",
              "c054",
              "c055",
              "c056",
              "c18",
              "c029",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-028",
              "q2-029",
              "q2-030",
              "q2-031",
              "q2-008",
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc143",
              "fc144"
            ],
            "journal": [
              "q199",
              "q200"
            ],
            "calculation": [
              "c055"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K11-01-x02"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc25",
            "fc138",
            "fc139",
            "fc140",
            "fc141",
            "fc142",
            "fc143",
            "fc144"
          ],
          "journal": [
            "q30",
            "q53",
            "q199",
            "q200",
            "q201",
            "q202",
            "q203",
            "q204"
          ],
          "calculation": [
            "c12",
            "c13",
            "c14",
            "c15",
            "c053",
            "c054",
            "c055",
            "c056"
          ],
          "q2": [
            "q2-028",
            "q2-029",
            "q2-030",
            "q2-031"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "2種類の有高帳で数量と原価を計算し、原価・粗利を出せる。"
    },
    {
      "id": "K12",
      "order": 12,
      "title": "K12 貸倒・引当金",
      "headline": "代金が回収できなくなったら",
      "intro": "貸倒れ発生時の処理と期末の見積りは別。前期債権・当期債権を区別。",
      "priority": "最重要",
      "estimatedReadMinutes": 25,
      "goal": "発生期、引当金使用、差額補充、取立益を判定できる。",
      "prerequisiteBlockIds": [
        "K11"
      ],
      "previousBlockId": "K11",
      "nextBlockId": "K13",
      "syllabusIds": [
        "第二7ア"
      ],
      "pages": [
        {
          "id": "read-K12-01",
          "legacySectionId": "lec-K12-01",
          "type": "core",
          "title": "貸倒引当金（実績法）",
          "syllabusIds": [
            "第二7ア"
          ],
          "explanation": "掛けで売った代金が回収できなくなることを貸倒れといいます。将来の貸倒見込みを期末に費用化するのが貸倒引当金。将来のために現金を別に保管するわけではありません。既に前期以前の債権について引当金を設定していれば、実際の貸倒時に使います。",
          "detailNote": "今期末の売上債権等について将来の貸倒額を実績率で見積り、差額補充法では必要引当額と整理前残高との差だけ繰入・戻入します。前期以前発生債権の貸倒は引当金を取り崩し不足を貸倒損失、当期発生債権は貸倒損失。前期以前の償却債権を回収すると償却債権取立益です。",
          "mustMemorize": [
            "貸倒損失＝実際の回収不能による費用",
            "貸倒引当金＝資産控除",
            "繰入＝必要額の増加",
            "戻入＝必要額の減少",
            "償却債権取立益＝前期以前に貸倒処理した債権の回収"
          ],
          "workedExample": "期末債権80,000、引当率3%なら必要2,400。整理前800なら繰入1,600。引当金の残高が3,000なら戻入600。",
          "solvingSteps": [
            "発生時期を確認",
            "当期か前期以前か",
            "引当金残高と貸倒額",
            "期末に必要額を再計算"
          ],
          "commonMistakes": [
            "必要額と差額を混同しない。貸倒引当金は負債ではない。"
          ],
          "recall": {
            "prompt": "貸倒引当金の目的は？",
            "answer": "将来の貸倒見込みを資産の評価に反映すること。",
            "explanation": "個々の債権が確実に貸し倒れると判明する前でも、見積額を計上する。",
            "relatedCardId": "fc145"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc26",
              "fc145",
              "fc146",
              "fc147",
              "fc148",
              "fc149",
              "fc150",
              "fc151"
            ],
            "journal": [
              "q26",
              "q29",
              "q54",
              "q205",
              "q206",
              "q207",
              "q208",
              "q209",
              "q210",
              "q211",
              "q212",
              "q213",
              "q214"
            ],
            "calculation": [
              "c16",
              "c057",
              "c058",
              "c059"
            ],
            "q2": [
              "q2-032"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc26",
              "fc145",
              "fc146",
              "fc147"
            ],
            "journal": [
              "q26",
              "q29",
              "q54"
            ],
            "calculation": [
              "c16",
              "c057"
            ],
            "q2": [
              "q2-032"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二7ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K12-01-x01"
        },
        {
          "id": "read-K12-01-x01",
          "type": "worked",
          "title": "当期発生と前期以前発生の貸倒れ",
          "syllabusIds": [
            "第二7ア",
            "第二20"
          ],
          "explanation": "貸倒れた債権がいつ発生したかで処理を変えます。当期の売掛金なら当期の貸倒損失。前期以前の売掛金なら、既存の貸倒引当金を取り崩し、足りない金額は貸倒損失にします。",
          "mustMemorize": [
            "当期発生＝貸倒損失",
            "前期以前＝引当金から先に取り崩す",
            "不足＝貸倒損失"
          ],
          "workedExample": "当期発生売掛金5,000円貸倒：貸倒損失5,000／売掛金5,000。前期発生売掛金5,000円貸倒、引当残3,000円：貸倒引当金3,000・貸倒損失2,000／売掛金5,000。",
          "solvingSteps": [
            "発生期確認",
            "引当残確認",
            "利用額と不足額",
            "債権消去"
          ],
          "commonMistakes": [
            "当期発生債権に前期末の引当金を使わない。"
          ],
          "recall": {
            "prompt": "前期発生債権9,000円貸倒、引当残6,000円。貸倒損失はいくら？",
            "answer": "3,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc26",
              "fc145",
              "fc146",
              "fc147",
              "fc148",
              "fc149",
              "fc150",
              "fc151",
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120"
            ],
            "journal": [
              "q26",
              "q29",
              "q54",
              "q55",
              "q205",
              "q206",
              "q207",
              "q208",
              "q209",
              "q210",
              "q211",
              "q212",
              "q213",
              "q214",
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173"
            ],
            "calculation": [
              "c16",
              "c057",
              "c058",
              "c059",
              "c08",
              "c044",
              "c045",
              "c046"
            ],
            "q2": [
              "q2-032"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc148",
              "fc149"
            ],
            "journal": [
              "q205",
              "q206",
              "q207",
              "q208",
              "q214"
            ],
            "calculation": [
              "c058"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二7ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 2,
          "previousPageId": "read-K12-01",
          "nextPageId": "read-K12-01-x02"
        },
        {
          "id": "read-K12-01-x02",
          "type": "worked",
          "title": "決算の差額補充法",
          "syllabusIds": [
            "第二7ア",
            "第三3"
          ],
          "explanation": "決算時の残高に設定率をかけて必要額を算出。前の引当金が残っている場合、既に積み立てている額を差し引いた不足分だけ追加します。残高の方が大きければ超過分を戻します。",
          "mustMemorize": [
            "必要額＝対象債権×設定率",
            "必要額＞残高＝繰入",
            "必要額＜残高＝戻入"
          ],
          "workedExample": "対象債権150,000円、2%、決算前の引当残1,800円→必要3,000、繰入1,200。貸倒引当金繰入1,200／貸倒引当金1,200。残高4,000なら戻入1,000：貸倒引当金1,000／貸倒引当金戻入1,000。",
          "solvingSteps": [
            "対象債権を確定",
            "必要額",
            "既存残高差引",
            "繰入か戻入判断"
          ],
          "commonMistakes": [
            "必要額をそのまま繰入額にしない。"
          ],
          "recall": {
            "prompt": "必要額4,500、残高5,000。どの科目を貸方にいくら？",
            "answer": "貸倒引当金戻入500円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc26",
              "fc145",
              "fc146",
              "fc147",
              "fc148",
              "fc149",
              "fc150",
              "fc151",
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q26",
              "q29",
              "q54",
              "q205",
              "q206",
              "q207",
              "q208",
              "q209",
              "q210",
              "q211",
              "q212",
              "q213",
              "q214",
              "q28",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q67",
              "q69",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232"
            ],
            "calculation": [
              "c16",
              "c057",
              "c058",
              "c059",
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-032",
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc146",
              "fc147"
            ],
            "journal": [
              "q209",
              "q210",
              "q211"
            ],
            "calculation": [
              "c057",
              "c059"
            ],
            "q2": [
              "q2-032"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二7ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 3,
          "previousPageId": "read-K12-01-x01",
          "nextPageId": "read-K12-01-x03"
        },
        {
          "id": "read-K12-01-x03",
          "type": "worked",
          "title": "一度貸し倒れた債権の回収",
          "syllabusIds": [
            "第二20"
          ],
          "explanation": "前期以前に貸倒処理して帳簿から消した債権を、当期になって回収できた場合です。既に売掛金残高がないので売掛金を減らすのではなく、償却債権取立益という収益を記帳します。",
          "mustMemorize": [
            "償却債権取立益＝前期以前に償却した債権の回収益"
          ],
          "workedExample": "前期に貸倒処理した売掛金4,000円を今期に現金回収。借方 現金4,000／貸方 償却債権取立益4,000。",
          "solvingSteps": [
            "過去の貸倒処理を確認",
            "回収手段",
            "収益計上"
          ],
          "commonMistakes": [
            "既に消えている売掛金を再度減らさない。"
          ],
          "recall": {
            "prompt": "前期に貸倒済みの2,000円が普通預金へ入金。貸方は？",
            "answer": "償却債権取立益2,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc20",
              "fc21",
              "fc111",
              "fc112",
              "fc113",
              "fc114",
              "fc115",
              "fc116",
              "fc117",
              "fc118",
              "fc119",
              "fc120"
            ],
            "journal": [
              "q54",
              "q55",
              "q213",
              "q05",
              "q07",
              "q46",
              "q47",
              "q163",
              "q164",
              "q165",
              "q166",
              "q167",
              "q168",
              "q169",
              "q170",
              "q171",
              "q174",
              "q175",
              "q176",
              "q172",
              "q173"
            ],
            "calculation": [
              "c08",
              "c044",
              "c045",
              "c046"
            ],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc150"
            ],
            "journal": [
              "q213"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二20",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K12-01-x02"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc26",
            "fc145",
            "fc146",
            "fc147",
            "fc148",
            "fc149",
            "fc150",
            "fc151"
          ],
          "journal": [
            "q26",
            "q29",
            "q54",
            "q55",
            "q205",
            "q206",
            "q207",
            "q208",
            "q209",
            "q210",
            "q211",
            "q212",
            "q213",
            "q214"
          ],
          "calculation": [
            "c16",
            "c057",
            "c058",
            "c059"
          ],
          "q2": [
            "q2-032"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "発生期、引当金使用、差額補充、取立益を判定できる。"
    },
    {
      "id": "K13",
      "order": 13,
      "title": "K13 試算表・集計",
      "headline": "試算表を作って帳簿を確認",
      "intro": "初めての通し例。数件の仕訳を元帳に集め、試算表を作る。",
      "priority": "最重要",
      "estimatedReadMinutes": 25,
      "goal": "合計・残高試算表を区別、左右一致と誤記の訂正ができる。",
      "prerequisiteBlockIds": [
        "K12"
      ],
      "previousBlockId": "K12",
      "nextBlockId": "K14",
      "syllabusIds": [
        "第三1"
      ],
      "pages": [
        {
          "id": "read-K13-01",
          "legacySectionId": "lec-K13-01",
          "type": "core",
          "title": "試算表作成",
          "syllabusIds": [
            "第三1"
          ],
          "explanation": "元帳を全部開いて、各科目の合計または差額を表へ写すのが試算表です。合計試算表では左右の合計をそれぞれ書き、残高試算表では差額だけを大きい側に書きます。同じ科目に借方と貸方の残高を両方入れません。誤りを見つけたら正しい取引との差だけを修正します。",
          "detailNote": "試算表は総勘定元帳の借貸合計・残高を集める表。合計試算表は借貸合計、残高試算表は借方または貸方差額、合計残高試算表は両者を並べます。複数取引は仕訳→元帳→表の順でまとめ、誤記訂正は正しい仕訳と誤った仕訳との差を反映します。",
          "mustMemorize": [
            "合計試算表＝借方・貸方の各合計",
            "残高試算表＝差額",
            "合計残高試算表＝両方",
            "訂正仕訳"
          ],
          "workedExample": "現金借方合計60,000、貸方合計25,000なら合計欄に両方、残高欄は借方35,000だけ。売上・仕入など他の科目も同様に計算。",
          "solvingSteps": [
            "各取引仕訳",
            "勘定へ転記",
            "左右合計",
            "差額",
            "全科目の貸借一致"
          ],
          "commonMistakes": [
            "貸借合計一致は確認の一部。誤科目や漏れも確認する。"
          ],
          "recall": {
            "prompt": "合計試算表と残高試算表の違いは？",
            "answer": "合計試算表は科目ごとの借方・貸方合計、残高試算表はその差額を表示。",
            "explanation": "合計残高試算表は両方の情報を並べる。",
            "relatedCardId": "fc152"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154",
              "fc155",
              "fc156",
              "fc157",
              "fc158",
              "fc159"
            ],
            "journal": [],
            "calculation": [
              "c17",
              "c060",
              "c061",
              "c062"
            ],
            "q2": [
              "q2-033",
              "q2-034",
              "q2-035",
              "q2-036"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154"
            ],
            "journal": [],
            "calculation": [
              "c17",
              "c060"
            ],
            "q2": [
              "q2-033"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三1",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K13-01-x01"
        },
        {
          "id": "read-K13-01-x01",
          "type": "worked",
          "title": "通し例：小さな会社の試算表",
          "syllabusIds": [
            "第三1",
            "第一4ア"
          ],
          "explanation": "期首なし、①普通預金に株主から30,000円（全額資本金）、②普通預金で商品12,000円仕入、③現金売上20,000円、④現金家賃4,000円支払。消費税は考えません。",
          "mustMemorize": [
            "合計欄＝取引の累計",
            "残高欄＝借貸差額"
          ],
          "workedExample": "元帳：普通預金 借30,000 貸12,000 残借18,000。現金 借20,000 貸4,000 残借16,000。仕入 借12,000。支払家賃 借4,000。資本金 貸30,000。売上 貸20,000。合計試算表は左右66,000ずつ、残高試算表は左右50,000ずつ。",
          "solvingSteps": [
            "4取引を仕訳",
            "科目ごとに集計",
            "各差額を計算",
            "左右を照合"
          ],
          "commonMistakes": [
            "普通預金を30,000円と記入するのは残高試算表では誤り。"
          ],
          "recall": {
            "prompt": "この例の普通預金残高は？",
            "answer": "借方18,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154",
              "fc155",
              "fc156",
              "fc157",
              "fc158",
              "fc159",
              "fc06",
              "fc046",
              "fc047"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [
              "c17",
              "c060",
              "c061",
              "c062"
            ],
            "q2": [
              "q2-033",
              "q2-034",
              "q2-035",
              "q2-036",
              "q2-005"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154"
            ],
            "journal": [
              "q090"
            ],
            "calculation": [
              "c17",
              "c060"
            ],
            "q2": [
              "q2-033"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三1",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一4ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "残高試算表",
              "columns": [
                "勘定科目",
                "借方（円）",
                "貸方（円）"
              ],
              "rows": [
                [
                  "普通預金",
                  18000,
                  null
                ],
                [
                  "現金",
                  16000,
                  null
                ],
                [
                  "仕入",
                  12000,
                  null
                ],
                [
                  "支払家賃",
                  4000,
                  null
                ],
                [
                  "資本金",
                  null,
                  30000
                ],
                [
                  "売上",
                  null,
                  20000
                ],
                [
                  "合計",
                  50000,
                  50000
                ]
              ]
            }
          ],
          "order": 2,
          "previousPageId": "read-K13-01",
          "nextPageId": "read-K13-01-x02"
        },
        {
          "id": "read-K13-01-x02",
          "type": "worked",
          "title": "誤記・未記帳を直す",
          "syllabusIds": [
            "第三1",
            "第一3エ"
          ],
          "explanation": "間違った仕訳を取り消して正しい仕訳を作る考え方が基本です。二つをまとめれば差額だけの訂正仕訳になります。まったく仕訳していなければ正しい仕訳を新規に記帳するだけです。",
          "mustMemorize": [
            "訂正仕訳＝正しい仕訳－誤仕訳",
            "未記帳＝新規記帳"
          ],
          "workedExample": "通信費1,200円を現金払いしたのに旅費交通費で記帳した。取消→現金1,200／旅費交通費1,200。正しい→通信費1,200／現金1,200。まとめ→通信費1,200／旅費交通費1,200。",
          "solvingSteps": [
            "元の誤仕訳を確認",
            "反対仕訳",
            "正しい仕訳",
            "共通科目の相殺"
          ],
          "commonMistakes": [
            "既に正しく現金が減っているのに二重に現金を減らさない。"
          ],
          "recall": {
            "prompt": "現金払い電気代800円を通信費として記帳済み。訂正は？",
            "answer": "借方 水道光熱費800／貸方 通信費800。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154",
              "fc155",
              "fc156",
              "fc157",
              "fc158",
              "fc159",
              "fc05",
              "fc045"
            ],
            "journal": [
              "q085"
            ],
            "calculation": [
              "c17",
              "c060",
              "c061",
              "c062"
            ],
            "q2": [
              "q2-033",
              "q2-034",
              "q2-035",
              "q2-036"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc27",
              "fc152",
              "fc153",
              "fc154"
            ],
            "journal": [
              "q085"
            ],
            "calculation": [
              "c17",
              "c060"
            ],
            "q2": [
              "q2-033"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三1",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第一3エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 3,
          "previousPageId": "read-K13-01-x01"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc27",
            "fc152",
            "fc153",
            "fc154",
            "fc155",
            "fc156",
            "fc157",
            "fc158",
            "fc159"
          ],
          "journal": [],
          "calculation": [
            "c17",
            "c060",
            "c061",
            "c062"
          ],
          "q2": [
            "q2-033",
            "q2-034",
            "q2-035",
            "q2-036"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 0,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "合計・残高試算表を区別、左右一致と誤記の訂正ができる。"
    },
    {
      "id": "K14",
      "order": 14,
      "title": "K14 決算整理・経過勘定",
      "headline": "決算の10種類の整理",
      "intro": "普段の仕訳から一年の正しい残高へ。各調整は独立して覚え、経過勘定はペアで学ぶ。",
      "priority": "最重要",
      "estimatedReadMinutes": 50,
      "goal": "10整理論点の基本仕訳、税・誤記・未記帳を独立に処理できる。",
      "prerequisiteBlockIds": [
        "K13"
      ],
      "previousBlockId": "K13",
      "nextBlockId": "K15",
      "syllabusIds": [
        "第三3"
      ],
      "pages": [
        {
          "id": "read-K14-01",
          "legacySectionId": "lec-K14-01",
          "type": "core",
          "title": "決算整理",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "一年の終わりに、普段の帳簿だけでは正確な利益や財産額が出ないことがあります。まだ払っていない当期の家賃、来年の分まで払った保険、在庫、設備の価値の減少などを決算整理して初めて当期の成績が確定します。一つずつ修正仕訳にしてから表に反映します。",
          "detailNote": "決算整理は決算時点の残高を実際と対応させ、当期に帰属する費用・収益へ修正します。当座借越振替、商品棚卸、貸倒見積り、減価償却、貯蔵品棚卸、前受・前払・未収・未払、月次決算をそれぞれ確認し、誤記や未記帳取引があれば訂正します。翌期首の再振替は問題指示があれば行います。",
          "mustMemorize": [
            "決算整理＝期末の資産負債・当期収益費用を正しくする",
            "見越し＝当期分を追加",
            "繰延べ＝翌期分を取り除く",
            "月次決算＝月単位の整理"
          ],
          "workedExample": "年払保険料24,000円（12か月）、うち翌期3か月分6,000：借方前払保険料6,000／貸方保険料6,000。逆に、当期未支払費用は借方費用／貸方未払費用。",
          "solvingSteps": [
            "調整前残高確認",
            "各整理事項を独立仕訳",
            "整理後残高",
            "P/LとB/Sへ"
          ],
          "commonMistakes": [
            "「前払」「前受」「未収」「未払」は時期と資産・負債両方を判断する。"
          ],
          "recall": {
            "prompt": "決算整理とは？",
            "answer": "期末時点の正しい資産・負債と当期の収益・費用に修正する処理。",
            "explanation": "未処理取引や見積・繰延・見越等を整理し財務諸表へ反映する。",
            "relatedCardId": "fc160"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161"
            ],
            "journal": [
              "q56",
              "q57",
              "q58"
            ],
            "calculation": [
              "c18",
              "c063"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K14-01-x01"
        },
        {
          "id": "read-K14-01-x01",
          "type": "worked",
          "title": "整理1：当座借越",
          "syllabusIds": [
            "第三3",
            "第二1エ"
          ],
          "explanation": "当座預金勘定で期中の借越を処理していた場合、決算時に貸方残高を負債の当座借越へ振り替える指示が出ることがあります。資産のマイナス表示を負債に変える処理です。",
          "mustMemorize": [
            "当座預金貸方残高→当座借越",
            "翌期首再振替＝指定時のみ"
          ],
          "workedExample": "当座預金の貸方残高8,000円。借方 当座預金8,000／貸方 当座借越8,000。",
          "solvingSteps": [
            "貸方残高確認",
            "当座預金をゼロ",
            "負債計上"
          ],
          "commonMistakes": [
            "普通預金等の全残高を借越にするわけではない。"
          ],
          "recall": {
            "prompt": "当座預金貸方残高2,000円を振り替える借方は？",
            "answer": "当座預金2,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172",
              "fc061",
              "fc062"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q08",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q092",
              "q096",
              "q097",
              "q098",
              "q099",
              "q100",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc161"
            ],
            "journal": [
              "q215"
            ],
            "calculation": [
              "c068"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二1エ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 2,
          "previousPageId": "read-K14-01",
          "nextPageId": "read-K14-01-x02"
        },
        {
          "id": "read-K14-01-x02",
          "type": "worked",
          "title": "整理2：商品棚卸としーくり・くりしー",
          "syllabusIds": [
            "第三3",
            "第二9ア"
          ],
          "explanation": "三分法で仕入勘定の残高を売上原価にする場合、期首商品を仕入に加え、期末商品を仕入から除きます。覚え方は「仕入・繰越商品」「繰越商品・仕入」。左が借方です。",
          "mustMemorize": [
            "期首＝仕入／繰越商品",
            "期末＝繰越商品／仕入",
            "売上原価＝期首＋純仕入－期末"
          ],
          "workedExample": "期首8,000、当期純仕入31,000、期末12,000。仕入8,000／繰越商品8,000。繰越商品12,000／仕入12,000。仕入残は27,000、繰越商品12,000。",
          "solvingSteps": [
            "期首商品を費用へ",
            "期末商品を資産へ",
            "仕入残高を原価として検算"
          ],
          "commonMistakes": [
            "期末商品を足してしまわない。"
          ],
          "recall": {
            "prompt": "期末棚卸15,000円の仕訳は？",
            "answer": "借方 繰越商品15,000／貸方 仕入15,000（仕入勘定で原価算定）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172",
              "fc12",
              "fc074",
              "fc075"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q02",
              "q13",
              "q28",
              "q29",
              "q30",
              "q32",
              "q34",
              "q50",
              "q51",
              "q53",
              "q67",
              "q103",
              "q104",
              "q105",
              "q106",
              "q119",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212",
              "q107",
              "q108"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070",
              "c029"
            ],
            "q2": [
              "q2-037",
              "q2-008"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc162",
              "fc163"
            ],
            "journal": [
              "q216",
              "q217"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 3,
          "previousPageId": "read-K14-01-x01",
          "nextPageId": "read-K14-01-x03"
        },
        {
          "id": "read-K14-01-x03",
          "type": "worked",
          "title": "整理3：貸倒見積り",
          "syllabusIds": [
            "第三3",
            "第二7ア"
          ],
          "explanation": "未処理の貸倒れなどを先に訂正し、整理後の債権を対象に期末の必要引当額を出します。既存の貸倒引当金残高との差を補充する方法なら差額だけを計上します。",
          "mustMemorize": [
            "必要額＝指定債権残高×設定率",
            "差額補充",
            "超過時は戻入"
          ],
          "workedExample": "決算整理後の売掛金80,000、受取手形20,000。両方に2%、既存引当金500→必要2,000、繰入1,500。貸倒引当金繰入1,500／貸倒引当金1,500。",
          "solvingSteps": [
            "先に債権訂正",
            "対象債権特定",
            "率を掛ける",
            "差額仕訳"
          ],
          "commonMistakes": [
            "対象外の債権まで含めない。"
          ],
          "recall": {
            "prompt": "必要3,000円、既存引当1,200円。繰入額？",
            "answer": "1,800円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172",
              "fc26",
              "fc145",
              "fc146",
              "fc147",
              "fc148",
              "fc149",
              "fc150",
              "fc151"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q26",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q54",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q205",
              "q206",
              "q207",
              "q208",
              "q209",
              "q210",
              "q211",
              "q212",
              "q213",
              "q214"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070",
              "c16",
              "c057",
              "c058",
              "c059"
            ],
            "q2": [
              "q2-037",
              "q2-032"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc164"
            ],
            "journal": [
              "q219"
            ],
            "calculation": [
              "c059"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二7ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K14-01-x02",
          "nextPageId": "read-K14-01-x04"
        },
        {
          "id": "read-K14-01-x04",
          "type": "worked",
          "title": "整理4：減価償却",
          "syllabusIds": [
            "第三3",
            "第二12オ"
          ],
          "explanation": "取得原価ではなく差引後の帳簿価額で定額法を計算すると間違えるので注意します。取得原価と残存価額、耐用年数、当期使用月数を確認し当期分の費用を計上します。",
          "mustMemorize": [
            "定額法＝（取得原価－残存価額）÷耐用年数",
            "月割",
            "間接法"
          ],
          "workedExample": "備品60,000円、残存0、5年、当期6か月使用。年額12,000、当期6,000。借方 減価償却費6,000／貸方 備品減価償却累計額6,000。",
          "solvingSteps": [
            "原価と残存確認",
            "年額",
            "月数",
            "仕訳"
          ],
          "commonMistakes": [
            "前期までの累計額を当期費用に入れない。"
          ],
          "recall": {
            "prompt": "年額24,000円、3か月使用。当期費用は？",
            "answer": "6,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172",
              "fc19",
              "fc106",
              "fc107",
              "fc108"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q153",
              "q154",
              "q155",
              "q156",
              "q161",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212",
              "q162"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070",
              "c05",
              "c06",
              "c040"
            ],
            "q2": [
              "q2-037",
              "q2-022",
              "q2-023",
              "q2-024",
              "q2-025"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc165"
            ],
            "journal": [
              "q218"
            ],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二12オ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 5,
          "previousPageId": "read-K14-01-x03",
          "nextPageId": "read-K14-01-x05"
        },
        {
          "id": "read-K14-01-x05",
          "type": "worked",
          "title": "整理5：貯蔵品",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "購入時に全額費用にした消耗品、切手や印紙などが期末に残っていた場合、未使用の部分を翌期に使う資産として残します。次期首の再振替をする指定なら同額を逆向きに戻します。",
          "mustMemorize": [
            "貯蔵品＝資産",
            "未使用分＝当期費用から除外"
          ],
          "workedExample": "消耗品費6,000円のうち未使用1,500円。借方 貯蔵品1,500／貸方 消耗品費1,500。当期費用4,500。翌期首再振替指定なら消耗品費1,500／貯蔵品1,500。",
          "solvingSteps": [
            "当初処理が費用か確認",
            "未使用額",
            "費用減少",
            "貯蔵品増加"
          ],
          "commonMistakes": [
            "最初から資産計上している場合は同じ仕訳にしない。"
          ],
          "recall": {
            "prompt": "通信費処理済みの未使用郵便切手500円。借方は？",
            "answer": "貯蔵品500円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc166"
            ],
            "journal": [
              "q220",
              "q221"
            ],
            "calculation": [
              "c067"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 6,
          "previousPageId": "read-K14-01-x04",
          "nextPageId": "read-K14-01-x06"
        },
        {
          "id": "read-K14-01-x06",
          "type": "worked",
          "title": "整理6：前払費用（費用を減らす）",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "すでに支払った費用のうち、翌期のサービス分は当期費用から取り除きます。翌期にサービスを受けられる権利なので資産です。月割は契約開始から決算日までの当期月数と翌期月数を分けます。",
          "mustMemorize": [
            "前払費用＝資産",
            "当期費用を減らす",
            "翌期分＝支払額×翌期月数÷全期間"
          ],
          "workedExample": "10/1に1年分保険料24,000円を費用計上、3/31決算。10〜3月は当期6か月、4〜9月翌期6か月。前払保険料12,000／保険料12,000。",
          "solvingSteps": [
            "月額2,000",
            "翌期6か月",
            "翌期分12,000",
            "当期費用12,000"
          ],
          "commonMistakes": [
            "商品注文時の前払金と区別する。"
          ],
          "recall": {
            "prompt": "12か月分36,000円のうち翌期4か月分。前払費用は？",
            "answer": "12,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc167"
            ],
            "journal": [
              "q222"
            ],
            "calculation": [
              "c063"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 7,
          "previousPageId": "read-K14-01-x05",
          "nextPageId": "read-K14-01-x07"
        },
        {
          "id": "read-K14-01-x07",
          "type": "worked",
          "title": "整理7：前受収益（収益を減らす）",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "先に受け取った家賃等を全額収益にしたが、翌期分も含まれている場合、その分は当期収益から減らします。翌期にサービスを提供すべき義務が残るため負債です。",
          "mustMemorize": [
            "前受収益＝負債",
            "収益を減らす"
          ],
          "workedExample": "1/1に6か月分家賃60,000円を収益計上、3/31決算。1〜3月当期、4〜6月翌期。借方 受取家賃30,000／貸方 前受家賃30,000。",
          "solvingSteps": [
            "全期間と決算日",
            "翌期月数",
            "翌期額",
            "収益を減らす"
          ],
          "commonMistakes": [
            "前受金（商品内金）と前受収益（継続サービス期間分）を区別。"
          ],
          "recall": {
            "prompt": "翌期分の受取家賃5,000円を除く。貸方は？",
            "answer": "前受家賃5,000円（問題指定に従う）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc168"
            ],
            "journal": [
              "q224"
            ],
            "calculation": [
              "c065"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 8,
          "previousPageId": "read-K14-01-x06",
          "nextPageId": "read-K14-01-x08"
        },
        {
          "id": "read-K14-01-x08",
          "type": "worked",
          "title": "整理8：未収収益（収益を増やす）",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "当期の貸付利息や家賃をまだ受け取っていなくても、当期に発生していれば収益を追加します。受取権なので資産です。期間に応じて見越し額を計算します。",
          "mustMemorize": [
            "未収収益＝資産",
            "当期収益を追加",
            "未収利息等"
          ],
          "workedExample": "貸付金120,000円、年利3%、当期3か月分の未収利息。120,000×3%×3÷12＝900円。借方 未収利息900／貸方 受取利息900。",
          "solvingSteps": [
            "対象の契約",
            "当期未収月数",
            "利息計算",
            "収益増加"
          ],
          "commonMistakes": [
            "未収入金と混同しない。"
          ],
          "recall": {
            "prompt": "当期の未収家賃7,000円。借方？",
            "answer": "未収家賃7,000円（問題指定に従う）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc169"
            ],
            "journal": [
              "q225"
            ],
            "calculation": [
              "c066"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 9,
          "previousPageId": "read-K14-01-x07",
          "nextPageId": "read-K14-01-x09"
        },
        {
          "id": "read-K14-01-x09",
          "type": "worked",
          "title": "整理9：未払費用（費用を増やす）",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "当期既に使用した家賃や借入利息をまだ払っていない場合は当期の費用を計上し、支払義務として未払費用を記帳します。現金が減るのは後日です。",
          "mustMemorize": [
            "未払費用＝負債",
            "費用を追加",
            "未払利息等"
          ],
          "workedExample": "借入金240,000、年利2%、当期未払3か月。利息1,200円。支払利息1,200／未払利息1,200。",
          "solvingSteps": [
            "当期未払月数",
            "費用額",
            "費用借方",
            "負債貸方"
          ],
          "commonMistakes": [
            "商品以外の購入代金未払い（未払金）と区別。"
          ],
          "recall": {
            "prompt": "当期分の家賃未払8,000円。貸方は？",
            "answer": "未払家賃8,000円（問題指定に従う）。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc170"
            ],
            "journal": [
              "q223"
            ],
            "calculation": [
              "c064"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 10,
          "previousPageId": "read-K14-01-x08",
          "nextPageId": "read-K14-01-x10"
        },
        {
          "id": "read-K14-01-x10",
          "type": "worked",
          "title": "整理10：月次決算と再振替",
          "syllabusIds": [
            "第三3"
          ],
          "explanation": "年度末と同様に月単位で当月分の収益費用を集計する場合があります。年払い家賃などを期間に応じ当月分だけにします。翌期首に再振替する指定があるときは、前期末の経過勘定仕訳を逆にします。",
          "mustMemorize": [
            "月次決算＝月ごとの成績集計",
            "再振替＝期首に整理仕訳を反対記入"
          ],
          "workedExample": "12月1日に3か月分家賃30,000円を費用計上。12月末月次決算なら翌月以降分20,000を前払家賃へ。前払家賃20,000／支払家賃20,000。当月費用10,000。翌月首に再振替指示なら支払家賃20,000／前払家賃20,000。",
          "solvingSteps": [
            "当月の期間確認",
            "翌月以降分を除外",
            "当月費用",
            "再振替の指定確認"
          ],
          "commonMistakes": [
            "再振替は決算日の整理と翌期首の処理を区別。"
          ],
          "recall": {
            "prompt": "1年分120,000円、1か月分だけを当月費用とすると？",
            "answer": "10,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q67",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc171",
              "fc172"
            ],
            "journal": [
              "q226",
              "q227",
              "q232"
            ],
            "calculation": [
              "c069"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 11,
          "previousPageId": "read-K14-01-x09",
          "nextPageId": "read-K14-01-x11"
        },
        {
          "id": "read-K14-01-x11",
          "type": "worked",
          "title": "決算整理の進め方：四つの経過勘定と税",
          "syllabusIds": [
            "第三3",
            "第二21イ",
            "第二21ウ"
          ],
          "explanation": "決算資料では、まず未記帳・誤記を直し、棚卸・貸倒・償却を処理し、経過勘定を調整し、税の整理をします。問題の指示順や相互依存が優先です。四つの経過勘定は「前＝翌期分を除く、未＝当期分を足す」と覚えると判定が簡単です。",
          "mustMemorize": [
            "前払費用＝費用減・資産増",
            "前受収益＝収益減・負債増",
            "未収収益＝収益増・資産増",
            "未払費用＝費用増・負債増"
          ],
          "workedExample": "前払保険料2,000／保険料2,000。受取家賃3,000／前受家賃3,000。未収利息500／受取利息500。支払利息700／未払利息700。各金額は独立した例です。",
          "solvingSteps": [
            "前か未か",
            "費用か収益か",
            "当期分か翌期分か",
            "資産・負債判断"
          ],
          "commonMistakes": [
            "「前受は資産」「未払は未収と同じ」と覚えない。"
          ],
          "recall": {
            "prompt": "未払いの当期費用と、前払いの翌期費用は当期利益にどう影響？",
            "answer": "未払費用計上は利益減少。前払費用への振替は利益増加。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172",
              "fc22",
              "fc122",
              "fc123",
              "fc124",
              "fc125",
              "fc126",
              "fc127",
              "fc128"
            ],
            "journal": [
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q69",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232",
              "q28",
              "q29",
              "q30",
              "q32",
              "q48",
              "q49",
              "q50",
              "q51",
              "q53",
              "q67",
              "q179",
              "q180",
              "q181",
              "q182",
              "q183",
              "q184",
              "q185",
              "q186",
              "q187",
              "q188",
              "q189",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212"
            ],
            "calculation": [
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070",
              "c09",
              "c10",
              "c11",
              "c048",
              "c049"
            ],
            "q2": [
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc167",
              "fc168",
              "fc169",
              "fc170"
            ],
            "journal": [],
            "calculation": [
              "c070"
            ],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第二21ウ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "四つの経過勘定",
              "columns": [
                "場面",
                "当期の処理",
                "B/S項目"
              ],
              "rows": [
                [
                  "前払費用",
                  "費用を減らす",
                  "資産"
                ],
                [
                  "前受収益",
                  "収益を減らす",
                  "負債"
                ],
                [
                  "未収収益",
                  "収益を増やす",
                  "資産"
                ],
                [
                  "未払費用",
                  "費用を増やす",
                  "負債"
                ]
              ]
            }
          ],
          "order": 12,
          "previousPageId": "read-K14-01-x10"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc28",
            "fc29",
            "fc160",
            "fc161",
            "fc162",
            "fc163",
            "fc164",
            "fc165",
            "fc166",
            "fc167",
            "fc168",
            "fc169",
            "fc170",
            "fc171",
            "fc172"
          ],
          "journal": [
            "q56",
            "q57",
            "q58",
            "q59",
            "q60",
            "q61",
            "q69",
            "q215",
            "q216",
            "q217",
            "q218",
            "q219",
            "q220",
            "q221",
            "q222",
            "q223",
            "q224",
            "q225",
            "q226",
            "q227",
            "q228",
            "q229",
            "q230",
            "q231",
            "q232"
          ],
          "calculation": [
            "c18",
            "c063",
            "c064",
            "c065",
            "c066",
            "c067",
            "c068",
            "c069",
            "c070"
          ],
          "q2": [
            "q2-037"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 3,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "10整理論点の基本仕訳、税・誤記・未記帳を独立に処理できる。"
    },
    {
      "id": "K15",
      "order": 15,
      "title": "K15 精算表・財務諸表",
      "headline": "精算表と決算書を完成させる",
      "intro": "K13の通し例を引き継ぎ、整理・精算表・財務諸表へ。",
      "priority": "最重要",
      "estimatedReadMinutes": 35,
      "goal": "調整後残高、P/LとB/S、純利益を一致させられる。",
      "prerequisiteBlockIds": [
        "K14"
      ],
      "previousBlockId": "K14",
      "nextBlockId": "K16",
      "syllabusIds": [
        "第三2",
        "第三4",
        "第三9"
      ],
      "pages": [
        {
          "id": "read-K15-02",
          "legacySectionId": "lec-K15-02",
          "type": "core",
          "title": "決算整理後残高試算表",
          "syllabusIds": [
            "第三4"
          ],
          "explanation": "整理後試算表は、決算整理が全部済んだ時点の科目別残高を示します。まだ損益振替はしていないので、収益と費用も残っています。借方を正、貸方を負と考えて計算すると方向が変わる場合にも対応できます。",
          "detailNote": "決算整理前試算表の各残高に整理仕訳を加減して、整理後残高試算表を作ります。例えば借方残高の資産へ借方修正を足し、貸方修正を引き、差額が反対側になった場合は残高の方向も修正します。なおこの表は収益費用の損益振替を行う前に作ります。",
          "mustMemorize": [
            "整理前残高",
            "整理仕訳",
            "整理後残高",
            "損益振替前"
          ],
          "workedExample": "売掛金借方80,000、未記帳売上5,000、前期債権貸倒2,000なら整理後売掛金83,000（＋5,000－2,000）。",
          "solvingSteps": [
            "科目ごとに借方・貸方の修正額を集計",
            "加減",
            "残高方向確認",
            "合計照合"
          ],
          "commonMistakes": [
            "決算整理前の数値をそのまま決算書に転記しない。"
          ],
          "recall": {
            "prompt": "決算整理後残高試算表はどう作成する？",
            "answer": "整理前残高に整理仕訳を加減し、各勘定の整理後残高を集計する。",
            "explanation": "決算書作成前の残高を示す。収益・費用の締切前。",
            "relatedCardId": "fc176"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc176",
              "fc177"
            ],
            "journal": [],
            "calculation": [
              "c072"
            ],
            "q2": [],
            "q3": [
              "q3-001",
              "q3-002"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc176",
              "fc177"
            ],
            "journal": [],
            "calculation": [
              "c072"
            ],
            "q2": [],
            "q3": [
              "q3-001"
            ]
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三4",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K15-01"
        },
        {
          "id": "read-K15-01",
          "legacySectionId": "lec-K15-01",
          "type": "core",
          "title": "8桁精算表",
          "syllabusIds": [
            "第三2"
          ],
          "explanation": "精算表は決算の作業用紙です。最初の2列に整理前残高、次の2列に整理仕訳、次の2列にP/L、最後の2列にB/Sを入れます。修正記入欄には差額の仕訳をそのまま書くこと。P/LとB/Sには修正後の差額だけを配分します。純利益ならP/L借方、B/S貸方に同額を記入して左右をそろえます。",
          "detailNote": "8桁精算表の4組は整理前試算表、修正記入、損益計算書、貸借対照表のそれぞれ借貸欄です。修正仕訳の金額を修正欄に記入後、各勘定の整理後残高を収益・費用ならP/L、資産・負債・純資産ならB/Sへ反映します。当期純損益は両表の差額で算出します。",
          "mustMemorize": [
            "8桁精算表＝4組の借貸欄",
            "修正記入＝整理仕訳",
            "純利益＝P/L借方・B/S貸方に差額記入"
          ],
          "workedExample": "整理前保険料12,000、翌期分3,000を修正：保険料3,000貸方修正、前払保険料3,000借方修正。P/L保険料9,000・B/S前払保険料3,000。",
          "solvingSteps": [
            "整理前を写す",
            "修正仕訳を反映",
            "科目別差額",
            "P/LかB/Sに振分",
            "純損益で検算"
          ],
          "commonMistakes": [
            "修正記入欄に整理後残高を書かない。利益はP/L借方・B/S貸方、損失は反対。"
          ],
          "recall": {
            "prompt": "8桁精算表はどの4組でできている？",
            "answer": "試算表、修正記入、損益計算書、貸借対照表の各借方・貸方。",
            "explanation": "金額欄が4組×2＝8。整理前から決算書に至る流れを1つの表で示す。",
            "relatedCardId": "fc173"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc30",
              "fc173",
              "fc174",
              "fc175"
            ],
            "journal": [],
            "calculation": [
              "c071"
            ],
            "q2": [],
            "q3": [
              "q3-003",
              "q3-004",
              "q3-005"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc30",
              "fc173",
              "fc174",
              "fc175"
            ],
            "journal": [],
            "calculation": [
              "c071"
            ],
            "q2": [],
            "q3": [
              "q3-003"
            ]
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三2",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K15-02",
          "nextPageId": "read-K15-03"
        },
        {
          "id": "read-K15-03",
          "legacySectionId": "lec-K15-03",
          "type": "core",
          "title": "貸借対照表・損益計算書（勘定式）",
          "syllabusIds": [
            "第三9"
          ],
          "explanation": "決算書は元帳をそのまま並べるのでなく、財務諸表の表示科目に整理します。P/Lは売上高、売上原価、各収益費用、純損益。B/Sは資産、負債、純資産で、貸倒引当金などの控除を資産から引きます。設問の様式や表示名（仕入→売上原価、繰越商品→商品など）を確認します。",
          "detailNote": "勘定式貸借対照表では左に資産、右に負債・純資産を整理し、評価勘定は対応資産の控除項目として表示します。損益計算書では収益・費用を期間別に集計し純損益を算出。問題が指定する表示項目・勘定名・金額に従い、PLの純損益とBSの純資産変動を検算します。",
          "mustMemorize": [
            "売上総利益＝純売上－売上原価",
            "当期純利益＝収益－費用",
            "資産控除",
            "勘定式＝左右に配置"
          ],
          "workedExample": "売上100,000、売上原価55,000、他費用30,000、他収益なしなら純利益15,000。資産80,000、負債25,000なら純資産55,000。",
          "solvingSteps": [
            "調整後残高を使用",
            "表示科目に置換",
            "原価・損益算定",
            "控除項目",
            "B/S等式"
          ],
          "commonMistakes": [
            "評価勘定を負債と誤分類しない。決算書の表示と仕訳の勘定名は指示優先。"
          ],
          "recall": {
            "prompt": "貸借対照表の目的は？",
            "answer": "決算日時点の財産・債務・純資産の状態を示す。",
            "explanation": "資産＝負債＋純資産という関係を表示する。",
            "relatedCardId": "fc178"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc178",
              "fc179",
              "fc180",
              "fc181"
            ],
            "journal": [],
            "calculation": [
              "c19",
              "c20",
              "c073",
              "c074"
            ],
            "q2": [
              "q2-038"
            ],
            "q3": [
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc178",
              "fc179",
              "fc180",
              "fc181"
            ],
            "journal": [],
            "calculation": [
              "c19",
              "c20"
            ],
            "q2": [
              "q2-038"
            ],
            "q3": [
              "q3-006"
            ]
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三9",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K15-01",
          "nextPageId": "read-K15-03-x01"
        },
        {
          "id": "read-K15-03-x01",
          "type": "worked",
          "title": "通し例：試算表を決算書へ（1）",
          "syllabusIds": [
            "第三2",
            "第三4",
            "第三9",
            "第三3"
          ],
          "explanation": "K13の小さな会社の例を続けます。整理前は普通預金18,000、現金16,000、仕入12,000、支払家賃4,000（借方）、資本金30,000、売上20,000（貸方）。期末棚卸3,000円、家賃の翌期分1,000円とします。",
          "mustMemorize": [
            "決算整理後の仕入＝原価",
            "前払＝翌期分資産",
            "整理後は残高を計算"
          ],
          "workedExample": "整理仕訳：繰越商品3,000／仕入3,000（期首商品なし）。前払家賃1,000／支払家賃1,000。整理後：普通預金18,000、現金16,000、繰越商品3,000、前払家賃1,000、仕入9,000、支払家賃3,000、資本金30,000、売上20,000。残高試算表の借貸合計各50,000円。",
          "solvingSteps": [
            "整理前の各残高",
            "修正仕訳",
            "科目別加減",
            "整理後試算表一致"
          ],
          "commonMistakes": [
            "修正記入欄と整理後残高を混同しない。"
          ],
          "recall": {
            "prompt": "この例の当期売上原価は？",
            "answer": "9,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc30",
              "fc173",
              "fc174",
              "fc175",
              "fc176",
              "fc177",
              "fc178",
              "fc179",
              "fc180",
              "fc181",
              "fc28",
              "fc29",
              "fc160",
              "fc161",
              "fc162",
              "fc163",
              "fc164",
              "fc165",
              "fc166",
              "fc167",
              "fc168",
              "fc169",
              "fc170",
              "fc171",
              "fc172"
            ],
            "journal": [
              "q28",
              "q29",
              "q30",
              "q32",
              "q50",
              "q51",
              "q53",
              "q56",
              "q57",
              "q58",
              "q59",
              "q60",
              "q61",
              "q67",
              "q69",
              "q199",
              "q200",
              "q201",
              "q202",
              "q203",
              "q204",
              "q209",
              "q210",
              "q211",
              "q212",
              "q215",
              "q216",
              "q217",
              "q218",
              "q219",
              "q220",
              "q221",
              "q222",
              "q223",
              "q224",
              "q225",
              "q226",
              "q227",
              "q228",
              "q229",
              "q230",
              "q231",
              "q232"
            ],
            "calculation": [
              "c19",
              "c20",
              "c071",
              "c072",
              "c073",
              "c074",
              "c18",
              "c063",
              "c064",
              "c065",
              "c066",
              "c067",
              "c068",
              "c069",
              "c070"
            ],
            "q2": [
              "q2-038",
              "q2-037"
            ],
            "q3": [
              "q3-001",
              "q3-002",
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc176",
              "fc177"
            ],
            "journal": [],
            "calculation": [
              "c072"
            ],
            "q2": [],
            "q3": [
              "q3-001",
              "q3-002"
            ]
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三2",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三4",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三9",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三3",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "整理後残高試算表",
              "columns": [
                "勘定科目",
                "借方（円）",
                "貸方（円）"
              ],
              "rows": [
                [
                  "普通預金",
                  18000,
                  null
                ],
                [
                  "現金",
                  16000,
                  null
                ],
                [
                  "繰越商品",
                  3000,
                  null
                ],
                [
                  "前払家賃",
                  1000,
                  null
                ],
                [
                  "仕入",
                  9000,
                  null
                ],
                [
                  "支払家賃",
                  3000,
                  null
                ],
                [
                  "資本金",
                  null,
                  30000
                ],
                [
                  "売上",
                  null,
                  20000
                ],
                [
                  "合計",
                  50000,
                  50000
                ]
              ]
            }
          ],
          "order": 4,
          "previousPageId": "read-K15-03",
          "nextPageId": "read-K15-03-x02"
        },
        {
          "id": "read-K15-03-x02",
          "type": "worked",
          "title": "通し例：試算表を決算書へ（2）",
          "syllabusIds": [
            "第三2",
            "第三9"
          ],
          "explanation": "前ページの整理後試算表をP/LとB/Sに分けます。純利益は20,000－9,000－3,000＝8,000円です。8桁精算表なら、P/Lの不足側（借方）とB/Sの不足側（貸方）に利益8,000円を記入して左右を一致させます。",
          "mustMemorize": [
            "P/L＝期間成績",
            "B/S＝資産・負債・純資産",
            "利益＝P/L借方差額とB/S貸方差額"
          ],
          "workedExample": "P/L：左 売上原価9,000・支払家賃3,000・当期純利益8,000、右 売上20,000。B/S：左 普通預金18,000・現金16,000・商品3,000・前払家賃1,000計38,000、右 資本金30,000・繰越利益剰余金8,000計38,000。期首剰余金なし。",
          "solvingSteps": [
            "収益・費用をP/Lへ",
            "資産・負債・資本をB/Sへ",
            "純利益算定",
            "剰余金へ反映",
            "左右一致"
          ],
          "commonMistakes": [
            "利益は現金残高と一致する必要はない。"
          ],
          "recall": {
            "prompt": "B/Sの資産合計は？",
            "answer": "38,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc30",
              "fc173",
              "fc174",
              "fc175",
              "fc178",
              "fc179",
              "fc180",
              "fc181"
            ],
            "journal": [],
            "calculation": [
              "c19",
              "c20",
              "c071",
              "c073",
              "c074"
            ],
            "q2": [
              "q2-038"
            ],
            "q3": [
              "q3-003",
              "q3-004",
              "q3-005",
              "q3-006",
              "q3-007",
              "q3-008",
              "q3-009",
              "q3-010"
            ]
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc173",
              "fc175",
              "fc179",
              "fc180"
            ],
            "journal": [],
            "calculation": [
              "c071",
              "c073",
              "c074"
            ],
            "q2": [],
            "q3": [
              "q3-003",
              "q3-006"
            ]
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三2",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三9",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "P/L（左右の対応）",
              "columns": [
                "区分",
                "項目",
                "円"
              ],
              "rows": [
                [
                  "借方",
                  "売上原価",
                  9000
                ],
                [
                  "借方",
                  "支払家賃",
                  3000
                ],
                [
                  "借方",
                  "当期純利益",
                  8000
                ],
                [
                  "貸方",
                  "売上",
                  20000
                ],
                [
                  "各側合計",
                  "",
                  20000
                ]
              ]
            },
            {
              "title": "B/S（決算後）",
              "columns": [
                "区分",
                "項目",
                "円"
              ],
              "rows": [
                [
                  "資産",
                  "普通預金",
                  18000
                ],
                [
                  "資産",
                  "現金",
                  16000
                ],
                [
                  "資産",
                  "商品",
                  3000
                ],
                [
                  "資産",
                  "前払家賃",
                  1000
                ],
                [
                  "純資産",
                  "資本金",
                  30000
                ],
                [
                  "純資産",
                  "繰越利益剰余金",
                  8000
                ],
                [
                  "左右各合計",
                  "",
                  38000
                ]
              ]
            }
          ],
          "order": 5,
          "previousPageId": "read-K15-03-x01"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc30",
            "fc173",
            "fc174",
            "fc175",
            "fc176",
            "fc177",
            "fc178",
            "fc179",
            "fc180",
            "fc181"
          ],
          "journal": [],
          "calculation": [
            "c19",
            "c20",
            "c071",
            "c072",
            "c073",
            "c074"
          ],
          "q2": [
            "q2-038"
          ],
          "q3": [
            "q3-001",
            "q3-002",
            "q3-003",
            "q3-004",
            "q3-005",
            "q3-006",
            "q3-007",
            "q3-008",
            "q3-009",
            "q3-010"
          ]
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 0,
          "calculation": 3,
          "q2": 1,
          "q3": 1
        }
      },
      "exitCriterion": "調整後残高、P/LとB/S、純利益を一致させられる。"
    },
    {
      "id": "K16",
      "order": 16,
      "title": "K16 決算振替・帳簿締切",
      "headline": "一年を閉じ、次の年へ",
      "intro": "収益費用をゼロにし、利益を純資産に移して次期繰越を行う。",
      "priority": "重要",
      "estimatedReadMinutes": 25,
      "goal": "利益・損失振替と主要簿・補助簿の締切を説明できる。",
      "prerequisiteBlockIds": [
        "K15"
      ],
      "previousBlockId": "K15",
      "nextBlockId": null,
      "syllabusIds": [
        "第三5",
        "第三6",
        "第三8ア",
        "第三8イ"
      ],
      "pages": [
        {
          "id": "read-K16-01",
          "legacySectionId": "lec-K16-01",
          "type": "core",
          "title": "収益・費用の損益への振替",
          "syllabusIds": [
            "第三5"
          ],
          "explanation": "収益・費用は次の年に持ち越さず、その年の成績として損益勘定に集めます。売上が貸方30,000円なら逆の借方に30,000円書いてゼロにし、相方の貸方を損益にします。費用は逆方向。損益勘定は一年分の利益を計算するための一時的な場所です。",
          "detailNote": "収益・費用の各勘定を期末に損益勘定へ移してゼロにします。収益の通常の貸方残高を借方記入し損益の貸方へ、費用の通常の借方残高を貸方記入し損益の借方へ移します。",
          "mustMemorize": [
            "損益勘定＝収益費用の集計",
            "収益振替＝収益／損益",
            "費用振替＝損益／費用"
          ],
          "workedExample": "売上40,000と受取利息1,000：借方売上40,000・受取利息1,000／貸方損益41,000。費用35,000の移転は借方損益35,000／貸方各費用。",
          "solvingSteps": [
            "収益残高を借方で消す",
            "費用残高を貸方で消す",
            "相手を損益とする"
          ],
          "commonMistakes": [
            "費用を収益と逆の方向で振り替える。"
          ],
          "recall": {
            "prompt": "収益・費用勘定を締め切るとき、費用勘定は借方と貸方どちらでゼロにする？",
            "answer": "貸方に同額を記入し、借方に損益。",
            "explanation": "費用は通常借方残高なので、逆向きの仕訳で消す。",
            "relatedCardId": "fc182"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc31",
              "fc182",
              "fc183"
            ],
            "journal": [
              "q70",
              "q233",
              "q234",
              "q235",
              "q236",
              "q237"
            ],
            "calculation": [],
            "q2": [
              "q2-039"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc31",
              "fc182",
              "fc183"
            ],
            "journal": [
              "q70",
              "q233",
              "q234"
            ],
            "calculation": [],
            "q2": [
              "q2-039"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三5",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 1,
          "nextPageId": "read-K16-02"
        },
        {
          "id": "read-K16-02",
          "legacySectionId": "lec-K16-02",
          "type": "core",
          "title": "純損益の繰越利益剰余金への振替",
          "syllabusIds": [
            "第三6"
          ],
          "explanation": "損益勘定の貸方に集めた収益が借方の費用より多ければ利益です。この差額を繰越利益剰余金へ移して損益をゼロにします。損失なら借方超過なので逆向き。会社の次期へ持ち越す純資産がここで確定します。",
          "detailNote": "損益勘定の差額が当期純利益（貸方超過）または当期純損失（借方超過）です。利益なら借方損益／貸方繰越利益剰余金、損失なら逆。これで損益勘定の残高は消えます。",
          "mustMemorize": [
            "純利益振替＝損益／繰越利益剰余金",
            "純損失振替＝繰越利益剰余金／損益"
          ],
          "workedExample": "収益41,000・費用35,000なら純利益6,000。借方損益6,000／貸方繰越利益剰余金6,000。",
          "solvingSteps": [
            "損益の差額算出",
            "利益・損失判断",
            "反対側で損益消去",
            "剰余金残高確認"
          ],
          "commonMistakes": [
            "純損失は純資産を減らす方向に記帳する。"
          ],
          "recall": {
            "prompt": "当期純利益3,000円の振替仕訳は？",
            "answer": "借方：損益3,000／貸方：繰越利益剰余金3,000。",
            "explanation": "利益で純資産を増やし、損益勘定残高をゼロにする。",
            "relatedCardId": "fc184"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc184",
              "fc185"
            ],
            "journal": [
              "q62",
              "q238",
              "q239",
              "q240",
              "q198"
            ],
            "calculation": [
              "c075"
            ],
            "q2": [
              "q2-039"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc184",
              "fc185"
            ],
            "journal": [
              "q62",
              "q238",
              "q239"
            ],
            "calculation": [
              "c075"
            ],
            "q2": [
              "q2-039"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三6",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 2,
          "previousPageId": "read-K16-01",
          "nextPageId": "read-K16-03"
        },
        {
          "id": "read-K16-03",
          "legacySectionId": "lec-K16-03",
          "type": "core",
          "title": "主要簿締切（英米式）",
          "syllabusIds": [
            "第三8ア"
          ],
          "explanation": "当期最後の現金残高が借方にあれば、貸方に次期繰越と書いて当期の左右合計を一致させます。翌期最初に借方の前期繰越として復元します。負債は通常逆方向。英米式では資産・負債・純資産の繰越を各勘定上で行うので、通常の仕訳による財産移動ではありません。",
          "detailNote": "英米式決算法では収益費用と損益の締切後、残ったB/S勘定の借貸差額を小さい側に次期繰越として記入し締め切ります。翌期になったら元の残高側へ前期繰越を記入します。",
          "mustMemorize": [
            "次期繰越＝当期末の残高を小さい側に記入",
            "前期繰越＝翌期の元の残高側",
            "英米式決算法"
          ],
          "workedExample": "現金の借方残高12,000なら当期現金勘定貸方に次期繰越12,000、翌期の借方に前期繰越12,000。",
          "solvingSteps": [
            "収益費用と損益を締切",
            "B/S残高算出",
            "反対側に次期繰越",
            "翌期同じ残高側へ"
          ],
          "commonMistakes": [
            "収益・費用は次期に残高を繰り越さない。"
          ],
          "recall": {
            "prompt": "英米式決算法で資産勘定の借方残高を翌期へ繰り越すとき、次期繰越はどちら側に記入？",
            "answer": "貸方。",
            "explanation": "当期の勘定を借貸一致させて締切り、翌期は借方へ前期繰越を記入する。",
            "relatedCardId": "fc186"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc32",
              "fc186"
            ],
            "journal": [],
            "calculation": [
              "c076"
            ],
            "q2": [
              "q2-040"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc32",
              "fc186"
            ],
            "journal": [],
            "calculation": [
              "c076"
            ],
            "q2": [
              "q2-040"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三8ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 3,
          "previousPageId": "read-K16-02",
          "nextPageId": "read-K16-03-x01"
        },
        {
          "id": "read-K16-03-x01",
          "type": "worked",
          "title": "通し例：決算振替で一年を閉じる",
          "syllabusIds": [
            "第三5",
            "第三6",
            "第三8ア"
          ],
          "explanation": "K15の会社の整理後残高を使います。収益・費用を損益へ移し、差額の利益を繰越利益剰余金へ移して収益費用と損益をゼロにします。資産・負債・純資産だけを次期へ引き継ぎます。",
          "mustMemorize": [
            "収益は借方振替",
            "費用は貸方振替",
            "利益は損益の借方"
          ],
          "workedExample": "売上20,000／損益20,000。損益12,000／仕入9,000・支払家賃3,000。損益8,000／繰越利益剰余金8,000。現金残高16,000を当期貸方「次期繰越」で締切り、翌期借方「前期繰越」で開始。",
          "solvingSteps": [
            "収益を消す",
            "費用を消す",
            "損益差額を移す",
            "B/S勘定を繰越"
          ],
          "commonMistakes": [
            "収益費用を次期繰越しない。"
          ],
          "recall": {
            "prompt": "利益8,000円を振り替える貸方科目？",
            "answer": "繰越利益剰余金8,000円。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc31",
              "fc32",
              "fc182",
              "fc183",
              "fc184",
              "fc185",
              "fc186"
            ],
            "journal": [
              "q62",
              "q70",
              "q233",
              "q234",
              "q235",
              "q236",
              "q237",
              "q238",
              "q239",
              "q240",
              "q198"
            ],
            "calculation": [
              "c075",
              "c076"
            ],
            "q2": [
              "q2-039",
              "q2-040"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc182",
              "fc184",
              "fc186"
            ],
            "journal": [
              "q234",
              "q236",
              "q239"
            ],
            "calculation": [],
            "q2": [
              "q2-039",
              "q2-040"
            ],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三5",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三6",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三8ア",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "order": 4,
          "previousPageId": "read-K16-03",
          "nextPageId": "read-K16-04"
        },
        {
          "id": "read-K16-04",
          "legacySectionId": "lec-K16-04",
          "type": "core",
          "title": "補助簿締切",
          "syllabusIds": [
            "第三8イ"
          ],
          "explanation": "売掛金元帳なども個別残高を次期へ引き継ぎます。商品有高帳は数量と原価を、手形記入帳は未決済の明細を引き継ぎ、総勘定元帳と一致させます。補助簿ごとに記入形式が異なるため、設問で指定された欄に記入します。",
          "detailNote": "補助簿でも締切りを行い、商品在庫や取引先別債権債務・手形明細等を翌期へ繰り越します。主要簿の締切と対応させ、補助元帳残高の合計と総勘定元帳残高を照合します。具体的な記入欄は問題の帳簿形式に従います。",
          "mustMemorize": [
            "補助簿の締切",
            "次期繰越",
            "前期繰越",
            "内訳照合"
          ],
          "workedExample": "売掛金元帳A3,000・B8,000なら総勘定元帳11,000と照合し、AとBの個別残高もそれぞれ前期繰越とする。",
          "solvingSteps": [
            "各明細の残高・数量を算定",
            "合計を元帳と照合",
            "次期へ残高・明細を引継ぐ"
          ],
          "commonMistakes": [
            "元帳だけ繰り越して取引先別や在庫の明細を失わない。"
          ],
          "recall": {
            "prompt": "売掛金元帳の未回収残高は期末にどうする？",
            "answer": "得意先別に次期繰越へ記入し翌期に引き継ぐ。",
            "explanation": "総勘定元帳の売掛金残高と合計を照合する。",
            "relatedCardId": "fc187"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc187",
              "fc188"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc187",
              "fc188"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三8イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 3,
          "order": 5,
          "previousPageId": "read-K16-03-x01",
          "nextPageId": "read-K16-04-x01"
        },
        {
          "id": "read-K16-04-x01",
          "type": "worked",
          "title": "補助簿の締切：実際に照合する",
          "syllabusIds": [
            "第三8イ",
            "第二3イ",
            "第二9キ"
          ],
          "explanation": "年度末、売掛金元帳のA社は借方残高6,000円、B社は借方残高4,000円とします。総勘定元帳の売掛金10,000円と照合し、それぞれ次期へ繰越。商品有高帳では数量と単価・原価の明細を引き継ぎます。",
          "mustMemorize": [
            "個別残高合計＝総勘定元帳残高",
            "資産側残高は次期の借方へ",
            "数量・原価ともに繰越"
          ],
          "workedExample": "A社元帳貸方に次期繰越6,000、B社貸方に次期繰越4,000。翌期借方前期繰越6,000・4,000。商品有高帳残高3個＠200円なら次期首3個＠200円＝600円。",
          "solvingSteps": [
            "各明細残高計算",
            "総額照合",
            "該当欄に次期繰越",
            "翌期の前期繰越記入"
          ],
          "commonMistakes": [
            "相手先ごとの内訳を消して合計だけ繰り越さない。"
          ],
          "recall": {
            "prompt": "売掛金元帳A8,000、B12,000。元帳合計と翌期のA・B残高は？",
            "answer": "総額20,000円、A8,000円・B12,000円を各借方へ繰り越す。",
            "explanation": "上の解説・例題で手順と根拠を確認してください。"
          },
          "relatedMaterialIds": {
            "cards": [
              "fc187",
              "fc188",
              "fc25",
              "fc070",
              "fc071",
              "fc138",
              "fc139",
              "fc140",
              "fc141",
              "fc142",
              "fc143",
              "fc144"
            ],
            "journal": [
              "q201",
              "q202",
              "q203",
              "q204"
            ],
            "calculation": [
              "c12",
              "c13",
              "c14",
              "c15",
              "c030",
              "c053",
              "c054",
              "c055",
              "c056"
            ],
            "q2": [
              "q2-014",
              "q2-015",
              "q2-028",
              "q2-029",
              "q2-030",
              "q2-031"
            ],
            "q3": []
          },
          "suggestedMaterialIds": {
            "cards": [
              "fc187",
              "fc188"
            ],
            "journal": [],
            "calculation": [],
            "q2": [],
            "q3": []
          },
          "sourceRefs": [
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
              "syllabusId": "第三8イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
              "syllabusId": "第二3イ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
              "syllabusId": "第二9キ",
              "basis": "公式出題範囲の位置。本文・例題・解答は独自作成。"
            },
            {
              "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2021/12/2022_kamoku.pdf",
              "basis": "勘定科目名の参照。設問指定優先。"
            }
          ],
          "estimatedMinutes": 4,
          "miniTables": [
            {
              "title": "売掛金元帳の繰越",
              "columns": [
                "得意先",
                "当期末の貸方",
                "翌期首の借方"
              ],
              "rows": [
                [
                  "A社",
                  6000,
                  6000
                ],
                [
                  "B社",
                  4000,
                  4000
                ],
                [
                  "合計",
                  10000,
                  10000
                ]
              ]
            }
          ],
          "order": 6,
          "previousPageId": "read-K16-04"
        }
      ],
      "practicePlan": {
        "flow": [
          "本文を順番に読む",
          "必須暗記を声に出す",
          "答えを隠した確認",
          "同じ章の既存暗記カード",
          "基本仕訳・計算",
          "該当する帳簿・決算表演習"
        ],
        "materialIds": {
          "cards": [
            "fc31",
            "fc32",
            "fc182",
            "fc183",
            "fc184",
            "fc185",
            "fc186",
            "fc187",
            "fc188"
          ],
          "journal": [
            "q62",
            "q70",
            "q233",
            "q234",
            "q235",
            "q236",
            "q237",
            "q238",
            "q239",
            "q240"
          ],
          "calculation": [
            "c075",
            "c076"
          ],
          "q2": [
            "q2-039",
            "q2-040"
          ],
          "q3": []
        },
        "suggestedCounts": {
          "cards": "ページリンクから先に確認、次に章の全カード",
          "journal": 5,
          "calculation": 2,
          "q2": 1,
          "q3": 0
        }
      },
      "exitCriterion": "利益・損失振替と主要簿・補助簿の締切を説明できる。"
    }
  ]
};

  var chapterMap = {};
  var pageMap = {};
  var pageChapterMap = {};
  var allPages = [];
  var materialToPages = {};

  function addMatLink(kind, matId, pageId, priority) {
    var key = kind + ':' + matId;
    if (!materialToPages[key]) materialToPages[key] = [];
    for (var i = 0; i < materialToPages[key].length; i++) {
      if (materialToPages[key][i].pageId === pageId) return;
    }
    materialToPages[key].push({ pageId: pageId, priority: priority });
  }

  for (var c = 0; c < COURSE.chapters.length; c++) {
    var ch = COURSE.chapters[c];
    chapterMap[ch.id] = ch;
    var pages = ch.pages || [];
    for (var p = 0; p < pages.length; p++) {
      var pg = pages[p];
      pageMap[pg.id] = pg;
      pageChapterMap[pg.id] = {
        chapter: ch,
        chapterIndex: c,
        pageIndex: p,
        globalIndex: allPages.length
      };
      allPages.push({ chapterId: ch.id, chapter: ch, page: pg });

      if (pg.recall && pg.recall.relatedCardId) {
        addMatLink('cards', pg.recall.relatedCardId, pg.id, 1);
      }
      var sug = pg.suggestedMaterialIds || {};
      var rel = pg.relatedMaterialIds || {};
      var kinds = ['cards', 'journal', 'calculation', 'q2', 'q3'];
      for (var k = 0; k < kinds.length; k++) {
        var kind = kinds[k];
        var sArr = sug[kind] || [];
        for (var si = 0; si < sArr.length; si++) addMatLink(kind, sArr[si], pg.id, 1);
        var rArr = rel[kind] || [];
        for (var ri = 0; ri < rArr.length; ri++) addMatLink(kind, rArr[ri], pg.id, 2);
      }
    }
  }

  COURSE.allPages = allPages;
  COURSE.totalPages = allPages.length;
  COURSE.getChapter = function (blockId) {
    return chapterMap[blockId] || null;
  };
  COURSE.getPage = function (pageId) {
    return pageMap[pageId] || null;
  };
  COURSE.getPageContext = function (pageId) {
    return pageChapterMap[pageId] || null;
  };
  COURSE.getFirstPageId = function (blockId) {
    var ch = chapterMap[blockId];
    return (ch && ch.pages && ch.pages.length > 0) ? ch.pages[0].id : null;
  };
  COURSE.findBestPageForMaterial = function (kind, matId, blockId, syllabusIds) {
    var key = kind + ':' + matId;
    var hits = materialToPages[key];
    if (hits && hits.length > 0) {
      // 優先順位：明示suggested(priority 1) かつ 同一blockId → 明示suggested → 同一blockId → 先頭
      var best = hits[0];
      for (var i = 0; i < hits.length; i++) {
        var h = hits[i];
        var hCtx = pageChapterMap[h.pageId];
        var bCtx = pageChapterMap[best.pageId];
        var hSame = hCtx && hCtx.chapter.id === blockId ? 0 : 1;
        var bSame = bCtx && bCtx.chapter.id === blockId ? 0 : 1;
        if (h.priority < best.priority || (h.priority === best.priority && hSame < bSame)) {
          best = h;
        }
      }
      return best.pageId;
    }
    // フォールバック：同一blockId＋同一syllabusIdのcoreページ → 同一blockId先頭
    var sylSet = {};
    if (Array.isArray(syllabusIds)) {
      for (var s = 0; s < syllabusIds.length; s++) sylSet[syllabusIds[s]] = true;
    } else if (typeof syllabusIds === 'string' && syllabusIds) {
      sylSet[syllabusIds] = true;
    }
    var ch = chapterMap[blockId];
    if (ch && ch.pages && ch.pages.length > 0) {
      for (var p = 0; p < ch.pages.length; p++) {
        var pg = ch.pages[p];
        var pSyls = pg.syllabusIds || [];
        for (var ps = 0; ps < pSyls.length; ps++) {
          if (sylSet[pSyls[ps]]) return pg.id;
        }
      }
      return ch.pages[0].id;
    }
    return allPages.length > 0 ? allPages[0].page.id : null;
  };

  app.foundationCourse = COURSE;
})(window);
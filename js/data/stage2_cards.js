/**
 * Stage 2 追加暗記カード（Dot制作 156枚：fc033〜fc188）
 */
(function (global) {
  'use strict';
  var app = global.BokiApp = global.BokiApp || {};
  var added = [
  {
    "id": "fc033",
    "blockId": "K01",
    "syllabusId": "第一1ア",
    "type": "term",
    "front": "資産の例を3つ挙げると？",
    "back": "現金・売掛金・備品。",
    "detail": "会社が支配し経済的価値をもつ財産や権利。売掛金も将来の受取権なので資産。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc034",
    "blockId": "K01",
    "syllabusId": "第一1ア",
    "type": "term",
    "front": "借入金と買掛金は何に分類する？",
    "back": "負債。",
    "detail": "借入は返済する義務、買掛は商品代を後で支払う義務。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc035",
    "blockId": "K01",
    "syllabusId": "第一1イ",
    "type": "term",
    "front": "売上30,000円、費用12,000円なら利益はいくら？",
    "back": "18,000円。",
    "detail": "収益－費用＝利益。現金が実際に増えた額とは限らない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc036",
    "blockId": "K01",
    "syllabusId": "第一1イ",
    "type": "term",
    "front": "得意先への掛売上は代金を受け取るまで収益にならない？",
    "back": "通常の簿記3級の掛売上では、販売時に売上を計上する。",
    "detail": "売上の発生時に売掛金と売上を記帳する。回収は売掛金を減らす別取引。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc037",
    "blockId": "K01",
    "syllabusId": "第一1ウ",
    "type": "term",
    "front": "出資・配当などがなければ利益はB/Sの何を増やす？",
    "back": "純資産。",
    "detail": "当期利益は決算振替によって繰越利益剰余金に反映される。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一1ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc038",
    "blockId": "K01",
    "syllabusId": "第一2ア",
    "type": "term",
    "front": "注文したが、まだ商品も受け取らず支払もしていない。仕訳は？",
    "back": "一般に仕訳なし。",
    "detail": "まだ資産・負債・純資産・収益・費用に記録すべき増減がない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc039",
    "blockId": "K01",
    "syllabusId": "第一2イ",
    "type": "term",
    "front": "取引の8要素は？",
    "back": "資産増減、負債増減、資本増減、収益発生、費用発生。",
    "detail": "8つは取引で起こる変化。5分類とは別の整理方法。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc040",
    "blockId": "K01",
    "syllabusId": "第一2イ",
    "type": "term",
    "front": "借方の取引要素は？",
    "back": "資産増加・負債減少・資本減少・費用発生。",
    "detail": "反対の貸方は、資産減少・負債増加・資本増加・収益発生。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一2イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc041",
    "blockId": "K01",
    "syllabusId": "第一3ア",
    "type": "term",
    "front": "勘定科目と勘定の違いは？",
    "back": "勘定科目は名前、勘定は科目ごとの増減・残高を集計する場所。",
    "detail": "「現金」という名前で、入出金と残高をT勘定や元帳に記録する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc042",
    "blockId": "K01",
    "syllabusId": "第一3ア",
    "type": "term",
    "front": "貸倒引当金は何の評価勘定？",
    "back": "売上債権などの資産の控除項目。",
    "detail": "通常、貸方残高をもち、資産の帳簿価額を表示するときに控除する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc043",
    "blockId": "K01",
    "syllabusId": "第一3イ",
    "type": "term",
    "front": "借入金を現金200円で返済した場合の借貸は？",
    "back": "借方：借入金200／貸方：現金200。",
    "detail": "負債が減るので借方、資産が減るので貸方。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc044",
    "blockId": "K01",
    "syllabusId": "第一3ウ",
    "type": "term",
    "front": "仕訳でいう複合仕訳とは？",
    "back": "借方または貸方に複数の勘定科目が並ぶ仕訳。",
    "detail": "例：売掛金300と現金700で売上1,000。借方合計1,000＝貸方合計1,000。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc045",
    "blockId": "K01",
    "syllabusId": "第一3エ",
    "type": "term",
    "front": "貸借合計が一致すれば科目も正しい？",
    "back": "いいえ。",
    "detail": "科目の選択誤りや記帳漏れがあっても貸借合計が一致することがある。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一3エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc046",
    "blockId": "K02",
    "syllabusId": "第一4ア",
    "type": "term",
    "front": "仕訳帳と総勘定元帳では、取引をどの順でまとめる？",
    "back": "仕訳帳は日付順、総勘定元帳は勘定科目別。",
    "detail": "仕訳帳から元帳へ転記して科目別残高を求める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc047",
    "blockId": "K02",
    "syllabusId": "第一4ア",
    "type": "term",
    "front": "現金売上を元帳へ転記すると、現金勘定のどちら側に相手科目が載る？",
    "back": "借方。相手科目は売上。",
    "detail": "仕訳の現金借方を現金勘定の同じ側へ転記する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc048",
    "blockId": "K02",
    "syllabusId": "第一4イ",
    "type": "term",
    "front": "商品の掛売上では、どの補助簿が関係する？",
    "back": "売上帳・売掛金元帳・商品有高帳。",
    "detail": "それぞれ販売明細、得意先別債権、商品在庫数量等を管理する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc049",
    "blockId": "K02",
    "syllabusId": "第一4イ",
    "type": "term",
    "front": "請求額や回収状況を取引先ごとに確認する帳簿は？",
    "back": "売掛金元帳・買掛金元帳。",
    "detail": "売掛金元帳は得意先別、買掛金元帳は仕入先別に管理する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一4イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc050",
    "blockId": "K02",
    "syllabusId": "第一5ア",
    "type": "term",
    "front": "納品書と領収書の役割の違いは？",
    "back": "納品書は引渡しの明細、領収書は代金受領の証拠。",
    "detail": "発行者・宛先・日付・内容・金額を見て自社の取引として読む。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc051",
    "blockId": "K02",
    "syllabusId": "第一5ア",
    "type": "term",
    "front": "請求書の金額と入金額が違うときに確認することは？",
    "back": "支払済額、振込手数料の負担、税や値引・返品等の条件。",
    "detail": "証憑だけで即座に現金額を決めず、問題文の条件も確認する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc052",
    "blockId": "K02",
    "syllabusId": "第一5イ",
    "type": "term",
    "front": "現金の増加を記録する3伝票制の伝票と記入相手は？",
    "back": "入金伝票。相手は貸方勘定。",
    "detail": "現金は借方となるので、入金伝票には相手勘定と金額を記入する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc053",
    "blockId": "K02",
    "syllabusId": "第一5イ",
    "type": "term",
    "front": "現金の減少を記録する伝票と記入相手は？",
    "back": "出金伝票。相手は借方勘定。",
    "detail": "現金は貸方となるため、何に使ったのかを相手科目で示す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc054",
    "blockId": "K02",
    "syllabusId": "第一5ウ",
    "type": "term",
    "front": "仕訳日計表は何をまとめる？",
    "back": "一定日の伝票を勘定科目別の借方・貸方金額に集計する。",
    "detail": "作成した集計額を用いて総勘定元帳へ転記する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc055",
    "blockId": "K02",
    "syllabusId": "第一5ウ",
    "type": "term",
    "front": "入金伝票で現金500を受け取った。日計表の現金はどちらに500と集計？",
    "back": "借方。",
    "detail": "入金は現金資産の増加。日計表でも借貸方向を維持する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第一5ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc056",
    "blockId": "K03",
    "syllabusId": "第二1ア",
    "type": "term",
    "front": "以前自社が振り出した小切手を得意先から受け戻した場合、どの勘定が増える？",
    "back": "当座預金。",
    "detail": "まだ支払われていない自己振出小切手を回収すれば、以前の当座預金減少を取り消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc057",
    "blockId": "K03",
    "syllabusId": "第二1ア",
    "type": "term",
    "front": "取引先振出の小切手を受け取った時点の科目は？",
    "back": "現金。",
    "detail": "他人振出小切手は通貨代用証券として扱う。銀行への預入れは別仕訳。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc058",
    "blockId": "K03",
    "syllabusId": "第二1イ",
    "type": "term",
    "front": "現金出納帳の期末残高はどう求める？",
    "back": "前残高＋入金－出金。",
    "detail": "帳簿と実際有高の差があれば現金過不足処理を行う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc059",
    "blockId": "K03",
    "syllabusId": "第二1ウ",
    "type": "term",
    "front": "帳簿現金10,000円、実際現金10,400円。発見時の仕訳は？",
    "back": "借方：現金400／貸方：現金過不足400。",
    "detail": "超過分だけ帳簿残高を実際額へ増やし、差の原因が判明するまで仮記録する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc060",
    "blockId": "K03",
    "syllabusId": "第二1ウ",
    "type": "term",
    "front": "決算時に原因不明の現金過不足が借方300円残っている。何に振り替える？",
    "back": "借方：雑損300／貸方：現金過不足300。",
    "detail": "借方残高は現金不足。貸方残高の原因不明は雑益へ振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc061",
    "blockId": "K03",
    "syllabusId": "第二1エ",
    "type": "term",
    "front": "普通預金口座から当座預金へ1,000円を移した仕訳は？",
    "back": "借方：当座預金1,000／貸方：普通預金1,000。",
    "detail": "資産内の移動。複数口座の勘定科目が指定されれば口座別に用いる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc062",
    "blockId": "K03",
    "syllabusId": "第二1エ",
    "type": "term",
    "front": "当座借越は資産？負債？",
    "back": "負債。",
    "detail": "当座預金の残高を超えて銀行から借りた金額。契約や処理方法は問題条件に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc063",
    "blockId": "K03",
    "syllabusId": "第二1オ",
    "type": "term",
    "front": "当座預金出納帳で自己振出小切手の支払いはどの欄？",
    "back": "支出欄。",
    "detail": "当座預金から支払われる予定なので帳簿残高から減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc064",
    "blockId": "K03",
    "syllabusId": "第二1オ",
    "type": "term",
    "front": "当座預金出納帳の残高がいくら増える？ 前残4,000円、預入2,500円、引出1,200円。",
    "back": "1,300円増加し残高5,300円。",
    "detail": "4,000＋2,500－1,200＝5,300。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc065",
    "blockId": "K03",
    "syllabusId": "第二1キ",
    "type": "term",
    "front": "定額資金前渡法で資金10,000円、使用額2,700円。補給額は？",
    "back": "2,700円。",
    "detail": "使用額と同額を補給して定額へ戻す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc066",
    "blockId": "K03",
    "syllabusId": "第二1キ",
    "type": "term",
    "front": "小口現金係の報告時に補給しない場合の仕訳は？",
    "back": "借方：使用した費用等／貸方：小口現金。",
    "detail": "後日補給する際は借方：小口現金／貸方：現金等。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc067",
    "blockId": "K03",
    "syllabusId": "第二1ク",
    "type": "term",
    "front": "小口現金出納帳の支払内訳欄に分けて記入する目的は？",
    "back": "費用科目ごとの合計を求めるため。",
    "detail": "交通費・通信費などへ分類し、報告時に仕訳へ反映できる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二1ク",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc068",
    "blockId": "K04",
    "syllabusId": "第二3ア",
    "type": "term",
    "front": "現金ではなく掛けで商品を売ったときの資産は？",
    "back": "売掛金。",
    "detail": "売上代金の受取権。代金を受け取ると売掛金を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc069",
    "blockId": "K04",
    "syllabusId": "第二3ア",
    "type": "term",
    "front": "掛け仕入れの買掛金1,000円を振込で支払った仕訳は？",
    "back": "借方：買掛金1,000／貸方：普通預金1,000。",
    "detail": "仕入時に費用は記録済み。支払時は負債を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc070",
    "blockId": "K04",
    "syllabusId": "第二3イ",
    "type": "term",
    "front": "売掛金元帳の得意先別残高合計は、通常どの元帳残高と一致する？",
    "back": "総勘定元帳の売掛金残高。",
    "detail": "個別明細の合計を管理科目の残高と照合する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc071",
    "blockId": "K04",
    "syllabusId": "第二3イ",
    "type": "term",
    "front": "買掛金元帳で仕入先への支払は借方・貸方どちら？",
    "back": "借方。",
    "detail": "買掛金は負債。支払いによる減少は借方。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二3イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc072",
    "blockId": "K04",
    "syllabusId": "第二6ア",
    "type": "term",
    "front": "販売時にクレジット手数料を差し引く方式で、売上10,000円・手数料2%のクレジット売掛金は？",
    "back": "9,800円。",
    "detail": "借方：クレジット売掛金9,800、支払手数料200／貸方：売上10,000（税考慮なし）。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二6ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc073",
    "blockId": "K04",
    "syllabusId": "第二6ア",
    "type": "term",
    "front": "販売時に手数料を処理済みのクレジット売掛金を回収すると？",
    "back": "借方：普通預金など／貸方：クレジット売掛金。",
    "detail": "販売時にすでに手数料を計上しており、回収で再び費用にしない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二6ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc074",
    "blockId": "K04",
    "syllabusId": "第二9ア",
    "type": "term",
    "front": "当社が仕入時の引取運賃を負担した。どの科目？",
    "back": "仕入。",
    "detail": "商品取得に直接必要な費用は取得原価に含める。販売側で負担した発送費とは区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc075",
    "blockId": "K04",
    "syllabusId": "第二9ア",
    "type": "term",
    "front": "当社負担の売上商品の発送運賃の科目は？",
    "back": "発送費など指定科目。",
    "detail": "販売のための費用。仕入諸掛りと混同しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc076",
    "blockId": "K04",
    "syllabusId": "第二9エ",
    "type": "term",
    "front": "掛け仕入れの返品300円の仕訳は？",
    "back": "借方：買掛金300／貸方：仕入300。",
    "detail": "仕入時の仕訳を返品分だけ逆にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc077",
    "blockId": "K04",
    "syllabusId": "第二9エ",
    "type": "term",
    "front": "掛売上の返品400円の仕訳は？",
    "back": "借方：売上400／貸方：売掛金400。",
    "detail": "売上と受取権の両方が返品額だけ減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc078",
    "blockId": "K04",
    "syllabusId": "第二9カ",
    "type": "term",
    "front": "仕入帳・売上帳に掛け取引のみを記入する？",
    "back": "通常、現金取引も掛け取引も記入する。",
    "detail": "仕入・販売の内訳を記録する補助記入帳であり、決済方法は摘要等で区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9カ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc079",
    "blockId": "K05",
    "syllabusId": "第二4ア",
    "type": "term",
    "front": "貸付金と借入金の分類は？",
    "back": "貸付金は資産、借入金は負債。",
    "detail": "貸す側は返してもらう権利、借りる側は返す義務をもつ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc080",
    "blockId": "K05",
    "syllabusId": "第二4ア",
    "type": "term",
    "front": "年利6%・元本100,000円・3か月の利息は？",
    "back": "1,500円。",
    "detail": "100,000×0.06×3÷12。期間が月単位指定なので月割計算。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc081",
    "blockId": "K05",
    "syllabusId": "第二4イ",
    "type": "term",
    "front": "備品を売って代金を後日受け取る場合の債権は？",
    "back": "未収入金。",
    "detail": "商品売買の掛け代金ではないので売掛金を使用しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc082",
    "blockId": "K05",
    "syllabusId": "第二4イ",
    "type": "term",
    "front": "備品代金を後日支払う場合の債務は？",
    "back": "未払金。",
    "detail": "商品仕入の掛け代金とは異なり買掛金で処理しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc083",
    "blockId": "K05",
    "syllabusId": "第二4ウ",
    "type": "term",
    "front": "商品を受け取る前に代金の一部を渡した場合の資産は？",
    "back": "前払金。",
    "detail": "手付金等を先に渡したことで商品を受け取る権利をもつ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc084",
    "blockId": "K05",
    "syllabusId": "第二4ウ",
    "type": "term",
    "front": "先に前受金500円、商品1,200円を販売し残額掛け。借方は？",
    "back": "前受金500、売掛金700。",
    "detail": "引渡しで義務が消滅するため前受金を減らし、残額を売掛金とする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc085",
    "blockId": "K05",
    "syllabusId": "第二4オ",
    "type": "term",
    "front": "従業員が負担すべき金額を会社が立て替えた。何の勘定？",
    "back": "立替金。",
    "detail": "会社は従業員に対する回収権を得る。全額を会社費用にしない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc086",
    "blockId": "K05",
    "syllabusId": "第二4オ",
    "type": "term",
    "front": "従業員の所得税を給料から天引きした金額の分類は？",
    "back": "負債（預り金等）。",
    "detail": "税務署等に納付すべき他人負担分だから。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc087",
    "blockId": "K05",
    "syllabusId": "第二4カ",
    "type": "term",
    "front": "出張前に概算5,000円を渡し費用が未確定なら何で記帳？",
    "back": "仮払金。",
    "detail": "精算時に実際の旅費交通費などの科目へ振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4カ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc088",
    "blockId": "K05",
    "syllabusId": "第二4カ",
    "type": "term",
    "front": "仮払金5,000円、実際の旅費4,200円、残金現金返却。借方は？",
    "back": "旅費交通費4,200、現金800。",
    "detail": "貸方の仮払金5,000を全額取り消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4カ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc089",
    "blockId": "K05",
    "syllabusId": "第二4カ",
    "type": "term",
    "front": "振込があったが内容が不明。入金をいったん何で処理する？",
    "back": "仮受金。",
    "detail": "借方：普通預金／貸方：仮受金。内容判明後に振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4カ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc090",
    "blockId": "K05",
    "syllabusId": "第二4キ",
    "type": "term",
    "front": "他社発行の商品券で商品代を受け取った場合の科目は？",
    "back": "受取商品券。",
    "detail": "発行会社等との決済により現金化できる債権で、資産として扱う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc091",
    "blockId": "K05",
    "syllabusId": "第二4キ",
    "type": "term",
    "front": "受取商品券1,000円を発行会社で現金化した仕訳は？",
    "back": "借方：現金1,000／貸方：受取商品券1,000。",
    "detail": "受取商品券の権利を現金に換えるだけで、売上は再計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc092",
    "blockId": "K05",
    "syllabusId": "第二4ク",
    "type": "term",
    "front": "差入保証金は支払時に全額費用になる？",
    "back": "返還される部分は資産。",
    "detail": "契約に基づき返還を受ける権利。退去時に返還不能が確定した部分は条件に沿い費用等へ振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二4ク",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc093",
    "blockId": "K06",
    "syllabusId": "第二5ア",
    "type": "term",
    "front": "商品を掛けで仕入れず、自社が約束手形を振り出して渡した場合の負債は？",
    "back": "支払手形。",
    "detail": "商品代金の支払いを約束する負債。現金で払ったわけではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc094",
    "blockId": "K06",
    "syllabusId": "第二5ア",
    "type": "term",
    "front": "受取手形2,000円が満期に当座預金へ入金された。仕訳は？",
    "back": "借方：当座預金2,000／貸方：受取手形2,000。",
    "detail": "手形債権が決済され預金資産に変わる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc095",
    "blockId": "K06",
    "syllabusId": "第二5ア",
    "type": "term",
    "front": "支払手形3,000円を満期に当座預金で支払った。仕訳は？",
    "back": "借方：支払手形3,000／貸方：当座預金3,000。",
    "detail": "負債の減少と資産の減少。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc096",
    "blockId": "K06",
    "syllabusId": "第二5エ",
    "type": "term",
    "front": "売掛金を電子記録債権に切り替えたときの仕訳は？",
    "back": "借方：電子記録債権／貸方：売掛金。",
    "detail": "同じ受取権が法的な決済手段の違いによって別勘定へ移る。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc097",
    "blockId": "K06",
    "syllabusId": "第二5エ",
    "type": "term",
    "front": "電子記録債務の期日決済に使用される基本仕訳は？",
    "back": "借方：電子記録債務／貸方：預金など。",
    "detail": "決済前に記録した債務が減少する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5エ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc098",
    "blockId": "K06",
    "syllabusId": "第二5オ",
    "type": "term",
    "front": "受取手形記入帳・支払手形記入帳は何で管理する？",
    "back": "手形ごとの取引先・手形番号・金額・満期日など。",
    "detail": "満期回収や支払予定を個別に追跡する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc099",
    "blockId": "K06",
    "syllabusId": "第二5オ",
    "type": "term",
    "front": "受取手形が期日に決済されたとき、受取手形記入帳で確認するのは？",
    "back": "該当手形の決済・摘要などの処理欄。",
    "detail": "期日の到来だけで決済済みとみなさず、実際の入金と照合する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc100",
    "blockId": "K06",
    "syllabusId": "第二5カ",
    "type": "term",
    "front": "現金を借り、借入の証拠として約束手形を振り出した。科目は？",
    "back": "手形借入金。",
    "detail": "商品代金の手形と金銭貸借の手形を区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=1",
        "syllabusId": "第二5カ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc101",
    "blockId": "K07",
    "syllabusId": "第二12ア",
    "type": "term",
    "front": "固定資産購入時の運送・据付費2,000円はどう処理する？",
    "back": "取得原価に加える。",
    "detail": "本体価格に取得・使用開始のための付随費用を加えて備品などの勘定に計上する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc102",
    "blockId": "K07",
    "syllabusId": "第二12ア",
    "type": "term",
    "front": "資本的支出と収益的支出の違いは？",
    "back": "価値増加・耐用年数延長は資産、維持・原状回復は費用。",
    "detail": "同じ修理や工事でも目的・効果によって判断する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc103",
    "blockId": "K07",
    "syllabusId": "第二12イ",
    "type": "term",
    "front": "取得原価50,000円、売却日までの累計額30,000円。帳簿価額は？",
    "back": "20,000円。",
    "detail": "取得原価－減価償却累計額。売却損益の基準にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc104",
    "blockId": "K07",
    "syllabusId": "第二12イ",
    "type": "term",
    "front": "帳簿価額20,000円の備品を25,000円で売却。損益は？",
    "back": "固定資産売却益5,000円。",
    "detail": "売却額－帳簿価額。取得原価との差ではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc105",
    "blockId": "K07",
    "syllabusId": "第二12イ",
    "type": "term",
    "front": "期中に売却する備品の当期分減価償却はどう扱う？",
    "back": "売却日までの償却を条件に沿って計上してから売却損益を求める。",
    "detail": "問題がすでに償却済みなら二重に計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc106",
    "blockId": "K07",
    "syllabusId": "第二12オ",
    "type": "term",
    "front": "定額法で取得原価80,000円、残存価額0円、耐用年数4年。年間償却額は？",
    "back": "20,000円。",
    "detail": "（取得原価－残存価額）÷耐用年数。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc107",
    "blockId": "K07",
    "syllabusId": "第二12オ",
    "type": "term",
    "front": "年間減価償却額24,000円の資産を6か月使用したときの償却額は？",
    "back": "12,000円。",
    "detail": "24,000×6÷12。月数は取得・使用開始の問題条件に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc108",
    "blockId": "K07",
    "syllabusId": "第二12オ",
    "type": "term",
    "front": "間接法で当期の減価償却費8,000円を計上する仕訳は？",
    "back": "借方：減価償却費8,000／貸方：減価償却累計額8,000。",
    "detail": "備品の取得原価そのものを直接減らさず、累計額を別勘定で記録する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12オ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc109",
    "blockId": "K07",
    "syllabusId": "第二12ク",
    "type": "term",
    "front": "固定資産台帳には何を記録する？",
    "back": "資産ごとの取得日・取得原価・耐用年数・減価償却・帳簿価額等。",
    "detail": "備品の全体残高だけでは個々の計算・売却情報を管理できないため。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc110",
    "blockId": "K07",
    "syllabusId": "第二12ク",
    "type": "term",
    "front": "固定資産台帳で売却済みの資産は期末保有資産に含める？",
    "back": "含めない。",
    "detail": "処分情報を記録し、取得原価や累計額を元帳残高と照合する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二12ク",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc111",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "土地を貸して対価を得たときの収益勘定は？",
    "back": "受取地代。",
    "detail": "建物を貸す場合の受取家賃、金銭貸付の受取利息と区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc112",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "店舗を借りて支払った対価は何の科目？",
    "back": "支払家賃（指定に従う）。",
    "detail": "土地の使用料は支払地代。返還される敷金・保証金とは別。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc113",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "銀行へ借入利息を支払った仕訳の借方は？",
    "back": "支払利息。",
    "detail": "借入金の返済額と借入利息を区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc114",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "銀行振込手数料を会社が負担した場合の費用科目は？",
    "back": "支払手数料など指定科目。",
    "detail": "商品取得に直接必要な手数料など、別の条件がある場合は指示に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc115",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "事務所の電気代や水道代を払ったときの勘定は？",
    "back": "水道光熱費。",
    "detail": "日常費用は内容に適した勘定に分類する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc116",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "切手代や電話代を使ったときの費用科目は？",
    "back": "通信費。",
    "detail": "未使用の切手などは決算時に貯蔵品の整理が必要な場合がある。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc117",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "求人・宣伝の広告料を支払ったときの基本科目は？",
    "back": "広告宣伝費。",
    "detail": "商品の仕入代金ではなく営業活動に伴う費用。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc118",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "総支給150,000円、天引き20,000円。現金で払う手取額は？",
    "back": "130,000円。",
    "detail": "給料は総支給額を借方に記入し、天引き分を預り金など、手取りを現金の貸方とする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc119",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "会社負担社会保険料10,000円・従業員負担で預かった8,000円を合わせて納付。会社負担分の借方は？",
    "back": "法定福利費10,000円。",
    "detail": "従業員負担分は預り金8,000円を減らし、会社が納付する18,000円を貸方に記入する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc120",
    "blockId": "K08",
    "syllabusId": "第二20",
    "type": "term",
    "front": "売上とは別に仲介報酬を受け取った場合の収益科目は？",
    "back": "受取手数料。",
    "detail": "提供したサービス・役割に応じ、指定された収益科目を使う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二20",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc121",
    "blockId": "K09",
    "syllabusId": "第二21ア",
    "type": "term",
    "front": "固定資産税は通常どの費用科目に処理する？",
    "back": "租税公課。",
    "detail": "建物等の取得原価へ加えるのではなく通常の税金費用として記録する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc122",
    "blockId": "K09",
    "syllabusId": "第二21イ",
    "type": "term",
    "front": "法人税等を中間納付したときの借方は？",
    "back": "仮払法人税等。",
    "detail": "決算時の確定額と相殺する前払いで、すぐ全額を法人税等の費用にしない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc123",
    "blockId": "K09",
    "syllabusId": "第二21イ",
    "type": "term",
    "front": "法人税等確定額50,000円、中間納付15,000円なら未払法人税等はいくら？",
    "back": "35,000円。",
    "detail": "費用の法人税等50,000を借方、仮払法人税等15,000と未払法人税等35,000を貸方。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc124",
    "blockId": "K09",
    "syllabusId": "第二21イ",
    "type": "term",
    "front": "翌期、前期の未払法人税等を預金で払ったときの借方は？",
    "back": "未払法人税等。",
    "detail": "前期末に費用を計上済みなので当期の費用として再計上しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc125",
    "blockId": "K09",
    "syllabusId": "第二21ウ",
    "type": "term",
    "front": "税抜仕入8,000円・消費税800円を現金で払った。借方は？",
    "back": "仕入8,000、仮払消費税800。",
    "detail": "税抜方式では本体と税を別勘定にする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc126",
    "blockId": "K09",
    "syllabusId": "第二21ウ",
    "type": "term",
    "front": "税込売上22,000円、税率10%の場合の税抜売上はいくら？",
    "back": "20,000円。",
    "detail": "22,000÷1.1＝20,000、税額は2,000。税率と端数指示は問題に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc127",
    "blockId": "K09",
    "syllabusId": "第二21ウ",
    "type": "term",
    "front": "仮受消費税5,000円、仮払消費税3,200円。決算時に未払消費税はいくら？",
    "back": "1,800円。",
    "detail": "差額を未払として記録し、仮受・仮払の残高を消去する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc128",
    "blockId": "K09",
    "syllabusId": "第二21ウ",
    "type": "term",
    "front": "税抜方式で掛け仕入を返品したとき、仮払消費税はどうなる？",
    "back": "返品分だけ減るので貸方。",
    "detail": "買掛金の減少と、仕入および仮払消費税の減少を仕訳する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第二21ウ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc129",
    "blockId": "K10",
    "syllabusId": "第四1ア",
    "type": "term",
    "front": "株式会社を設立し株主から払込金を普通預金で受領したときの基本仕訳は？",
    "back": "借方：普通預金／貸方：資本金。",
    "detail": "全額を資本金とする指定の場合。株主出資は売上や借入金ではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc130",
    "blockId": "K10",
    "syllabusId": "第四1イ",
    "type": "term",
    "front": "増資とは？",
    "back": "設立後に追加出資を受け資本金を増やすこと。",
    "detail": "新たな株式払込額を全額資本金にする問題では預金の増加と資本金の増加を記帳。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc131",
    "blockId": "K10",
    "syllabusId": "第四1イ",
    "type": "term",
    "front": "増資で200,000円を当座預金へ全額払込、資本金にした。借貸は？",
    "back": "借方：当座預金200,000／貸方：資本金200,000。",
    "detail": "新規出資を収益としない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第四1イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc132",
    "blockId": "K10",
    "syllabusId": "第四3ア",
    "type": "term",
    "front": "利益準備金の分類は？",
    "back": "純資産。",
    "detail": "利益剰余金の内訳。配当時に問題指定額を積み立てる場合は繰越利益剰余金から振り替える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc133",
    "blockId": "K10",
    "syllabusId": "第四3ア",
    "type": "term",
    "front": "利益準備金2,000円を積み立てる仕訳は？",
    "back": "借方：繰越利益剰余金2,000／貸方：利益準備金2,000。",
    "detail": "純資産内部の振替で、現金流出ではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc134",
    "blockId": "K10",
    "syllabusId": "第四3イ",
    "type": "term",
    "front": "繰越利益剰余金が貸方40,000円で、当期純利益7,000円なら決算振替後は？",
    "back": "貸方47,000円。",
    "detail": "ほかに変動なしと仮定。利益で剰余金が増える。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc135",
    "blockId": "K10",
    "syllabusId": "第四3イ",
    "type": "term",
    "front": "剰余金の配当10,000円と準備金積立1,000円を決議すると繰越利益剰余金は？",
    "back": "11,000円減少する。",
    "detail": "配当だけでなく準備金へ振り替える額も借方に含む。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四3イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc136",
    "blockId": "K10",
    "syllabusId": "第四4ア",
    "type": "term",
    "front": "配当を決議したがまだ支払っていない場合の負債は？",
    "back": "未払配当金。",
    "detail": "支払いの義務が発生する。決議時に現金を減らさない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc137",
    "blockId": "K10",
    "syllabusId": "第四4ア",
    "type": "term",
    "front": "決議済み配当8,000円を普通預金から支払う仕訳は？",
    "back": "借方：未払配当金8,000／貸方：普通預金8,000。",
    "detail": "決議で記帳済みの繰越利益剰余金を支払時に再び減らさない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=4",
        "syllabusId": "第四4ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc138",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "先入先出法で10個＠100、次に5個＠120を仕入れ、12個払い出す場合の原価は？",
    "back": "1,240円。",
    "detail": "古い10個×100＋新しい2個×120。残り3個×120。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc139",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "移動平均法の平均単価はいつ更新する？",
    "back": "原則として新しい仕入のたび。",
    "detail": "直前の在庫原価と新規仕入原価の合計を、合計数量で割る。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc140",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "在庫5個＠200に5個＠240を仕入れた。移動平均単価は？",
    "back": "220円。",
    "detail": "（1,000＋1,200）÷10＝220。払い出した後も単価を維持する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc141",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "商品有高帳の払出単価は販売単価と同じ？",
    "back": "違う。",
    "detail": "払出は仕入原価に基づいて記帳する。販売単価は売上金額を求めるために使用。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc142",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "商品有高帳で販売後の残高数量はどう求める？",
    "back": "直前残高数量＋受入数量－払出数量。",
    "detail": "在庫数量と金額の両方を更新し、残高原価を求める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc143",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "期首商品15,000円、当期仕入50,000円、期末商品20,000円。売上原価は？",
    "back": "45,000円。",
    "detail": "期首商品＋当期仕入－期末商品。返品等があれば純仕入を使う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc144",
    "blockId": "K11",
    "syllabusId": "第二9キ",
    "type": "term",
    "front": "売上高70,000円、売上原価45,000円の売上総利益は？",
    "back": "25,000円。",
    "detail": "売上からその販売に対応する原価を差し引く。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二9キ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc145",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "貸倒引当金の目的は？",
    "back": "将来の貸倒見込みを資産の評価に反映すること。",
    "detail": "個々の債権が確実に貸し倒れると判明する前でも、見積額を計上する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc146",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "期末売掛金100,000円、引当率2%、引当済残高500円。差額補充法で繰り入れる金額は？",
    "back": "1,500円。",
    "detail": "必要額2,000－残高500。借方：貸倒引当金繰入／貸方：貸倒引当金。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc147",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "必要引当額800円、すでに引当金貸方残高1,200円。処理は？",
    "back": "400円を戻し入れる。",
    "detail": "借方：貸倒引当金400／貸方：貸倒引当金戻入400（指定科目による）。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc148",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "前期以前発生の売掛金4,000円が貸倒れ、引当金が3,000円残っている。貸倒損失はいくら？",
    "back": "1,000円。",
    "detail": "引当金3,000を先に取り崩し、足りない1,000を貸倒損失へ。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc149",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "当期に発生した売掛金2,000円の貸倒れは何に計上する？",
    "back": "貸倒損失2,000円。",
    "detail": "当期発生の債権は前期末の引当対象外なので引当金を取り崩さない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc150",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "前期以前に貸倒処理した債権の一部1,000円を回収した際の貸方は？",
    "back": "償却債権取立益1,000円。",
    "detail": "売掛金はすでに消えているため、回収額を当期収益に計上する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc151",
    "blockId": "K12",
    "syllabusId": "第二7ア",
    "type": "term",
    "front": "売掛金40,000円、貸倒引当金600円。B/S上の差引額は？",
    "back": "39,400円。",
    "detail": "引当金は負債ではなく、対象資産の控除項目。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=2",
        "syllabusId": "第二7ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc152",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "合計試算表と残高試算表の違いは？",
    "back": "合計試算表は科目ごとの借方・貸方合計、残高試算表はその差額を表示。",
    "detail": "合計残高試算表は両方の情報を並べる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc153",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "現金元帳の借方合計35,000円、貸方合計18,000円。残高試算表には？",
    "back": "借方17,000円。",
    "detail": "現金の差額が残高。元帳の借方合計全額を書くのではない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc154",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "買掛金元帳の借方合計9,000円、貸方合計17,000円。残高は？",
    "back": "貸方8,000円。",
    "detail": "負債の貸方超過が残高になる。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc155",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "合計残高試算表の合計欄は何を検算する？",
    "back": "借方合計＝貸方合計、残高欄も借方合計＝貸方合計。",
    "detail": "漏れや誤記の発見に役立つが、一致だけで全取引の正しさは保証されない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc156",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "現金売上500円を誤って売掛金500円と記録。訂正の仕訳は？",
    "back": "借方：現金500／貸方：売掛金500。",
    "detail": "売上は合っているので資産科目の差分だけ直す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc157",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "仕訳帳から総勘定元帳に転記した後、何を作る？",
    "back": "試算表。",
    "detail": "各勘定の合計や残高を集計し、貸借の一致を確認する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc158",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "試算表の残高欄で1つの科目の借方・貸方両方に残高を書く？",
    "back": "通常は差額のある片側だけ。",
    "detail": "合計欄と残高欄の用途を区別する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc159",
    "blockId": "K13",
    "syllabusId": "第三1",
    "type": "term",
    "front": "試算表で売上の通常残高はどちら？",
    "back": "貸方。",
    "detail": "収益の発生は貸方。費用は通常借方残高。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三1",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc160",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "決算整理とは？",
    "back": "期末時点の正しい資産・負債と当期の収益・費用に修正する処理。",
    "detail": "未処理取引や見積・繰延・見越等を整理し財務諸表へ反映する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc161",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "当座預金勘定に貸方残高7,000円があり期末に借越へ振り替える。仕訳は？",
    "back": "借方：当座預金7,000／貸方：当座借越7,000。",
    "detail": "負の預金を負債として表示するため。処理方法は設問指示に従う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc162",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "期首商品を仕入勘定に振り替える仕訳は？",
    "back": "借方：仕入／貸方：繰越商品。",
    "detail": "三分法で期首在庫を売上原価算定へ含める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc163",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "期末棚卸商品を資産へ戻す仕訳は？",
    "back": "借方：繰越商品／貸方：仕入。",
    "detail": "当期に売れていない商品の原価を費用から除く。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc164",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "貸倒引当金の設定額を求めるとき、前期の設定額と今期の整理前残高どちらを使う？",
    "back": "整理前残高。",
    "detail": "貸倒処理による取崩しがあり得るので現在の引当金残高を使う。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc165",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "当期償却費の計算で取得当期の月数をどう扱う？",
    "back": "問題の指定に従い、使用期間分を月割する。",
    "detail": "期中取得資産を一律に12か月分償却しない。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc166",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "購入時に切手代を全額通信費処理し、決算で未使用600円なら？",
    "back": "借方：貯蔵品600／貸方：通信費600。",
    "detail": "未使用分を資産として翌期へ繰り越し、当期費用を減らす。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc167",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "前払費用として整理するのはどんな部分？",
    "back": "すでに支払ったが翌期に属する費用。",
    "detail": "借方：前払費用など／貸方：費用。資産として繰り越す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc168",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "前受収益として整理する金額は？",
    "back": "すでに受け取ったが翌期に属する収益。",
    "detail": "借方：収益／貸方：前受収益など。負債として繰り越す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc169",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "未収収益・未払費用の違いは？",
    "back": "当期収益未受取＝未収収益（資産）、当期費用未支払＝未払費用（負債）。",
    "detail": "前払・前受は先に現金を動かした分、未収・未払は当期に発生した未決済分。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc170",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "当期費用として計上すべき未払利息1,200円の整理仕訳は？",
    "back": "借方：支払利息1,200／貸方：未払利息1,200。",
    "detail": "当期費用を追加し、翌期支払う義務を計上する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc171",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "前期末に計上した前払費用の再振替仕訳は？",
    "back": "借方：費用／貸方：前払費用（再振替を行う場合）。",
    "detail": "前期末仕訳を逆にし、当期の発生として処理する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc172",
    "blockId": "K14",
    "syllabusId": "第三3",
    "type": "term",
    "front": "年額120,000円の保険料を月次決算で期間配分したとき、1か月分は？",
    "back": "10,000円。",
    "detail": "120,000÷12。各月に属する費用を配分して月ごとの損益を正しく示す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三3",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc173",
    "blockId": "K15",
    "syllabusId": "第三2",
    "type": "term",
    "front": "8桁精算表はどの4組でできている？",
    "back": "試算表、修正記入、損益計算書、貸借対照表の各借方・貸方。",
    "detail": "金額欄が4組×2＝8。整理前から決算書に至る流れを1つの表で示す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三2",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc174",
    "blockId": "K15",
    "syllabusId": "第三2",
    "type": "term",
    "front": "精算表の修正記入欄はどの金額を書く？",
    "back": "決算整理仕訳の借方・貸方金額。",
    "detail": "整理前残高と合算した結果はP/L・B/S欄へ移す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三2",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc175",
    "blockId": "K15",
    "syllabusId": "第三2",
    "type": "term",
    "front": "精算表で当期純損失が発生したとき、P/L・B/Sのどちら側に記入？",
    "back": "P/L貸方、B/S借方。",
    "detail": "利益の場合は逆。貸借が一致するよう差額を記入する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三2",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc176",
    "blockId": "K15",
    "syllabusId": "第三4",
    "type": "term",
    "front": "決算整理後残高試算表はどう作成する？",
    "back": "整理前残高に整理仕訳を加減し、各勘定の整理後残高を集計する。",
    "detail": "決算書作成前の残高を示す。収益・費用の締切前。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三4",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc177",
    "blockId": "K15",
    "syllabusId": "第三4",
    "type": "term",
    "front": "整理前売掛金30,000円、未記帳掛売上2,000円。整理後売掛金は？",
    "back": "32,000円。",
    "detail": "資産増加の整理仕訳を加える。貸倒など別調整がないと仮定。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三4",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc178",
    "blockId": "K15",
    "syllabusId": "第三9",
    "type": "term",
    "front": "貸借対照表の目的は？",
    "back": "決算日時点の財産・債務・純資産の状態を示す。",
    "detail": "資産＝負債＋純資産という関係を表示する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc179",
    "blockId": "K15",
    "syllabusId": "第三9",
    "type": "term",
    "front": "損益計算書の仕入勘定を売上原価に表示するとき何を確認する？",
    "back": "棚卸による期首・期末在庫の整理後であること。",
    "detail": "仕入総額をそのまま原価とせず、販売された商品の原価に直す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc180",
    "blockId": "K15",
    "syllabusId": "第三9",
    "type": "term",
    "front": "貸倒引当金や減価償却累計額をB/Sでどう表示する？",
    "back": "対象資産の控除項目として表示する。",
    "detail": "負債の欄に移さず、問題の表示方法に沿って差引額を求める。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc181",
    "blockId": "K15",
    "syllabusId": "第三9",
    "type": "term",
    "front": "資産100,000円、負債60,000円、純資産はいくら？",
    "back": "40,000円。",
    "detail": "貸借対照表の基本等式を利用。決算書各欄が一致するか検算する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三9",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc182",
    "blockId": "K16",
    "syllabusId": "第三5",
    "type": "term",
    "front": "収益・費用勘定を締め切るとき、費用勘定は借方と貸方どちらでゼロにする？",
    "back": "貸方に同額を記入し、借方に損益。",
    "detail": "費用は通常借方残高なので、逆向きの仕訳で消す。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三5",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc183",
    "blockId": "K16",
    "syllabusId": "第三5",
    "type": "term",
    "front": "売上勘定貸方残高20,000円を損益へ振り替えるときの仕訳は？",
    "back": "借方：売上20,000／貸方：損益20,000。",
    "detail": "通常貸方残高の収益を逆向きに記帳して消去する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三5",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc184",
    "blockId": "K16",
    "syllabusId": "第三6",
    "type": "term",
    "front": "当期純利益3,000円の振替仕訳は？",
    "back": "借方：損益3,000／貸方：繰越利益剰余金3,000。",
    "detail": "利益で純資産を増やし、損益勘定残高をゼロにする。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三6",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc185",
    "blockId": "K16",
    "syllabusId": "第三6",
    "type": "term",
    "front": "当期純損失3,000円の振替仕訳は？",
    "back": "借方：繰越利益剰余金3,000／貸方：損益3,000。",
    "detail": "純資産を減らし、損益勘定の借方残高を解消する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三6",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc186",
    "blockId": "K16",
    "syllabusId": "第三8ア",
    "type": "term",
    "front": "英米式決算法で資産勘定の借方残高を翌期へ繰り越すとき、次期繰越はどちら側に記入？",
    "back": "貸方。",
    "detail": "当期の勘定を借貸一致させて締切り、翌期は借方へ前期繰越を記入する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8ア",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc187",
    "blockId": "K16",
    "syllabusId": "第三8イ",
    "type": "term",
    "front": "売掛金元帳の未回収残高は期末にどうする？",
    "back": "得意先別に次期繰越へ記入し翌期に引き継ぐ。",
    "detail": "総勘定元帳の売掛金残高と合計を照合する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  },
  {
    "id": "fc188",
    "blockId": "K16",
    "syllabusId": "第三8イ",
    "type": "term",
    "front": "商品有高帳の期末残高は次期に何として引き継ぐ？",
    "back": "前期繰越商品（数量・単価・金額）。",
    "detail": "在庫の明細も繰り越す。先入先出法ではロットごとの単価に注意する。",
    "sourceRefs": [
      {
        "url": "https://www.kentei.ne.jp/wp/wp-content/uploads/2024/12/shogyouboki_kubun.pdf#page=3",
        "syllabusId": "第三8イ",
        "basis": "公式の出題範囲を参照したオリジナル説明。公式問題・解答の転載ではない。"
      }
    ],
    "revision": 1,
    "status": "draft_reviewed_by_author"
  }
];
  app.flashcards = (app.flashcards || []).concat(added);
  app.stage2CardsCount = added.length;
})(window);
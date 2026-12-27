/**
 * 日商簿記3級 16学習ブロック・公式範囲62項目・決算整理10内訳マスタ (Ver.0.4)
 * ---------------------------------------------------------
 * ・2026年度適用（2022年度版）商業簿記出題区分表の3級末端62項目に対応。
 * ・2027年度新制度・新配点は含みません。
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};

  var BLOCKS = [
    {
      id: 'K01',
      order: 1,
      title: '簿記の基本・借貸',
      shortTitle: '簿記の基本',
      priority: 'A',
      plannedHours: 2.5,
      keywords: ['5分類', '8要素', '借方・貸方', 'B/S', 'P/L'],
      goal: '仕訳の借貸を理由つきで答える',
      summary: '資産・負債・純資産・収益・費用の5分類と、借方（左）・貸方（右）の記入ルールを理解する土台ブロックです。'
    },
    {
      id: 'K02',
      order: 2,
      title: '帳簿・証憑・伝票',
      shortTitle: '帳簿・伝票',
      priority: 'B',
      plannedHours: 2.5,
      keywords: ['仕訳帳', '総勘定元帳', '補助簿', '伝票', '証憑'],
      goal: '証憑→仕訳→転記、現金・売掛等の補助簿選択',
      summary: '領収書や請求書（証憑）から起票し、主要簿・補助簿・3伝票制（入金・出金・振替）へ記録する流れを学びます。'
    },
    {
      id: 'K03',
      order: 3,
      title: '現金・預金・小口現金',
      shortTitle: '現金・預金',
      priority: 'A',
      plannedHours: 3.0,
      keywords: ['現金過不足', '当座預金', '当座借越', '小口現金'],
      goal: '実際残高への修正、原因判明・不明、補給',
      summary: '通貨代用証券（他人振出小切手）、現金過不足の処理、当座預金と小口現金の補給・報告を習得します。'
    },
    {
      id: 'K04',
      order: 4,
      title: '商品売買・掛取引',
      shortTitle: '商品売買',
      priority: 'A',
      plannedHours: 3.5,
      keywords: ['三分法', '仕入', '売上', '売掛金', '買掛金', 'クレジット売掛金'],
      goal: '売買、返品、回収、支払、付随費用',
      summary: '三分法による仕入・売上、返品、仕入諸掛り、掛けの回収・支払、クレジット売掛金をマスターします。'
    },
    {
      id: 'K05',
      order: 5,
      title: 'その他の債権債務',
      shortTitle: 'その他債権債務',
      priority: 'A',
      plannedHours: 3.0,
      keywords: ['貸付借入', '未収入未払', '前払前受', '立替預り', '仮払仮受', '商品券', '保証金'],
      goal: '科目の使い分け・利息月割',
      summary: '本業の商品売買以外で発生する未収入金・未払金、前払金・前受金、仮払金・仮受金、立替金、敷金等を区別します。'
    },
    {
      id: 'K06',
      order: 6,
      title: '手形・電子記録',
      shortTitle: '手形・電債',
      priority: 'A',
      plannedHours: 2.5,
      keywords: ['受取支払手形', '電子記録債権債務', '手形貸付借入'],
      goal: '振出、受取、期日決済、金銭貸借',
      summary: '約束手形と電子記録債権・債務の取引、および商品取引手形と手形貸付金・手形借入金の区別を学びます。'
    },
    {
      id: 'K07',
      order: 7,
      title: '固定資産・償却・売却',
      shortTitle: '固定資産',
      priority: 'A',
      plannedHours: 3.5,
      keywords: ['取得原価', '減価償却費', '減価償却累計額', '固定資産売却損益'],
      goal: '定額法、月割、資本的/収益的支出、台帳',
      summary: '付随費用を含む取得原価、定額法・間接法（年額・月割）の減価償却、売却損益と修繕費の処理を習得します。'
    },
    {
      id: 'K08',
      order: 8,
      title: '収益・費用・給与',
      shortTitle: '収益・費用・給与',
      priority: 'A',
      plannedHours: 2.5,
      keywords: ['給料', '預り金', '法定福利費', '受取支払利息', '家賃', '諸経費', '貸倒損失'],
      goal: '給与控除・社会保険、経費・収益分類',
      summary: '給与の源泉徴収・社会保険料控除、会社負担分の法定福利費、日常の収益・費用勘定の使い分けを学びます。'
    },
    {
      id: 'K09',
      order: 9,
      title: '税金',
      shortTitle: '税金',
      priority: 'A',
      plannedHours: 2.5,
      keywords: ['租税公課', '法人税等', '仮払法人税等', '仮受仮払消費税'],
      goal: '税抜処理、中間納付、年度末精算',
      summary: '固定資産税等の租税公課、消費税の税抜処理（仮払・仮受・未払）、法人税等の中間納付と期末精算を学びます。'
    },
    {
      id: 'K10',
      order: 10,
      title: '株式会社会計',
      shortTitle: '株式会社会計',
      priority: 'A',
      plannedHours: 2.5,
      keywords: ['資本金', '繰越利益剰余金', '利益準備金', '未払配当金'],
      goal: '設立・増資・配当決議と支払',
      summary: '株式会社の設立・増資による資本金の払込みと、株主総会での剰余金配当決議・利益準備金積立を学びます。'
    },
    {
      id: 'K11',
      order: 11,
      title: '商品有高帳・棚卸',
      shortTitle: '商品有高帳・棚卸',
      priority: 'A',
      plannedHours: 3.0,
      keywords: ['先入先出法', '移動平均法', '数量・単価・売上原価'],
      goal: '払出単価、期末棚卸、売上総利益',
      summary: '先入先出法・移動平均法による払出単価と期末在庫の計算、売上原価の算定（し・くり・くり・し）を習得します。'
    },
    {
      id: 'K12',
      order: 12,
      title: '貸倒・引当金',
      shortTitle: '貸倒・引当金',
      priority: 'A',
      plannedHours: 2.0,
      keywords: ['貸倒損失', '貸倒引当金', '繰入／戻入', '償却債権取立益'],
      goal: '当期・前期売掛の貸倒、差額補充',
      summary: '前期発生債権と当期発生債権の貸倒処理の違い、差額補充法による期末設定、償却債権取立益を整理します。'
    },
    {
      id: 'K13',
      order: 13,
      title: '試算表・集計',
      shortTitle: '試算表・集計',
      priority: 'A',
      plannedHours: 3.0,
      keywords: ['合計・残高・合計残高試算表', '転記'],
      goal: '帳簿照合、誤記帳訂正、借貸合計',
      summary: '仕訳から元帳への転記の正確性を検証する試算表（合計・残高・合計残高）の仕組みと勘定残高の算出を学びます。'
    },
    {
      id: 'K14',
      order: 14,
      title: '決算整理・経過勘定',
      shortTitle: '決算整理',
      priority: 'A',
      plannedHours: 4.5,
      keywords: ['当座借越', '繰越商品', '貯蔵品', '前払前受', '未収未払', '月次決算'],
      goal: '整理仕訳全項目を独立して解く、再振替',
      summary: '決算時に行う全10テーマの整理仕訳（経過勘定4種・貯蔵品・当座借越振替・再振替・月次決算等）を網羅します。'
    },
    {
      id: 'K15',
      order: 15,
      title: '精算表・財務諸表',
      shortTitle: '精算表・B/S・P/L',
      priority: 'A',
      plannedHours: 4.5,
      keywords: ['8桁精算表', '決算整理後残高試算表', '勘定式B/S・P/L', '当期純利益'],
      goal: '決算整理→集計→表の完成',
      summary: '整理前残高へ整理仕訳を反映して8桁精算表や勘定式B/S・P/Lを完成させ、当期純利益を導く流れを理解します。'
    },
    {
      id: 'K16',
      order: 16,
      title: '決算振替・帳簿締切',
      shortTitle: '決算振替・締切',
      priority: 'B',
      plannedHours: 2.0,
      keywords: ['損益勘定', '繰越利益剰余金', '英米式', '次期繰越'],
      goal: '振替・締切・翌期開始、補助簿締切',
      summary: '収益・費用を損益勘定へ振り替え、純損益を繰越利益剰余金へ移し、主要簿・補助簿を締め切る手順を学びます。'
    }
  ];

  // 公式商業簿記出題区分表 3級末端62項目（第一14・第二34・第三9・第四5）
  var SYLLABUS_62 = [
    // 第一（14項目：K01=9, K02=5）
    { id: '第一1ア', chapter: '第一', blockId: 'K01', priority: 'A', title: '資産・負債・資本', criterion: '資産＝財産・権利、負債＝支払義務、純資産＝差額' },
    { id: '第一1イ', chapter: '第一', blockId: 'K01', priority: 'A', title: '収益・費用', criterion: '収益と費用の差が利益' },
    { id: '第一1ウ', chapter: '第一', blockId: 'K01', priority: 'A', title: 'B/SとP/Lの関係', criterion: 'B/Sは時点、P/Lは期間' },
    { id: '第一2ア', chapter: '第一', blockId: 'K01', priority: 'A', title: '簿記上の取引の意味・種類', criterion: '財産等が増減する事象' },
    { id: '第一2イ', chapter: '第一', blockId: 'K01', priority: 'A', title: '取引8要素・結合関係', criterion: '資産負債資本の増減と収益費用' },
    { id: '第一3ア', chapter: '第一', blockId: 'K01', priority: 'A', title: '勘定の意味・分類', criterion: '5分類に当てはめる' },
    { id: '第一3イ', chapter: '第一', blockId: 'K01', priority: 'A', title: '勘定記入規則', criterion: '資産・費用の増加は借方、負債・純資産・収益の増加は貸方' },
    { id: '第一3ウ', chapter: '第一', blockId: 'K01', priority: 'A', title: '仕訳の意味', criterion: '借方と貸方に分解' },
    { id: '第一3エ', chapter: '第一', blockId: 'K01', priority: 'A', title: '貸借平均の原理', criterion: '借方合計＝貸方合計' },
    { id: '第一4ア', chapter: '第一', blockId: 'K02', priority: 'B', title: '主要簿（仕訳帳・総勘定元帳）', criterion: '時系列の仕訳帳→勘定別元帳' },
    { id: '第一4イ', chapter: '第一', blockId: 'K02', priority: 'B', title: '補助簿', criterion: '取引詳細を記録する帳簿' },
    { id: '第一5ア', chapter: '第一', blockId: 'K02', priority: 'B', title: '証憑', criterion: '納品書・請求書・領収書等から起票' },
    { id: '第一5イ', chapter: '第一', blockId: 'K02', priority: 'B', title: '入金・出金・振替伝票', criterion: '現金の増減に応じ使い分け' },
    { id: '第一5ウ', chapter: '第一', blockId: 'K02', priority: 'B', title: '伝票の集計管理', criterion: '伝票から帳簿へ集計' },

    // 第二（34項目：K03=7, K04=6, K05=7, K06=4, K07=4, K08=1, K09=3, K11=1, K12=1）
    { id: '第二1ア', chapter: '第二', blockId: 'K03', priority: 'A', title: '現金', criterion: '通貨・通貨代用証券' },
    { id: '第二1イ', chapter: '第二', blockId: 'K03', priority: 'A', title: '現金出納帳', criterion: '残高＝前残＋入金－出金' },
    { id: '第二1ウ', chapter: '第二', blockId: 'K03', priority: 'A', title: '現金過不足', criterion: '実際有高に帳簿を合わせる' },
    { id: '第二1エ', chapter: '第二', blockId: 'K03', priority: 'A', title: '当座預金・他の預貯金・複数口座管理', criterion: '預金種別・当座借越' },
    { id: '第二1オ', chapter: '第二', blockId: 'K03', priority: 'A', title: '当座預金出納帳', criterion: '当座預金の入出金と残高' },
    { id: '第二1キ', chapter: '第二', blockId: 'K03', priority: 'A', title: '小口現金', criterion: '小額支払の資金' },
    { id: '第二1ク', chapter: '第二', blockId: 'K03', priority: 'A', title: '小口現金出納帳', criterion: '用途別に集計し補給' },
    { id: '第二3ア', chapter: '第二', blockId: 'K04', priority: 'A', title: '売掛金・買掛金', criterion: '商品代金の後日決済' },
    { id: '第二3イ', chapter: '第二', blockId: 'K04', priority: 'A', title: '売掛金元帳・買掛金元帳', criterion: '取引先別の債権債務' },
    { id: '第二4ア', chapter: '第二', blockId: 'K05', priority: 'A', title: '貸付金・借入金', criterion: '金銭貸借と利息' },
    { id: '第二4イ', chapter: '第二', blockId: 'K05', priority: 'A', title: '未収入金・未払金', criterion: '商品売買以外の未決済代金' },
    { id: '第二4ウ', chapter: '第二', blockId: 'K05', priority: 'A', title: '前払金・前受金', criterion: '商品等の受渡前の手付金' },
    { id: '第二4オ', chapter: '第二', blockId: 'K05', priority: 'A', title: '立替金・預り金', criterion: '他人負担分を立替・預かる' },
    { id: '第二4カ', chapter: '第二', blockId: 'K05', priority: 'A', title: '仮払金・仮受金', criterion: '金額・内容が未確定の仮勘定' },
    { id: '第二4キ', chapter: '第二', blockId: 'K05', priority: 'A', title: '受取商品券', criterion: '加盟店等への精算権利' },
    { id: '第二4ク', chapter: '第二', blockId: 'K05', priority: 'A', title: '差入保証金（簡易）', criterion: '預けた保証金の返還請求権' },
    { id: '第二5ア', chapter: '第二', blockId: 'K06', priority: 'A', title: '手形の振出・受入・取立・支払', criterion: '受取手形／支払手形' },
    { id: '第二5エ', chapter: '第二', blockId: 'K06', priority: 'A', title: '電子記録債権・債務', criterion: '電子記録による金銭債権・債務' },
    { id: '第二5オ', chapter: '第二', blockId: 'K06', priority: 'A', title: '受取手形記入帳・支払手形記入帳', criterion: '期日・相手先別に管理' },
    { id: '第二5カ', chapter: '第二', blockId: 'K06', priority: 'A', title: '手形貸付金・手形借入金', criterion: '商品取引と金銭貸借を区別' },
    { id: '第二6ア', chapter: '第二', blockId: 'K04', priority: 'A', title: 'クレジット売掛金', criterion: 'カード会社への債権・手数料' },
    { id: '第二7ア', chapter: '第二', blockId: 'K12', priority: 'A', title: '貸倒引当金（実績法）', criterion: '期末債権残高に実績率を適用、差額補充' },
    { id: '第二9ア', chapter: '第二', blockId: 'K04', priority: 'A', title: '商品売買（三分法）', criterion: '仕入・売上・繰越商品' },
    { id: '第二9エ', chapter: '第二', blockId: 'K04', priority: 'A', title: '仕入返品・売上返品', criterion: '元の売買仕訳を反対処理' },
    { id: '第二9カ', chapter: '第二', blockId: 'K04', priority: 'A', title: '仕入帳・売上帳', criterion: '商品売買の明細' },
    { id: '第二9キ', chapter: '第二', blockId: 'K11', priority: 'A', title: '商品有高帳（先入先出法・移動平均法）', criterion: '払出原価と残高計算' },
    { id: '第二12ア', chapter: '第二', blockId: 'K07', priority: 'A', title: '有形固定資産取得', criterion: '付随費用を含む取得原価' },
    { id: '第二12イ', chapter: '第二', blockId: 'K07', priority: 'A', title: '有形固定資産売却', criterion: '帳簿価額と売却額の差が損益' },
    { id: '第二12オ', chapter: '第二', blockId: 'K07', priority: 'A', title: '減価償却（定額法・間接法）', criterion: '取得原価・耐用年数・累計額・月割' },
    { id: '第二12ク', chapter: '第二', blockId: 'K07', priority: 'A', title: '固定資産台帳', criterion: '個別資産の取得・償却・売却' },
    { id: '第二20', chapter: '第二', blockId: 'K08', priority: 'A', title: '収益・費用の諸勘定', criterion: '受取手数料・家賃・利息、給料・法定福利費・諸経費・貸倒損失・償却債権取立益等' },
    { id: '第二21ア', chapter: '第二', blockId: 'K09', priority: 'A', title: '固定資産税など', criterion: '租税公課' },
    { id: '第二21イ', chapter: '第二', blockId: 'K09', priority: 'A', title: '法人税・住民税・事業税（簡易）', criterion: '法人税等・仮払法人税等・未払法人税等' },
    { id: '第二21ウ', chapter: '第二', blockId: 'K09', priority: 'A', title: '消費税（税抜方式）', criterion: '仮払消費税・仮受消費税・未払消費税' },

    // 第三（9項目：K13=1, K14=1, K15=3, K16=4）
    { id: '第三1', chapter: '第三', blockId: 'K13', priority: 'A', title: '試算表作成', criterion: '合計・残高・合計残高' },
    { id: '第三2', chapter: '第三', blockId: 'K15', priority: 'A', title: '8桁精算表', criterion: '試算表・修正記入・P/L・B/S各貸借' },
    { id: '第三3', chapter: '第三', blockId: 'K14', priority: 'A', title: '決算整理', criterion: '当座借越振替、商品棚卸、貸倒見積り、減価償却、貯蔵品棚卸、経過勘定、月次決算' },
    { id: '第三4', chapter: '第三', blockId: 'K15', priority: 'A', title: '決算整理後残高試算表', criterion: '整理前残高に整理仕訳を反映' },
    { id: '第三5', chapter: '第三', blockId: 'K16', priority: 'B', title: '収益・費用の損益への振替', criterion: '収益費用勘定を損益へ締切' },
    { id: '第三6', chapter: '第三', blockId: 'K16', priority: 'B', title: '純損益の繰越利益剰余金への振替', criterion: '当期純利益・純損失を振替' },
    { id: '第三8ア', chapter: '第三', blockId: 'K16', priority: 'B', title: '主要簿締切（英米式）', criterion: '仕訳帳・総勘定元帳の締切' },
    { id: '第三8イ', chapter: '第三', blockId: 'K16', priority: 'B', title: '補助簿締切', criterion: '補助簿の締切と繰越' },
    { id: '第三9', chapter: '第三', blockId: 'K15', priority: 'A', title: '貸借対照表・損益計算書（勘定式）', criterion: '整理後残高を各財務諸表へ' },

    // 第四（5項目：K10=5）
    { id: '第四1ア', chapter: '第四', blockId: 'K10', priority: 'A', title: '資本金（設立）', criterion: '出資金を資本金に' },
    { id: '第四1イ', chapter: '第四', blockId: 'K10', priority: 'A', title: '資本金（増資）', criterion: '株式発行による払込' },
    { id: '第四3ア', chapter: '第四', blockId: 'K10', priority: 'A', title: '利益準備金', criterion: '問題で示された積立額の仕訳' },
    { id: '第四3イ', chapter: '第四', blockId: 'K10', priority: 'A', title: 'その他利益剰余金（繰越利益剰余金）', criterion: '利益の蓄積' },
    { id: '第四4ア', chapter: '第四', blockId: 'K10', priority: 'A', title: '剰余金配当（簡易）', criterion: '繰越利益剰余金の減少・未払配当金・利益準備金' }
  ];

  // 第三3（決算整理）10内訳
  var ADJUSTMENT_DETAILS = [
    { id: 'adj01', blockId: 'K14', syllabusId: '第三3', theme: '当座借越振替', criterion: '貸方残高を借越の負債に振替' },
    { id: 'adj02', blockId: 'K14', syllabusId: '第三3', theme: '商品棚卸', criterion: '期首・期末の仕訳と売上原価を求める' },
    { id: 'adj03', blockId: 'K14', syllabusId: '第三3', theme: '貸倒見積', criterion: '実績率と差額補充を計算' },
    { id: 'adj04', blockId: 'K14', syllabusId: '第三3', theme: '減価償却', criterion: '定額法・間接法・月割を処理' },
    { id: 'adj05', blockId: 'K14', syllabusId: '第三3', theme: '貯蔵品棚卸', criterion: '未使用分を資産に戻す' },
    { id: 'adj06', blockId: 'K14', syllabusId: '第三3', theme: '前受収益', criterion: '翌期収益を負債へ' },
    { id: 'adj07', blockId: 'K14', syllabusId: '第三3', theme: '前払費用', criterion: '翌期費用を資産へ' },
    { id: 'adj08', blockId: 'K14', syllabusId: '第三3', theme: '未収収益', criterion: '当期収益を追加' },
    { id: 'adj09', blockId: 'K14', syllabusId: '第三3', theme: '未払費用', criterion: '当期費用を追加' },
    { id: 'adj10', blockId: 'K14', syllabusId: '第三3', theme: '月次決算（簡易）', criterion: '月次の収益・費用を期間対応させる' }
  ];

  var blockMap = {};
  for (var i = 0; i < BLOCKS.length; i++) {
    blockMap[BLOCKS[i].id] = BLOCKS[i];
  }

  var syllabusMap = {};
  for (var s = 0; s < SYLLABUS_62.length; s++) {
    syllabusMap[SYLLABUS_62[s].id] = SYLLABUS_62[s];
  }

  app.syllabus = {
    blocks: BLOCKS,
    items: SYLLABUS_62,
    adjustments: ADJUSTMENT_DETAILS,
    getBlock: function (blockId) {
      return blockMap[blockId] || null;
    },
    hasBlock: function (blockId) {
      return Boolean(blockMap[blockId]);
    },
    getItem: function (syllabusId) {
      return syllabusMap[syllabusId] || null;
    },
    hasItem: function (syllabusId) {
      return Boolean(syllabusMap[syllabusId]);
    },
    getItemsByBlock: function (blockId) {
      var out = [];
      for (var k = 0; k < SYLLABUS_62.length; k++) {
        if (SYLLABUS_62[k].blockId === blockId) {
          out.push(SYLLABUS_62[k]);
        }
      }
      return out;
    }
  };
})(window);

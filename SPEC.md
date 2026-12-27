# 簿記3級 ステップ学習 仕様書（SPEC.md / Ver.0.5.2）

## 1. 概要と目的
日商簿記3級（2026年度適用・2022年度版商業簿記出題区分／2027年4月以降の改定は対象外）に対応した、無料・外部API不使用・オフライン対応の静的学習Webアプリ（PWA）。  
Ver.0.5.2 では、既存の学習データ互換性（`localStorage`）と問題IDを維持しつつ、基礎講義16単元・暗記カード188枚・通常仕訳240問・計算ドリル76問・第2問40問・第3問10問・未見模擬試験5回（独立バンク）を統合した。

---

## 2. 「62項目」とカバレッジ表記の定義
1. **「62項目」の性質**：日商簿記3級の公式出題区分表（2022年度版・2026年度適用）の項目を、学習管理用に**独自に62項目へ分解した数**であり、公式が定めた項目数ではありません。
2. **タグ対応と実質演習の区別**：教材データに付与された `syllabusIds` / `syllabusId` による網羅表示は**タグ対応上の網羅率**であり、各論点における問題数・出題形式・実戦的な演習量（**実質演習**）の充足度とは区別します。

---

## 3. 教材実数・データ構成

| 教材種別 | 収録数 | ID範囲 | データファイル |
| --- | ---: | --- | --- |
| 学習ブロック・独自整理項目 | **16 / 62** | `K01`〜`K16` / 62項目 | `js/data/syllabus.js` |
| 勘定科目マスタ | **89科目** | 既存83＋追加6 | `js/data/accounts.js`, `js/data/stage2_accounts_add.js` |
| 基礎講義（段階学習） | **16単元** | `lec-K01`〜`lec-K16` | `js/data/stage2_lectures.js` |
| 暗記カード | **188枚** | `fc01`〜`fc32`, `fc033`〜`fc188` | `js/data/flashcards.js`, `js/data/stage2_cards.js` |
| 通常仕訳問題 | **240問** | `q01`〜`q70`, `q071`〜`q240` | `js/data/questions.js`, `js/data/stage2_journal.js` |
| 計算ドリル | **76問** | `c01`〜`c20`, `c021`〜`c076` | `js/data/calculations.js`, `js/data/stage2_calc.js` |
| 第2問（帳簿・伝票・勘定・台帳） | **40問** | `q2-001`〜`q2-040` | `js/data/stage2_q2.js` |
| 第3問（試算表・精算表・財務諸表） | **10問** | `q3-001`〜`q3-010` | `js/data/stage2_q3.js` |
| 未見模擬試験（独立バンク） | **5回**（Q1:75 / Q2:10 / Q3:5） | `mock-01`〜`mock-05` | `js/data/stage2_mocks.js` |

---

## 4. 主要仕様
- **静的配信・サブパス対応**：相対パス統一（`./`）と `.nojekyll` により、GitHub Pages のサブパス配信（`/boki-app/`）に対応。
- **PWA・オフライン対応**：`manifest.webmanifest` および Service Worker（`sw.js` / キャッシュ名 `boki3-step-v0.5.2`）で全27アセットを事前キャッシュ。`activate` 時に旧 `boki3-step-*` キャッシュを自動削除。
- **学習履歴の後方互換**：`localStorage` キー `boki3_step_learning_v1` の既存データ（`records`, `calcRecords`, `flashcardRecords`, `syllabusChecks`）を無損失で維持し、`lectureRecords`, `q2Records`, `q3Records`, `mockHistory`, `mockDraft` を拡張。
- **定着判定**：仕訳・計算は「1回正解（確認中）」と「2回以上正解かつ直近正解（定着）」を明確に区別。
- **未見模擬試験の独立バンク**：模試5回の全問題（第1問75仕訳・第2問10題・第3問5題）を通常練習プールから完全分離。提出前はタイトル・答案・解説・整理仕訳を非表示とし、60分タイマー・中断保存/再開・初回/再試行区別に対応。

---

## 5. 公開ファイル一覧（全32ファイル）
- 設定・PWA：`.nojekyll`, `index.html`, `manifest.webmanifest`, `sw.js`
- スタイル：`css/style.css`
- アイコン：`icons/apple-touch-icon.png`, `icons/favicon-32.png`, `icons/icon.svg`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`
- 教材データ：`js/data/syllabus.js`, `js/data/accounts.js`, `js/data/stage2_accounts_add.js`, `js/data/questions.js`, `js/data/stage2_journal.js`, `js/data/flashcards.js`, `js/data/stage2_cards.js`, `js/data/calculations.js`, `js/data/stage2_calc.js`, `js/data/stage2_lectures.js`, `js/data/stage2_q2.js`, `js/data/stage2_q3.js`, `js/data/stage2_mocks.js`
- アプリ本体：`js/storage.js`, `js/grading.js`, `js/pwa.js`, `js/app.js`
- ドキュメント：`README.md`, `SPEC.md`, `CHANGELOG.md`, `TEST_REPORT.md`

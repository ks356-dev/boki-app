# 簿記3級 ステップ学習 仕様書（SPEC.md / Ver.0.4）

## 1. 概要と目的
日商簿記3級（2026年度適用・2022年度版商業簿記出題区分）に対応した、無料・外部API不使用・オフライン対応のスマートフォン向け学習Webアプリ（PWA）。  
Ver.0.4 では、16学習ブロック（K01〜K16）と公式出題範囲62項目をアプリの中核データ構造に統合し、基礎講義・暗記カード（32枚）・仕訳演習（70問）・計算ドリル（20問）をスマホ片手で一貫学習できる教材基盤を確立した。

---

## 2. 既存機能（Ver.0.3 まで）と Ver.0.4 追加・改善機能の区別

| 区分 | 内容 |
| --- | --- |
| 既存機能（維持） | 既存30問（`q01`〜`q30`）、借方・貸方のボトムシート勘定科目入力、金額補助（`+000`・借方同額コピー）、複合仕訳の順不同自動採点、1回正解（確認中）と定着（2回以上正解）の区別、間違えた問題の復習、`localStorage`（`boki3_step_learning_v1`）後方互換維持、PWA・アプリアイコン・GitHub Pages サブパス対応 |
| Ver.0.4 追加・改善 | ①16学習ブロック（K01〜K16）・公式範囲62項目・決算整理10内訳マスタ（`js/data/syllabus.js`）、②単元一覧（4タブ化）と単元別基礎講義・62項目「自力OK」チェック、③暗記カード32枚（`js/data/flashcards.js`）、④仕訳問題を30問→70問へ拡充（既存30問維持＋独自仕訳47例の未収録32問＋不足補完8問）、⑤勘定科目マスタを48科目→83科目へ拡充、⑥計算トレーニング20問と数値自動採点・計算復習（`js/data/calculations.js`）、⑦自動品質検査テストをT01〜T11へ拡張、⑧SWキャッシュ更新（`boki3-step-v0.4.0`・`/tests/`除外） |

---

## 3. Ver.0.4 要求事項と実装状況の対応表

| # | 要求・計画項目 | 実装状況 | 実装箇所・確認結果 |
| --- | --- | --- | --- |
| 1 | 変更前バックアップ（Ver.0.3）作成 | 完了 | `backup/v0.3/` に Ver.0.3 全24ファイルを退避（`.gitignore` 除外） |
| 2 | 16学習ブロック・公式62項目・決算整理10内訳 | 完了 | `js/data/syllabus.js` に収録。自動テスト T09 合格 |
| 3 | 既存30問維持＋独自仕訳47例未収録32問＋不足補完8問＝計70問 | 完了 | `js/data/questions.js`（`q01`〜`q70`、重複0件）。全問に `blockId` / `syllabusIds` 紐付け済み |
| 4 | 勘定科目マスタ拡充（表記揺れ対応含む） | 完了 | `js/data/accounts.js`（83科目）。`減価償却累計額`/`備品減価償却累計額`・具体的経過勘定・給与預り金等すべて登録 |
| 5 | 基礎講義・暗記カード（32枚） | 完了 | `js/data/flashcards.js`＋`js/app.js`（単元詳細・フラッシュカード演習・わかった/もう一回記録） |
| 6 | 計算トレーニング（20問）と自動採点・復習 | 完了 | `js/data/calculations.js`＋`js/grading.js`（`gradeCalculation`）＋`js/app.js`（計算ドリル＆復習タブ連携） |
| 7 | `localStorage` 後方互換維持 | 完了 | 既存キー `boki3_step_learning_v1` の `records` を維持しつつ `calcRecords`/`flashcardRecords`/`syllabusChecks` をオプショナル拡張 |
| 8 | 自動品質検査テスト拡張（T01〜T11） | 完了 | `tests/test-suite.js`・`tests/run-tests.html` にて全11項目合格（仕訳70問・誤答210ケース・計算20問正誤40ケース・暗記32枚・62項目） |
| 9 | PWA更新（`v0.4.0`）・オフライン・スマホ検証 | 完了 | `sw.js` 更新、Ver.0.3→0.4更新、390×844/375×667、サーバー停止下での全70問・計算20問・暗記32枚オフライン起動を確認 |
| 10 | 元教材ファイルの非公開・秘密情報ゼロ | 完了 | 元教材2ファイルはリポジトリへ配置せず外部公開なし。公開対象全27ファイルの個人情報・秘密情報スキャン検出0件 |

---

## 4. 学習ステータス仕様
- **仕訳問題（70問）・計算問題（20問）**：未回答／要復習（直近不正解）／1回正解（確認中）／定着（2回以上正解かつ直近正解）
- **暗記カード（32枚）**：未確認／もう一回／わかった
- **公式範囲62項目**：未チェック／自力OK（単元詳細画面でワンタップ記録）

---

## 5. 公開対象ファイル一覧（全27ファイル）
- `.gitignore`, `.nojekyll`, `index.html`, `manifest.webmanifest`, `sw.js`
- `css/style.css`
- `icons/apple-touch-icon.png`, `icons/favicon-32.png`, `icons/icon.svg`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`
- `js/data/syllabus.js`, `js/data/accounts.js`, `js/data/questions.js`, `js/data/flashcards.js`, `js/data/calculations.js`
- `js/storage.js`, `js/grading.js`, `js/pwa.js`, `js/app.js`
- `tests/run-tests.html`, `tests/test-suite.js`
- `SPEC.md`, `CHANGELOG.md`, `TEST_REPORT.md`, `README.md`

※ 公開対象外（ローカル保持・外部公開しない）：`backup/v0.1/`, `backup/v0.2/`, `backup/v0.3/`, `boki-app-muse.zip`、および元の教材2ファイル（リポジトリ外）。

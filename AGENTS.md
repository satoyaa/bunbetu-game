# Repository Guidelines

## 基本情報

ごみ分別ゲーム（`bunbetu-game`）は，React・TypeScript・Vite で開発するブラウザー向け教材です．画面遷移に React Router，ドラッグ操作に dnd-kit を使用します．

## 開発背景

ゲームを通じて，リサイクルの大切さと日常のごみ分別を学ぶことが目的です．プレイヤーは流れてくるごみを分別し，終了時のフィードバックと学習画面で分別方法を確認します．

## 回答スタイル

- 挨拶・前置き・絵文字の禁止
- 指摘すべき事項の率直な提示
- 回答・文書・資料の読点は「，」，句点は「．」に統一

## 文書作成時のスタイル

文書・資料にも回答スタイルを適用します．

- 「背景」「はじめに」以外での不要な前置きの禁止
- 表・図中の文言と箇条書きの体言止めへの統一

## プロジェクト構成

- `src/App.tsx` — スタート（`/`），ゲーム（`/game`），学習（`/learn`）のルート定義
- `src/pages/`，`src/components/`，`src/contexts/` — 画面，画面部品，共有状態の実装
- `src/data/` — ゲーム・学習データと，Google Sheets から `scripts/sync-sheet-data.mjs` で同期する `sheets/` 内の JSON
- `raw_assets/`，`src/assets/` — 画像原本と，アプリで使う画像・効果音の格納先
- `functions/_middleware.ts` — Cloudflare Pages の認証処理

## 開発・検証・プルリクエスト

- `npm ci` での依存関係の導入と，`npm run dev` での開発サーバーの起動
- `npm run lint` での Oxlint による静的検査，`npm run build` での型チェックと `dist/` へのビルド，`npm run preview` でのビルド結果の確認
- 対象画像の原本更新後の `npm run optimize:images` による WebP 生成
- `npm run sheets:check` での Sheets への接続とデータの検証，`npm run sheets:sync` での JSON 更新
- 2 スペースのインデントと，React コンポーネント名への `PascalCase` の使用
- `feat: add …` や `style: update …` を参考にした，変更内容の短いコミットメッセージ

`npm test` はプレースホルダーです．変更した画面や操作をブラウザーで確認し，PR に確認手順を記載してください．分別ルールを変更した場合は，ゲームの判定と学習画面の説明を確認してください．画面を変更した場合はスクリーンショットを添え，関連 Issue があればリンクしてください．

## 禁止事項

- 認証情報，アクセストークン，パスワードのコミットやログ・回答への出力
- `dist/` 内の生成物や `src/data/sheets/` 内の同期 JSON の直接編集
- 依頼範囲外の既存変更の上書きや取り消し

生成物は，対応するソースや Google Sheets を更新して再生成してください．

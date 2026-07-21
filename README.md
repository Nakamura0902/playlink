# PLAYLINK

社会人向けスポーツプラットフォーム。仲間探し・イベント参加・チーム作成・試合運営・得点管理・ルール共有・大会開催までを一つにつなぐ Web/PWA アプリ。

> コンセプト: **「今日、どこかで、一緒にスポーツをしよう。」**

開発の**唯一の仕様・ルール基準文書は [`CLAUDE.md`](./CLAUDE.md)** です。仕様変更時は必ず更新してください。

## 技術スタック

- Next.js 15（App Router） / React 19 / TypeScript
- Tailwind CSS / shadcn/ui 準拠プリミティブ / Lucide React
- React Hook Form + Zod / TanStack Query / Zustand
- Supabase（PostgreSQL / Auth / Realtime / Storage / RLS）※実接続は Phase 後半
- ESLint / Prettier / Vitest / Playwright

## セットアップ

```bash
npm install
cp .env.example .env.local   # 必要に応じて値を設定
npm run dev                  # http://localhost:3000
```

## スクリプト

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバ起動 |
| `npm run build` | 本番ビルド |
| `npm run start` | 本番サーバ起動 |
| `npm run lint` | ESLint |
| `npm run typecheck` | 型チェック |
| `npm run format` | Prettier 整形 |
| `npm run test` | Vitest |
| `npm run e2e` | Playwright |

## ディレクトリ

```
src/
├─ app/          App Router（(auth) / (main) / scoreboard）
├─ components/   ui（プリミティブ）/ layout / common
├─ features/     機能単位ロジック（events / home ...）
├─ config/       定数・設定（navigation / roles / sports SportConfig）
├─ lib/          supabase client / format / utils
├─ types/        ドメイン型・DB生成型
├─ stores/       Zustand
└─ mocks/        デモ用ダミーデータ（北海道千歳市周辺想定）
```

## 実装状況

- **Phase 0（基盤）**: ✅ デザインシステム / 共通レイアウト（サイドバー・下部ナビ・ヘッダー・作成シート）/ 型・設定 / ダミーデータ / テスト環境設定
- **Phase 1（一部）**: ✅ ホーム / イベント検索（リスト・地図プレースホルダ・競技フィルタ）/ イベント詳細 / 参加確認フロー
- **認証（Phase 1）**: ✅ スプラッシュ / ログイン / 新規登録 / パスワード再設定 / オンボーディング（RHF+Zod）— **Supabase Auth に実接続済み**（メール確認フロー・プロフィール保存・エラー日本語化）
- **イベント作成（Phase 1）**: ✅ 5ステップフォーム（RHF+Zod・下書き自動保存・確認プレビュー）
- **マイページ（Phase 1）**: ✅ プロフィール / 統計 / バッジ / お気に入り / 設定メニュー / ログアウト
- **チーム（Phase 2）**: ✅ 一覧 / 詳細（タブ: ホーム/予定/メンバー/成績/試合記録/チャット）
- **チャット（Phase 1〜2）**: ✅ 会話一覧 / スレッド（`ChatPanel`・送信可、イベント/チーム/大会で再利用）
- **大会（Phase 5）**: ✅ 一覧 / 詳細（概要・順位表・日程/結果）
- **他競技得点板（Phase 4）**: ✅ SportConfig 駆動でバレー/サッカー等に対応（同一コンポーネント・条件分岐なし）
- **施設（Phase 6 UI）**: ✅ 一覧 / 詳細（コート/料金/設備/空き状況）※予約は今後
- **Phase 3（得点板コア）**: ✅ 試合一覧 / バスケ得点板（SportConfig駆動・Undo/Redo・タイマー・オフライン永続化）/ 表示専用モニタ（別タブ同期）
- **Supabase 実接続基盤**: ✅ 専用プロジェクト作成 + マイグレーション適用済み（42テーブル / RLS 100% / ポリシー78 / advisor警告0）。詳細は [`supabase/README.md`](./supabase/README.md)
- 画面のデータは現状ローカルモック。実クエリへの差し替えが次段階（[`CLAUDE.md`](./CLAUDE.md) §18 参照）。

> ⚠ Windows 環境では `next dev` と `next build` の同時実行で `.next` が競合しクラッシュします。ビルド前に開発サーバを停止してください。

## 注意

- 表示データはすべて**架空のデモデータ**です（実在の団体・個人とは無関係）。
- Supabase・決済・地図の実接続は今後のフェーズで行います。

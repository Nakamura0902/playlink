# Supabase セットアップ

PLAYLINK の DB スキーマ・RLS・関数のマイグレーションと、実接続手順。

## 接続先プロジェクト（適用済み）

| 項目 | 値 |
|---|---|
| プロジェクト名 | `playlink` |
| Project Ref | `wrwwppathkkojzyhfziy` |
| リージョン | `ap-northeast-1`（東京） |
| URL | `https://wrwwppathkkojzyhfziy.supabase.co` |
| 状態 | **適用済み**: 42テーブル / RLS 42（100%）/ ポリシー78 / sports 8行 |

## マイグレーション構成（`migrations/`）

| ファイル | 内容 |
|---|---|
| `20260720000001_init_schema.sql` | 全テーブル・列挙型・FK・制約・インデックス（CLAUDE.md §15） |
| `20260720000002_functions.sql` | `updated_at` トリガー / プロフィール自動生成 / RLS 補助関数 |
| `20260720000003_rls.sql` | 全テーブル RLS 有効化 + アクセスポリシー |
| `20260720000004_harden_security.sql` | 補助関数を `private` スキーマへ移設（RPC 露出の遮断） |
| `../seed.sql` | 参照マスタ（sports） |

> 上記4本 + seed は本プロジェクトへ適用済み。security advisor の警告は **0件**。

## 実接続手順（既存プロジェクトを使用）

> ⚠ 実プロジェクトへの適用は不可逆です。対象プロジェクトを確認のうえ実行してください。

### A. Supabase CLI で適用（推奨）
```bash
supabase link --project-ref <PROJECT_REF>
supabase db push          # migrations を適用
psql "$DATABASE_URL" -f supabase/seed.sql   # または supabase db reset（ローカル）
```

### B. MCP / SQL Editor で適用
各マイグレーションを順番に実行 → `seed.sql` を実行。

### 型の再生成（適用後）
```bash
npx supabase gen types typescript --project-id <PROJECT_REF> --schema public > src/types/database.ts
```
現状の `src/types/database.ts` は主要テーブルのみの手書き版。生成後に全テーブルへ差し替える。

### 環境変数
`.env.local` に設定（`.env.example` 参照）：
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...   # サーバ専用・クライアントに露出させない
```

## 設計メモ
- 全テーブル RLS 有効（既定 deny）。認可は DB 層で担保（§13）。
- 得点履歴（`match_events`）は追記型。更新・削除ポリシーを与えず監査整合を保つ。
- RLS 再帰回避のため、メンバー判定等は `security definer` 関数（`is_team_member` 等）に集約。
- 現状アプリはモックデータで動作。実接続時に `features/*/api` をこのクライアント経由へ差し替える。

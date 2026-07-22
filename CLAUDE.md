# CLAUDE.md — PLAYLINK 開発仕様・ルール基準書

> 本ファイルは PLAYLINK 開発における **唯一の仕様管理・開発ルールの基準文書** です。
> 機能追加・仕様変更を行った場合は、必ず本ファイルも更新してください。
> Claude Code は毎セッション開始時に本ファイルを読み込み、記載ルールを厳守してください。

最終更新: 2026-07-20 / フェーズ: Phase 0 完了 / Phase 1 一部（認証UI・チャット含む）/ Phase 2 チーム着手 / Phase 3 得点板コア / Phase 4 他競技着手 / Phase 5 大会着手 / Phase 6 施設UI着手

---

## 1. プロジェクト概要

- **サービス名（仮称）**: PLAYLINK
- **種別**: 社会人向けスポーツプラットフォーム（Webアプリ / PWA）
- **提供形態**: レスポンシブ Web アプリ（スマホ / タブレット / PC 共通機能）
- **開発方針**: モックアップではなく、本番運用を前提とした保守性・拡張性・セキュリティ・レスポンシブ対応を備えた実装。

## 2. サービスコンセプト

- 「今日、どこかで、一緒にスポーツをしよう。」
- 「仲間探しから、試合運営まで。」
- 社会人スポーツの **募集・参加・運営** を一つにつなぐプラットフォーム。
- 全プロセス（仲間探し → 参加 → チーム作成 → 試合運営 → 得点/時間管理 → ルール共有 → 成績 → 練習試合 → 大会開催）を一つに統合する。

## 3. 解決する課題

仲間探しの困難 / 既存チーム加入の心理的ハードル / 単発参加イベントの発見性 / SNS・掲示板で募集が流れる / レベル感が不明 / 初心者の参加判断 / 情報（日時・場所・費用・持ち物・ルール）の分散 / 出欠管理の手間 / 施設情報の探索 / ドタキャン対応 / 得点板・タイマーの別途用意 / ローカルルールの散在 / 練習試合の相手探し / 運営・記録ツールの分散。→ これらを一システムで解決する。

## 4. 対象ユーザー

1. 単発参加者 / 2. 継続参加者 / 3. イベント主催者 / 4. チーム代表者 / 5. 大会運営者 / 6. 施設運営者（将来）。
各ユーザーのロールに応じて権限・導線・表示を最適化する（詳細は §11 権限設計）。

## 5. 技術スタック

### フロントエンド
- Next.js（App Router） / React / TypeScript
- Tailwind CSS / shadcn/ui / Lucide React
- React Hook Form + Zod（フォーム & バリデーション）
- TanStack Query（サーバ状態） / Zustand（クライアント状態・得点板ローカル状態）

### バックエンド・データベース
- Supabase（PostgreSQL / Auth / Realtime / Storage / Row Level Security）

### その他
- PWA 対応 / Supabase Realtime によるリアルタイム同期 / オフライン保存 & 再同期
- ESLint / Prettier / Vitest + React Testing Library / Playwright（E2E）

### 採用バージョン・前提（仮定を含む。変更時は要更新）
- Next.js 15 系 / React 19 系 / Node.js 20 以上
- パッケージマネージャ: **npm**（当初pnpmを想定したが、本環境で corepack が Program Files への書込権限不足のため npm に決定）
- 決済: **Stripe**（Phase 6。仕様のpaymentsテーブルの実体として仮定）
- 地図: 初期はダミー静的地図。将来 MapLibre GL + OpenStreetMap 系タイル（実装時に確定）
- 日付ライブラリ: date-fns

## 6. ディレクトリ構成

```
playlink/
├─ CLAUDE.md                # 本ファイル（唯一の基準文書）
├─ README.md
├─ src/
│  ├─ app/                  # App Router（ルーティング）
│  │  ├─ (auth)/            # 認証・オンボーディング
│  │  ├─ (main)/            # 認証後メイン（共通レイアウト）
│  │  │  ├─ home/
│  │  │  ├─ events/         # 一覧・地図・詳細・作成
│  │  │  ├─ teams/
│  │  │  ├─ matches/        # 試合・得点板
│  │  │  ├─ tournaments/
│  │  │  ├─ facilities/
│  │  │  ├─ rules/
│  │  │  ├─ messages/
│  │  │  └─ mypage/
│  │  ├─ scoreboard/[id]/display/  # 表示専用得点板（会場モニタ用）
│  │  └─ api/               # Route Handlers（必要時）
│  ├─ components/
│  │  ├─ ui/                # shadcn/ui 生成物
│  │  ├─ layout/            # AppHeader, Sidebar, BottomNavigation 等
│  │  ├─ common/            # EventCard, StatusBadge, EmptyState 等再利用UI
│  │  └─ scoreboard/        # Scoreboard, ScoreControls, TimerControls 等
│  ├─ features/             # 機能単位のロジック（events/teams/matches...）
│  │  └─ <feature>/{api,hooks,components,schema.ts}
│  ├─ lib/                  # supabase client, utils, cn 等
│  ├─ config/               # 定数・設定（sports, roles, navigation, theme）
│  │  └─ sports/            # 競技別 SportConfig（§21）
│  ├─ types/                # 共有型 / DB生成型
│  ├─ hooks/                # 汎用フック
│  ├─ stores/               # Zustand ストア
│  └─ mocks/                # ダミーデータ（北海道千歳市周辺想定）
├─ supabase/
│  ├─ migrations/           # SQL マイグレーション
│  └─ seed.sql
├─ e2e/                     # Playwright
├─ public/                  # PWA アイコン・manifest 等
└─ 設定ファイル（tsconfig, tailwind, eslint, prettier, vitest 等）
```

## 7. コーディング規約

- TypeScript の `any` を原則禁止（やむを得ない場合は `unknown` + 型ガード、理由をコメント）。
- Server Component / Client Component を適切に分離（デフォルトは Server、状態・イベントが必要な箇所のみ `"use client"`）。
- UIロジックとビジネスロジックを分離。データ取得を UI に直書きしない（`features/*/api` に集約）。
- 巨大コンポーネントを作らない。1コンポーネント1責務。
- 文字列・競技設定・権限・ナビゲーションは `config/` に定数化。ハードコード禁止。
- 命名: コンポーネント`PascalCase` / フック`useX` / 定数`SCREAMING_SNAKE_CASE` / ファイルはコンポーネントは`PascalCase.tsx`、それ以外`kebab-case`。
- import は絶対パス（`@/`）を基本とする。
- APIエラーを握りつぶさない。必ずハンドリングして状態に反映（§10）。

## 8. UI・デザイン規約

### カラートークン（CSS変数 → Tailwind theme に反映。ダークモード拡張可能な設計）

> **2026-07-22 改訂**: 「よりシックな雰囲気に」との要望により**全体の彩度を落とした配色へ変更**。
> 骨格（ネイビー基調＋単一アクセント）は維持し、鮮やかなオレンジ→くすませたテラコッタ、
> 青みの白→ウォームなオフホワイトへ。**実体は `src/app/globals.css` の CSS変数が唯一の正**（下表は参考値）。

| 用途 | 値（改訂後） | 旧値 |
|---|---|---|
| Primary Navy | `#12263F` | `#072A5A` |
| Deep Navy | `#0E1A2A` | `#031B3D` |
| Accent（テラコッタ） | `#C2693D` | `#FF6B00` |
| Background | `#F6F5F3` | `#F6F8FB` |
| Surface | `#FFFFFF` | `#FFFFFF` |
| Border | `#E4E2DD` | `#DDE3EA` |
| Text Primary | `#17212C` | `#0B1F3A` |
| Text Secondary | `#726B65` | `#64748B` |
| Success | `#4C765D` / Warning `#AA7F40` / Error `#AA4740` / Info `#4E6E97` | `#16A34A` / `#F59E0B` / `#DC2626` / `#2563EB` |

### シック基調のための追加ルール（改訂で導入）
- **角丸**: `--radius: 0.625rem`（やや締めて端正に）。
- **影**: Tailwind の `boxShadow` を上書きし全体的に弱める（`tailwind.config.ts`）。構造は影ではなく**境界線と余白**で出す。
- **競技カラー**（`config/sports`）も彩度を落とした系統に統一。カバーは不透明度 `0.08 → 0.2` の淡いウォッシュに留める。
- 色数を主張させない。強調は**アクセント1色＋余白**で行う。

### ルール
- 白背景基本 / ネイビーで信頼感 / **オレンジは主要CTA・強調要素のみ**。
- 角丸カード / 過剰なグラデーション・装飾を避ける / テキスト可読性最優先。
- 重要情報を色だけで表現しない。WCAG を意識したコントラスト。
- タイポ: 日本語は視認性の高いゴシック体、見出しは太字、得点・タイマー・数値は等幅系で大きく表示。最小12px、本文14〜16px基準。
- デザイン基準は同梱モックアップ（`ui-pc.png` / `ui-tablet.png` / `ui-mobile.png` / `lp-*.png`）に準拠する。

## 9. レスポンシブ設計方針

- ブレークポイント: Mobile `0–767` / Tablet `768–1199` / Desktop `1200+`。
- UAだけで判定せず、画面幅・入力方式・縦横比を考慮。
- 単純縮小ではなく、幅ごとにレイアウトを再構成する（アダプティブ）。
- Mobile: 1カラム / 下部ナビ（中央「作成」丸ボタン→ボトムシート） / 主要アクションを下部固定 / フォームはステップ形式 / タップ領域44px以上。
- Tablet: 2〜3カラム / サイドバー or 折りたたみ / 得点板は情報同時表示。
- Desktop: 常時サイドバー / 一覧+詳細同時 / D&D / ショートカット / CSV・PDF出力。
- **機能とデータは全端末共通、見せ方と操作方法のみ端末最適化。**

## 10. データベース設計方針

- 対象テーブルは §「データモデル」参照（profiles〜audit_logs）。
- すべての外部キー・削除時挙動（ON DELETE）・ユニーク制約・インデックスを明示。
- **全テーブル RLS 有効** を前提に設計。認可はDB層で担保し、クライアントを信頼しない。
- 得点・履歴などリアルタイム対象は `updated_at` / 楽観ロック or 追記型（match_events）で競合を扱う。
- 監査対象操作は `audit_logs` に（操作者・日時・内容・変更前後・端末・試合ID）。
- 型は `supabase gen types` で生成し `src/types/database.ts` に配置。

## 11. 認証・権限設計

- 認証: Supabase Auth（メール/パスワード + メール認証。OAuthは将来）。
- 認可: **ユーザー単位 + リソース単位（イベント/チーム/大会単位）** のロール。端末で権限を分けない。
- ロール例: System Admin / Facility Admin / Tournament Admin / Event Organizer / Team Owner / Team Manager / Scorekeeper / Referee / Player / Participant / Spectator。
- 固定ロールに加え、将来 **権限セット（permission set）** を追加できる設計にする（ロール↔権限の中間テーブルを想定）。
- 秘密情報（service role key 等）はクライアントに露出しない。公開キーのみ `NEXT_PUBLIC_*`。

## 12. エラーハンドリング方針

- すべての非同期処理で loading / empty / error の3状態を必ず用意（`LoadingSkeleton` / `EmptyState` / `ErrorState`）。
- ユーザーには「次に何をすべきか」を提示。エラーは握りつぶさず、ユーザー向けメッセージ + ログを分離。
- フォームは Zod で検証しリアルタイム表示。楽観的更新は失敗時にロールバック。
- 得点板は通信断でもローカルで継続動作し、復旧後に差分同期。競合はユーザーに可視化して解決。

## 13. セキュリティ方針

- RLS 前提。クライアント入力は常に Zod 検証、サーバ側でも再検証。
- 秘密情報・ハードコード禁止。環境変数は `.env.local`、公開は `NEXT_PUBLIC_` のみ。
- 第三者サイトのルール文章・著作物を無断転載しない（§ルール参照）。
- 重要操作は監査ログ保存。通報・ブロック機能を用意。
- 通知・現在地の利用を強制しない（許可はオプトイン）。

## 14. テスト方針

- 単体: Vitest + React Testing Library（純ロジック=競技設定/得点計算、UIコンポーネント）。
- E2E: Playwright（主要導線: 登録→ホーム→検索→詳細→参加確認、得点板操作）。
- 各フェーズ完了条件: 型エラー0 / ESパスエラー0 / build成功 / 主要ページ表示 / 3端末で崩れない / 主要導線操作可 / loading・empty・error あり / 重大なアクセシビリティ問題なし。

## 15. Git 運用方針

- 現状 git 未初期化 → Phase 0 で `git init`。
- ブランチ: `main`（安定） / `feat/*` / `fix/*` / `chore/*`。作業は feature ブランチ、直接 main へ push しない。
- コミット: Conventional Commits（`feat:` `fix:` `docs:` `refactor:` `test:` `chore:`）。小さく頻繁に。
- 機密情報をコミットしない（`.gitignore` に `.env*`）。

## 16. 開発フェーズ

- **Phase 0 基盤**: CLAUDE.md / プロジェクト初期化 / デザインシステム / 共通レイアウト / Supabase設定 / 認証基盤 / 型・環境変数 / Lint・Format・テスト環境。
- **Phase 1 イベント募集・参加**: 認証・オンボーディング・ホーム・イベント一覧/地図/詳細/作成・参加申請・キャンセル・お気に入り・イベントチャット・ルール表示。
- **Phase 2 チーム**: 作成・詳細・メンバー管理・招待・予定・チャット・戦績。
- **Phase 3 試合・得点板**: 試合作成・バスケ得点板・タイマー・操作履歴・表示専用モード・リアルタイム同期・オフライン対応・結果保存。
- **Phase 4 競技追加**: バレー / サッカー / フットサル / バドミントン / テニス / 卓球 / 野球簡易版。
- **Phase 5 大会**: 作成・チーム登録・組み合わせ・順位・トーナメント・リーグ・進行。
- **Phase 6 施設・決済**: 施設情報/検索/空き時間/予約連携・決済・売上・キャンセル料。

## 17. 実装済み機能

- **Phase 0 基盤**: プロジェクト初期化（Next.js 15 / TS / Tailwind / ESLint / Prettier）、デザイントークン（`globals.css` + `tailwind.config.ts`）、共通レイアウト（`DesktopSidebar` / `MobileBottomNavigation` / `AppHeader` / `CreateSheet` / `AppShell`）、UIプリミティブ（button / card / badge / avatar / input / sheet / tabs / skeleton）、共通コンポーネント（`EventCard` / `SportBadge` / `StatusBadge` / `ParticipationBar` / `SearchBar` / `states`（Empty/Error/Skeleton）等）、設定（`navigation` / `roles` / `sports` SportConfig）、ドメイン型、ダミーデータ（千歳市周辺）。
- **Phase 1（一部）**: ホーム（`/home`）、イベント検索（`/events`：リスト/地図プレースホルダ切替・競技フィルタ・キーワード検索）、イベント詳細（`/events/[id]`）、参加確認フロー（`JoinActionBar` + 確認シート、状態別CTA切替）、**イベント作成ステップフォーム（`/events/create`：5ステップ・RHF+Zod・下書き自動保存(localStorage)・確認プレビュー、`features/events/EventCreateForm`）**、**マイページ（`/mypage`：プロフィール/統計/バッジ/お気に入り/設定メニュー/ログアウト）**。
- **認証・オンボーディングUI（Phase 1）**: スプラッシュ（`/welcome`）、ログイン（`/login`）、新規登録（`/register`）、パスワード再設定（`/reset-password`）、初期設定ステッパー（`/onboarding`：プロフィール→エリア→競技→レベル）、規約/プライバシー（`/legal/[doc]`）。
  - フォームは **React Hook Form + Zod**（`features/auth/schema.ts`）でリアルタイム検証。
  - **Supabase Auth に実接続済み**（`features/auth/api.ts`：signIn / signUp / signOut / saveOnboarding）。
    - 登録はメール確認フロー対応（確認メール送信後の案内画面）。受け口は `app/auth/callback/route.ts`。
    - オンボーディング完了時に `profiles`（display_name/home_area）と `user_sports` を実保存。
    - Supabase のエラーは日本語のユーザー向け文言へマッピングして表示（握りつぶさない / §12）。実測で `Invalid login credentials` →「メールアドレスまたはパスワードが正しくありません」を確認。
    - サーバ側は `features/auth/session.ts` の `getSessionUser()` で現在ユーザー＋プロフィールを取得（RLSにより自分の行のみ）。マイページはログイン時に実プロフィール、未ログイン時はゲスト表示に分岐。
- **チーム（Phase 2 着手）**: チーム一覧（`/teams`：所属/フォロー）、チーム詳細（`/teams/[id]`：ホーム/予定/メンバー/成績/試合記録/チャット タブ、`features/teams/TeamTabs`）。招待/設定/作成は今後。
- **チャット（Phase 1〜2）**: 会話一覧（`/messages`）、スレッド（`/messages/[id]`：`ChatPanel` で送信可・自分/相手バブル）。イベント/チーム/大会で再利用可能な `components/common/ChatPanel`。本番は Supabase Realtime に接続。
- **大会（Phase 5 着手）**: 大会一覧（`/tournaments`：形式/エントリー状況バッジ）、大会詳細（`/tournaments/[id]`：概要/順位表/日程・結果 タブ、`features/tournaments/TournamentTabs`）。組み合わせ作成・チーム登録は今後。
- **Phase 3（得点板コア）**: 試合一覧（`/matches`）、バスケ得点板（`/matches/[id]`）、表示専用モニタ（`/scoreboard/[id]/display`）。
  - 得点板は **SportConfig 駆動**（`features/scoreboard/`：純粋 reducer + 履歴）。加点単位・ピリオド・タイムアウト・ファウルを競技設定から生成し、条件分岐で書き分けない。
  - **Undo/Redo**（時計操作は履歴を汚さない）・タイマー（開始/停止/リセット、走行中1秒カウントダウン）・ポゼッション・試合終了確認。
  - **ローカル永続化**（localStorage）で通信断でも継続＝オフライン対応の起点。`storage` イベントで表示専用モニタ（別タブ）へ同期＝リアルタイム同期のデモ（本番は Supabase Realtime に置換）。
  - reducer 単体テスト（Vitest 12ケース）通過。
- **Phase 4（他競技得点板・着手）**: 同一 `Scoreboard` が SportConfig のみで競技別に描画。バレー（時計なし・セット表示・加点1・サーブ・ファウルなし）、サッカー（前後半45分・加点1）等を追加。条件分岐で書き分けていないことを実機確認（`/matches/m_live_volley`, `/matches/m_sched_soccer`）。
- **施設（Phase 6 UI・着手）**: 施設一覧（`/facilities`）、施設詳細（`/facilities/[id]`：コート数/料金/対応競技/設備/本日の空き状況）。予約は Phase 6 で対応。
- **Supabase 実接続基盤（適用済み）**: 専用プロジェクト `playlink`（ref `wrwwppathkkojzyhfziy` / ap-northeast-1）を作成し、マイグレーション4本 + seed を適用。
  - **42テーブル / RLS 100%（42/42）/ ポリシー78 / sports 8行**。security advisor 警告 **0件**。
  - RLS 補助関数は **`private` スキーマ**に配置（`public` だと PostgREST の `/rest/v1/rpc/` から直接呼べてしまうため。EXECUTE 剥奪ではポリシー評価が壊れるのでスキーマ分離が正解）。
  - 実効性を匿名キーで検証済み: 公開read可 / anon INSERT は **42501 で拒否** / 補助関数RPCは **PGRST202 で遮断**。
  - 型は自動生成（`src/types/database.ts`、全42テーブル）。クライアントは `lib/supabase/{client,server}.ts` + `middleware.ts`。
  - 接続情報は `.env.local`（git管理外）。service role key は未設定・クライアントに出さない。
- 全端末対応（下部ナビ⇄サイドバーの切替、レスポンシブグリッド）。type/lint/test/build 通過。

> ⚠ 開発メモ（本環境の既知の不安定さ・コード起因ではない）:
> - **`next dev` と `next build` を同時実行すると `.next` 競合で build worker がクラッシュ**（0xC0000006 / EINVAL）。build/verify 前にプレビュー停止。
> - **dev サーバのファイル監視が過剰に反応し `[Fast Refresh]` が連続発火** → クライアントの useState がリセットされる（例: オンボーディングの step が 0 に戻る）。**in-memory 状態の対話検証が不安定**。確実に検証したい場合は `next build && next start` の本番モード（HMRなし）で確認する。localStorage 永続の状態（得点板）は影響を受けない。
> - スクリーンショットは動作中のタイマー等で固まりやすい → `get_page_text` / `javascript_tool` で検証。
> - ブラウザ自動化での検証Tip: RHF入力は `form_input` では onChange 未発火 → ネイティブ setter + `input` イベントで設定。Radix Tabs/Dialog はバレ `.click()` で反応しないことがある → `pointerdown/mousedown/pointerup/mouseup/click` の一連を dispatch（実ユーザのクリックは問題なし）。状態変化の確認は別コールで（React flush 待ち）。

## 18. 未実装機能

- 認証・オンボーディング（(auth) 群）、ホームの残要素の実データ化。
- チーム管理（招待/役職/会費）、試合作成フロー・試合結果保存・他競技得点板（Phase 3 残 / Phase 4）、大会運営（組み合わせ作成/チーム登録/進行）、施設・決済（Phase 6）。
- チャット・大会・チーム詳細のデータは現状ローカルモック（送信もローカル状態）。実データ化は Supabase 接続時。
- **UIの実データ化**（現状は全画面ローカルモック。Supabase の DB は適用済みなので、`features/*/api` を `lib/supabase` 経由の実クエリへ差し替える段階）。
- 認証の実接続（Supabase Auth。UIは実装済み・現状はデモ遷移）。
- 地図（MapLibre）、PWA/オフライン、E2E（Playwright のケース作成）。
- 現状の各未実装ルートは `ComingSoon` プレースホルダで遷移可能。

## 19. 今後の課題 / 技術的リスク

- リアルタイム同時操作の競合解決（複数 Scorekeeper）。
- オフライン→オンライン差分同期の整合性。
- 競技ごとの得点板差分を条件分岐でなく SportConfig で吸収する設計の徹底（§21）。
- 地図・決済プロバイダの確定。
- RLS ポリシーの網羅と検証コスト。
- PWA/オフラインとサーバ状態（TanStack Query）の整合。

## 20. 前提・仮定の記録（質問せず合理的仮定で進めたもの）

- 既存コードは無し（グリーンフィールド）。デザインは同梱モックアップに準拠。
- パッケージマネージャ pnpm、決済 Stripe、地図は初期ダミー→将来 MapLibre。
- Obsidian MCP は本環境で未接続のため、知識連携は本 CLAUDE.md に集約する。
- ダミーデータは北海道千歳市周辺想定・デモと明示（実在団体と誤解させない）。

## 21. 競技別設定の拡張設計（SportConfig）

- 競技ごとに `src/config/sports/<sport>.ts` として `SportConfig` を定義。
- 得点板は競技を条件分岐で書き分けず、`SportConfig` を読んで描画・計算する。
```ts
interface SportConfig {
  id: string;
  name: string;
  periods: PeriodConfig;       // クォーター/セット/前後半 等
  scoring: ScoringConfig;      // 加点単位・特殊得点
  fouls?: FoulConfig;
  timeouts?: TimeoutConfig;
  substitutions?: SubstitutionConfig;
  serve?: ServeConfig;         // サーブ権競技
  standings?: StandingsConfig; // 順位計算方式
}
```
- 新競技追加時は得点板本体を書き換えず、設定ファイル追加＋必要なら小さなアダプタで対応。

## 22. Claude Code が今後の作業で必ず守るルール

1. `any` 禁止 / Server・Client 分離 / UI・ビジネスロジック分離。
2. データ取得を UI に直書きしない。Zod で入力検証。APIエラーを握りつぶさない。
3. loading / empty / error を必ず用意。
4. 文字列・競技設定・権限・ナビは定数/設定ファイル化。ハードコード回避。
5. RLS 前提で設計。秘密情報をクライアントに出さない。
6. 重要操作は3タップ以内 / 取り消し可能 / 削除・試合終了は確認画面 / 自動保存。
7. 得点板は SportConfig ベース。競技差分を条件分岐で膨らませない。
8. 重要操作は監査ログ保存。
9. UI はスマホ・タブレット・PC すべてで確認し、実際に操作可能にする。
10. UI 新規実装前に `/ui-mockup` を実行しモックアップ確認（軽微修正は除く。同梱モックアップがある画面はそれを基準にできる）。
11. 機能追加・仕様変更時は本 CLAUDE.md と README を更新する。

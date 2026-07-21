import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "ようこそ" };

/** スプラッシュ（CLAUDE.md §9.1）。ブランド訴求 + 登録/ログイン/ゲスト導線 */
export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center text-center text-primary-foreground">
      <div className="flex items-center gap-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground text-2xl font-black text-primary">
          P
        </span>
        <span className="text-3xl font-black tracking-tight">PLAYLINK</span>
      </div>

      <h1 className="mt-8 text-2xl font-black leading-snug">
        今日、どこかで、
        <br />
        一緒にスポーツをしよう。
      </h1>
      <p className="mt-3 text-sm text-primary-foreground/70">
        イベント検索・参加、チーム作成、スコア管理まで
        <br />
        すべてがここに。
      </p>

      <div className="mt-10 w-full space-y-3">
        <Button asChild variant="cta" size="lg" className="w-full">
          <Link href="/register">新規登録</Link>
        </Button>
        <Button
          asChild
          size="lg"
          className="w-full border border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
        >
          <Link href="/login">ログイン</Link>
        </Button>
        <Button asChild variant="link" className="w-full text-primary-foreground/80">
          <Link href="/home">ゲストではじめる</Link>
        </Button>
      </div>
    </div>
  );
}

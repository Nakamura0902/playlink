import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

/** ホームのヒーローバナー（コンセプト訴求 + イベント検索導線 / CLAUDE.md §9.2） */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground">
      <div
        className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-12 right-16 h-32 w-32 rounded-full bg-accent/20 blur-2xl"
        aria-hidden
      />
      <div className="relative">
        <h2 className="text-xl font-black leading-snug sm:text-2xl">今日、スポーツしよう！</h2>
        <p className="mt-1 text-sm text-primary-foreground/80">
          近くで参加できるイベントがあります
        </p>
        <Button asChild variant="cta" className="mt-4">
          <Link href="/events">
            <Search className="h-4 w-4" />
            イベントを探す
          </Link>
        </Button>
      </div>
    </section>
  );
}

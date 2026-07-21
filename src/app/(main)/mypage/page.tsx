import Link from "next/link";
import {
  Star,
  ShieldCheck,
  ChevronRight,
  Settings,
  Bell,
  HelpCircle,
  FileText,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TeamRow } from "@/components/common/TeamRow";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogoutButton } from "@/features/auth/LogoutButton";
import { getSessionUser } from "@/features/auth/session";
import { CURRENT_USER, FOLLOWING_TEAMS } from "@/mocks/data";

export const metadata = { title: "マイページ" };

const STATS: { label: string; value: string }[] = [
  { label: "参加イベント", value: "28" },
  { label: "主催イベント", value: "3" },
  { label: "勝率", value: "62%" },
];

const BADGES = ["🏀", "🔥", "🎯", "⭐", "🏆", "💯"];

const MENU: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "アカウント設定", href: "/settings", icon: Settings },
  { label: "お知らせ", href: "/notifications", icon: Bell },
  { label: "ヘルプ・お問い合わせ", href: "/help", icon: HelpCircle },
  { label: "利用規約", href: "/legal/terms", icon: FileText },
];

export default async function MyPage() {
  // ログイン中なら実プロフィール、未ログイン（ゲスト閲覧）はデモ表示
  const session = await getSessionUser();
  const name = session?.profile?.display_name || session?.email || CURRENT_USER.name;
  const area = session?.profile?.home_area ?? "千歳市";
  const rating = session?.profile?.rating ?? CURRENT_USER.rating;
  const verified = session?.profile?.verified ?? CURRENT_USER.verified;

  return (
    <>
      <AppHeader title="マイページ" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-4">
        {!session && (
          <p className="rounded-lg bg-info/10 px-3 py-2 text-xs text-info">
            ゲスト閲覧中です。ログインすると実際のプロフィールが表示されます。
          </p>
        )}

        {/* プロフィール */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl">{name.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-lg font-black">
                <span className="truncate">{name}</span>
                {verified && <ShieldCheck className="h-5 w-5 shrink-0 text-info" aria-label="本人確認済み" />}
              </p>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-4 w-4 fill-warning text-warning" />
                {Number(rating).toFixed(1)}・{area}
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Pencil className="h-4 w-4" />
              編集
            </Button>
          </div>

          {/* 統計 */}
          <div className="mt-4 grid grid-cols-3 divide-x divide-border rounded-xl bg-secondary/50">
            {STATS.map((s) => (
              <div key={s.label} className="px-2 py-3 text-center">
                <p className="text-xl font-black tabular-nums">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 獲得バッジ */}
        <section className="space-y-3">
          <SectionHeader title="獲得バッジ" />
          <div className="flex flex-wrap gap-2">
            {BADGES.map((b, i) => (
              <span
                key={i}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-2xl"
                aria-hidden
              >
                {b}
              </span>
            ))}
          </div>
        </section>

        {/* お気に入りチーム */}
        <section className="space-y-3">
          <SectionHeader title="お気に入りのチーム" moreHref="/teams" />
          <div className="space-y-2">
            {FOLLOWING_TEAMS.map((team) => (
              <TeamRow key={team.id} team={team} />
            ))}
          </div>
        </section>

        {/* メニュー */}
        <section className="space-y-3">
          <SectionHeader title="設定・サポート" />
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-secondary/50">
                  <m.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="flex-1 font-semibold">{m.label}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ログアウト / ログイン */}
        {session ? (
          <LogoutButton />
        ) : (
          <Button asChild variant="cta" className="w-full">
            <Link href="/login">ログイン</Link>
          </Button>
        )}
      </div>
    </>
  );
}

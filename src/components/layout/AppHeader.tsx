"use client";

import Link from "next/link";
import { Bell, MapPin, PanelLeft } from "lucide-react";
import { useUiStore } from "@/stores/ui";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CURRENT_USER } from "@/mocks/data";
import { cn } from "@/lib/utils";

/** アプリ共通ヘッダー（モバイル/デスクトップで表示を最適化 / CLAUDE.md §9） */
export function AppHeader({ title, area = "千歳市周辺" }: { title?: string; area?: string }) {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur">
      {/* デスクトップ: サイドバー折りたたみトグル */}
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label="サイドバーの折りたたみ"
        className="hidden h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary md:flex"
      >
        <PanelLeft className="h-5 w-5" />
      </button>

      {/* モバイル: ブランド */}
      <div className="md:hidden">
        <BrandLogo />
      </div>

      {/* デスクトップ: ページタイトル */}
      {title && <h1 className="hidden text-lg font-bold md:block">{title}</h1>}

      {/* エリア表示（モバイルでブランド横に、デスクトップでは省略可） */}
      <button
        type="button"
        className={cn(
          "ml-auto hidden items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground md:flex",
        )}
      >
        <MapPin className="h-4 w-4 text-accent" />
        {area}
      </button>

      <div className="ml-auto flex items-center gap-1 md:ml-2">
        <Link
          href="/notifications"
          aria-label="お知らせ"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent" />
        </Link>
        <Link href="/mypage" aria-label="マイページ" className="ml-1">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{CURRENT_USER.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SIDEBAR_MAIN, SIDEBAR_FOOTER, type NavItem } from "@/config/navigation";
import { useUiStore } from "@/stores/ui";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/common/BrandLogo";

/**
 * タブレット・PC 共通サイドバー（折りたたみ可能 / CLAUDE.md §8.2）。
 * md 以上で表示。折りたたみ時はアイコンのみ。
 */
export function DesktopSidebar() {
  const pathname = usePathname();
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const renderItem = (item: NavItem) => {
    const active = isActive(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        title={collapsed ? item.label : undefined}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
          active
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
          collapsed && "justify-center px-0",
        )}
      >
        <item.icon className="h-5 w-5 shrink-0" />
        {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
        {!collapsed && item.badge ? (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
            {item.badge}
          </span>
        ) : null}
      </Link>
    );
  };

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-card md:flex",
        collapsed ? "w-[72px]" : "w-60",
      )}
    >
      <div className={cn("flex h-16 items-center border-b border-border px-4", collapsed && "justify-center px-0")}>
        {collapsed ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-lg font-black text-primary-foreground">
            P
          </span>
        ) : (
          <BrandLogo />
        )}
      </div>

      <nav aria-label="メインナビゲーション" className="flex-1 space-y-1 overflow-y-auto p-2">
        {SIDEBAR_MAIN.map(renderItem)}
      </nav>

      <div className="space-y-1 border-t border-border p-2">{SIDEBAR_FOOTER.map(renderItem)}</div>
    </aside>
  );
}

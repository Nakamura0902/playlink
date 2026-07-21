"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { MOBILE_NAV_LEFT, MOBILE_NAV_RIGHT, type NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { CreateSheet } from "./CreateSheet";

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors",
        active ? "text-primary" : "text-muted-foreground",
      )}
    >
      <item.icon className={cn("h-5 w-5", active && "text-primary")} />
      {item.label}
    </Link>
  );
}

/** モバイル下部ナビ（中央「作成」は丸型強調ボタン / CLAUDE.md §8.1） */
export function MobileBottomNavigation() {
  const pathname = usePathname();
  const [createOpen, setCreateOpen] = React.useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav
        aria-label="メインナビゲーション"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur md:hidden"
      >
        <div className="mx-auto flex max-w-xl items-center px-2 pb-safe">
          {MOBILE_NAV_LEFT.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} />
          ))}

          <div className="flex flex-1 justify-center">
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              aria-label="作成"
              className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg ring-4 ring-background transition-transform active:scale-95"
            >
              <Plus className="h-7 w-7" />
            </button>
          </div>

          {MOBILE_NAV_RIGHT.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} />
          ))}
        </div>
      </nav>
      <CreateSheet open={createOpen} onOpenChange={setCreateOpen} />
    </>
  );
}

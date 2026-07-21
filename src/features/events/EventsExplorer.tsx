"use client";

import * as React from "react";
import { Map as MapIcon, List, SlidersHorizontal } from "lucide-react";
import { SPORT_LIST } from "@/config/sports";
import { EventCard } from "@/components/common/EventCard";
import { EmptyState } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SportEvent, SportId } from "@/types/domain";

type View = "list" | "map";

/** イベント検索エクスプローラ（リスト/地図切替 + 競技フィルタ / CLAUDE.md §9.3） */
export function EventsExplorer({
  events,
  initialQuery = "",
}: {
  events: SportEvent[];
  initialQuery?: string;
}) {
  const [view, setView] = React.useState<View>("list");
  const [sport, setSport] = React.useState<SportId | "all">("all");
  const [beginnerOnly, setBeginnerOnly] = React.useState(false);

  const filtered = React.useMemo(() => {
    return events.filter((e) => {
      if (sport !== "all" && e.sportId !== sport) return false;
      if (beginnerOnly && !e.beginnerFriendly) return false;
      if (initialQuery) {
        const q = initialQuery.toLowerCase();
        const hay = `${e.title} ${e.facility.name} ${e.facility.area}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, sport, beginnerOnly, initialQuery]);

  return (
    <div className="space-y-4">
      {/* フィルタ行 */}
      <div className="flex items-center gap-2">
        <div className="flex overflow-hidden rounded-full border border-border">
          <button
            type="button"
            onClick={() => setView("list")}
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 text-xs font-semibold",
              view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
            )}
          >
            <List className="h-4 w-4" />
            リスト
          </button>
          <button
            type="button"
            onClick={() => setView("map")}
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 text-xs font-semibold",
              view === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
            )}
          >
            <MapIcon className="h-4 w-4" />
            地図
          </button>
        </div>
        <Button
          type="button"
          variant={beginnerOnly ? "primary" : "outline"}
          size="sm"
          className="rounded-full"
          onClick={() => setBeginnerOnly((v) => !v)}
        >
          初心者歓迎
        </Button>
        <Button type="button" variant="outline" size="sm" className="ml-auto rounded-full">
          <SlidersHorizontal className="h-4 w-4" />
          絞り込み
        </Button>
      </div>

      {/* 競技チップ */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <FilterChip active={sport === "all"} onClick={() => setSport("all")}>
          すべて
        </FilterChip>
        {SPORT_LIST.map((s) => (
          <FilterChip key={s.id} active={sport === s.id} onClick={() => setSport(s.id)}>
            {s.emoji} {s.name}
          </FilterChip>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length}件見つかりました</p>

      {view === "map" ? (
        <MapPlaceholder count={filtered.length} />
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="条件に合うイベントがありません"
          description="フィルタを変更して、もう一度お試しください。"
          action={{ label: "条件をリセット", onClick: () => { setSport("all"); setBeginnerOnly(false); } }}
        />
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:bg-secondary",
      )}
    >
      {children}
    </button>
  );
}

/** 地図表示のプレースホルダ（Phase 後半で MapLibre 実装） */
function MapPlaceholder({ count }: { count: number }) {
  return (
    <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />
      <div className="relative text-center">
        <MapIcon className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-2 text-sm font-semibold">地図表示（{count}件）</p>
        <p className="text-xs text-muted-foreground">地図連携は今後のフェーズで実装します</p>
      </div>
    </div>
  );
}

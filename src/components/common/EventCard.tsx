import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { getSport } from "@/config/sports";
import { formatDistance, formatEventDate, formatFee } from "@/lib/format";
import type { SportEvent } from "@/types/domain";
import { cn } from "@/lib/utils";
import { SportCover } from "./SportCover";
import { LevelBadge, JoinPolicyBadge } from "./StatusBadge";
import { ParticipationBar } from "./ParticipationBar";
import { FavoriteButton } from "./FavoriteButton";

/**
 * イベントカード（再利用コンポーネント / CLAUDE.md §16）
 * variant="grid": 縦型カード（一覧・グリッド） / variant="row": 横型（ホーム内リスト）
 */
export function EventCard({
  event,
  variant = "grid",
}: {
  event: SportEvent;
  variant?: "grid" | "row";
}) {
  const sport = getSport(event.sportId);

  if (variant === "row") {
    return (
      <Link
        href={`/events/${event.id}`}
        className="flex gap-3 rounded-xl border border-border bg-card p-2.5 transition-colors hover:bg-secondary/50"
      >
        <SportCover sportId={event.sportId} className="h-20 w-20 shrink-0 rounded-lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-bold">{event.title}</p>
            <span className="shrink-0 text-sm font-bold text-primary">{formatFee(event.feeYen)}</span>
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {formatEventDate(event.startsAt)}・{event.facility.name}
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            {event.beginnerFriendly && <LevelBadge level="beginner" />}
            <span className="text-xs text-muted-foreground">{formatDistance(event.distanceKm)}</span>
          </div>
          <ParticipationBar joined={event.joinedCount} capacity={event.capacity} className="mt-1.5" />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/events/${event.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md",
      )}
    >
      <div className="relative">
        <SportCover sportId={event.sportId} className="h-28 w-full" emojiClassName="text-4xl" />
        <div className="absolute left-2 top-2">
          <span className="rounded-full bg-card/90 px-2 py-0.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
            {sport.emoji} {sport.name}
          </span>
        </div>
        <FavoriteButton initial={event.favorite} className="absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug">{event.title}</h3>
          <span className="shrink-0 text-sm font-bold text-primary">{formatFee(event.feeYen)}</span>
        </div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            {formatEventDate(event.startsAt)}
          </p>
          <p className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{event.facility.name}</span>
            <span className="shrink-0">・{formatDistance(event.distanceKm)}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <LevelBadge level={event.level} />
          <JoinPolicyBadge policy={event.joinPolicy} />
        </div>
        <ParticipationBar
          joined={event.joinedCount}
          capacity={event.capacity}
          className="mt-auto pt-1"
        />
      </div>
    </Link>
  );
}

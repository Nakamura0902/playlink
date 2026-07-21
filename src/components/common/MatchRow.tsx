import Link from "next/link";
import { getSport } from "@/config/sports";
import { formatEventDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { MatchSummary } from "@/types/domain";

export function MatchRow({ match }: { match: MatchSummary }) {
  const sport = getSport(match.sportId);
  const homeWin = match.homeScore > match.awayScore;
  const awayWin = match.awayScore > match.homeScore;

  return (
    <Link
      href={`/matches/${match.id}`}
      className="block rounded-lg border border-border bg-card p-3 transition-colors hover:bg-secondary/50"
    >
      <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {sport.emoji} {sport.name}
        </span>
        <span>{formatEventDate(match.startsAt)}</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className={cn("flex-1 truncate text-sm font-semibold", homeWin && "text-primary")}>
          {match.homeName}
        </span>
        <span className="shrink-0 tabular-nums text-lg font-black">
          <span className={cn(homeWin && "text-accent")}>{match.homeScore}</span>
          <span className="mx-1.5 text-muted-foreground">-</span>
          <span className={cn(awayWin && "text-accent")}>{match.awayScore}</span>
        </span>
        <span className={cn("flex-1 truncate text-right text-sm font-semibold", awayWin && "text-primary")}>
          {match.awayName}
        </span>
      </div>
    </Link>
  );
}

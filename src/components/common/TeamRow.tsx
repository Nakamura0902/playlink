import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getSport } from "@/config/sports";
import type { TeamSummary } from "@/types/domain";

export function TeamRow({ team }: { team: TeamSummary }) {
  const sport = getSport(team.sportId);
  return (
    <Link
      href={`/teams/${team.id}`}
      className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-secondary/50"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
        style={{ background: `${sport.accentColor}22` }}
        aria-hidden
      >
        {sport.emoji}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{team.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {sport.name}・{team.memberCount}名
          {team.isFollowing ? "・フォロー中" : team.isMember ? "・メンバー" : ""}
        </p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}

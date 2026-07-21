import Link from "next/link";
import { ChevronRight, Radio } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { getSport } from "@/config/sports";
import { MATCHES } from "@/mocks/data";
import { formatEventDate } from "@/lib/format";

export const metadata = { title: "試合・スコア" };

const STATUS_LABEL = {
  live: "進行中",
  scheduled: "予定",
  finished: "終了",
} as const;

export default function MatchesPage() {
  return (
    <>
      <AppHeader title="試合・スコア" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-4">
        <SectionHeader title="試合一覧" />
        <div className="space-y-2">
          {MATCHES.map((m) => {
            const sport = getSport(m.sportId);
            return (
              <Link
                key={m.id}
                href={`/matches/${m.id}`}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:bg-secondary/50"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
                  style={{ background: `${sport.accentColor}22` }}
                  aria-hidden
                >
                  {sport.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">
                    {m.home.name} <span className="text-muted-foreground">vs</span> {m.away.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {formatEventDate(m.startsAt)}・{m.facilityName}
                  </p>
                </div>
                {m.status === "live" ? (
                  <Badge variant="accent" className="shrink-0">
                    <Radio className="h-3 w-3" />
                    {STATUS_LABEL[m.status]}
                  </Badge>
                ) : (
                  <Badge variant={m.status === "finished" ? "outline" : "info"} className="shrink-0">
                    {STATUS_LABEL[m.status]}
                  </Badge>
                )}
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

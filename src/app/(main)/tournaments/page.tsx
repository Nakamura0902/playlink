import Link from "next/link";
import { Plus, ChevronRight, Users, CalendarDays } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSport } from "@/config/sports";
import { TOURNAMENTS, FORMAT_LABEL, ENTRY_LABEL, type EntryStatus } from "@/mocks/tournaments";

export const metadata = { title: "大会" };

const ENTRY_VARIANT: Record<EntryStatus, "success" | "warning" | "info" | "outline"> = {
  open: "success",
  ongoing: "info",
  closed: "outline",
  finished: "outline",
};

export default function TournamentsPage() {
  return (
    <>
      <AppHeader title="大会" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-4">
        <div className="flex items-center justify-between">
          <SectionHeader title="大会一覧" />
          <Button asChild variant="cta" size="sm">
            <Link href="/tournaments/create">
              <Plus className="h-4 w-4" />
              大会を作成
            </Link>
          </Button>
        </div>

        <div className="space-y-2">
          {TOURNAMENTS.map((t) => {
            const sport = getSport(t.sportId);
            return (
              <Link
                key={t.id}
                href={`/tournaments/${t.id}`}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:bg-secondary/50"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                  style={{ background: `${sport.accentColor}22` }}
                  aria-hidden
                >
                  {sport.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{t.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {t.date}
                    </span>
                    <span>{FORMAT_LABEL[t.format]}</span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {t.teamCount}チーム
                    </span>
                  </div>
                </div>
                <Badge variant={ENTRY_VARIANT[t.entryStatus]} className="shrink-0">
                  {ENTRY_LABEL[t.entryStatus]}
                </Badge>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

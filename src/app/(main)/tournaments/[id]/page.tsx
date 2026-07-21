import { notFound } from "next/navigation";
import { Users, MessageSquare } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SportBadge } from "@/components/common/SportBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TournamentTabs } from "@/features/tournaments/TournamentTabs";
import { getSport } from "@/config/sports";
import { getTournament, ENTRY_LABEL } from "@/mocks/tournaments";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: getTournament(id)?.name ?? "大会詳細" };
}

export default async function TournamentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = getTournament(id);
  if (!t) notFound();

  const sport = getSport(t.sportId);
  const canEntry = t.entryStatus === "open";

  return (
    <>
      <AppHeader title="大会" />
      <div className="mx-auto max-w-3xl px-4 py-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-24 p-4" style={{ background: `linear-gradient(135deg, ${sport.accentColor}, ${sport.accentColor}88)` }}>
            <div className="flex items-start justify-between">
              <span className="text-4xl" aria-hidden>
                {sport.emoji}
              </span>
              <Badge variant="accent">{ENTRY_LABEL[t.entryStatus]}</Badge>
            </div>
          </div>
          <div className="p-4">
            <h1 className="text-lg font-black">{t.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <SportBadge sportId={t.sportId} />
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {t.teamCount}チーム・{t.date}
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="cta" size="sm" className="flex-1" disabled={!canEntry}>
                {canEntry ? "チームで参加する" : "受付は終了しました"}
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4" />
                大会チャット
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <TournamentTabs tournament={t} />
        </div>
      </div>
    </>
  );
}

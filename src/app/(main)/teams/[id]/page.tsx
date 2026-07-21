import { notFound } from "next/navigation";
import { UserPlus, Settings } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SportBadge } from "@/components/common/SportBadge";
import { Button } from "@/components/ui/button";
import { TeamTabs } from "@/features/teams/TeamTabs";
import { getSport } from "@/config/sports";
import { getTeamDetail } from "@/mocks/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = getTeamDetail(id);
  return { title: team?.name ?? "チーム詳細" };
}

export default async function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = getTeamDetail(id);
  if (!team) notFound();

  const sport = getSport(team.sportId);

  return (
    <>
      <AppHeader title="チーム" />
      <div className="mx-auto max-w-3xl px-4 py-4">
        {/* ヘッダーカード */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-20" style={{ background: `linear-gradient(135deg, ${sport.accentColor}, ${sport.accentColor}88)` }} />
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div
                className="-mt-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-4 border-card text-3xl"
                style={{ background: `${sport.accentColor}22` }}
                aria-hidden
              >
                {sport.emoji}
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <h1 className="text-lg font-black">{team.name}</h1>
                <p className="text-xs text-muted-foreground">
                  組成: {team.foundedYear}年・メンバー {team.memberCount}名
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SportBadge sportId={team.sportId} />
              <div className="ml-auto flex gap-2">
                <Button variant="cta" size="sm">
                  <UserPlus className="h-4 w-4" />
                  招待する
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                  設定
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <TeamTabs team={team} />
        </div>
      </div>
    </>
  );
}

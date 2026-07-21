import { notFound } from "next/navigation";
import { AppHeader } from "@/components/layout/AppHeader";
import { Scoreboard } from "@/components/scoreboard/Scoreboard";
import { getSport } from "@/config/sports";
import { getMatchInit } from "@/mocks/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = getMatchInit(id);
  return { title: match ? `${match.home.name} vs ${match.away.name}` : "試合詳細" };
}

export default async function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = getMatchInit(id);
  if (!match) notFound();

  const sport = getSport(match.sportId);

  return (
    <>
      <AppHeader title="得点板" />
      <div className="mx-auto max-w-3xl px-4 py-4">
        <p className="mb-3 text-sm text-muted-foreground">
          {sport.emoji} {sport.name}・{match.facilityName}
        </p>
        <Scoreboard matchId={match.id} sportId={match.sportId} home={match.home} away={match.away} />
      </div>
    </>
  );
}

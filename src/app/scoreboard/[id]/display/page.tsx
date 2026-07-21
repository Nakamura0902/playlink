import { notFound } from "next/navigation";
import { DisplayBoard } from "@/features/scoreboard/DisplayBoard";
import { getMatchInit } from "@/mocks/data";

export const metadata = {
  title: "表示専用得点板",
  robots: { index: false },
};

/** 会場モニタ用の表示専用得点板（共通レイアウト外・全画面 / CLAUDE.md §6, §11） */
export default async function ScoreboardDisplayPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = getMatchInit(id);
  if (!match) notFound();

  return (
    <DisplayBoard
      matchId={match.id}
      sportId={match.sportId}
      home={match.home}
      away={match.away}
      venue={match.facilityName}
    />
  );
}

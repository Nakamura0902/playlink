"use client";

import * as React from "react";
import { getSport } from "@/config/sports";
import { ScoreboardBoard } from "@/components/scoreboard/ScoreboardBoard";
import { createInitialCore } from "./reducer";
import { loadCore, subscribeCore } from "./storage";
import type { ScoreCore } from "./types";
import type { SportId } from "@/types/domain";

/**
 * 表示専用得点板（会場モニタ用 / CLAUDE.md §11）。
 * 操作ボタンを持たず、操作端末（別タブ）の更新を localStorage 経由で受信して同期する。
 */
export function DisplayBoard({
  matchId,
  sportId,
  home,
  away,
  venue,
}: {
  matchId: string;
  sportId: SportId;
  home: { name: string; color: string };
  away: { name: string; color: string };
  venue: string;
}) {
  const [core, setCore] = React.useState<ScoreCore>(
    () => loadCore(matchId) ?? createInitialCore(sportId, home, away),
  );

  React.useEffect(() => {
    const saved = loadCore(matchId);
    if (saved) setCore(saved);
    return subscribeCore(matchId, setCore);
  }, [matchId]);

  const sport = getSport(sportId);

  return (
    <div className="flex min-h-dvh flex-col bg-[#031B3D] p-4 text-white sm:p-8">
      {/* 大会名・会場名 */}
      <header className="flex items-center justify-between text-sm text-white/70">
        <span className="font-bold">
          {sport.emoji} {sport.name}
        </span>
        <span>{venue}</span>
      </header>

      <div className="flex flex-1 items-center">
        <ScoreboardBoard core={core} theme="display" className="w-full" />
      </div>

      {/* スポンサー表示領域 */}
      <footer className="flex items-center justify-between text-xs text-white/40">
        <span>PLAYLINK 会場モニター</span>
        <span className="rounded border border-white/15 px-3 py-1">SPONSOR</span>
      </footer>
    </div>
  );
}

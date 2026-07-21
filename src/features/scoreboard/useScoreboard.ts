"use client";

import * as React from "react";
import {
  createInitialCore,
  createInitialState,
  extractCore,
  scoreboardReducer,
} from "./reducer";
import { loadCore, saveCore } from "./storage";
import type { SportId } from "@/types/domain";

interface UseScoreboardArgs {
  matchId: string;
  sportId: SportId;
  home: { name: string; color: string };
  away: { name: string; color: string };
}

/** 得点板の状態管理フック（reducer + 1秒タイマー + ローカル永続化） */
export function useScoreboard({ matchId, sportId, home, away }: UseScoreboardArgs) {
  const [state, dispatch] = React.useReducer(
    scoreboardReducer,
    undefined,
    () => createInitialState(createInitialCore(sportId, home, away)),
  );

  // 初回のみ: 保存済み状態があれば復元（オフライン再開 / CLAUDE.md §14）
  const restored = React.useRef(false);
  React.useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    const saved = loadCore(matchId);
    if (saved && saved.sportId === sportId) {
      dispatch({ type: "HYDRATE", core: saved });
    }
  }, [matchId, sportId]);

  // 変更のたびに永続化（別タブの表示専用モニタへ同期される）
  React.useEffect(() => {
    saveCore(matchId, extractCore(state));
  }, [matchId, state]);

  // 走行中は1秒ごとにカウントダウン
  React.useEffect(() => {
    if (!state.running) return;
    const id = window.setInterval(() => dispatch({ type: "TICK" }), 1000);
    return () => window.clearInterval(id);
  }, [state.running]);

  return { state, dispatch } as const;
}

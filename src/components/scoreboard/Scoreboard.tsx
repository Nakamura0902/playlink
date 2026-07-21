"use client";

import * as React from "react";
import { Play, Pause, RotateCcw, Undo2, Redo2, Flag, Plus, Minus, ChevronLeft, ChevronRight, Monitor } from "lucide-react";
import Link from "next/link";
import { getSport } from "@/config/sports";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useScoreboard } from "@/features/scoreboard/useScoreboard";
import type { Side } from "@/features/scoreboard/types";
import type { SportId } from "@/types/domain";
import { cn } from "@/lib/utils";
import { ScoreboardBoard } from "./ScoreboardBoard";

interface ScoreboardProps {
  matchId: string;
  sportId: SportId;
  home: { name: string; color: string };
  away: { name: string; color: string };
}

/** バスケ得点板の操作画面（SportConfig 駆動 / Undo・Redo・タイマー / CLAUDE.md §9.8-9.9） */
export function Scoreboard({ matchId, sportId, home, away }: ScoreboardProps) {
  const { state, dispatch } = useScoreboard({ matchId, sportId, home, away });
  const sport = getSport(sportId);
  const [finishOpen, setFinishOpen] = React.useState(false);

  return (
    <div className="space-y-4">
      <ScoreboardBoard core={state} />

      {/* タイマー・進行操作 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* 時間制競技のみタイマー表示（ポイント制はセット/ゲーム進行のみ） */}
        {!sport.periods.pointBased && (
          <>
            <Button
              variant={state.running ? "secondary" : "primary"}
              onClick={() => dispatch({ type: "TOGGLE_CLOCK" })}
              disabled={state.finished}
            >
              {state.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {state.running ? "一時停止" : "開始"}
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                dispatch({
                  type: "RESET_CLOCK",
                  seconds: sport.periods.durationMin ? sport.periods.durationMin * 60 : 0,
                })
              }
            >
              <RotateCcw className="h-4 w-4" />
              リセット
            </Button>
          </>
        )}
        <div className="flex items-center gap-1 rounded-lg border border-border px-1">
          <Button variant="ghost" size="icon" onClick={() => dispatch({ type: "SET_PERIOD", delta: -1 })} aria-label="ピリオドを戻す">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="min-w-14 text-center text-sm font-bold">
            {sport.periods.label} {state.period}
          </span>
          <Button variant="ghost" size="icon" onClick={() => dispatch({ type: "SET_PERIOD", delta: 1 })} aria-label="ピリオドを進める">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* チーム別得点操作 */}
      <div className="grid grid-cols-2 gap-3">
        <TeamControls side="home" state={state} dispatch={dispatch} sportId={sportId} />
        <TeamControls side="away" state={state} dispatch={dispatch} sportId={sportId} />
      </div>

      {/* 履歴・終了操作 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => dispatch({ type: "UNDO" })} disabled={state.past.length === 0}>
            <Undo2 className="h-4 w-4" />
            取り消し
          </Button>
          <Button variant="outline" onClick={() => dispatch({ type: "REDO" })} disabled={state.future.length === 0}>
            <Redo2 className="h-4 w-4" />
            やり直し
          </Button>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="ghost">
            <Link href={`/scoreboard/${matchId}/display`} target="_blank">
              <Monitor className="h-4 w-4" />
              表示専用
            </Link>
          </Button>
          <Button variant="destructive" onClick={() => setFinishOpen(true)} disabled={state.finished}>
            <Flag className="h-4 w-4" />
            試合終了
          </Button>
        </div>
      </div>

      {/* 試合終了の確認（CLAUDE.md §17 削除・試合終了は確認画面） */}
      <Sheet open={finishOpen} onOpenChange={setFinishOpen}>
        <SheetContent side="bottom" title="試合を終了しますか？" className="pb-safe">
          <div className="space-y-4 p-5 pt-3">
            <p className="text-sm text-muted-foreground">
              終了すると得点操作ができなくなります。結果は保存されます。
            </p>
            <div className="rounded-xl bg-secondary/60 p-3 text-center">
              <p className="text-sm font-semibold">
                {state.home.name} {state.home.score} - {state.away.score} {state.away.name}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => setFinishOpen(false)}>
                戻る
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  dispatch({ type: "FINISH" });
                  setFinishOpen(false);
                }}
              >
                試合を終了する
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function TeamControls({
  side,
  state,
  dispatch,
  sportId,
}: {
  side: Side;
  state: ReturnType<typeof useScoreboard>["state"];
  dispatch: ReturnType<typeof useScoreboard>["dispatch"];
  sportId: SportId;
}) {
  const sport = getSport(sportId);
  const team = state[side];
  const disabled = state.finished;

  return (
    <div className="space-y-2 rounded-xl border border-border p-2" style={{ borderColor: `${team.color}44` }}>
      <p className="truncate text-center text-sm font-bold" style={{ color: team.color }}>
        {team.name}
      </p>

      {/* 加点（SportConfig の increments に従う） */}
      <div className={cn("grid gap-1.5", sport.scoring.increments.length >= 3 ? "grid-cols-3" : "grid-cols-1")}>
        {sport.scoring.increments.map((pt) => (
          <button
            key={pt}
            type="button"
            disabled={disabled}
            onClick={() => dispatch({ type: "SCORE", side, points: pt })}
            className="rounded-lg py-3 text-lg font-black text-white transition-transform active:scale-95 disabled:opacity-40"
            style={{ background: team.color }}
          >
            +{pt}
          </button>
        ))}
      </div>

      {/* ファウル・タイムアウト */}
      <div className="flex items-center justify-between gap-1">
        {sport.fouls?.perTeam && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-muted-foreground">ファウル</span>
            <Button variant="outline" size="icon" className="h-7 w-7" disabled={disabled} onClick={() => dispatch({ type: "FOUL", side, delta: -1 })} aria-label="ファウルを減らす">
              <Minus className="h-3.5 w-3.5" />
            </Button>
            <span className="w-4 text-center font-bold tabular-nums">{team.fouls}</span>
            <Button variant="outline" size="icon" className="h-7 w-7" disabled={disabled} onClick={() => dispatch({ type: "FOUL", side, delta: 1 })} aria-label="ファウルを増やす">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
        {sport.timeouts && (
          <Button variant="secondary" size="sm" className="ml-auto" disabled={disabled || team.timeoutsLeft <= 0} onClick={() => dispatch({ type: "TIMEOUT", side })}>
            TO ({team.timeoutsLeft})
          </Button>
        )}
      </div>

      <Button variant="ghost" size="sm" className="w-full" onClick={() => dispatch({ type: "POSSESSION", side })}>
        {sport.serve?.enabled ? "サーブ" : "ポゼッション"} {state.possession === side ? "●" : "○"}
      </Button>
    </div>
  );
}

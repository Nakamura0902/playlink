import { getSport } from "@/config/sports";
import { formatClock } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ScoreCore, TeamState } from "@/features/scoreboard/types";

/** ピリオド表示ラベル（例: バスケ 2Q / バレー 3セット / サッカー 後半） */
export function periodLabel(core: ScoreCore): string {
  const sport = getSport(core.sportId);
  const { label, count } = sport.periods;
  if (core.period > count) return "延長";
  if (sport.id === "basketball") return `${core.period}Q`;
  if (sport.id === "soccer" || sport.id === "futsal")
    return core.period === 1 ? "前半" : "後半";
  // セット/ゲーム/イニング等はそのまま連結（例: 第1セット → "1セット"）
  return `${core.period}${label}`;
}

/**
 * 得点板の表示部（操作なし）。制御ページと表示専用モニタで共有（CLAUDE.md §11）。
 * theme="display" は会場モニタ向けのダーク大型表示。
 */
export function ScoreboardBoard({
  core,
  theme = "light",
  className,
}: {
  core: ScoreCore;
  theme?: "light" | "display";
  className?: string;
}) {
  const sport = getSport(core.sportId);
  const dark = theme === "display";

  return (
    <div
      className={cn(
        "grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 rounded-2xl border",
        dark ? "border-white/10 bg-[#141D28] text-white" : "border-border bg-card",
        className,
      )}
    >
      <TeamPanel team={core.home} sport={sport.id} dark={dark} align="left" possession={core.possession === "home"} />

      {/* センター: タイマー（時間制競技）またはピリオド（ポイント制競技） */}
      <div className="flex flex-col items-center justify-center px-2 py-4">
        {sport.periods.pointBased ? (
          <div
            className={cn(
              "font-black leading-none",
              dark ? "text-4xl sm:text-6xl" : "text-2xl sm:text-3xl",
            )}
          >
            {periodLabel(core)}
          </div>
        ) : (
          <>
            <div
              className={cn(
                "tabular-nums font-black leading-none",
                dark ? "text-5xl sm:text-7xl" : "text-3xl sm:text-4xl",
              )}
            >
              {formatClock(core.clockSeconds)}
            </div>
            <div
              className={cn(
                "mt-2 rounded-full px-3 py-0.5 text-sm font-bold",
                dark ? "bg-white/10" : "bg-secondary text-secondary-foreground",
              )}
            >
              {periodLabel(core)}
            </div>
          </>
        )}
        {core.finished && <div className="mt-2 text-xs font-bold text-accent">試合終了</div>}
      </div>

      <TeamPanel team={core.away} sport={sport.id} dark={dark} align="right" possession={core.possession === "away"} />
    </div>
  );
}

function TeamPanel({
  team,
  dark,
  align,
  possession,
  sport,
}: {
  team: TeamState;
  dark: boolean;
  align: "left" | "right";
  possession: boolean;
  sport: string;
}) {
  const showFouls = sport === "basketball";
  return (
    <div
      className={cn("flex flex-col justify-between rounded-xl p-3", align === "right" && "items-end text-right")}
      style={{ background: dark ? `${team.color}22` : `${team.color}0f` }}
    >
      <div className={cn("flex items-center gap-2", align === "right" && "flex-row-reverse")}>
        <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: team.color }} aria-hidden />
        <span className="line-clamp-1 text-sm font-bold" style={{ color: dark ? "#fff" : team.color }}>
          {team.name}
        </span>
        {possession && (
          <span className="rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground">
            ●
          </span>
        )}
      </div>

      <div className={cn("tabular-nums font-black leading-none", dark ? "text-7xl sm:text-8xl" : "text-5xl sm:text-6xl")}>
        {team.score}
      </div>

      <div className={cn("flex items-center gap-3 text-xs", dark ? "text-white/70" : "text-muted-foreground", align === "right" && "flex-row-reverse")}>
        {showFouls && <span>ファウル {team.fouls}</span>}
        <span>TO {team.timeoutsLeft}</span>
      </div>
    </div>
  );
}

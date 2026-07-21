import type { SportId } from "@/types/domain";

export type Side = "home" | "away";

export interface TeamState {
  name: string;
  color: string; // チームカラー（HEX）
  score: number;
  fouls: number;
  timeoutsLeft: number;
}

/** 得点板の中核状態（Undo/表示同期の対象） */
export interface ScoreCore {
  sportId: SportId;
  home: TeamState;
  away: TeamState;
  period: number;
  clockSeconds: number;
  running: boolean;
  possession: Side | null;
  finished: boolean;
  /** 最終更新時刻（表示同期・監査の起点） */
  updatedAt: number;
}

/** reducer 全体の状態（履歴付き） */
export interface ScoreboardState extends ScoreCore {
  past: ScoreCore[];
  future: ScoreCore[];
}

export type ScoreboardAction =
  | { type: "SCORE"; side: Side; points: number }
  | { type: "FOUL"; side: Side; delta: number }
  | { type: "TIMEOUT"; side: Side }
  | { type: "SET_PERIOD"; delta: number }
  | { type: "TICK" }
  | { type: "TOGGLE_CLOCK" }
  | { type: "RESET_CLOCK"; seconds: number }
  | { type: "POSSESSION"; side: Side }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "FINISH" }
  | { type: "HYDRATE"; core: ScoreCore };

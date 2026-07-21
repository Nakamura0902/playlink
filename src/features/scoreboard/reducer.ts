import { getSport } from "@/config/sports";
import type { SportId } from "@/types/domain";
import type { ScoreCore, ScoreboardAction, ScoreboardState, Side } from "./types";

const MAX_HISTORY = 50;

/** 競技設定から初期状態を生成 */
export function createInitialCore(
  sportId: SportId,
  home: { name: string; color: string },
  away: { name: string; color: string },
): ScoreCore {
  const sport = getSport(sportId);
  const timeouts = sport.timeouts?.perTeam ?? 0;
  const clockSeconds = sport.periods.durationMin ? sport.periods.durationMin * 60 : 0;
  const mkTeam = (t: { name: string; color: string }) => ({
    ...t,
    score: 0,
    fouls: 0,
    timeoutsLeft: timeouts,
  });
  return {
    sportId,
    home: mkTeam(home),
    away: mkTeam(away),
    period: 1,
    clockSeconds,
    running: false,
    possession: null,
    finished: false,
    updatedAt: Date.now(),
  };
}

export function createInitialState(core: ScoreCore): ScoreboardState {
  return { ...core, past: [], future: [] };
}

/** past/future を除いた中核状態を取り出す */
export function extractCore(state: ScoreboardState): ScoreCore {
  const { past: _p, future: _f, ...core } = state;
  return core;
}

function coreOf(state: ScoreboardState): ScoreCore {
  return { ...extractCore(state), updatedAt: Date.now() };
}

/** 離散操作: 履歴に積んでから core を更新（Undo 対象） */
function commit(state: ScoreboardState, next: Partial<ScoreCore>): ScoreboardState {
  const snapshot = extractCore(state);
  const past = [...state.past, snapshot].slice(-MAX_HISTORY);
  return { ...state, ...next, updatedAt: Date.now(), past, future: [] };
}

function updateTeam(state: ScoreboardState, side: Side, patch: Partial<ScoreCore["home"]>) {
  return { [side]: { ...state[side], ...patch } } as Partial<ScoreCore>;
}

export function scoreboardReducer(
  state: ScoreboardState,
  action: ScoreboardAction,
): ScoreboardState {
  switch (action.type) {
    case "SCORE": {
      if (state.finished) return state;
      const team = state[action.side];
      return commit(state, updateTeam(state, action.side, { score: team.score + action.points }));
    }
    case "FOUL": {
      if (state.finished) return state;
      const team = state[action.side];
      return commit(
        state,
        updateTeam(state, action.side, { fouls: Math.max(0, team.fouls + action.delta) }),
      );
    }
    case "TIMEOUT": {
      if (state.finished) return state;
      const team = state[action.side];
      if (team.timeoutsLeft <= 0) return state;
      return commit(state, updateTeam(state, action.side, { timeoutsLeft: team.timeoutsLeft - 1 }));
    }
    case "SET_PERIOD": {
      const sport = getSport(state.sportId);
      const period = Math.min(Math.max(1, state.period + action.delta), sport.periods.count + 4);
      return commit(state, { period });
    }
    case "POSSESSION":
      return commit(state, { possession: action.side });
    case "FINISH":
      return commit(state, { finished: true, running: false });
    // 以下は時計系: 履歴に積まない
    case "TICK": {
      if (!state.running || state.clockSeconds <= 0) return state;
      const clockSeconds = state.clockSeconds - 1;
      return { ...state, clockSeconds, running: clockSeconds > 0, updatedAt: Date.now() };
    }
    case "TOGGLE_CLOCK":
      if (state.finished) return state;
      return { ...state, running: !state.running, updatedAt: Date.now() };
    case "RESET_CLOCK":
      return { ...state, clockSeconds: action.seconds, running: false, updatedAt: Date.now() };
    case "UNDO": {
      const prev = state.past[state.past.length - 1];
      if (!prev) return state;
      const current = extractCore(state);
      return {
        ...prev,
        updatedAt: Date.now(),
        past: state.past.slice(0, -1),
        future: [current, ...state.future].slice(0, MAX_HISTORY),
      };
    }
    case "REDO": {
      const next = state.future[0];
      if (!next) return state;
      const current = extractCore(state);
      return {
        ...next,
        updatedAt: Date.now(),
        past: [...state.past, current].slice(-MAX_HISTORY),
        future: state.future.slice(1),
      };
    }
    case "HYDRATE":
      // 表示専用/別端末からの同期。履歴はリセット。
      return createInitialState(action.core);
    default:
      return state;
  }
}

export { coreOf };

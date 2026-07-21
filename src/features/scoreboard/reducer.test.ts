import { describe, expect, it } from "vitest";
import { createInitialCore, createInitialState, scoreboardReducer } from "./reducer";
import type { ScoreboardState } from "./types";

function setup(): ScoreboardState {
  return createInitialState(
    createInitialCore("basketball", { name: "HOME", color: "#000" }, { name: "AWAY", color: "#f00" }),
  );
}

describe("scoreboardReducer", () => {
  it("競技設定から初期化する（バスケ: 10分×4, TO2）", () => {
    const s = setup();
    expect(s.clockSeconds).toBe(600);
    expect(s.home.timeoutsLeft).toBe(2);
    expect(s.period).toBe(1);
  });

  it("SportConfig の加点単位で得点できる", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 3 });
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 2 });
    expect(s.home.score).toBe(5);
    expect(s.away.score).toBe(0);
  });

  it("Undo で直前の得点を取り消す", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 2 });
    s = scoreboardReducer(s, { type: "SCORE", side: "away", points: 3 });
    s = scoreboardReducer(s, { type: "UNDO" });
    expect(s.away.score).toBe(0);
    expect(s.home.score).toBe(2);
  });

  it("Undo → Redo で復元する", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 2 });
    s = scoreboardReducer(s, { type: "UNDO" });
    s = scoreboardReducer(s, { type: "REDO" });
    expect(s.home.score).toBe(2);
  });

  it("タイムアウトは残数が尽きると減らない", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "TIMEOUT", side: "home" });
    s = scoreboardReducer(s, { type: "TIMEOUT", side: "home" });
    s = scoreboardReducer(s, { type: "TIMEOUT", side: "home" });
    expect(s.home.timeoutsLeft).toBe(0);
  });

  it("走行中のみ TICK でカウントダウンする", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "TICK" }); // 停止中は変化なし
    expect(s.clockSeconds).toBe(600);
    s = scoreboardReducer(s, { type: "TOGGLE_CLOCK" });
    s = scoreboardReducer(s, { type: "TICK" });
    expect(s.clockSeconds).toBe(599);
  });

  it("試合終了後は得点できない", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "FINISH" });
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 2 });
    expect(s.finished).toBe(true);
    expect(s.home.score).toBe(0);
  });

  it("時計操作は Undo 履歴を汚さない", () => {
    let s = setup();
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 2 });
    s = scoreboardReducer(s, { type: "TOGGLE_CLOCK" });
    s = scoreboardReducer(s, { type: "TICK" });
    s = scoreboardReducer(s, { type: "UNDO" }); // 得点のみ取り消す
    expect(s.home.score).toBe(0);
  });
});

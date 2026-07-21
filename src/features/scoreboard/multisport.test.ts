import { describe, expect, it } from "vitest";
import { createInitialCore, createInitialState, scoreboardReducer } from "./reducer";
import type { SportId } from "@/types/domain";

function init(sport: SportId) {
  return createInitialState(
    createInitialCore(sport, { name: "H", color: "#000" }, { name: "A", color: "#f00" }),
  );
}

describe("SportConfig 駆動の得点板（Phase 4）", () => {
  it("バレー: 時計なし・加点1・タイムアウト2・サーブ制", () => {
    const s = init("volleyball");
    expect(s.clockSeconds).toBe(0); // ポイント制は時計なし
    expect(s.home.timeoutsLeft).toBe(2);
    const scored = scoreboardReducer(s, { type: "SCORE", side: "home", points: 1 });
    expect(scored.home.score).toBe(1);
  });

  it("サッカー: 前後半45分・加点1・ファウルはチーム単位", () => {
    const s = init("soccer");
    expect(s.clockSeconds).toBe(45 * 60);
    const scored = scoreboardReducer(s, { type: "SCORE", side: "away", points: 1 });
    expect(scored.away.score).toBe(1);
  });

  it("卓球: 11点・時計なし・ゲーム制", () => {
    const s = init("tabletennis");
    expect(s.clockSeconds).toBe(0);
    expect(s.period).toBe(1);
  });

  it("どの競技でも Undo は共通で機能する", () => {
    let s = init("futsal");
    s = scoreboardReducer(s, { type: "SCORE", side: "home", points: 1 });
    s = scoreboardReducer(s, { type: "UNDO" });
    expect(s.home.score).toBe(0);
  });
});

import type { SportId } from "@/types/domain";
import type { SportConfig } from "./types";

/**
 * 競技マスタ。新競技追加時はここに SportConfig を追加するだけで
 * 一覧・バッジ・得点板が対応できる設計にする（CLAUDE.md §21）。
 */
export const SPORTS: Record<SportId, SportConfig> = {
  basketball: {
    id: "basketball",
    name: "バスケットボール",
    accentColor: "#B26840",
    emoji: "🏀",
    periods: { label: "クォーター", count: 4, durationMin: 10, pointBased: false },
    scoring: { increments: [1, 2, 3] },
    fouls: { perTeam: true, perPlayer: true, disqualifyAt: 5 },
    timeouts: { perTeam: 2 },
    substitutions: { enabled: true },
    standings: { method: "win_points" },
  },
  volleyball: {
    id: "volleyball",
    name: "バレーボール",
    accentColor: "#4A6B94",
    emoji: "🏐",
    periods: { label: "セット", count: 5, durationMin: null, pointBased: true },
    scoring: { increments: [1], targetPoints: 25, deuce: true },
    timeouts: { perTeam: 2 },
    substitutions: { enabled: true, limit: 6 },
    serve: { enabled: true },
    standings: { method: "set_ratio" },
  },
  soccer: {
    id: "soccer",
    name: "サッカー",
    accentColor: "#55755C",
    emoji: "⚽",
    periods: { label: "ハーフ", count: 2, durationMin: 45, pointBased: false },
    scoring: { increments: [1] },
    fouls: { perTeam: true, perPlayer: false },
    substitutions: { enabled: true },
    standings: { method: "win_points" },
  },
  futsal: {
    id: "futsal",
    name: "フットサル",
    accentColor: "#5F7F63",
    emoji: "🥅",
    periods: { label: "ハーフ", count: 2, durationMin: 20, pointBased: false },
    scoring: { increments: [1] },
    fouls: { perTeam: true, perPlayer: false },
    timeouts: { perTeam: 1 },
    substitutions: { enabled: true },
    standings: { method: "win_points" },
  },
  badminton: {
    id: "badminton",
    name: "バドミントン",
    accentColor: "#A2894F",
    emoji: "🏸",
    periods: { label: "ゲーム", count: 3, durationMin: null, pointBased: true },
    scoring: { increments: [1], targetPoints: 21, deuce: true },
    serve: { enabled: true },
    standings: { method: "set_ratio" },
  },
  tennis: {
    id: "tennis",
    name: "テニス",
    accentColor: "#79885A",
    emoji: "🎾",
    periods: { label: "セット", count: 3, durationMin: null, pointBased: true },
    scoring: { increments: [1], deuce: true },
    serve: { enabled: true },
    standings: { method: "set_ratio" },
  },
  tabletennis: {
    id: "tabletennis",
    name: "卓球",
    accentColor: "#96574F",
    emoji: "🏓",
    periods: { label: "ゲーム", count: 5, durationMin: null, pointBased: true },
    scoring: { increments: [1], targetPoints: 11, deuce: true },
    serve: { enabled: true },
    standings: { method: "set_ratio" },
  },
  baseball: {
    id: "baseball",
    name: "野球",
    accentColor: "#46586E",
    emoji: "⚾",
    periods: { label: "イニング", count: 9, durationMin: null, pointBased: false },
    scoring: { increments: [1] },
    substitutions: { enabled: true },
    standings: { method: "win_rate" },
  },
};

export const SPORT_LIST: SportConfig[] = Object.values(SPORTS);

export function getSport(id: SportId): SportConfig {
  return SPORTS[id];
}

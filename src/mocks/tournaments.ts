import type { SportId } from "@/types/domain";

export type TournamentFormat = "tournament" | "league" | "group";
export type EntryStatus = "open" | "closed" | "ongoing" | "finished";

export interface Standing {
  rank: number;
  name: string;
  played: number;
  won: number;
  lost: number;
  points: number;
  diff: number;
}

export interface TournamentMatch {
  id: string;
  round: string;
  homeName: string;
  awayName: string;
  homeScore?: number;
  awayScore?: number;
  status: "scheduled" | "live" | "finished";
  court: string;
  time: string;
}

export interface Tournament {
  id: string;
  name: string;
  sportId: SportId;
  format: TournamentFormat;
  date: string; // "8/24(土)"
  entryStatus: EntryStatus;
  teamCount: number;
  description: string;
  standings: Standing[];
  matches: TournamentMatch[];
}

const FORMAT_LABEL: Record<TournamentFormat, string> = {
  tournament: "トーナメント",
  league: "リーグ戦",
  group: "グループリーグ",
};
const ENTRY_LABEL: Record<EntryStatus, string> = {
  open: "エントリー中",
  closed: "受付終了",
  ongoing: "開催中",
  finished: "終了",
};
export { FORMAT_LABEL, ENTRY_LABEL };

export const TOURNAMENTS: Tournament[] = [
  {
    id: "tn_chitose_cup",
    name: "千歳カップ 2026",
    sportId: "basketball",
    format: "tournament",
    date: "8/24(土)",
    entryStatus: "open",
    teamCount: 8,
    description:
      "千歳エリアの社会人バスケチームによるトーナメント大会（デモ）。優勝チームには次シーズンのシード権を付与します。",
    standings: [
      { rank: 1, name: "CHITOSE HOOPS", played: 3, won: 3, lost: 0, points: 6, diff: 24 },
      { rank: 2, name: "SOUTH RIVERS", played: 3, won: 2, lost: 1, points: 4, diff: 8 },
      { rank: 3, name: "WEST SIDE", played: 3, won: 1, lost: 2, points: 2, diff: -6 },
      { rank: 4, name: "SUNNY BOYS", played: 3, won: 0, lost: 3, points: 0, diff: -26 },
    ],
    matches: [
      { id: "tm1", round: "準決勝", homeName: "CHITOSE HOOPS", awayName: "SUNNY BOYS", homeScore: 58, awayScore: 40, status: "finished", court: "Aコート", time: "10:00" },
      { id: "tm2", round: "準決勝", homeName: "SOUTH RIVERS", awayName: "WEST SIDE", homeScore: 49, awayScore: 45, status: "finished", court: "Bコート", time: "11:00" },
      { id: "tm3", round: "決勝", homeName: "CHITOSE HOOPS", awayName: "SOUTH RIVERS", status: "scheduled", court: "Aコート", time: "13:00" },
    ],
  },
  {
    id: "tn_eniwa_futsal",
    name: "恵庭フットサル大会",
    sportId: "futsal",
    format: "league",
    date: "8/17(日)",
    entryStatus: "open",
    teamCount: 6,
    description: "恵庭市総合体育館で開催する社会人フットサルのリーグ戦（デモ）。",
    standings: [
      { rank: 1, name: "TOKYO UNITED", played: 4, won: 3, lost: 1, points: 9, diff: 5 },
      { rank: 2, name: "WEST SIDE", played: 4, won: 2, lost: 2, points: 7, diff: 2 },
      { rank: 3, name: "SUNNY BOYS", played: 4, won: 1, lost: 3, points: 4, diff: -7 },
    ],
    matches: [
      { id: "tm1", round: "第3節", homeName: "TOKYO UNITED", awayName: "SUNNY BOYS", homeScore: 5, awayScore: 2, status: "finished", court: "コート1", time: "14:00" },
      { id: "tm2", round: "第4節", homeName: "WEST SIDE", awayName: "TOKYO UNITED", status: "scheduled", court: "コート1", time: "15:00" },
    ],
  },
  {
    id: "tn_volley_league",
    name: "北海道社会人バレー",
    sportId: "volleyball",
    format: "group",
    date: "9/7(日)",
    entryStatus: "closed",
    teamCount: 12,
    description: "グループリーグ + 決勝トーナメントのバレーボール大会（デモ）。",
    standings: [],
    matches: [],
  },
];

export function getTournament(id: string): Tournament | undefined {
  return TOURNAMENTS.find((t) => t.id === id);
}

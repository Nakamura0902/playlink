/**
 * デモ用ダミーデータ（北海道千歳市周辺想定 / CLAUDE.md §22）
 * ※ すべて架空のデモデータです。実在の団体・個人とは関係ありません。
 */
import type {
  Announcement,
  Facility,
  MatchSummary,
  ScheduleItem,
  SportEvent,
  TeamSummary,
  UserSummary,
} from "@/types/domain";

/** 現在時刻起点で相対的な日時 ISO を生成（今日/明日ラベルを機能させるため） */
function at(dayOffset: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const CURRENT_USER: UserSummary = {
  id: "u_self",
  name: "田中 健太",
  verified: true,
  rating: 4.8,
};

export const FACILITIES: Facility[] = [
  {
    id: "f_chitose_sc",
    name: "千歳市スポーツセンター",
    address: "北海道千歳市真町（デモ）1-2-3",
    area: "千歳市",
    lat: 42.8206,
    lng: 141.652,
  },
  {
    id: "f_kitagas",
    name: "北ガス文化ホール",
    address: "北海道千歳市北栄（デモ）2-2-11",
    area: "千歳市",
    lat: 42.8194,
    lng: 141.6469,
  },
  {
    id: "f_eniwa",
    name: "恵庭市総合体育館",
    address: "北海道恵庭市（デモ）",
    area: "恵庭市",
    lat: 42.8825,
    lng: 141.578,
  },
  {
    id: "f_sapporo",
    name: "札幌つどーむ（デモ）",
    address: "北海道札幌市東区（デモ）",
    area: "札幌市",
    lat: 43.1156,
    lng: 141.4082,
  },
];

const ORGANIZERS: UserSummary[] = [
  { id: "u_1", name: "佐藤 主催", verified: true, rating: 4.7 },
  { id: "u_2", name: "鈴木 コーチ", verified: true, rating: 4.9 },
  { id: "u_3", name: "高橋 幹事", verified: false, rating: 4.3 },
];

export const EVENTS: SportEvent[] = [
  {
    id: "e_basket_yuru",
    sportId: "basketball",
    title: "社会人ゆるバスケ",
    description:
      "初心者・1人参加歓迎のゆるバスケです！運動不足を解消したい方、バスケを楽しくプレーしたい方、1人参加の方、初心者・ブランクのある方も大歓迎。本日のみ公式ルールを一部変更しています。",
    facility: FACILITIES[0]!,
    startsAt: at(0, 19, 0),
    endsAt: at(0, 21, 0),
    distanceKm: 2.3,
    level: "beginner",
    capacity: 10,
    joinedCount: 7,
    feeYen: 500,
    joinPolicy: "instant",
    gender: "mixed",
    beginnerFriendly: true,
    soloWelcome: true,
    gearRental: false,
    organizer: ORGANIZERS[0]!,
    tags: ["初心者歓迎", "男女混合", "即時参加OK"],
    favorite: false,
  },
  {
    id: "e_futsal",
    sportId: "futsal",
    title: "社会人フットサル交流会",
    description: "みんなでワイワイ楽しむフットサル交流会。チーム分けはその場で行います。",
    facility: FACILITIES[1]!,
    startsAt: at(0, 20, 0),
    endsAt: at(0, 22, 0),
    distanceKm: 3.1,
    level: "casual",
    capacity: 14,
    joinedCount: 9,
    feeYen: 800,
    joinPolicy: "instant",
    gender: "any",
    beginnerFriendly: true,
    soloWelcome: true,
    gearRental: true,
    organizer: ORGANIZERS[2]!,
    tags: ["1人参加歓迎", "用具貸出あり"],
  },
  {
    id: "e_volley",
    sportId: "volleyball",
    title: "男女混合バレーボール",
    description: "9人制の男女混合バレー。経験者中心ですが初心者もサポートします。",
    facility: FACILITIES[2]!,
    startsAt: at(0, 18, 30),
    endsAt: at(0, 20, 30),
    distanceKm: 4.2,
    level: "intermediate",
    capacity: 18,
    joinedCount: 14,
    feeYen: 700,
    joinPolicy: "approval",
    gender: "mixed",
    beginnerFriendly: false,
    soloWelcome: true,
    gearRental: false,
    organizer: ORGANIZERS[1]!,
    tags: ["男女混合", "承認制"],
  },
  {
    id: "e_tennis",
    sportId: "tennis",
    title: "テニス初心者練習会",
    description: "基礎から練習するテニス会。ラケット貸出あり。",
    facility: FACILITIES[3]!,
    startsAt: at(1, 10, 0),
    endsAt: at(1, 12, 0),
    distanceKm: 5.0,
    level: "beginner",
    capacity: 8,
    joinedCount: 6,
    feeYen: 600,
    joinPolicy: "instant",
    gender: "any",
    beginnerFriendly: true,
    soloWelcome: true,
    gearRental: true,
    organizer: ORGANIZERS[1]!,
    tags: ["初心者歓迎", "用具貸出あり"],
  },
  {
    id: "e_badminton",
    sportId: "badminton",
    title: "初心者歓迎バドミントン",
    description: "ダブルス中心のバドミントン練習会。ローテーションで色々な人と打てます。",
    facility: FACILITIES[0]!,
    startsAt: at(2, 19, 0),
    endsAt: at(2, 21, 0),
    distanceKm: 2.3,
    level: "beginner",
    capacity: 16,
    joinedCount: 11,
    feeYen: 500,
    joinPolicy: "instant",
    gender: "mixed",
    beginnerFriendly: true,
    soloWelcome: true,
    gearRental: true,
    organizer: ORGANIZERS[0]!,
    tags: ["初心者歓迎", "1人参加歓迎"],
  },
];

export const MY_TEAMS: TeamSummary[] = [
  {
    id: "t_chitose_hoops",
    name: "CHITOSE HOOPS",
    sportId: "basketball",
    memberCount: 15,
    foundedYear: 2022,
    isMember: true,
  },
];

export const FOLLOWING_TEAMS: TeamSummary[] = [
  {
    id: "t_tokyo_united",
    name: "TOKYO UNITED",
    sportId: "futsal",
    memberCount: 12,
    foundedYear: 2021,
    isFollowing: true,
  },
  {
    id: "t_west_side",
    name: "WEST SIDE",
    sportId: "basketball",
    memberCount: 10,
    foundedYear: 2020,
    isFollowing: true,
  },
];

export const MY_SCHEDULE: ScheduleItem[] = [
  {
    id: "s_1",
    title: "バレーボール練習",
    startsAt: at(1, 18, 30),
    facilityName: "北ガス文化ホール",
    kind: "team_practice",
  },
  {
    id: "s_2",
    title: "CHITOSE HOOPS 練習",
    startsAt: at(4, 19, 0),
    facilityName: "千歳市スポーツセンター",
    kind: "team_practice",
  },
];

export const ANNOUNCEMENTS: Announcement[] = [
  { id: "a_1", date: at(-2, 9, 0), title: "大会エントリー受付中！" },
  { id: "a_2", date: at(-3, 9, 0), title: "メンテナンス完了のお知らせ" },
  { id: "a_3", date: at(-4, 9, 0), title: "新機能リリース：スコアボードが便利に" },
];

export const RECENT_MATCHES: MatchSummary[] = [
  {
    id: "m_1",
    sportId: "basketball",
    homeName: "CHITOSE HOOPS",
    awayName: "TOKYO UNITED",
    homeScore: 28,
    awayScore: 23,
    status: "finished",
    startsAt: at(-3, 19, 0),
    facilityName: "千歳市スポーツセンター",
  },
  {
    id: "m_2",
    sportId: "basketball",
    homeName: "WEST SIDE",
    awayName: "CHITOSE HOOPS",
    homeScore: 18,
    awayScore: 22,
    status: "finished",
    startsAt: at(-9, 19, 0),
    facilityName: "恵庭市総合体育館",
  },
];

export function getEventById(id: string): SportEvent | undefined {
  return EVENTS.find((e) => e.id === id);
}

/** 得点板初期化用の試合データ（チームカラー付き） */
export interface MatchInit {
  id: string;
  sportId: SportEvent["sportId"];
  home: { name: string; color: string };
  away: { name: string; color: string };
  status: MatchSummary["status"];
  startsAt: string;
  facilityName: string;
}

export const MATCHES: MatchInit[] = [
  {
    id: "m_live_basket",
    sportId: "basketball",
    home: { name: "CHITOSE HOOPS", color: "#072A5A" },
    away: { name: "SOUTH RIVERS", color: "#DC2626" },
    status: "live",
    startsAt: at(0, 19, 0),
    facilityName: "千歳市スポーツセンター",
  },
  {
    id: "m_sched_futsal",
    sportId: "futsal",
    home: { name: "TOKYO UNITED", color: "#16A34A" },
    away: { name: "WEST SIDE", color: "#F59E0B" },
    status: "scheduled",
    startsAt: at(2, 20, 0),
    facilityName: "北ガス文化ホール",
  },
  {
    id: "m_live_volley",
    sportId: "volleyball",
    home: { name: "北ガス VC", color: "#2563EB" },
    away: { name: "恵庭スパイカーズ", color: "#FF6B00" },
    status: "live",
    startsAt: at(0, 18, 30),
    facilityName: "北ガス文化ホール",
  },
  {
    id: "m_sched_soccer",
    sportId: "soccer",
    home: { name: "CHITOSE FC", color: "#16A34A" },
    away: { name: "SAPPORO CITY", color: "#072A5A" },
    status: "scheduled",
    startsAt: at(1, 15, 0),
    facilityName: "千歳市スポーツセンター",
  },
  {
    id: "m_1",
    sportId: "basketball",
    home: { name: "CHITOSE HOOPS", color: "#072A5A" },
    away: { name: "TOKYO UNITED", color: "#DC2626" },
    status: "finished",
    startsAt: at(-3, 19, 0),
    facilityName: "千歳市スポーツセンター",
  },
];

export function getMatchInit(id: string): MatchInit | undefined {
  return MATCHES.find((m) => m.id === id);
}

/** チーム詳細（メンバー・戦績・予定） */
export interface TeamMember {
  id: string;
  name: string;
  role: "team_owner" | "team_manager" | "player";
  position?: string;
  joinedAt: string;
}

export interface TeamRecord {
  played: number;
  won: number;
  lost: number;
  winRate: number; // 0-100
  avgFor: number;
  avgAgainst: number;
}

export interface TeamDetail extends TeamSummary {
  description: string;
  nextSchedule?: ScheduleItem;
  record: TeamRecord;
  members: TeamMember[];
  recentMatches: MatchSummary[];
}

export const TEAM_DETAILS: Record<string, TeamDetail> = {
  t_chitose_hoops: {
    id: "t_chitose_hoops",
    name: "CHITOSE HOOPS",
    sportId: "basketball",
    memberCount: 15,
    foundedYear: 2022,
    isMember: true,
    description:
      "千歳を拠点に活動する社会人バスケチーム（デモ）。初心者から経験者まで、楽しく本気で。毎週火・木に練習しています。",
    nextSchedule: {
      id: "ts_1",
      title: "CHITOSE HOOPS 練習",
      startsAt: at(4, 19, 0),
      facilityName: "千歳市スポーツセンター",
      kind: "team_practice",
    },
    record: { played: 28, won: 20, lost: 8, winRate: 71.4, avgFor: 24.8, avgAgainst: 18.6 },
    members: [
      { id: "tm_1", name: "田中 健太", role: "team_owner", position: "PG", joinedAt: "2022-04-01" },
      { id: "tm_2", name: "佐藤 大輔", role: "team_manager", position: "PF", joinedAt: "2022-04-10" },
      { id: "tm_3", name: "鈴木 翔", role: "player", position: "SG", joinedAt: "2022-06-01" },
      { id: "tm_4", name: "高橋 悠", role: "player", position: "C", joinedAt: "2023-01-15" },
      { id: "tm_5", name: "伊藤 蓮", role: "player", position: "SF", joinedAt: "2023-05-20" },
    ],
    recentMatches: RECENT_MATCHES,
  },
};

export function getTeamDetail(id: string): TeamDetail | undefined {
  return TEAM_DETAILS[id];
}

/** 施設詳細（コート・設備・空き状況） */
export interface FacilityAvailabilitySlot {
  time: string; // "09:00-11:00"
  status: "available" | "few" | "full";
}

export interface FacilityDetail extends Facility {
  sportIds: SportEvent["sportId"][];
  courtCount: number;
  pricePerHour: number;
  amenities: string[];
  description: string;
  availability: FacilityAvailabilitySlot[];
}

export const FACILITY_DETAILS: Record<string, FacilityDetail> = {
  f_chitose_sc: {
    ...FACILITIES[0]!,
    sportIds: ["basketball", "volleyball", "badminton"],
    courtCount: 3,
    pricePerHour: 1200,
    amenities: ["駐車場", "更衣室", "シャワー", "自販機", "Wi-Fi"],
    description:
      "千歳市中心部の総合体育館（デモ）。バスケ・バレー・バドミントンに対応。夜間利用可。",
    availability: [
      { time: "09:00-11:00", status: "full" },
      { time: "11:00-13:00", status: "few" },
      { time: "13:00-15:00", status: "available" },
      { time: "15:00-17:00", status: "available" },
      { time: "17:00-19:00", status: "few" },
      { time: "19:00-21:00", status: "full" },
    ],
  },
  f_kitagas: {
    ...FACILITIES[1]!,
    sportIds: ["volleyball", "futsal"],
    courtCount: 2,
    pricePerHour: 1500,
    amenities: ["駐車場", "更衣室", "観客席"],
    description: "多目的ホール（デモ）。フットサル・バレーの練習に最適。",
    availability: [
      { time: "09:00-11:00", status: "available" },
      { time: "11:00-13:00", status: "available" },
      { time: "13:00-15:00", status: "few" },
      { time: "15:00-17:00", status: "full" },
      { time: "17:00-19:00", status: "available" },
      { time: "19:00-21:00", status: "few" },
    ],
  },
  f_eniwa: {
    ...FACILITIES[2]!,
    sportIds: ["basketball", "volleyball", "badminton", "tabletennis"],
    courtCount: 4,
    pricePerHour: 1000,
    amenities: ["駐車場", "更衣室", "シャワー", "トレーニング室"],
    description: "恵庭市の総合体育館（デモ）。4コートで大会開催も可能。",
    availability: [
      { time: "09:00-11:00", status: "available" },
      { time: "11:00-13:00", status: "full" },
      { time: "13:00-15:00", status: "few" },
      { time: "15:00-17:00", status: "available" },
      { time: "17:00-19:00", status: "available" },
      { time: "19:00-21:00", status: "few" },
    ],
  },
};

export const FACILITY_LIST: FacilityDetail[] = Object.values(FACILITY_DETAILS);

export function getFacilityDetail(id: string): FacilityDetail | undefined {
  return FACILITY_DETAILS[id];
}

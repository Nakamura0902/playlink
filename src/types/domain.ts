/**
 * PLAYLINK ドメイン型（UI層で用いる共通型）
 * DB スキーマ確定後は supabase gen types 生成物（types/database.ts）と整合させる。
 */

export type SportId =
  | "basketball"
  | "volleyball"
  | "soccer"
  | "futsal"
  | "badminton"
  | "tennis"
  | "tabletennis"
  | "baseball";

export type SkillLevel = "beginner" | "casual" | "intermediate" | "advanced";

export type GenderCondition = "any" | "male" | "female" | "mixed";

export type JoinPolicy = "instant" | "approval";

/** イベント参加におけるユーザー状態（詳細画面の主CTA切替に使用） */
export type ParticipationStatus =
  | "none"
  | "pending"
  | "confirmed"
  | "checked_in"
  | "finished";

export interface Facility {
  id: string;
  name: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
}

export interface UserSummary {
  id: string;
  name: string;
  avatarUrl?: string;
  verified: boolean;
  rating: number; // 0-5
}

export interface SportEvent {
  id: string;
  sportId: SportId;
  title: string;
  description: string;
  coverImageUrl?: string;
  facility: Facility;
  startsAt: string; // ISO
  endsAt: string; // ISO
  distanceKm: number;
  level: SkillLevel;
  capacity: number;
  joinedCount: number;
  feeYen: number;
  joinPolicy: JoinPolicy;
  gender: GenderCondition;
  beginnerFriendly: boolean;
  soloWelcome: boolean;
  gearRental: boolean;
  organizer: UserSummary;
  tags: string[];
  favorite?: boolean;
}

export interface TeamSummary {
  id: string;
  name: string;
  sportId: SportId;
  logoUrl?: string;
  memberCount: number;
  foundedYear: number;
  isMember?: boolean;
  isFollowing?: boolean;
}

export interface ScheduleItem {
  id: string;
  title: string;
  startsAt: string;
  facilityName: string;
  kind: "event" | "team_practice" | "match";
}

export interface Announcement {
  id: string;
  date: string; // ISO
  title: string;
}

export interface MatchSummary {
  id: string;
  sportId: SportId;
  homeName: string;
  awayName: string;
  homeScore: number;
  awayScore: number;
  status: "scheduled" | "live" | "finished";
  startsAt: string;
  facilityName: string;
}

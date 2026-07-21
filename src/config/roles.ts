/**
 * 権限設計（CLAUDE.md §11）
 * 端末ではなくユーザー単位・リソース単位でロールを管理する。
 * 固定ロールに加え、将来 permission set を追加できるよう ROLE_PERMISSIONS で表現。
 */

export type Role =
  | "system_admin"
  | "facility_admin"
  | "tournament_admin"
  | "event_organizer"
  | "team_owner"
  | "team_manager"
  | "scorekeeper"
  | "referee"
  | "player"
  | "participant"
  | "spectator";

export type Permission =
  | "event.create"
  | "event.manage"
  | "team.manage"
  | "match.score"
  | "match.manage"
  | "tournament.manage"
  | "facility.manage"
  | "system.admin";

export const ROLE_LABELS: Record<Role, string> = {
  system_admin: "システム管理者",
  facility_admin: "施設管理者",
  tournament_admin: "大会運営",
  event_organizer: "イベント主催者",
  team_owner: "チーム代表",
  team_manager: "チームマネージャー",
  scorekeeper: "スコアキーパー",
  referee: "審判",
  player: "選手",
  participant: "参加者",
  spectator: "観戦者",
};

/** ロール→権限マップ（将来の権限セット拡張の起点） */
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  system_admin: ["system.admin"],
  facility_admin: ["facility.manage"],
  tournament_admin: ["tournament.manage", "match.manage", "match.score"],
  event_organizer: ["event.create", "event.manage", "match.manage"],
  team_owner: ["team.manage", "event.create"],
  team_manager: ["team.manage"],
  scorekeeper: ["match.score"],
  referee: ["match.manage", "match.score"],
  player: [],
  participant: [],
  spectator: [],
};

export function hasPermission(roles: Role[], permission: Permission): boolean {
  return roles.some((role) => ROLE_PERMISSIONS[role]?.includes(permission));
}

-- =============================================================
-- PLAYLINK 初期スキーマ（CLAUDE.md §10, §15 データモデル）
-- 全テーブル RLS 有効前提。FK / ON DELETE / UNIQUE / INDEX を明示。
-- =============================================================

create extension if not exists pgcrypto;

-- ---------- 列挙型 ----------
create type skill_level as enum ('beginner', 'casual', 'intermediate', 'advanced');
create type join_policy as enum ('instant', 'approval');
create type gender_condition as enum ('any', 'male', 'female', 'mixed');
create type visibility as enum ('public', 'unlisted', 'private');
create type participation_status as enum ('pending', 'confirmed', 'checked_in', 'cancelled', 'no_show', 'finished');
create type match_status as enum ('scheduled', 'live', 'finished', 'cancelled');
create type entry_status as enum ('open', 'closed', 'ongoing', 'finished');
create type tournament_format as enum ('tournament', 'league', 'group');
create type app_role as enum (
  'system_admin', 'facility_admin', 'tournament_admin', 'event_organizer',
  'team_owner', 'team_manager', 'scorekeeper', 'referee', 'player', 'participant', 'spectator'
);

-- ---------- 共通: updated_at 自動更新（関数は 0003 で定義） ----------

-- =============================================================
-- ユーザー系
-- =============================================================

-- profiles: auth.users と 1:1（id = auth.users.id）
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  avatar_url text,
  bio text,
  home_area text,
  verified boolean not null default false,
  rating numeric(3, 2) not null default 0 check (rating >= 0 and rating <= 5),
  cancel_rate numeric(5, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table sports (
  id text primary key, -- 'basketball' 等（config/sports と一致）
  name text not null,
  emoji text,
  accent_color text,
  sort_order int not null default 0
);

create table sport_positions (
  id uuid primary key default gen_random_uuid(),
  sport_id text not null references sports (id) on delete cascade,
  code text not null,
  name text not null,
  unique (sport_id, code)
);

create table user_sports (
  user_id uuid not null references profiles (id) on delete cascade,
  sport_id text not null references sports (id) on delete cascade,
  level skill_level not null default 'beginner',
  primary key (user_id, sport_id)
);

create table user_locations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  label text not null,
  lat double precision,
  lng double precision,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);
create index idx_user_locations_user on user_locations (user_id);

-- =============================================================
-- 施設系
-- =============================================================

create table facilities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  area text,
  lat double precision,
  lng double precision,
  price_per_hour int not null default 0 check (price_per_hour >= 0),
  amenities text[] not null default '{}',
  description text,
  admin_id uuid references profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_facilities_area on facilities (area);

create table facility_courts (
  id uuid primary key default gen_random_uuid(),
  facility_id uuid not null references facilities (id) on delete cascade,
  name text not null,
  sport_ids text[] not null default '{}'
);
create index idx_facility_courts_facility on facility_courts (facility_id);

create table facility_availability (
  id uuid primary key default gen_random_uuid(),
  facility_id uuid not null references facilities (id) on delete cascade,
  court_id uuid references facility_courts (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_booked boolean not null default false,
  check (ends_at > starts_at)
);
create index idx_facility_availability_facility_time on facility_availability (facility_id, starts_at);

-- =============================================================
-- ルール系
-- =============================================================

create table official_rule_sources (
  id uuid primary key default gen_random_uuid(),
  sport_id text not null references sports (id) on delete cascade,
  title text not null,
  source_url text, -- 参照元URL（本文の無断転載はしない / §13）
  summary text,
  created_at timestamptz not null default now()
);

create table rulesets (
  id uuid primary key default gen_random_uuid(),
  sport_id text not null references sports (id) on delete cascade,
  owner_id uuid references profiles (id) on delete set null,
  name text not null,
  is_template boolean not null default false,
  based_on uuid references official_rule_sources (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_rulesets_sport on rulesets (sport_id);

create table rule_items (
  id uuid primary key default gen_random_uuid(),
  ruleset_id uuid not null references rulesets (id) on delete cascade,
  label text not null,
  official_value text,
  local_value text,
  sort_order int not null default 0
);
create index idx_rule_items_ruleset on rule_items (ruleset_id);

-- =============================================================
-- チーム系
-- =============================================================

create table teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sport_id text not null references sports (id),
  logo_url text,
  description text,
  founded_year int,
  owner_id uuid not null references profiles (id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_teams_sport on teams (sport_id);
create index idx_teams_owner on teams (owner_id);

create table team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references teams (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  role app_role not null default 'player',
  position text,
  joined_at timestamptz not null default now(),
  unique (team_id, user_id)
);
create index idx_team_members_user on team_members (user_id);

create table team_roles (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references teams (id) on delete cascade,
  name text not null,
  permissions text[] not null default '{}',
  unique (team_id, name)
);

create table team_invitations (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references teams (id) on delete cascade,
  invited_email text,
  invited_user_id uuid references profiles (id) on delete cascade,
  invited_by uuid not null references profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'expired')),
  created_at timestamptz not null default now()
);
create index idx_team_invitations_team on team_invitations (team_id);

-- =============================================================
-- イベント系
-- =============================================================

create table events (
  id uuid primary key default gen_random_uuid(),
  sport_id text not null references sports (id),
  organizer_id uuid not null references profiles (id) on delete restrict,
  team_id uuid references teams (id) on delete set null,
  facility_id uuid references facilities (id) on delete set null,
  title text not null,
  description text,
  cover_image_url text,
  visibility visibility not null default 'public',
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  meeting_point text,
  capacity int not null check (capacity >= 1),
  fee_yen int not null default 0 check (fee_yen >= 0),
  level skill_level not null default 'beginner',
  gender gender_condition not null default 'any',
  join_policy join_policy not null default 'instant',
  beginner_friendly boolean not null default false,
  solo_welcome boolean not null default false,
  gear_rental boolean not null default false,
  deadline_at timestamptz,
  ruleset_id uuid references rulesets (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index idx_events_starts_at on events (starts_at);
create index idx_events_sport on events (sport_id);
create index idx_events_organizer on events (organizer_id);

create table event_participants (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  status participation_status not null default 'pending',
  checked_in_at timestamptz,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);
create index idx_event_participants_event on event_participants (event_id);
create index idx_event_participants_user on event_participants (user_id);

create table event_waitlists (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  position int not null,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table event_rules (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events (id) on delete cascade,
  ruleset_id uuid references rulesets (id) on delete set null,
  notes text
);

create table event_messages (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events (id) on delete cascade,
  sender_id uuid not null references profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);
create index idx_event_messages_event_time on event_messages (event_id, created_at);

create table team_messages (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references teams (id) on delete cascade,
  sender_id uuid not null references profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);
create index idx_team_messages_team_time on team_messages (team_id, created_at);

-- =============================================================
-- 大会系
-- =============================================================

create table tournaments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sport_id text not null references sports (id),
  organizer_id uuid not null references profiles (id) on delete restrict,
  format tournament_format not null default 'tournament',
  entry_status entry_status not null default 'open',
  starts_on date,
  description text,
  facility_id uuid references facilities (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tournament_teams (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  team_id uuid not null references teams (id) on delete cascade,
  seed int,
  group_label text,
  unique (tournament_id, team_id)
);

create table tournament_players (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  team_id uuid references teams (id) on delete set null,
  user_id uuid not null references profiles (id) on delete cascade,
  unique (tournament_id, user_id)
);

create table tournament_groups (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  label text not null,
  unique (tournament_id, label)
);

-- matches は大会/イベントいずれからも生成され得る（0002 の tournament_matches はビュー的に matches を参照）
-- 先に matches を定義する必要があるため tournament_matches は matches 定義後に作成する。

-- =============================================================
-- 試合・得点板系
-- =============================================================

create table matches (
  id uuid primary key default gen_random_uuid(),
  sport_id text not null references sports (id),
  event_id uuid references events (id) on delete set null,
  tournament_id uuid references tournaments (id) on delete set null,
  facility_id uuid references facilities (id) on delete set null,
  status match_status not null default 'scheduled',
  starts_at timestamptz,
  period int not null default 1,
  created_by uuid references profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_matches_status on matches (status);
create index idx_matches_tournament on matches (tournament_id);

create table match_teams (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  team_id uuid references teams (id) on delete set null,
  side text not null check (side in ('home', 'away')),
  name text not null,
  color text not null default '#072A5A',
  score int not null default 0,
  fouls int not null default 0,
  timeouts_left int not null default 0,
  unique (match_id, side)
);

create table match_players (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  match_team_id uuid not null references match_teams (id) on delete cascade,
  user_id uuid references profiles (id) on delete set null,
  name text not null,
  number int,
  on_court boolean not null default false
);
create index idx_match_players_match on match_players (match_id);

-- 追記型イベント（得点履歴の source of truth / Undo・監査の基盤 / §10）
create table match_events (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  match_team_id uuid references match_teams (id) on delete set null,
  kind text not null, -- 'score' | 'foul' | 'timeout' | 'period' | 'possession' | 'substitution' | 'finish'
  value jsonb not null default '{}',
  period int,
  clock_seconds int,
  created_by uuid references profiles (id) on delete set null,
  device text,
  created_at timestamptz not null default now()
);
create index idx_match_events_match_time on match_events (match_id, created_at);

create table match_scores (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  match_team_id uuid not null references match_teams (id) on delete cascade,
  period int not null,
  points int not null default 0,
  unique (match_id, match_team_id, period)
);

create table match_periods (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  index int not null,
  label text,
  started_at timestamptz,
  ended_at timestamptz,
  unique (match_id, index)
);

create table match_officials (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  role app_role not null default 'scorekeeper',
  unique (match_id, user_id, role)
);

create table scoreboards (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null unique references matches (id) on delete cascade,
  state jsonb not null default '{}', -- 得点板中核状態のスナップショット
  running boolean not null default false,
  clock_seconds int not null default 0,
  updated_at timestamptz not null default now()
);

create table tournament_matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  match_id uuid references matches (id) on delete set null,
  round text,
  group_id uuid references tournament_groups (id) on delete set null,
  court text,
  scheduled_at timestamptz
);
create index idx_tournament_matches_tournament on tournament_matches (tournament_id);

create table tournament_standings (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  team_id uuid not null references teams (id) on delete cascade,
  group_id uuid references tournament_groups (id) on delete set null,
  played int not null default 0,
  won int not null default 0,
  lost int not null default 0,
  points int not null default 0,
  diff int not null default 0,
  rank int,
  unique (tournament_id, team_id)
);

-- =============================================================
-- 横断系（通知・評価・通報・お気に入り・決済・監査）
-- =============================================================

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index idx_notifications_user on notifications (user_id, created_at desc);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references profiles (id) on delete cascade,
  target_user_id uuid references profiles (id) on delete cascade,
  event_id uuid references events (id) on delete set null,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);
create index idx_reviews_target on reviews (target_user_id);

create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references profiles (id) on delete cascade,
  target_type text not null, -- 'user' | 'event' | 'team' | 'message'
  target_id uuid not null,
  reason text not null,
  detail text,
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create table favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  target_type text not null, -- 'event' | 'team' | 'facility'
  target_id uuid not null,
  created_at timestamptz not null default now(),
  unique (user_id, target_type, target_id)
);
create index idx_favorites_user on favorites (user_id);

create table payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete restrict,
  event_id uuid references events (id) on delete set null,
  amount_yen int not null check (amount_yen >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded', 'failed', 'cancelled')),
  provider text not null default 'stripe',
  provider_ref text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_payments_user on payments (user_id);

create table payment_transactions (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references payments (id) on delete cascade,
  kind text not null check (kind in ('charge', 'refund', 'fee', 'payout')),
  amount_yen int not null,
  raw jsonb,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references profiles (id) on delete set null,
  action text not null,
  target_type text,
  target_id uuid,
  match_id uuid references matches (id) on delete set null,
  before jsonb,
  after jsonb,
  device text,
  created_at timestamptz not null default now()
);
create index idx_audit_logs_match on audit_logs (match_id, created_at);
create index idx_audit_logs_actor on audit_logs (actor_id, created_at desc);

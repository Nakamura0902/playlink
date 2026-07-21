-- =============================================================
-- セキュリティ・ハードニング（Supabase security advisor 対応）
--
-- 問題: SECURITY DEFINER の RLS 補助関数が public スキーマにあると
--       PostgREST 経由（/rest/v1/rpc/...）で外部から直接呼び出せてしまう。
-- 対処: EXECUTE 剥奪だと RLS ポリシー評価自体が権限エラーになるため、
--       PostgREST に公開されない `private` スキーマへ移設する。
-- 結果: security advisor の警告 0 件（検証済み）。
-- =============================================================

create schema if not exists private;
grant usage on schema private to authenticated, anon, service_role;

-- ---- 依存ポリシーを一旦削除 ----
drop policy if exists teams_update_admin on teams;
drop policy if exists team_members_admin_write on team_members;
drop policy if exists team_roles_read on team_roles;
drop policy if exists team_roles_admin on team_roles;
drop policy if exists team_invitations_read on team_invitations;
drop policy if exists team_invitations_admin on team_invitations;
drop policy if exists team_messages_read on team_messages;
drop policy if exists team_messages_send on team_messages;
drop policy if exists events_read on events;
drop policy if exists events_update_organizer on events;
drop policy if exists event_participants_read on event_participants;
drop policy if exists event_participants_update on event_participants;
drop policy if exists event_participants_cancel on event_participants;
drop policy if exists event_waitlists_self on event_waitlists;
drop policy if exists event_rules_write on event_rules;
drop policy if exists event_messages_read on event_messages;
drop policy if exists event_messages_send on event_messages;
drop policy if exists matches_update_scorer on matches;
drop policy if exists match_teams_write on match_teams;
drop policy if exists match_players_write on match_players;
drop policy if exists match_events_append on match_events;
drop policy if exists match_scores_write on match_scores;
drop policy if exists match_periods_write on match_periods;
drop policy if exists scoreboards_write on scoreboards;

-- ---- public の補助関数を削除 ----
drop function if exists public.is_team_member(uuid);
drop function if exists public.is_team_admin(uuid);
drop function if exists public.is_event_organizer(uuid);
drop function if exists public.is_event_participant(uuid);
drop function if exists public.can_score_match(uuid);

-- ---- private スキーマに再作成（search_path 明示） ----
create function private.is_team_member(p_team uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from team_members where team_id = p_team and user_id = auth.uid());
$$;

create function private.is_team_admin(p_team uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from teams where id = p_team and owner_id = auth.uid())
      or exists (select 1 from team_members
                 where team_id = p_team and user_id = auth.uid()
                   and role in ('team_owner', 'team_manager'));
$$;

create function private.is_event_organizer(p_event uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from events where id = p_event and organizer_id = auth.uid());
$$;

create function private.is_event_participant(p_event uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from event_participants where event_id = p_event and user_id = auth.uid());
$$;

create function private.can_score_match(p_match uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from matches where id = p_match and created_by = auth.uid())
      or exists (select 1 from match_officials
                 where match_id = p_match and user_id = auth.uid()
                   and role in ('scorekeeper', 'referee', 'tournament_admin'));
$$;

-- ---- ポリシーを private.* 参照で再作成 ----
create policy teams_update_admin on teams for update
  using (private.is_team_admin(id)) with check (private.is_team_admin(id));

create policy team_members_admin_write on team_members for all
  using (private.is_team_admin(team_id)) with check (private.is_team_admin(team_id));

create policy team_roles_read on team_roles for select using (private.is_team_member(team_id));
create policy team_roles_admin on team_roles for all
  using (private.is_team_admin(team_id)) with check (private.is_team_admin(team_id));

create policy team_invitations_read on team_invitations for select
  using (private.is_team_admin(team_id) or invited_user_id = auth.uid());
create policy team_invitations_admin on team_invitations for all
  using (private.is_team_admin(team_id)) with check (private.is_team_admin(team_id));

create policy team_messages_read on team_messages for select using (private.is_team_member(team_id));
create policy team_messages_send on team_messages for insert
  with check (private.is_team_member(team_id) and sender_id = auth.uid());

create policy events_read on events for select
  using (visibility = 'public' or organizer_id = auth.uid() or private.is_event_participant(id));
create policy events_update_organizer on events for update
  using (private.is_event_organizer(id)) with check (private.is_event_organizer(id));

create policy event_participants_read on event_participants for select
  using (user_id = auth.uid() or private.is_event_organizer(event_id));
create policy event_participants_update on event_participants for update
  using (user_id = auth.uid() or private.is_event_organizer(event_id))
  with check (user_id = auth.uid() or private.is_event_organizer(event_id));
create policy event_participants_cancel on event_participants for delete
  using (user_id = auth.uid() or private.is_event_organizer(event_id));

create policy event_waitlists_self on event_waitlists for all
  using (user_id = auth.uid() or private.is_event_organizer(event_id))
  with check (user_id = auth.uid());

create policy event_rules_write on event_rules for all
  using (private.is_event_organizer(event_id)) with check (private.is_event_organizer(event_id));

create policy event_messages_read on event_messages for select
  using (private.is_event_participant(event_id) or private.is_event_organizer(event_id));
create policy event_messages_send on event_messages for insert
  with check (sender_id = auth.uid()
    and (private.is_event_participant(event_id) or private.is_event_organizer(event_id)));

create policy matches_update_scorer on matches for update
  using (private.can_score_match(id)) with check (private.can_score_match(id));
create policy match_teams_write on match_teams for all
  using (private.can_score_match(match_id)) with check (private.can_score_match(match_id));
create policy match_players_write on match_players for all
  using (private.can_score_match(match_id)) with check (private.can_score_match(match_id));
create policy match_events_append on match_events for insert
  with check (private.can_score_match(match_id) and created_by = auth.uid());
create policy match_scores_write on match_scores for all
  using (private.can_score_match(match_id)) with check (private.can_score_match(match_id));
create policy match_periods_write on match_periods for all
  using (private.can_score_match(match_id)) with check (private.can_score_match(match_id));
create policy scoreboards_write on scoreboards for all
  using (private.can_score_match(match_id)) with check (private.can_score_match(match_id));

-- ---- set_updated_at の search_path を固定 ----
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---- handle_new_user も private へ移設 ----
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

create function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

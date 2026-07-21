-- =============================================================
-- Row Level Security（全テーブル有効 / CLAUDE.md §10, §13）
-- 認可は DB 層で担保し、クライアントを信頼しない。
-- =============================================================

-- ---------- 全テーブルで RLS 有効化（既定は deny） ----------
do $$
declare
  r record;
begin
  for r in
    select tablename from pg_tables where schemaname = 'public'
  loop
    execute format('alter table public.%I enable row level security;', r.tablename);
  end loop;
end;
$$;

-- ---------- 参照マスタ: 全員 read 可、書き込みは管理者のみ（別途） ----------
create policy sports_read on sports for select using (true);
create policy sport_positions_read on sport_positions for select using (true);
create policy facilities_read on facilities for select using (true);
create policy facility_courts_read on facility_courts for select using (true);
create policy facility_availability_read on facility_availability for select using (true);
create policy official_rule_sources_read on official_rule_sources for select using (true);

-- 施設管理者は自施設を更新可
create policy facilities_admin_write on facilities for all
  using (admin_id = auth.uid()) with check (admin_id = auth.uid());

-- ---------- profiles ----------
create policy profiles_read on profiles for select using (true);
create policy profiles_insert_self on profiles for insert with check (id = auth.uid());
create policy profiles_update_self on profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

-- ---------- user_sports / user_locations（本人のみ） ----------
create policy user_sports_all_self on user_sports for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy user_locations_all_self on user_locations for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- rulesets / rule_items ----------
create policy rulesets_read on rulesets for select
  using (is_template or owner_id = auth.uid());
create policy rulesets_write_owner on rulesets for all
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy rule_items_read on rule_items for select using (true);
create policy rule_items_write_owner on rule_items for all
  using (exists (select 1 from rulesets r where r.id = ruleset_id and r.owner_id = auth.uid()))
  with check (exists (select 1 from rulesets r where r.id = ruleset_id and r.owner_id = auth.uid()));

-- ---------- teams ----------
create policy teams_read on teams for select using (true);
create policy teams_insert_owner on teams for insert with check (owner_id = auth.uid());
create policy teams_update_admin on teams for update
  using (public.is_team_admin(id)) with check (public.is_team_admin(id));
create policy teams_delete_owner on teams for delete using (owner_id = auth.uid());

create policy team_members_read on team_members for select using (true);
create policy team_members_admin_write on team_members for all
  using (public.is_team_admin(team_id))
  with check (public.is_team_admin(team_id));
-- 本人の脱退は許可
create policy team_members_leave_self on team_members for delete using (user_id = auth.uid());

create policy team_roles_read on team_roles for select using (public.is_team_member(team_id));
create policy team_roles_admin on team_roles for all
  using (public.is_team_admin(team_id)) with check (public.is_team_admin(team_id));

create policy team_invitations_read on team_invitations for select
  using (public.is_team_admin(team_id) or invited_user_id = auth.uid());
create policy team_invitations_admin on team_invitations for all
  using (public.is_team_admin(team_id)) with check (public.is_team_admin(team_id));

create policy team_messages_read on team_messages for select using (public.is_team_member(team_id));
create policy team_messages_send on team_messages for insert
  with check (public.is_team_member(team_id) and sender_id = auth.uid());

-- ---------- events ----------
create policy events_read on events for select
  using (visibility = 'public' or organizer_id = auth.uid() or public.is_event_participant(id));
create policy events_insert_organizer on events for insert
  with check (organizer_id = auth.uid());
create policy events_update_organizer on events for update
  using (public.is_event_organizer(id)) with check (public.is_event_organizer(id));
create policy events_delete_organizer on events for delete using (organizer_id = auth.uid());

create policy event_participants_read on event_participants for select
  using (user_id = auth.uid() or public.is_event_organizer(event_id));
create policy event_participants_join on event_participants for insert
  with check (user_id = auth.uid());
create policy event_participants_update on event_participants for update
  using (user_id = auth.uid() or public.is_event_organizer(event_id))
  with check (user_id = auth.uid() or public.is_event_organizer(event_id));
create policy event_participants_cancel on event_participants for delete
  using (user_id = auth.uid() or public.is_event_organizer(event_id));

create policy event_waitlists_self on event_waitlists for all
  using (user_id = auth.uid() or public.is_event_organizer(event_id))
  with check (user_id = auth.uid());

create policy event_rules_read on event_rules for select using (true);
create policy event_rules_write on event_rules for all
  using (public.is_event_organizer(event_id)) with check (public.is_event_organizer(event_id));

create policy event_messages_read on event_messages for select
  using (public.is_event_participant(event_id) or public.is_event_organizer(event_id));
create policy event_messages_send on event_messages for insert
  with check (sender_id = auth.uid()
    and (public.is_event_participant(event_id) or public.is_event_organizer(event_id)));

-- ---------- tournaments ----------
create policy tournaments_read on tournaments for select using (true);
create policy tournaments_insert on tournaments for insert with check (organizer_id = auth.uid());
create policy tournaments_update on tournaments for update
  using (organizer_id = auth.uid()) with check (organizer_id = auth.uid());
create policy tournament_teams_read on tournament_teams for select using (true);
create policy tournament_teams_write on tournament_teams for all
  using (exists (select 1 from tournaments t where t.id = tournament_id and t.organizer_id = auth.uid()))
  with check (exists (select 1 from tournaments t where t.id = tournament_id and t.organizer_id = auth.uid()));
create policy tournament_standings_read on tournament_standings for select using (true);
create policy tournament_matches_read on tournament_matches for select using (true);
create policy tournament_groups_read on tournament_groups for select using (true);
create policy tournament_players_read on tournament_players for select using (true);

-- ---------- matches / scoreboards ----------
create policy matches_read on matches for select using (true);
create policy matches_insert on matches for insert with check (created_by = auth.uid());
create policy matches_update_scorer on matches for update
  using (public.can_score_match(id)) with check (public.can_score_match(id));

create policy match_teams_read on match_teams for select using (true);
create policy match_teams_write on match_teams for all
  using (public.can_score_match(match_id)) with check (public.can_score_match(match_id));

create policy match_players_read on match_players for select using (true);
create policy match_players_write on match_players for all
  using (public.can_score_match(match_id)) with check (public.can_score_match(match_id));

-- 得点履歴は追記のみ（更新・削除は不可 = 監査整合）
create policy match_events_read on match_events for select using (true);
create policy match_events_append on match_events for insert
  with check (public.can_score_match(match_id) and created_by = auth.uid());

create policy match_scores_read on match_scores for select using (true);
create policy match_scores_write on match_scores for all
  using (public.can_score_match(match_id)) with check (public.can_score_match(match_id));

create policy match_periods_read on match_periods for select using (true);
create policy match_periods_write on match_periods for all
  using (public.can_score_match(match_id)) with check (public.can_score_match(match_id));

create policy match_officials_read on match_officials for select using (true);
create policy match_officials_write on match_officials for all
  using (exists (select 1 from matches m where m.id = match_id and m.created_by = auth.uid()))
  with check (exists (select 1 from matches m where m.id = match_id and m.created_by = auth.uid()));

create policy scoreboards_read on scoreboards for select using (true);
create policy scoreboards_write on scoreboards for all
  using (public.can_score_match(match_id)) with check (public.can_score_match(match_id));

-- ---------- 横断 ----------
create policy notifications_self on notifications for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy reviews_read on reviews for select using (true);
create policy reviews_insert on reviews for insert with check (reviewer_id = auth.uid());
create policy reviews_update_self on reviews for update
  using (reviewer_id = auth.uid()) with check (reviewer_id = auth.uid());

create policy reports_insert on reports for insert with check (reporter_id = auth.uid());
create policy reports_read_self on reports for select using (reporter_id = auth.uid());

create policy favorites_self on favorites for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy payments_read_self on payments for select using (user_id = auth.uid());
create policy payment_transactions_read_self on payment_transactions for select
  using (exists (select 1 from payments p where p.id = payment_id and p.user_id = auth.uid()));

-- audit_logs: 本人の操作のみ参照可（管理者は service role で参照）
create policy audit_logs_read_self on audit_logs for select using (actor_id = auth.uid());

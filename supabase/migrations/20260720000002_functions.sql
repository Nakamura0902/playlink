-- =============================================================
-- 関数・トリガー（updated_at / プロフィール自動生成 / RLS 補助）
-- =============================================================

-- ---------- updated_at 自動更新 ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  t text;
begin
  foreach t in array array[
    'profiles', 'facilities', 'rulesets', 'teams', 'events',
    'tournaments', 'matches', 'scoreboards', 'payments'
  ]
  loop
    execute format(
      'create trigger trg_%1$s_updated_at before update on public.%1$s
         for each row execute function public.set_updated_at();', t
    );
  end loop;
end;
$$;

-- ---------- 新規ユーザー登録時に profiles を自動生成 ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- RLS 補助関数（security definer で再帰を回避） ----------
create or replace function public.is_team_member(p_team uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from team_members
    where team_id = p_team and user_id = auth.uid()
  );
$$;

create or replace function public.is_team_admin(p_team uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from teams where id = p_team and owner_id = auth.uid()
  ) or exists (
    select 1 from team_members
    where team_id = p_team and user_id = auth.uid()
      and role in ('team_owner', 'team_manager')
  );
$$;

create or replace function public.is_event_organizer(p_event uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from events where id = p_event and organizer_id = auth.uid()
  );
$$;

create or replace function public.is_event_participant(p_event uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from event_participants
    where event_id = p_event and user_id = auth.uid()
  );
$$;

create or replace function public.can_score_match(p_match uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from matches where id = p_match and created_by = auth.uid()
  ) or exists (
    select 1 from match_officials
    where match_id = p_match and user_id = auth.uid()
      and role in ('scorekeeper', 'referee', 'tournament_admin')
  );
$$;

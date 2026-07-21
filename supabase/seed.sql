-- =============================================================
-- PLAYLINK シードデータ（参照マスタ / config/sports と一致）
-- =============================================================

insert into sports (id, name, emoji, accent_color, sort_order) values
  ('basketball', 'バスケットボール', '🏀', '#FF6B00', 1),
  ('volleyball', 'バレーボール', '🏐', '#2563EB', 2),
  ('soccer', 'サッカー', '⚽', '#16A34A', 3),
  ('futsal', 'フットサル', '🥅', '#16A34A', 4),
  ('badminton', 'バドミントン', '🏸', '#F59E0B', 5),
  ('tennis', 'テニス', '🎾', '#16A34A', 6),
  ('tabletennis', '卓球', '🏓', '#DC2626', 7),
  ('baseball', '野球', '⚾', '#072A5A', 8)
on conflict (id) do update
  set name = excluded.name,
      emoji = excluded.emoji,
      accent_color = excluded.accent_color,
      sort_order = excluded.sort_order;

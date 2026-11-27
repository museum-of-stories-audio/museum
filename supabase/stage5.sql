-- صفحات الكتّاب: صورة، غلاف، نبذة، عالم. الصفحة نفسها بتظهر تلقائيًا من وسم "كاتب: الاسم" على التدوينة.
create table if not exists public.authors (
  name text primary key check (char_length(name) between 2 and 60),
  bio text not null default '' check (char_length(bio) <= 600),
  world text not null default '' check (char_length(world) <= 40),
  avatar_url text,
  cover_url text,
  created_at timestamptz not null default now()
);
alter table public.authors enable row level security;
drop policy if exists "authors read" on public.authors;
drop policy if exists "authors insert admin" on public.authors;
drop policy if exists "authors update admin" on public.authors;
drop policy if exists "authors delete admin" on public.authors;
create policy "authors read" on public.authors for select to anon, authenticated using (true);
create policy "authors insert admin" on public.authors for insert to authenticated with check (public.is_admin());
create policy "authors update admin" on public.authors for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "authors delete admin" on public.authors for delete to authenticated using (public.is_admin());
-- الأدمن يرفع صور الكتّاب في فولدره (سياسة avatars الحالية بتسمح بده).

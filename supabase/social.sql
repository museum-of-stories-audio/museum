-- متحف الكتابة: الجزء الاجتماعي (ملفات القراء، تعليقات، إعجابات، بلاغات، أدمن).
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 30),
  bio text not null default '' check (char_length(bio) <= 200),
  avatar text not null default '📖',
  created_at timestamptz not null default now()
);
create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  post_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at desc);
create table if not exists public.likes (
  post_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  comment_id bigint not null references public.comments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null default '' check (char_length(reason) <= 300),
  created_at timestamptz not null default now(),
  unique (comment_id, user_id)
);
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
alter table public.profiles enable row level security;
alter table public.admins enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.reports enable row level security;
grant select on public.profiles, public.comments, public.likes to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant insert, delete on public.comments, public.likes to authenticated;
grant update (hidden) on public.comments to authenticated;
grant select, insert on public.reports to authenticated;
grant delete on public.reports to authenticated;
grant select on public.admins to authenticated;
grant usage, select on all sequences in schema public to authenticated;
create policy "profiles read" on public.profiles for select to anon, authenticated using (true);
create policy "profiles insert own" on public.profiles for insert to authenticated with check (auth.uid() = user_id);
create policy "profiles update own" on public.profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "admins read self" on public.admins for select to authenticated using (user_id = auth.uid());
create policy "comments read visible" on public.comments for select to anon, authenticated using (hidden = false or user_id = auth.uid() or public.is_admin());
create policy "comments insert own" on public.comments for insert to authenticated with check (auth.uid() = user_id and hidden = false);
create policy "comments delete own or admin" on public.comments for delete to authenticated using (auth.uid() = user_id or public.is_admin());
create policy "comments hide admin" on public.comments for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "likes read" on public.likes for select to anon, authenticated using (true);
create policy "likes insert own" on public.likes for insert to authenticated with check (auth.uid() = user_id);
create policy "likes delete own" on public.likes for delete to authenticated using (auth.uid() = user_id);
create policy "reports insert own" on public.reports for insert to authenticated with check (auth.uid() = user_id);
create policy "reports read admin" on public.reports for select to authenticated using (public.is_admin() or user_id = auth.uid());
create policy "reports delete admin" on public.reports for delete to authenticated using (public.is_admin());

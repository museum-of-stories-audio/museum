-- ملف شخصي كامل: username فريد، صورة (Storage)، هاتف خاص، حذف حساب.
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists avatar_url text;
create unique index if not exists profiles_username_key on public.profiles (lower(username));
alter table public.profiles drop constraint if exists profiles_username_chk;
alter table public.profiles add constraint profiles_username_chk check (username is null or username ~ '^[a-z0-9_]{3,20}$');
create table if not exists public.profile_private (
  user_id uuid primary key references auth.users(id) on delete cascade,
  phone text not null default '' check (phone ~ '^[0-9+ ()-]{0,20}$'),
  updated_at timestamptz not null default now()
);
alter table public.profile_private enable row level security;
grant select, insert, update on public.profile_private to authenticated;
create policy "private select own or admin" on public.profile_private for select to authenticated using (auth.uid() = user_id or public.is_admin());
create policy "private insert own" on public.profile_private for insert to authenticated with check (auth.uid() = user_id);
create policy "private update own" on public.profile_private for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create or replace function public.delete_my_account() returns void language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('avatars', 'avatars', true, 524288, array['image/jpeg','image/png','image/webp']) on conflict (id) do update set file_size_limit = 524288, allowed_mime_types = array['image/jpeg','image/png','image/webp'], public = true;
create policy "avatars read" on storage.objects for select to anon, authenticated using (bucket_id = 'avatars');
create policy "avatars insert own" on storage.objects for insert to authenticated with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatars update own" on storage.objects for update to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatars delete own" on storage.objects for delete to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

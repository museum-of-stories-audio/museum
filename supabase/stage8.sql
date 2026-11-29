-- المرحلة 8: ناشرون مسجلون. كل ناشر يشوف ويعدّل أعماله هو بس، وأعماله مخفية لحد ما المدير يوافق
alter table public.stories add column if not exists owner_id uuid default auth.uid() references auth.users(id) on delete set null;
alter table public.stories alter column audio_url drop not null;
drop policy if exists "stories read" on public.stories;
create policy "stories read" on public.stories for select to anon, authenticated using (published or owner_id = auth.uid() or public.is_admin());
drop policy if exists "stories writer insert" on public.stories;
create policy "stories writer insert" on public.stories for insert to authenticated with check (owner_id = auth.uid() and published = false);
drop policy if exists "stories writer update own" on public.stories;
create policy "stories writer update own" on public.stories for update to authenticated using (owner_id = auth.uid() and published = false) with check (owner_id = auth.uid() and published = false);
drop policy if exists "stories writer delete own" on public.stories;
create policy "stories writer delete own" on public.stories for delete to authenticated using (owner_id = auth.uid() and published = false);
create or replace function public.stories_limit() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and (select count(*) from public.stories where owner_id = auth.uid() and published = false) >= 60 then
    raise exception 'too many pending';
  end if;
  return new;
end $$;
drop trigger if exists stories_limit_trg on public.stories;
create trigger stories_limit_trg before insert on public.stories for each row execute function public.stories_limit();
drop policy if exists "stories files writer insert" on storage.objects;
create policy "stories files writer insert" on storage.objects for insert to authenticated with check (bucket_id = 'stories' and (storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text);
drop policy if exists "stories files writer delete" on storage.objects;
create policy "stories files writer delete" on storage.objects for delete to authenticated using (bucket_id = 'stories' and (storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text);

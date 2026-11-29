-- المرحلة 12: إشعارات الناشر داخل التطبيق عند القبول أو الرفض
create table if not exists public.review_notices (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id bigint references public.stories(id) on delete cascade,
  title text not null default '',
  kind text not null check (kind in ('approved','rejected')),
  note text not null default '',
  seen boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.review_notices enable row level security;
drop policy if exists "rn select own" on public.review_notices;
create policy "rn select own" on public.review_notices for select to authenticated using (user_id = auth.uid());
drop policy if exists "rn update own" on public.review_notices;
create policy "rn update own" on public.review_notices for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select on public.review_notices to authenticated;
grant update (seen) on public.review_notices to authenticated;
create or replace function public.stories_notice() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.owner_id is not null and ((new.published and not old.published) or (new.rejected and not old.rejected)) then
    insert into public.review_notices(user_id, story_id, title, kind, note)
    values (new.owner_id, new.id, left(new.title, 120), case when new.published then 'approved' else 'rejected' end, case when new.published then '' else new.review_note end);
  end if;
  return new;
end $$;
drop trigger if exists stories_notice_t on public.stories;
create trigger stories_notice_t after update on public.stories for each row execute function public.stories_notice();

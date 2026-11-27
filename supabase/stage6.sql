-- المرحلة 6: بوابة نشر الكتّاب (طلبات نشر + مراجعة الأدمن + إشعار بالنتيجة)
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null check (char_length(author_name) between 2 and 60),
  title text not null check (char_length(title) between 2 and 120),
  body text not null check (char_length(body) between 200 and 200000),
  cat text not null check (cat in ('novella','shortnovel','story','text')),
  cover_url text,
  audio_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.submissions enable row level security;
drop policy if exists "sub insert own" on public.submissions;
drop policy if exists "sub select own or admin" on public.submissions;
drop policy if exists "sub select approved" on public.submissions;
drop policy if exists "sub update admin" on public.submissions;
drop policy if exists "sub delete own pending or admin" on public.submissions;
create policy "sub insert own" on public.submissions for insert to authenticated with check (user_id = auth.uid() and status = 'pending' and reviewed_at is null and note = '');
create policy "sub select own or admin" on public.submissions for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "sub select approved" on public.submissions for select to anon, authenticated using (status = 'approved');
create policy "sub update admin" on public.submissions for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "sub delete own pending or admin" on public.submissions for delete to authenticated using ((user_id = auth.uid() and status = 'pending') or public.is_admin());

create or replace function public.sub_limit() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.submissions where user_id = new.user_id and status = 'pending') >= 5 then
    raise exception 'too many pending submissions';
  end if;
  return new;
end $$;
drop trigger if exists sub_limit_t on public.submissions;
create trigger sub_limit_t before insert on public.submissions for each row execute function public.sub_limit();

alter table public.notifications drop constraint if exists notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check check (kind in ('reply','comment_like','comment','sub_approved','sub_rejected'));
create or replace function public.notify_submission() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.status = 'pending' and new.status in ('approved','rejected') then
    insert into public.notifications(user_id, actor_id, kind, post_id) values (new.user_id, auth.uid(), case when new.status = 'approved' then 'sub_approved' else 'sub_rejected' end, 'sub-' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists notify_submission_t on public.submissions;
create trigger notify_submission_t after update on public.submissions for each row execute function public.notify_submission();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('submissions', 'submissions', true, 31457280, array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/x-m4a','audio/ogg','audio/wav'])
on conflict (id) do update set file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "subfiles read" on storage.objects;
drop policy if exists "subfiles insert own" on storage.objects;
drop policy if exists "subfiles delete own" on storage.objects;
create policy "subfiles read" on storage.objects for select to anon, authenticated using (bucket_id = 'submissions');
create policy "subfiles insert own" on storage.objects for insert to authenticated with check (bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "subfiles delete own" on storage.objects for delete to authenticated using (bucket_id = 'submissions' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- صلاحيات الجداول (لازم مع RLS)
grant select on public.submissions to anon, authenticated;
grant insert, update, delete on public.submissions to authenticated;

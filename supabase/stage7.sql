-- المرحلة 7: الموقع المستقل. جدول الأعمال المنشورة من لوحة الإدارة + مخزن الملفات
create table if not exists public.stories (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 2 and 160),
  author_name text not null default 'محمد عاشور عبد العاطي' check (char_length(author_name) between 2 and 60),
  cat text not null check (cat in ('novella','shortnovel','story','text')),
  series text,
  part int,
  body text not null check (char_length(body) >= 50),
  cover_url text,
  audio_url text not null,
  audio_label text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.stories enable row level security;
drop policy if exists "stories read" on public.stories;
create policy "stories read" on public.stories for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "stories admin write" on public.stories;
create policy "stories admin write" on public.stories for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.stories to anon, authenticated;
grant insert, update, delete on public.stories to authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('stories','stories',true,41943040,array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/x-m4a','audio/ogg','audio/wav'])
on conflict (id) do nothing;
drop policy if exists "stories files admin insert" on storage.objects;
create policy "stories files admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'stories' and public.is_admin());
drop policy if exists "stories files admin delete" on storage.objects;
create policy "stories files admin delete" on storage.objects for delete to authenticated using (bucket_id = 'stories' and public.is_admin());

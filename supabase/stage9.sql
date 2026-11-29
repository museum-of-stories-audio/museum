-- المرحلة 9: أنواع جديدة (رواية، خاطرة، تدوينة) ورفع ملفات Word/PDF في مخزن خاص
alter table public.stories drop constraint if exists stories_cat_check;
alter table public.stories add constraint stories_cat_check check (cat = any (array['novella','shortnovel','story','text','novel','reflection','blog']));
alter table public.stories add column if not exists doc_path text;
alter table public.stories add column if not exists doc_name text;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('manuscripts', 'manuscripts', false, 20971520, array['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = 20971520, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "manuscripts writer insert" on storage.objects;
create policy "manuscripts writer insert" on storage.objects for insert to authenticated with check (bucket_id = 'manuscripts' and (storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text);
drop policy if exists "manuscripts owner or admin select" on storage.objects;
create policy "manuscripts owner or admin select" on storage.objects for select to authenticated using (bucket_id = 'manuscripts' and ((storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text or public.is_admin()));
drop policy if exists "manuscripts owner or admin delete" on storage.objects;
create policy "manuscripts owner or admin delete" on storage.objects for delete to authenticated using (bucket_id = 'manuscripts' and ((storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text or public.is_admin()));
-- سياسة قراءة ملفات الناشر في مخزن stories (كانت مطبّقة من الواجهة)
drop policy if exists "stories files writer select" on storage.objects;
create policy "stories files writer select" on storage.objects for select to authenticated using (bucket_id = 'stories' and (storage.foldername(name))[1] = 'u' and (storage.foldername(name))[2] = auth.uid()::text);

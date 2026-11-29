-- المرحلة 13: حذف ناعم + view الأعمال المنشورة للمدونة
-- رابط الـ webhook (Apps Script) موجود في الدالة delete_story وnotify_admin_new_story في قاعدة البيانات فقط، مش هنا.
alter table public.stories add column if not exists hidden boolean not null default false;
alter table public.stories add column if not exists deleted_at timestamptz;
-- delete_story(p_id bigint): الناشر يحذف عمله، والأدمن أي عمل. بتخفي العمل (hidden) وبتبعت إيميل للأدمن. restore_story(p_id) للأدمن بس.
drop policy if exists "stories read" on public.stories;
create policy "stories read" on public.stories for select using ((published and not hidden) or owner_id=auth.uid() or public.is_admin());
-- view published_works (anon): id,title,kind,excerpt,cover_url,user_id,author_name,author_avatar_url,published_at

create policy stories_admin_select on storage.objects for select to authenticated using (bucket_id='stories' and public.is_admin());

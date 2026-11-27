-- متحف الكتابة: جدول بيانات المستخدم (المفضلة، التقدم، المقروء).
-- الصق الملف كله في Supabase > SQL Editor > Run.
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

-- كل مستخدم يقرأ ويكتب صفه هو بس.
create policy "own row select" on public.user_data
  for select to authenticated using (auth.uid() = user_id);
create policy "own row insert" on public.user_data
  for insert to authenticated with check (auth.uid() = user_id);
create policy "own row update" on public.user_data
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own row delete" on public.user_data
  for delete to authenticated using (auth.uid() = user_id);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger user_data_touch before update on public.user_data
  for each row execute function public.touch_updated_at();

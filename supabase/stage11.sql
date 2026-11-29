-- المرحلة 11: مراجعة الأدمن (قبول/رفض بسبب) للأعمال
alter table public.stories add column if not exists rejected boolean not null default false;
alter table public.stories add column if not exists review_note text not null default '' check (char_length(review_note) <= 500);
create or replace function public.stories_guard() returns trigger language plpgsql set search_path = public as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.rejected := false; new.review_note := '';
    else
      new.published := old.published; new.rejected := old.rejected; new.review_note := old.review_note;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists stories_guard_t on public.stories;
create trigger stories_guard_t before insert or update on public.stories for each row execute function public.stories_guard();

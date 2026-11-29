-- المرحلة 10: ملف الكاتب الشخصي (صورة، غلاف، تعريف أطول). الصور من الرفع الخاص بالمستخدم فقط
alter table public.profiles add column if not exists cover_url text;
alter table public.profiles drop constraint if exists profiles_bio_check;
alter table public.profiles add constraint profiles_bio_check check (char_length(bio) <= 600);
alter table public.profiles drop constraint if exists profiles_img_src_chk;
alter table public.profiles add constraint profiles_img_src_chk check ((avatar_url is null or avatar_url like 'https://injjthjpfjevnlrmezsg.supabase.co/storage/v1/object/public/avatars/' || user_id::text || '/avatar.jpg%') and (cover_url is null or cover_url like 'https://injjthjpfjevnlrmezsg.supabase.co/storage/v1/object/public/avatars/' || user_id::text || '/cover.jpg%')) not valid;

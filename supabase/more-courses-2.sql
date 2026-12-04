-- Run once in Supabase > SQL Editor so progress and certificates work for the seven new courses.
-- Insert-only upsert: adds/updates course rows, deletes nothing.
insert into public.courses (id, lesson_count) values
  ('typescript', 5), ('react', 5), ('linux', 5), ('prompting', 5), ('automation', 5), ('cybersecurity', 5), ('nodejs', 5)
on conflict (id) do update set lesson_count = excluded.lesson_count;

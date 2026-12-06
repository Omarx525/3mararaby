-- 3mararaby v6: the paid side of the site.
--   1. paid_lessons  : lesson bodies for paid tracks, readable only with an active plan
--   2. project_submissions : paid members send a project, the owner reviews it
--   3. certificates.brand : Pro members can put their own brand line on the certificate
-- Run this whole file once in Supabase > SQL Editor. Safe to run again.
-- The lesson content itself is in supabase/paid-content.sql (generated from content/paid-ai-advanced.mjs).

-- 1. The paid course needs a row so progress and certificates can reference it.
insert into public.courses (id, lesson_count) values ('ai-advanced', 9)
on conflict (id) do update set lesson_count = excluded.lesson_count;

-- 2. Lesson bodies for paid tracks. The catalogue and lesson titles live in the
--    app (lib/courses.ts); the bodies live here and only members can read them.
create table if not exists public.paid_lessons (
  course_id text not null references public.courses (id) on delete cascade,
  lesson_index int not null check (lesson_index >= 0),
  content jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (course_id, lesson_index)
);
alter table public.paid_lessons enable row level security;

drop policy if exists "paid lessons for members" on public.paid_lessons;
create policy "paid lessons for members" on public.paid_lessons for select
  using (public.my_plan() is not null);
-- No insert/update/delete policy: content is written by the owner in the SQL editor.

-- 3. Reviewed projects: a Plus/Pro member sends a link, the owner reviews it.
create table if not exists public.project_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text references public.courses (id),
  title text not null check (char_length(title) between 3 and 120),
  url text not null check (char_length(url) between 8 and 400),
  notes text check (char_length(notes) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'reviewed')),
  feedback text check (char_length(feedback) <= 2000),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.project_submissions enable row level security;

drop policy if exists "own projects read" on public.project_submissions;
create policy "own projects read" on public.project_submissions for select using (auth.uid() = user_id);

drop policy if exists "members send projects" on public.project_submissions;
create policy "members send projects" on public.project_submissions for insert
  with check (auth.uid() = user_id and status = 'pending' and public.my_plan() is not null);

create or replace function public.admin_projects()
returns json language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select json_agg(x order by x.created desc) from (
    select s.id, au.email, s.course_id, s.title, s.url, s.notes, s.status, s.feedback,
           to_char(s.created_at, 'YYYY-MM-DD HH24:MI') as created
    from project_submissions s join auth.users au on au.id = s.user_id limit 200) x), '[]'::json);
end $$;
revoke all on function public.admin_projects() from public, anon;
grant execute on function public.admin_projects() to authenticated;

create or replace function public.admin_review_project(p_id uuid, p_feedback text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if p_feedback is null or char_length(trim(p_feedback)) < 5 then raise exception 'feedback too short'; end if;
  update project_submissions
     set status = 'reviewed', feedback = trim(p_feedback), reviewed_at = now()
   where id = p_id;
end $$;
revoke all on function public.admin_review_project(uuid, text) from public, anon;
grant execute on function public.admin_review_project(uuid, text) to authenticated;

-- 4. Pro members can put a brand line (their school, company or page name) on the certificate.
alter table public.certificates add column if not exists brand text check (char_length(brand) <= 60);

create or replace function public.set_certificate_brand(p_course text, p_brand text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if public.my_plan() is distinct from 'pro' then raise exception 'pro plan only'; end if;
  update certificates
     set brand = nullif(trim(p_brand), '')
   where user_id = auth.uid() and course_id = p_course;
  if not found then raise exception 'no certificate for this course yet'; end if;
end $$;
revoke all on function public.set_certificate_brand(text, text) from public, anon;
grant execute on function public.set_certificate_brand(text, text) to authenticated;

-- Public verification now also shows the brand line when the learner set one.
drop function if exists public.verify_certificate(text);
create or replace function public.verify_certificate(p_code text)
returns table (student_name text, course_id text, completed_at timestamptz, issued_at timestamptz, brand text)
language sql
security definer
set search_path = public
as $$
  select student_name, course_id, completed_at, issued_at, brand
  from certificates where code = upper(trim(p_code));
$$;
grant execute on function public.verify_certificate(text) to anon, authenticated;

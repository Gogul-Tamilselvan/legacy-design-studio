-- ============================================================================
-- Aadesh & Associates — projects table
-- Run this in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run on its own (independent of the other SQL files).
-- ============================================================================
--
-- PROJECTS  (portfolio case studies, managed from /admin/projects)
--   slug        stable URL key, e.g. "mr-tharun"
--   name        display title, e.g. "Mr.Tharun"
--   category    e.g. Landscape | Residential | Commercial | Interior
--   location    e.g. Coimbatore
--   year        e.g. "2028" (string; may be a project code)
--   program     hero spec — e.g. "Luxury Villa Design"
--   area        hero spec — e.g. "500" (sq.ft, string)
--   status      hero spec — e.g. Completed | Ongoing | Concept
--   cover       hero background image URL
--   story_image image shown beside the story text
--   description long story / narrative text
--   materials   list of material chips
--   gallery     additional image URLs
--   published   controls public visibility
--   sort        manual ordering (lower = earlier)
-- ============================================================================

create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  category    text not null default 'Residential',
  location    text not null default '',
  year        text not null default '',
  program     text not null default '',
  area        text not null default '',
  status      text not null default 'Completed',
  cover        text not null default '',
  story_image  text not null default '',
  description  text not null default '',
  aspect_ratio text not null default 'aspect-[4/3]',
  head_html    text not null default '',
  materials    text[] not null default '{}',
  gallery      text[] not null default '{}',
  published    boolean not null default true,
  sort         int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists projects_sort_idx      on public.projects (sort, created_at desc);
create index if not exists projects_published_idx on public.projects (published);

alter table public.projects enable row level security;

-- Public site reads only PUBLISHED projects.
drop policy if exists "Public reads published projects" on public.projects;
create policy "Public reads published projects"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- Authenticated admins can read everything (incl. drafts) and write.
drop policy if exists "Admins read all projects" on public.projects;
create policy "Admins read all projects"
  on public.projects
  for select
  to authenticated
  using (true);

drop policy if exists "Admins insert projects" on public.projects;
create policy "Admins insert projects"
  on public.projects
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admins update projects" on public.projects;
create policy "Admins update projects"
  on public.projects
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins delete projects" on public.projects;
create policy "Admins delete projects"
  on public.projects
  for delete
  to authenticated
  using (true);

-- Seed the four real projects (images in /public/projects).
insert into public.projects (slug, name, category, location, year, program, area, status, cover, sort) values
  ('rs-puram-residence',       'RS Puram Residence',       'Residential', 'Coimbatore',   '2025', 'Full Residence', '', 'Completed', '/projects/Coimbatore Rs Puram Full Residence Project.webp', 1),
  ('townhall-sanitary-showroom','Townhall Sanitary Showroom','Commercial', 'Coimbatore',   '2025', 'Showroom Design', '', 'Completed', '/projects/Coimbatore Townhall Sanitary Showroom.webp', 2),
  ('vinoth-residence',         'Vinoth Residence',         'Residential', 'Kovai Pudur',  '2024', 'Residence Design', '', 'Completed', '/projects/Coimbatore Vinoth (Kovai Pudur) Residance.webp', 3),
  ('anupparpalayam-tv-unit',   'Anupparpalayam TV Unit',   'Interior',    'Tirupur',      '2024', 'Custom Interior', '', 'Completed', '/projects/Tirupur Anupparpalayam TV UNIT Project.webp', 4)
on conflict (slug) do nothing;

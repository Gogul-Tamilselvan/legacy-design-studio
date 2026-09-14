-- ============================================================================
-- Aadesh & Associates — seo_pages (custom SEO landing pages)
-- Run this in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run on its own.
-- ============================================================================
--
-- Each row is one landing page reachable at /p/<slug>. Structured sections are
-- stored as JSONB to match the admin editor's shape:
--   seo            { metaTitle, metaDescription, metaKeywords, customHeadHtml }
--   hero           { backgroundImage, heading, subheading, formTitle }
--   why_section    { image, heading, content }
--   about_section  { image, heading, content }
--   content_block1 { heading, content }
--   projects       [ project slug strings ]         -- references public.projects
--   content_block2 { content }
--   testimonials   { enabled, items: [{name,designation,rating,content}] }
--   faq            { enabled, items: [{question,answer}] }
-- ============================================================================

create table if not exists public.seo_pages (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  title          text not null default '',
  published      boolean not null default false,
  seo            jsonb not null default '{}'::jsonb,
  hero           jsonb not null default '{}'::jsonb,
  why_section    jsonb not null default '{}'::jsonb,
  about_section  jsonb not null default '{}'::jsonb,
  content_block1 jsonb not null default '{}'::jsonb,
  projects       jsonb not null default '[]'::jsonb,
  content_block2 jsonb not null default '{}'::jsonb,
  testimonials   jsonb not null default '{"enabled":false,"items":[]}'::jsonb,
  faq            jsonb not null default '{"enabled":false,"items":[]}'::jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists seo_pages_published_idx on public.seo_pages (published);

alter table public.seo_pages enable row level security;

-- Public site reads only PUBLISHED pages.
drop policy if exists "Public reads published seo pages" on public.seo_pages;
create policy "Public reads published seo pages"
  on public.seo_pages
  for select
  to anon, authenticated
  using (published = true);

-- Authenticated admins read everything (incl. drafts) and write.
drop policy if exists "Admins read all seo pages" on public.seo_pages;
create policy "Admins read all seo pages"
  on public.seo_pages
  for select
  to authenticated
  using (true);

drop policy if exists "Admins insert seo pages" on public.seo_pages;
create policy "Admins insert seo pages"
  on public.seo_pages
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admins update seo pages" on public.seo_pages;
create policy "Admins update seo pages"
  on public.seo_pages
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins delete seo pages" on public.seo_pages;
create policy "Admins delete seo pages"
  on public.seo_pages
  for delete
  to authenticated
  using (true);

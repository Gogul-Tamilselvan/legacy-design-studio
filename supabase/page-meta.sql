-- ============================================================================
-- Aadesh & Associates — page_meta table
-- Run this in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run on its own (independent of schema.sql / the leads table).
-- ============================================================================
--
-- PAGE META  (per-page title/description + raw HTML injected into <head>)
-- `id` is the stable page key used by the app: home, about, services,
-- projects, contact. `head_html` holds raw HTML (meta/link/script tags) that
-- is injected into that page's document <head>.
-- ============================================================================

create table if not exists public.page_meta (
  id          text primary key,
  label       text        not null default '',
  path        text        not null default '',
  title       text        not null default '',
  description text        not null default '',
  head_html   text        not null default '',
  published   boolean     not null default true,
  updated_at  timestamptz not null default now()
);

alter table public.page_meta enable row level security;

-- Public site can READ page meta (needed to inject head HTML on public pages).
drop policy if exists "Public can read page_meta" on public.page_meta;
create policy "Public can read page_meta"
  on public.page_meta
  for select
  to anon, authenticated
  using (true);

-- Only authenticated admins may INSERT / UPDATE page meta.
drop policy if exists "Admins insert page_meta" on public.page_meta;
create policy "Admins insert page_meta"
  on public.page_meta
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admins update page_meta" on public.page_meta;
create policy "Admins update page_meta"
  on public.page_meta
  for update
  to authenticated
  using (true)
  with check (true);

-- Seed the five managed pages so the admin has rows to edit.
insert into public.page_meta (id, label, path, title, description) values
  ('home',     'Home Page',     '/',         'Aadesh & Associates — Interior Design & Architecture, Coimbatore', 'Interior design and architecture practice in Coimbatore.'),
  ('about',    'About Page',    '/about',    'About the Studio — Aadesh & Associates', 'The story of Aadesh & Associates and its founder.'),
  ('services', 'Services Page', '/services', 'Services — Aadesh & Associates', 'Full-scope interior design services in Coimbatore.'),
  ('projects', 'Projects Page', '/projects', 'Projects — Aadesh & Associates', 'Selected interior design case studies.'),
  ('contact',  'Contact Page',  '/contact',  'Contact — Aadesh & Associates', 'Get in touch to start your interior design project.')
on conflict (id) do nothing;

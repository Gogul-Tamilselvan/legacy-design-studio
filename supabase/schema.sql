-- ============================================================================
-- Aadesh & Associates — Supabase schema
-- Run this in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- ============================================================================
--
-- ADMIN LOGIN SETUP (email / password)
-- ------------------------------------
-- The /admin area is gated by Supabase email/password auth. To create the
-- admin account:
--   1. Supabase dashboard → Authentication → Providers → ensure "Email" is
--      enabled. For a private admin, turn OFF "Allow new users to sign up"
--      (self-signup) so only invited users exist.
--   2. Authentication → Users → "Add user" → enter the admin email + password,
--      and tick "Auto Confirm User" so no email confirmation is needed.
--   3. Sign in at /admin/login with that email + password.
-- Repeat step 2 for each admin you want. There is no public signup in the app.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- LEADS  (contact-form submissions / sales enquiries)
-- ---------------------------------------------------------------------------

create type public.lead_status as enum ('New', 'Contacted', 'Quote Sent', 'In Progress');

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  email       text        not null,
  phone       text        not null default '',
  type        text        not null default 'Residential',
  status      public.lead_status not null default 'New',
  message     text,
  created_at  timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);

-- Enable Row Level Security.
alter table public.leads enable row level security;

-- Anyone (the public site, using the anon/publishable key) may SUBMIT a lead.
create policy "Public can insert leads"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);

-- READING / UPDATING LEADS — authenticated admins only.
-- Leads contain customer PII, so only signed-in admin users may read, update
-- or delete them. The public site can still INSERT (policy above) so the
-- contact form keeps working for anonymous visitors.

create policy "Read leads"
  on public.leads
  for select
  to authenticated
  using (true);

create policy "Update leads"
  on public.leads
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Delete leads"
  on public.leads
  for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- PAGE META — moved to supabase/page-meta.sql (run that file separately).
-- ---------------------------------------------------------------------------

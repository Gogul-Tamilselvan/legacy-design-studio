-- ============================================================================
-- Migration — add aspect_ratio + head_html to an existing projects table.
-- Run this in the Supabase SQL Editor if you already ran projects.sql before.
-- (Fresh installs get these columns from the updated projects.sql.)
-- ============================================================================

alter table public.projects add column if not exists aspect_ratio text not null default 'aspect-[4/3]';
alter table public.projects add column if not exists head_html    text not null default '';

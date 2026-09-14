-- ============================================================================
-- TEARDOWN — undo everything schema.sql / projects.sql / page-meta.sql created.
-- Run this in the SQL Editor of the project you want to CLEAN UP.
--
-- ⚠️ DESTRUCTIVE: this permanently drops the leads, projects and page_meta
-- tables and ALL their data. Only run it on the wrong/unwanted project.
-- ============================================================================

-- Dropping a table with CASCADE also removes its RLS policies, indexes,
-- constraints and any objects that depend on it.

drop table if exists public.projects  cascade;
drop table if exists public.page_meta cascade;
drop table if exists public.leads     cascade;

-- Custom enum type created for leads.status.
drop type if exists public.lead_status;

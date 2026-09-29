-- ============================================================================
-- Storage bucket for project images. Run in the Supabase SQL Editor.
-- Creates a PUBLIC bucket named "project-images" and policies allowing
-- authenticated admins to upload/update/delete, and anyone to read.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  10485760, -- 10MB limit per image
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read of files in this bucket.
drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-images');

-- Authenticated admins may upload / update / delete files in this bucket.
drop policy if exists "Admins write project images" on storage.objects;
create policy "Admins write project images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Admins update project images" on storage.objects;
create policy "Admins update project images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images')
  with check (bucket_id = 'project-images');

drop policy if exists "Admins delete project images" on storage.objects;
create policy "Admins delete project images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');

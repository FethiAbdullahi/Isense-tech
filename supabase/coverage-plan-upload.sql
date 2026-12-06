-- Phase A: allow clients to upload their own site plans with coverage requests.
-- Run in Supabase SQL editor if the project already exists.

alter table public.coverage_requests
  add column if not exists plan_file_path text,
  add column if not exists plan_file_name text,
  add column if not exists plan_file_mime text,
  add column if not exists scale_note text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-plans',
  'site-plans',
  false,
  10485760,
  array[
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/webp',
    'application/octet-stream',
    'image/vnd.dwg',
    'application/acad',
    'application/dxf',
    'image/vnd.dxf'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public upload site plans" on storage.objects;
create policy "Public upload site plans"
  on storage.objects for insert
  with check (bucket_id = 'site-plans');

drop policy if exists "Admins read site plans" on storage.objects;
create policy "Admins read site plans"
  on storage.objects for select
  using (bucket_id = 'site-plans' and public.is_admin());

drop policy if exists "Admins delete site plans" on storage.objects;
create policy "Admins delete site plans"
  on storage.objects for delete
  using (bucket_id = 'site-plans' and public.is_admin());

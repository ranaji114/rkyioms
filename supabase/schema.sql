-- ===========================================================================
-- RKYIOMS — Supabase schema
-- Run this once in the Supabase SQL editor for the project you deploy against.
-- Then create a Storage bucket named "media" (public read) for uploads.
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Site content: a single JSON document holding settings, homepage, courses,
-- faculty, notices, gallery, fees, documents, management and admissions.
-- Written only by the server using the service-role key.
-- ---------------------------------------------------------------------------
create table if not exists public.site_content (
  id text primary key default 'site' check (id = 'site'),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Public website content is readable by anyone (the site is public).
drop policy if exists "site content is publicly readable" on public.site_content;
create policy "site content is publicly readable"
  on public.site_content for select
  using (true);

-- No insert/update/delete policies: only the service-role key (server) can write.

-- ---------------------------------------------------------------------------
-- Admission enquiries and contact messages. Written and read by the server
-- only; the public form posts to a Next.js route handler, never to Supabase.
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  father_name text not null default '',
  mobile text not null,
  email text not null default '',
  qualification text not null default '',
  course text not null default '',
  address text not null default '',
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  admin_note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

alter table public.enquiries enable row level security;

-- Deliberately no policies: anon/authenticated roles cannot read or insert.
-- The service-role key bypasses RLS and is used only inside server code.

-- ---------------------------------------------------------------------------
-- Storage: create a public bucket for gallery images and PDFs.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Public read access to uploaded media. Uploads are performed server-side with
-- the service-role key, so no insert/update policy is required.
drop policy if exists "media is publicly readable" on storage.objects;
create policy "media is publicly readable"
  on storage.objects for select
  using (bucket_id = 'media');

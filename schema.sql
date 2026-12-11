-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.recipients (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  case_number text not null unique,
  pin_hash text not null,
  letter_title text,
  letter_content text,
  signature text default 'With love, Abe ♡',
  closing_message text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.recipients(id) on delete cascade,
  storage_path text not null,
  caption text,
  description text,
  taken_at date,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.recipients enable row level security;
alter table public.photos enable row level security;

-- No public policies are intentionally created. All recipient content is fetched
-- by server routes using the service-role key after validating the signed session.
-- Keep the service-role key server-only.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('recipient-photos','recipient-photos',false,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- Seven placeholder profiles. Set each PIN through the admin dashboard after
-- creating the first admin account in Supabase Authentication.
insert into public.recipients (display_name,case_number,pin_hash,letter_title)
values
('Recipient 1','CASE #001','!','A little story about you and me.'),
('Recipient 2','CASE #002','!','A little story about you and me.'),
('Recipient 3','CASE #003','!','A little story about you and me.'),
('Recipient 4','CASE #004','!','A little story about you and me.'),
('Recipient 5','CASE #005','!','A little story about you and me.'),
('Recipient 6','CASE #006','!','A little story about you and me.'),
('Recipient 7','CASE #007','!','A little story about you and me.')
on conflict (case_number) do nothing;

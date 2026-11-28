-- MK Traders E-Waste Recycling - Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor when connecting a Supabase project.

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  enquiry_type text not null check (enquiry_type in ('pickup_request', 'quotation', 'itad', 'copper_cable', 'general')),
  company_name text not null,
  contact_person text not null,
  phone text not null,
  email text not null,
  city_location text not null,
  material_category text not null,
  estimated_quantity text not null,
  pickup_preferred_date text,
  message text,
  source_page text not null default '/',
  status text not null default 'new' check (status in ('new', 'in_review', 'quoted', 'scheduled', 'completed', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);
create index if not exists enquiries_type_idx on public.enquiries (enquiry_type);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- Enable Row Level Security
alter table public.enquiries enable row level security;

-- Public visitors can insert enquiries via API or anon key, but cannot read others' enquiries
drop policy if exists "Allow public enquiry submission" on public.enquiries;
create policy "Allow public enquiry submission"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Authenticated admin users can view and manage all enquiries
drop policy if exists "Allow authenticated admins to select enquiries" on public.enquiries;
create policy "Allow authenticated admins to select enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated admins to update enquiries" on public.enquiries;
create policy "Allow authenticated admins to update enquiries"
  on public.enquiries
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Allow authenticated admins to delete enquiries" on public.enquiries;
create policy "Allow authenticated admins to delete enquiries"
  on public.enquiries
  for delete
  to authenticated
  using (true);

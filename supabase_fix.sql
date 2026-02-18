-- WARNING: This will delete all existing data in this table.
-- Drop the table if it already exists so we can start fresh with the correct schema and policies.
drop table if exists public.cohort_leads;

-- Create the table for storing cohort leads
create table public.cohort_leads (
  id uuid not null default gen_random_uuid (),
  created_at timestamp with time zone not null default now(),
  
  -- Contact Details
  first_name text not null,
  last_name text not null,
  mobile_number text not null,
  email text not null,
  
  -- Business Profile
  business_name text not null,
  niche text not null,
  website_url text,
  instagram_url text,
  linkedin_url text,
  youtube_url text,
  
  -- Qualification
  years_in_business text not null,
  monthly_revenue text not null,
  
  -- Goals
  biggest_challenge text,
  primary_goal text,
  
  -- Status
  status text not null default 'new', -- new, contacted, qualified, rejected, enrolled
  
  constraint cohort_leads_pkey primary key (id)
);

-- Enable Row Level Security (RLS)
alter table public.cohort_leads enable row level security;

-- Create policy to allow anonymous inserts (for the public form)
create policy "Allow public inserts"
on public.cohort_leads
for insert
to anon
with check (true);

-- Create policy to allow admins to view all data
create policy "Allow read access for all"
on public.cohort_leads
for select
to anon
using (true);

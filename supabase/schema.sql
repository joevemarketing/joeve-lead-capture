-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Admin Users Table
create table public.admin_users (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  role text default 'admin',
  created_at timestamptz default now()
);

alter table public.admin_users enable row level security;

-- Policy: Admins can view their own profile
create policy "Admins can view own profile"
  on public.admin_users for select
  using ( auth.uid() = id );

-- 2. Leads Table
create table public.leads (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamptz default now(),
  source text default 'event_2025',
  
  -- Contact & Company
  name text not null,
  job_title text,
  email text not null,
  phone text,
  company_name text not null,
  company_type text,
  country text,
  website_url text,
  website_profile_info text,
  business_card_url text,
  
  -- Business Profile
  main_product_categories text[],
  primary_market_focus text,
  
  -- Objectives
  objectives text[],
  objectives_other text,
  
  -- Pain Points
  pain_points text[],
  pain_points_description text,
  
  -- AI Solution Interests
  interested_in_ai_video boolean default false,
  interested_in_ai_visuals boolean default false,
  interested_in_smart_chatbot boolean default false,
  interested_in_webapp_experiences boolean default false,
  interested_in_ai_strategy_consulting boolean default false,
  interest_notes text,
  
  -- Timeline & Budget
  implementation_timeline text,
  budget_range text,
  
  -- Internal Use
  internal_priority text default 'warm',
  internal_notes text,
  
  -- Public Diagnostic Access
  public_view_token text unique default encode(uuid_send(uuid_generate_v4()), 'hex')
);

alter table public.leads enable row level security;

-- Policy: Anyone can insert leads (Public Form)
create policy "Public can insert leads"
  on public.leads for insert
  with check ( true );

-- Policy: Public can read lead only via token (handled via backend/RPC usually, but here we allow select if token matches?)
-- Actually, we'll use a function or just RLS that allows select if the user knows the token?
-- Better: Admin users can select all. Public cannot select directly via standard API unless we expose a specific view or function.
-- For simplicity in this app, we might use a secure backend client (Service Role) for fetching by token, OR we allow reading if you know the ID/Token (security by obscurity).
-- Let's restrict to Admins only for direct select, and use a Postgres function for public retrieval by token to be safe.

create policy "Admins can view all leads"
  on public.leads for select
  using ( exists (select 1 from public.admin_users where id = auth.uid()) );

create policy "Admins can update leads"
  on public.leads for update
  using ( exists (select 1 from public.admin_users where id = auth.uid()) );

-- 3. Diagnostics Table
create table public.diagnostics (
  id uuid default uuid_generate_v4() primary key,
  lead_id uuid references public.leads(id) on delete cascade not null,
  created_at timestamptz default now(),
  
  -- Scores
  score_branding integer,
  score_business_strategy integer,
  score_marketing_plan integer,
  score_seo integer,
  score_social_presence integer,
  score_content_velocity integer,
  score_ai_readiness integer,
  
  -- Notes
  summary_overall text,
  notes_branding text,
  notes_business_strategy text,
  notes_marketing_plan text,
  notes_seo text,
  notes_social_presence text,
  notes_ai_readiness text,
  recommended_services text,
  
  -- Export Meta
  pdf_generated_url text
);

alter table public.diagnostics enable row level security;

create policy "Admins can view all diagnostics"
  on public.diagnostics for select
  using ( exists (select 1 from public.admin_users where id = auth.uid()) );

-- Storage Bucket Setup (Instructional)
-- insert into storage.buckets (id, name, public) values ('business_cards', 'business_cards', true);
-- create policy "Public can upload business cards" on storage.objects for insert with check ( bucket_id = 'business_cards' );
-- create policy "Public can view business cards" on storage.objects for select using ( bucket_id = 'business_cards' );

-- Function to get lead by token (Public Access)
create or replace function get_lead_by_token(token_input text)
returns table (
  lead_data json,
  diagnostic_data json
)
security definer
as $$
declare
  l_record public.leads;
  d_record public.diagnostics;
begin
  select * into l_record from public.leads where public_view_token = token_input;
  
  if l_record.id is null then
    return;
  end if;
  
  select * into d_record from public.diagnostics where lead_id = l_record.id;
  
  return query select row_to_json(l_record), row_to_json(d_record);
end;
$$ language plpgsql;

-- =============================================
-- Admin access control migration
-- Run this in the Supabase SQL Editor
-- =============================================

-- 1. Create allowed_admins table
create table if not exists allowed_admins (
  id bigint generated always as identity primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- 2. Enable RLS
alter table allowed_admins enable row level security;

-- 3. Anyone can check if an email is in the list (needed for login check)
create policy "Anyone can read allowed_admins"
  on allowed_admins for select
  using (true);

-- 4. Only admins can manage the list (via Supabase Dashboard or SQL Editor)
-- No insert/update/delete policies for regular users

-- 5. Update tenders RLS policies to only allow admins
-- First drop existing write policies
drop policy if exists "Authenticated users can insert tenders" on tenders;
drop policy if exists "Authenticated users can update tenders" on tenders;
drop policy if exists "Authenticated users can delete tenders" on tenders;

-- Recreate with admin check
create policy "Admins can insert tenders"
  on tenders for insert
  to authenticated
  with check (
    auth.jwt() ->> 'email' in (select email from allowed_admins)
  );

create policy "Admins can update tenders"
  on tenders for update
  to authenticated
  using (
    auth.jwt() ->> 'email' in (select email from allowed_admins)
  )
  with check (
    auth.jwt() ->> 'email' in (select email from allowed_admins)
  );

create policy "Admins can delete tenders"
  on tenders for delete
  to authenticated
  using (
    auth.jwt() ->> 'email' in (select email from allowed_admins)
  );

-- =============================================
-- 6. Add your admin emails here
-- Example:
-- insert into allowed_admins (email) values ('your-email@example.com');
-- =============================================

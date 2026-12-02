-- Run this one-time upgrade in Supabase SQL Editor.
-- It adds a private, per-user, per-month budget settings table.
create table if not exists public.monthly_budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  month text not null check (month ~ '^[0-9]{4}-[0-9]{2}$'),
  income numeric(12,2) not null default 0 check (income >= 0),
  needs_pct numeric(5,2) not null default 70,
  wants_pct numeric(5,2) not null default 10,
  savings_pct numeric(5,2) not null default 20,
  workdays integer not null default 23 check (workdays between 0 and 31),
  opening_tng numeric(12,2) not null default 0 check (opening_tng >= 0),
  categories jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id, month)
);
alter table public.monthly_budgets enable row level security;
drop policy if exists "own monthly budgets" on public.monthly_budgets;
create policy "own monthly budgets" on public.monthly_budgets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.monthly_budgets to authenticated;

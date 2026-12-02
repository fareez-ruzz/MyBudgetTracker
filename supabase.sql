-- Run this in Supabase SQL Editor. Each user's data is isolated by Row Level Security.
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  category text not null,
  note text default '',
  spent_on date not null default current_date,
  created_at timestamptz not null default now()
);
create table if not exists public.tng_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  entry_type text not null check (entry_type in ('topup','toll')),
  note text default '',
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);
create table if not exists public.savings_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  entry_type text not null check (entry_type in ('deposit','withdrawal')),
  note text default '',
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);
alter table public.transactions enable row level security;
alter table public.tng_entries enable row level security;
alter table public.savings_entries enable row level security;
create policy "own transactions" on public.transactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own tng entries" on public.tng_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own savings entries" on public.savings_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Monthly budget settings (run this section if the original setup was already completed).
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
grant select, insert, update, delete on public.monthly_budgets to authenticated;

-- Initial schema for DevToolbox Pro
-- Run this migration in Supabase SQL Editor or via `supabase db push`

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists "pgcrypto" with schema extensions;

-- Profiles table, linked to auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Subscriptions table
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade unique,
  stripe_customer_id text not null,
  stripe_subscription_id text,
  plan text not null default 'free' check (plan in ('free', 'pro_monthly', 'pro_yearly')),
  status text not null default 'active' check (status in ('active', 'canceled', 'past_due', 'incomplete')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- API Keys table
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  key_hash text not null,
  prefix text not null,
  name text not null default 'Default',
  last_used_at timestamptz,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_api_keys_key_hash on public.api_keys(key_hash);
create index if not exists idx_api_keys_user_id on public.api_keys(user_id);

-- Usage logs table
create table if not exists public.usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tool_id text not null,
  is_api_call boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_usage_logs_user_tool_date
  on public.usage_logs(user_id, tool_id, created_at);

-- Saved configs table (Pro feature)
create table if not exists public.saved_configs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tool_id text not null,
  name text not null,
  config jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_saved_configs_user_id on public.saved_configs(user_id);

-- ===== Row Level Security =====

-- Profiles: users can read all profiles, update only their own
alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Subscriptions: users can read only their own
alter table public.subscriptions enable row level security;

create policy "Users can view own subscription"
  on public.subscriptions for select using (auth.uid() = user_id);

-- API Keys: users can CRUD their own
alter table public.api_keys enable row level security;

create policy "Users can view own keys"
  on public.api_keys for select using (auth.uid() = user_id);

create policy "Users can create own keys"
  on public.api_keys for insert with check (auth.uid() = user_id);

create policy "Users can update own keys"
  on public.api_keys for update using (auth.uid() = user_id);

create policy "Users can delete own keys"
  on public.api_keys for delete using (auth.uid() = user_id);

-- Usage logs: users can view their own
alter table public.usage_logs enable row level security;

create policy "Users can view own usage"
  on public.usage_logs for select using (auth.uid() = user_id);

create policy "Users can insert own usage"
  on public.usage_logs for insert with check (auth.uid() = user_id);

-- Saved configs: users can CRUD their own
alter table public.saved_configs enable row level security;

create policy "Users can view own configs"
  on public.saved_configs for select using (auth.uid() = user_id);

create policy "Users can create own configs"
  on public.saved_configs for insert with check (auth.uid() = user_id);

create policy "Users can update own configs"
  on public.saved_configs for update using (auth.uid() = user_id);

create policy "Users can delete own configs"
  on public.saved_configs for delete using (auth.uid() = user_id);

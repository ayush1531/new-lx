-- Run via Supabase SQL editor or: supabase db push (after supabase link)
-- Stores extended signup fields; populated from auth.users raw_user_meta_data on signup.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  title text,
  first_name text,
  last_name text,
  phone_code text,
  phone text,
  dob_month text,
  subscribe_newsletter boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_email_idx on public.profiles (email);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profiles (
    id,
    email,
    title,
    first_name,
    last_name,
    phone_code,
    phone,
    dob_month,
    subscribe_newsletter
  )
  values (
    new.id,
    new.email,
    nullif(trim(meta ->> 'title'), ''),
    nullif(trim(meta ->> 'first_name'), ''),
    nullif(trim(meta ->> 'last_name'), ''),
    nullif(trim(meta ->> 'phone_code'), ''),
    nullif(trim(meta ->> 'phone'), ''),
    nullif(trim(meta ->> 'dob_month'), ''),
    case lower(coalesce(meta ->> 'subscribe_newsletter', 'false'))
      when 'true' then true
      else false
    end
  )
  on conflict (id) do update set
    email = excluded.email,
    title = coalesce(public.profiles.title, excluded.title),
    first_name = coalesce(public.profiles.first_name, excluded.first_name),
    last_name = coalesce(public.profiles.last_name, excluded.last_name),
    phone_code = coalesce(public.profiles.phone_code, excluded.phone_code),
    phone = coalesce(public.profiles.phone, excluded.phone),
    dob_month = coalesce(public.profiles.dob_month, excluded.dob_month),
    subscribe_newsletter = excluded.subscribe_newsletter,
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

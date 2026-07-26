-- profiles: one row per auth user, holds app-level identity + role + soft-remove state
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null default 'USER' check (role in ('ADMIN', 'USER')),
  deactivated_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- auto-create a profile row when a new auth user is created (invite accept / first signup)
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'USER')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- SELECT: a user reads their own row; an admin reads all rows
create policy "profiles_select" on public.profiles for select
  using (
    auth.uid() = id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'ADMIN')
  );

-- UPDATE: a user updates only their own full_name (role/deactivated_at excluded below);
-- an admin updates any row including role/deactivated_at
create policy "profiles_update_self" on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
    and deactivated_at is not distinct from (select p.deactivated_at from public.profiles p where p.id = auth.uid())
  );

create policy "profiles_update_admin" on public.profiles for update
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'ADMIN'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'ADMIN'));

-- DELETE: admin only (soft-remove is the product-level path via deactivated_at; this is a DB-level backstop)
create policy "profiles_delete_admin" on public.profiles for delete
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'ADMIN'));

-- first-admin bootstrap (run manually once, after the first user signs up):
-- update public.profiles set role = 'ADMIN' where id = '<first-user-uuid>';

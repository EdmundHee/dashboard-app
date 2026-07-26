-- 0001's policies queried public.profiles from inside a policy ON public.profiles,
-- which re-triggers the same policy on every row check -> infinite recursion (42P17).
-- Fix: move the admin check into a security-definer function. Definer functions run
-- as the function owner (bypasses RLS on the table it reads), so the lookup inside
-- doesn't re-enter the calling policy.

create function public.is_admin(uid uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.profiles where id = uid and role = 'ADMIN');
$$;

drop policy "profiles_select" on public.profiles;
drop policy "profiles_update_self" on public.profiles;
drop policy "profiles_update_admin" on public.profiles;
drop policy "profiles_delete_admin" on public.profiles;

create policy "profiles_select" on public.profiles for select
  using (auth.uid() = id or public.is_admin(auth.uid()));

create policy "profiles_update_self" on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
    and deactivated_at is not distinct from (select p.deactivated_at from public.profiles p where p.id = auth.uid())
  );

create policy "profiles_update_admin" on public.profiles for update
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

create policy "profiles_delete_admin" on public.profiles for delete
  using (public.is_admin(auth.uid()));

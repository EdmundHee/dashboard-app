Project: [[DashboardApp]]

# Module: RBAC

## Purpose
Restrict admin-only actions (user management) to Admin role, while all logged-in users share same dashboard/settings access. Two-tier only — keep simple.

## Scope (v1)
- Fixed roles: `ADMIN`, `USER` — no custom/granular roles
- Route guard: `/admin/*` requires `ADMIN`
- Data guard: DB-level enforcement via RLS, not just UI hiding

## Explicitly out of scope
- Custom/granular roles beyond Admin/User — deferred
- Per-resource permission grants — deferred
- Audit log of role changes — deferred (Admin module also excludes this)

## Data model
- `role` column on `public.profiles`, type enum or text check constraint: `'ADMIN' | 'USER'`, default `'USER'`
- RLS policies on `profiles`:
  - `SELECT`: user can read own row; admin can read all rows (policy checks `auth.uid() = id OR (select role from profiles where id = auth.uid()) = 'ADMIN'`)
  - `UPDATE`: user can update own `full_name` only (not own `role`); admin can update any row including `role`
  - `DELETE`: admin only
- Any future tables (e.g. dashboard config) inherit same admin-override pattern if row-level restriction needed

## User experience flow
1. Logged-in user (any role) navigates app freely to `/dashboard`, `/settings`
2. User (role `USER`) manually navigates to `/admin` → Next.js middleware checks session + role from `profiles` → role is not `ADMIN` → redirected to `/dashboard` with toast "You don't have access to that page" (or 403 page)
3. User (role `ADMIN`) navigates to `/admin` → middleware confirms role → page renders normally
4. Admin nav link only rendered in UI for `ADMIN` role (defense in depth — middleware is source of truth, UI hiding is just polish)
5. If DB is queried directly (bypassing app) with a `USER`'s session token, RLS policy still blocks writing another user's `role` — no reliance on app-layer checks alone

## Open questions / decisions needed later
- Should first-ever user (org bootstrap) auto-become `ADMIN`? Needs a one-time seeding decision since Admin module's invite flow assumes an admin already exists to send invites.
- 403 page vs silent redirect — pick one UX pattern and reuse everywhere role fails.

Project: [[DashboardApp]]

# Module: Admin

## Purpose
Give admins control over who's on team and what role they have, without needing DB access. User management only in v1 — no broader admin config surface.

## Scope (v1)
- List all users
- Invite new user (by email)
- Change a user's role (`USER` ↔ `ADMIN`)
- Remove a user

## Explicitly out of scope
- Audit log of admin actions — deferred
- Data-source configuration UI — deferred (no real data source yet, ties to [Dashboard](03-dashboard.md) deferred item)
- Bulk actions (bulk invite, bulk remove) — not requested, single-user actions only

## Data model
- Reads from `public.profiles` (joined conceptually with `auth.users` for email/last-login if needed) — admin-only `SELECT` via RLS policy from [RBAC](02-rbac.md)
- **Invite**: `supabase.auth.admin.inviteUserByEmail(email)` — requires Supabase **service role key**, must run server-side only (Next.js route handler / server action), never exposed to client
- **Role change**: `UPDATE profiles SET role = ... WHERE id = ...` — allowed by admin RLS policy
- **Remove**: decision needed — hard delete (`auth.admin.deleteUser`, cascades to `profiles` via FK) vs soft-remove (add `deactivated_at` column, block login without deleting data). See open question below.

## User experience flow
1. Admin navigates to `/admin` (nav link only visible to `ADMIN` role) → sees `/admin/users` table: name, email, role, status
2. **Invite**: clicks "Invite user" → modal/form with email field → submit → server action calls `inviteUserByEmail` → Supabase sends invite email → new row appears in table with status "Pending" until user accepts and sets password
3. **Change role**: clicks role dropdown next to a user → selects new role → confirm → `profiles.role` updated → table reflects change immediately
4. **Remove**: clicks "Remove" next to a user → confirmation dialog ("Remove [name]? This cannot be undone" or similar depending on hard/soft delete decision) → confirm → user removed from list
5. Admin cannot change own role via this UI (prevent accidental self-lockout) or remove self — button disabled/hidden on own row

## Open questions / decisions needed later
- Hard delete vs soft-remove (deactivate) for "Remove user" — hard delete is simpler but destroys history; soft-remove is safer but adds a status column + login-block check. **Recommend soft-remove** (deactivate) given small team, low volume, and reversibility value.
- First-admin bootstrap: since invite flow requires an existing admin, how does the very first user get `ADMIN` role? Needs a one-time manual DB update or seed script — not a UI flow.
- Self-signup vs invite-only interacts directly with this module (see [Auth](01-auth.md) open questions) — if invite-only is chosen, this module becomes the *only* way new users join.

Project: [[DashboardApp]]

# Module: Auth

## Purpose
Gate access to whole app. Only known team members reach dashboard/settings/admin. Single org, no self-serve public signup expected — but decision on this deferred below.

## Scope (v1)
- Login via email + password (Supabase Auth)
- Logout
- Session persisted across page loads/server requests (Supabase SSR cookie-based session)
- Route protection: unauthenticated users redirected to `/login` on any protected route

## Explicitly out of scope
- Alerts/notifications (email on login etc.) — deferred, whole app
- Multi-tenant / org switching — single org only
- OAuth/social login — not requested, email+password only
- Granular permission scopes beyond Admin/User — RBAC module handles role, not auth

## Data model
- `auth.users` — Supabase-managed table, owns email + hashed password. No custom password handling code written.
- `public.profiles` — app-owned table, one row per user, FK `id references auth.users.id`. Holds `full_name`, `role`, `created_at`. Row auto-created via Postgres trigger on `auth.users` insert (standard Supabase pattern).
- No RLS needed on `auth.users` (Supabase manages it). `profiles` RLS covered in [RBAC](02-rbac.md).

## User experience flow
1. User lands on `/login` (unauthenticated visit to any protected route redirects here, `?redirect=` preserves original destination)
2. Enters email + password, submits
3. Next.js server action / route handler calls `supabase.auth.signInWithPassword()`
4. **Success**: Supabase sets session cookie via `@supabase/ssr` → redirect to `/dashboard` (or preserved `redirect` param)
5. **Failure (wrong credentials)**: inline error "Invalid email or password", form stays populated (email only, password cleared)
6. **Failure (unconfirmed email, if confirmation enabled)**: message "Check your email to confirm your account"
7. Logged-in user clicks "Log out" in nav → `supabase.auth.signOut()` → session cleared → redirect to `/login`
8. Session expiry mid-use: middleware detects invalid/expired session on next navigation → redirect to `/login` with `?redirect=` back to where they were

## Open questions / decisions needed later
- **Self-signup vs Admin-invite-only**: brainstorm doc says "signup/login" but Admin module also has "invite user." Two options:
  - (a) Admin-only invite flow (Supabase `auth.admin.inviteUserByEmail`) — no public signup page, tighter control, fits "small internal team." **Recommended** given team is fixed/small.
  - (b) Open self-signup page (`supabase.auth.signUp()`) — anyone with link can join as `USER`.
  - Decide before building; affects whether `/signup` route exists at all.
- Email confirmation required before first login? Affects step 6 above.
- Password reset ("forgot password") flow — not explicitly requested in brainstorm doc; likely needed regardless of (a)/(b) choice above.

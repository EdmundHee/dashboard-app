# Tracker

Internal APM + KPI dashboard. Next.js App Router + Supabase Auth/Postgres. See `docs/` for module specs.

## Setup

1. `npm install`
2. Create a Supabase project.
3. Run the `supabase/migrations/*.sql` files against it, in order (SQL editor or `supabase db push`).
4. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Project Settings → API
   - `SUPABASE_SERVICE_ROLE_KEY` — same page, **server-only**, used for inviting/removing users
5. In Supabase Auth settings, enable email invites and set the redirect URL to `<your-app-url>/signup` (accept-invite screen) and `<your-app-url>/login` (password reset).
6. `npm run dev`

## First admin

The invite flow requires an admin to already exist, so the very first user can't be invited. Sign up isn't public — instead:

1. Manually invite yourself from the Supabase dashboard (Auth → Users → Invite), or run `supabase.auth.admin.inviteUserByEmail` once from the SQL/JS console.
2. After accepting the invite (this creates your `profiles` row via the `on_auth_user_created` trigger), promote yourself:
   ```sql
   update public.profiles set role = 'ADMIN' where id = '<your-user-uuid>';
   ```
3. From then on, use `/admin/users` → Invite user to bring on the rest of the team.

## Routes

| Route | Access |
|---|---|
| `/login` | Public |
| `/signup?token=...` | Invite link only (redirected from email) |
| `/forgot-password` | Public |
| `/dashboard` | Any logged-in user |
| `/settings` | Any logged-in user |
| `/admin/users` | Admin only (`middleware.ts` + RLS both enforce this) |
| `/access-denied` | Shown to non-admins hitting `/admin/*` |

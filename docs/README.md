# Dashboard App — Module Docs

Internal small-team dashboard: application performance (APM-style) + business KPI view, with auth, RBAC, user settings, and admin user management. Single org, no multi-tenant.

## Stack

- **Frontend/Backend**: Next.js (App Router, React, full-stack)
- **Auth**: Supabase Auth, email + password provider
- **Database**: Supabase Postgres
- **Client**: `@supabase/supabase-js` + `@supabase/ssr` (server/client session handling in Next.js)
- **RBAC**: `role` column on `profiles` table (`ADMIN` | `USER`), enforced via Postgres Row Level Security + Next.js middleware route guards
- **Performance data**: mock/generated for v1 (both APM metrics and KPIs), abstracted behind a fetch layer so a real source (Datadog/Grafana/custom) can swap in later without restructuring

## Modules

1. [Auth](01-auth.md) — login/logout, session handling
2. [RBAC](02-rbac.md) — role-based route/data access
3. [Dashboard](03-dashboard.md) — mock APM + KPI widgets
4. [Settings](04-settings.md) — user profile, password change
5. [Admin](05-admin.md) — user management (invite, role change, remove)

## Deferred (not v1)

Real data source integration, alerting/notifications, granular roles beyond Admin/User, org-level settings, audit logs, multi-tenant support.

Source: `brainstorm-the-requirements-curious-meteor.md`

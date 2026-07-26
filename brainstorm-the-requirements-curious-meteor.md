---
source: ~/.claude/plans/brainstorm-the-requirements-curious-meteor.md
project: DashboardApp
original_mtime: 2026-07-25 00:00:00
---

Project: [[DashboardApp]]

# Dashboard App MVP — Auth, RBAC, Settings, Admin, Mock APM/KPI View

## Context
Fresh empty repo. Goal: internal small-team dashboard showing application performance data (both APM-style metrics and business KPIs). Real data source (Datadog/Grafana/custom collector) not decided yet — v1 uses mock data so UI/auth/permissions can be built and demoed now, with real ingestion swapped in later without restructuring the app.

## Confirmed Requirements
- **Users**: small internal team, single org (no multi-tenant complexity)
- **Auth**: email + password login
- **Roles**: fixed two-tier — Admin / User
- **Settings module**: user-level only (profile, preferences) — no org/dashboard-widget settings in v1
- **Admin module**: user management only (invite/remove users, assign role) — no audit log, no data-source config UI in v1
- **Performance data**: mock/fake data for v1; both APM-style (latency, error rate, uptime) and KPI-style metrics shown
- **Alerts/notifications**: explicitly out of scope for v1
- **Stack**: Next.js (React, full-stack) + PostgreSQL + Prisma + NextAuth (Credentials provider)

## Modules (v1 scope)
1. **Auth** — signup/login/logout via NextAuth Credentials, hashed passwords, session-based route protection
2. **RBAC** — `role` field on User (`ADMIN` | `USER`), middleware/guard to restrict admin routes
3. **Dashboard** — mock APM + KPI widgets (charts/stat tiles), same for all logged-in users
4. **Settings** — user profile page (name, email, password change)
5. **Admin** — user list, invite user, change role, remove user (Admin-only route)

## Explicitly deferred (not v1)
- Real data source integration (Datadog/Grafana/custom collector)
- Alerting/notifications
- Custom/granular roles beyond Admin/User
- Org-level or dashboard-widget-level settings
- Audit logs
- Multi-tenant support

## Next step
This session only brainstormed requirements — no code, no scaffolding yet. Next conversation: turn this into an implementation plan (data model, routes, folder structure, mock data shape) before writing code.

Project: [[DashboardApp]]

# UI Page Guide

Every screen needed for v1, derived from the 5 module docs. Confirmed pages only — undecided pages listed separately at bottom.

## Overview

| Route | Module | Access | Purpose |
|---|---|---|---|
| `/login` | [Auth](01-auth.md) | Public | Email + password login form |
| `/dashboard` | [Dashboard](03-dashboard.md) | Any logged-in user | APM + KPI mock widgets, default landing page after login |
| `/settings` | [Settings](04-settings.md) | Any logged-in user | Edit name/email, change password |
| `/admin/users` | [Admin](05-admin.md) | Admin only | User list, invite/role-change/remove actions |
| Access-denied (403) | [RBAC](02-rbac.md) | Non-admin hitting `/admin/*` | Blocks entry, message + link back to `/dashboard` |

## Per-page detail

### `/login`
- **Layout**: no nav (unauthenticated), centered form, app name/logo
- **Elements**: email field, password field, submit button, inline error area
- **States**: default, submitting, error (invalid credentials — "Invalid email or password"), error (unconfirmed email, if enabled)
- **Maps to**: [01-auth.md](01-auth.md) UX flow steps 1–6

### `/dashboard`
- **Layout**: full nav visible (Dashboard, Settings, Admin-if-role, Logout)
- **Elements**: APM section (latency, error rate, uptime stat tiles/charts), KPI section (business metric stat tiles/charts)
- **States**: loaded (server-rendered), optional skeleton if client-fetched — no empty/error state expected since data is mocked/generated
- **Maps to**: [03-dashboard.md](03-dashboard.md) UX flow steps 1–5

### `/settings`
- **Layout**: full nav visible
- **Elements**: profile form (name, email fields), separate password-change form (new password, confirm password, possibly current-password re-auth field)
- **States**: default (pre-filled), submitting, success ("Profile updated" / "Password updated" / "Check your new email to confirm the change"), inline validation errors (weak password, invalid email format)
- **Maps to**: [04-settings.md](04-settings.md) UX flow steps 1–6

### `/admin/users`
- **Layout**: full nav visible, only reachable by `ADMIN` role
- **Elements**: user table (name, email, role, status columns), "Invite user" button, per-row role dropdown, per-row "Remove" button
- **Invite flow** (modal/form on this page, not a separate route): email input field, submit → new row appears with status "Pending"
- **Remove flow**: confirmation dialog before action executes
- **Guardrail**: admin's own row has role-dropdown and Remove button disabled/hidden (no self-lockout, no self-removal)
- **States**: loaded, empty (no users beyond self — unlikely but possible), inviting (submitting), role-change confirm, remove-confirm
- **Maps to**: [05-admin.md](05-admin.md) UX flow steps 1–5

### Access-denied (403)
- **Layout**: no nav or minimal nav, centered message
- **Elements**: "You don't have access to that page" message, link back to `/dashboard`
- **Trigger**: `USER` role navigating to `/admin/*` (middleware redirect target — could also be a straight redirect to `/dashboard` with a toast instead of a dedicated page; see open question in [02-rbac.md](02-rbac.md))
- **Maps to**: [02-rbac.md](02-rbac.md) UX flow step 2

## Shared layout/nav

Persistent across all logged-in pages (`/dashboard`, `/settings`, `/admin/users`):
- Nav links: Dashboard, Settings, Admin (Admin link rendered only when `role = ADMIN`, per [02-rbac.md](02-rbac.md))
- Logout button/link — triggers `supabase.auth.signOut()`, redirects to `/login`
- No nav on `/login` (unauthenticated) or access-denied page

## Pending pages (not yet committed)

Not built until the linked open questions are resolved:
- **`/signup`** — only needed if self-signup is chosen over admin-invite-only; see [01-auth.md](01-auth.md) open questions
- **`/forgot-password`** — password reset flow not explicitly scoped in brainstorm doc; see [01-auth.md](01-auth.md) open questions

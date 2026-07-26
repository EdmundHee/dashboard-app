Project: [[DashboardApp]]

# Module: Settings

## Purpose
Let each user manage their own profile info and credentials without needing an admin. User-level only — no org or dashboard-wide config in v1.

## Scope (v1)
- View/edit own profile: name, email
- Change own password

## Explicitly out of scope
- Org-level settings — deferred
- Dashboard-widget-level settings/customization — deferred
- Notification preferences — deferred (alerts out of scope entirely)

## Data model
- `full_name` on `public.profiles` — editable by owner (per RLS policy in [RBAC](02-rbac.md))
- Email change and password change go through `auth.users` via Supabase Auth API (`supabase.auth.updateUser()`), not direct table writes
- No new tables needed

## User experience flow
1. User navigates to `/settings` from nav menu
2. Sees form pre-filled with current name + email
3. **Edit name**: change field, submit → `profiles.full_name` updated → confirmation message "Profile updated"
4. **Change email**: change field, submit → `supabase.auth.updateUser({ email })` → Supabase sends confirmation link to new address → message "Check your new email to confirm the change" (email not switched until confirmed)
5. **Change password**: separate form/section, enter new password (+ confirm field) → `supabase.auth.updateUser({ password })` → success message "Password updated"; if Supabase requires recent re-authentication for this action, prompt user to re-enter current password first
6. Validation errors (weak password, invalid email format) shown inline before submit

## Open questions / decisions needed later
- Does Supabase project config require re-auth (recent login) before password change? Confirm during setup — affects step 5 UX (may need a "confirm current password" field).
- Minimum password strength rules — align with Supabase Auth project settings.

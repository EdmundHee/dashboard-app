Project: [[DashboardApp]]

# Module: Dashboard

## Purpose
Main landing page after login. Shows application performance (APM-style: latency, error rate, uptime) and business KPIs in one view, so team has single glance-able status page. Real data source undecided — v1 proves out UI/auth/permissions with mock data, swappable later.

## Scope (v1)
- Same dashboard for every logged-in user regardless of role — no per-role variance
- APM-style widgets: latency, error rate, uptime (mock/generated values)
- KPI-style widgets: business metrics (mock/generated values)
- Chart/stat-tile presentation

## Explicitly out of scope
- Real data source integration (Datadog/Grafana/custom collector) — deferred, v1 is mock only
- Alerting/notifications on metric thresholds — deferred
- Per-widget/dashboard settings or customization — deferred (Settings module is user-level only, no dashboard config)
- Drill-down/detail views per metric — not in original scope, flagged as open question below

## Data model
- No DB table needed for v1 metrics — data generated server-side (fixed seed or randomized-within-range) or served from a static JSON/module
- Structure the fetch layer as a single function e.g. `getDashboardMetrics(): { apm: {...}, kpi: {...} }` so swapping mock for real API later only touches this function, not widget components
- No RLS concerns — dashboard data is not per-user or per-role in v1 (same view for all)

## User experience flow
1. User logs in → redirected to `/dashboard` (default landing route)
2. Page loads, calls `getDashboardMetrics()` server-side (Next.js Server Component), renders:
   - APM section: stat tiles or small charts for latency, error rate, uptime
   - KPI section: stat tiles or charts for business metrics
3. No loading spinner needed if server-rendered; if client-fetched, show skeleton state briefly
4. No interactive filtering/date-range in v1 — static current snapshot
5. Values change on refresh (if randomized mock) or stay fixed (if static mock) — pick one for demo consistency

## Open questions / decisions needed later
- Mock data: fully static (same numbers every load) vs randomized-within-realistic-range (feels more "live" for demos)? Recommend randomized for a more convincing demo.
- Should metrics refresh automatically (polling) or only on page load? Not required for v1 but worth flagging since "dashboard" implies live-ish data.
- Drill-down per metric (e.g. click latency tile → time-series detail) — not in original scope; note as v2 candidate if demo feedback wants it.

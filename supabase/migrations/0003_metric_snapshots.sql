-- metric_snapshots: one row per metric label per uploaded date.
-- Populated by CSV upload from /dashboard. Dashboard reads latest + last-7 per label.
create extension if not exists pgcrypto;

create table public.metric_snapshots (
  id uuid primary key default gen_random_uuid(),
  snapshot_date date not null,
  category text not null check (category in ('apm', 'kpi')),
  label text not null,
  value numeric not null,
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (category, label, snapshot_date)
);

alter table public.metric_snapshots enable row level security;

-- Shared dashboard, not per-user/role-gated: any authenticated user may read all
-- rows and insert new rows. No update/delete policy -> denied by default, so
-- uploads are append-only (re-uploading the same date+label hits the unique
-- constraint instead of silently overwriting history).
create policy "metric_snapshots_select_authenticated" on public.metric_snapshots
  for select
  using (auth.role() = 'authenticated');

create policy "metric_snapshots_insert_authenticated" on public.metric_snapshots
  for insert
  with check (auth.role() = 'authenticated' and auth.uid() = uploaded_by);

create index metric_snapshots_label_date_idx
  on public.metric_snapshots (category, label, snapshot_date desc);

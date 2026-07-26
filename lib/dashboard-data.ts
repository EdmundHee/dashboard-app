import type { SupabaseClient } from "@supabase/supabase-js";

export type Trend = "up" | "down" | "flat";

export type Metric = {
  label: string;
  value: string;
  delta: string;
  trend: Trend;
  good: boolean; // whether this delta direction is a good sign (down is good for latency/error/churn)
  sparkline: number[]; // up to 7 points, 0-100
};

export type DashboardMetrics = {
  apm: Metric[];
  kpi: Metric[];
};

type SnapshotRow = {
  category: "apm" | "kpi";
  label: string;
  value: number;
  snapshot_date: string;
};

// Labels where an increasing value is BAD (down = good). Everything else defaults to up = good.
const LOWER_IS_BETTER = new Set(["Latency (p95)", "Error rate", "Churn rate"]);

function normalizeSparkline(values: number[]): number[] {
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (max === min) return values.map(() => 50);
  return values.map((v) => Math.round(((v - min) / (max - min)) * 80 + 20));
}

function buildMetric(label: string, ordered: SnapshotRow[]): Metric {
  // ordered = newest first
  const latest = ordered[0];
  const previous = ordered[1];
  const last7 = ordered.slice(0, 7).reverse(); // oldest -> newest for sparkline

  const lowerIsBetter = LOWER_IS_BETTER.has(label);
  let trend: Trend = "flat";
  let deltaText = "Steady";
  let good = true;

  if (previous) {
    const diff = latest.value - previous.value;
    const pct = previous.value !== 0 ? (diff / Math.abs(previous.value)) * 100 : 0;
    trend = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
    deltaText =
      trend === "flat" ? "Steady" : `${trend === "up" ? "▲" : "▼"} ${Math.abs(pct).toFixed(1)}%`;
    good = trend === "flat" ? true : lowerIsBetter ? trend === "down" : trend === "up";
  }

  return {
    label,
    value: String(latest.value),
    delta: deltaText,
    trend,
    good,
    sparkline: normalizeSparkline(last7.map((r) => r.value)),
  };
}

export async function getDashboardMetrics(supabase: SupabaseClient): Promise<DashboardMetrics> {
  const { data, error } = await supabase
    .from("metric_snapshots")
    .select("category, label, value, snapshot_date")
    .order("snapshot_date", { ascending: false });

  if (error || !data) return { apm: [], kpi: [] };

  const grouped = new Map<string, SnapshotRow[]>();
  for (const row of data as SnapshotRow[]) {
    const key = `${row.category}:${row.label}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(row);
  }

  const apm: Metric[] = [];
  const kpi: Metric[] = [];
  for (const [key, rows] of grouped) {
    const [category, label] = key.split(":");
    const metric = buildMetric(label, rows);
    (category === "apm" ? apm : kpi).push(metric);
  }

  apm.sort((a, b) => a.label.localeCompare(b.label));
  kpi.sort((a, b) => a.label.localeCompare(b.label));

  return { apm, kpi };
}

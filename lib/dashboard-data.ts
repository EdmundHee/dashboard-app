export type Trend = "up" | "down" | "flat";

export type Metric = {
  label: string;
  value: string;
  delta: string;
  trend: Trend;
  good: boolean; // whether this delta direction is a good sign (down is good for latency/error/churn)
  sparkline: number[]; // 7 points, 0-100
};

export type DashboardMetrics = {
  apm: Metric[];
  kpi: Metric[];
};

function randomWalk(base: number, spread: number) {
  const points = Array.from({ length: 7 }, () => base + (Math.random() - 0.5) * spread);
  const min = Math.min(...points);
  const max = Math.max(...points) || 1;
  return points.map((p) => Math.round(((p - min) / (max - min || 1)) * 80 + 20));
}

export function getDashboardMetrics(): DashboardMetrics {
  const latency = 160 + Math.round(Math.random() * 60);
  const errorRate = (0.15 + Math.random() * 0.25).toFixed(2);
  const uptime = (99.9 + Math.random() * 0.09).toFixed(2);
  const activeUsers = 1100 + Math.round(Math.random() * 400);
  const signups = 70 + Math.round(Math.random() * 60);
  const mrr = (16 + Math.random() * 5).toFixed(1);
  const churn = (1.3 + Math.random() * 1).toFixed(1);

  return {
    apm: [
      {
        label: "Latency (p95)",
        value: `${latency} ms`,
        delta: "▼ 8%",
        trend: "down",
        good: true,
        sparkline: randomWalk(50, 40),
      },
      {
        label: "Error rate",
        value: `${errorRate}%`,
        delta: "▼ 0.05%",
        trend: "down",
        good: true,
        sparkline: randomWalk(50, 40),
      },
      {
        label: "Uptime",
        value: `${uptime}%`,
        delta: "Steady",
        trend: "flat",
        good: true,
        sparkline: randomWalk(80, 10),
      },
    ],
    kpi: [
      {
        label: "Active users",
        value: activeUsers.toLocaleString(),
        delta: "▲ 4.2%",
        trend: "up",
        good: true,
        sparkline: randomWalk(50, 60),
      },
      {
        label: "Weekly signups",
        value: `${signups}`,
        delta: "▲ 12%",
        trend: "up",
        good: true,
        sparkline: randomWalk(50, 70),
      },
      {
        label: "MRR",
        value: `$${mrr}k`,
        delta: "▲ 2.1%",
        trend: "up",
        good: true,
        sparkline: randomWalk(50, 50),
      },
      {
        label: "Churn rate",
        value: `${churn}%`,
        delta: "▲ 0.3%",
        trend: "up",
        good: false,
        sparkline: randomWalk(50, 40),
      },
    ],
  };
}

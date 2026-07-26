import { getDashboardMetrics } from "@/lib/dashboard-data";
import { createClient } from "@/lib/supabase/server";
import { StatTile } from "@/components/ui/stat-tile";
import { UploadMetricsForm } from "./upload-metrics-form";

const KPI_ICON_PATHS: Record<string, { bg: string; stroke: string; path: React.ReactNode }> = {
  "Active users": {
    bg: "bg-primary-tint",
    stroke: "#3654E0",
    path: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M14.5 20c.3-2.6 2.2-4.6 4.7-5" />
      </>
    ),
  },
  "Weekly signups": {
    bg: "bg-primary-tint",
    stroke: "#3654E0",
    path: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
        <line x1="19" y1="6" x2="19" y2="12" />
        <line x1="16" y1="9" x2="22" y2="9" />
      </>
    ),
  },
  MRR: {
    bg: "bg-primary-tint",
    stroke: "#3654E0",
    path: (
      <>
        <line x1="12" y1="2" x2="12" y2="22" />
        <path d="M17 6.5c0-1.9-2.2-3.5-5-3.5s-5 1.4-5 3.2c0 4.4 10 2 10 6.3 0 1.9-2.2 3.5-5 3.5s-5-1.6-5-3.5" />
      </>
    ),
  },
  "Churn rate": {
    bg: "bg-danger-tint",
    stroke: "#D64545",
    path: (
      <>
        <polyline points="3 7 10 14 14 10 21 17" />
        <polyline points="21 10 21 17 14 17" />
      </>
    ),
  },
};

export default async function DashboardPage() {
  const supabase = createClient();
  const { apm, kpi } = await getDashboardMetrics(supabase);
  const isEmpty = apm.length === 0 && kpi.length === 0;

  return (
    <>
      <div className="flex h-[76px] flex-shrink-0 items-center justify-between border-b border-border px-10">
        <div>
          <h2 className="font-sans text-xl font-extrabold text-ink">Dashboard</h2>
          <div className="font-sans text-xs text-faint">Live status, at a glance</div>
        </div>
        <UploadMetricsForm />
      </div>

      <div className="flex-1 overflow-auto px-10 py-8">
        {isEmpty ? (
          <div className="rounded-panel border border-border bg-card p-8 text-center font-sans text-sm text-faint">
            No metrics yet. Upload a CSV to populate the dashboard.
          </div>
        ) : (
          <>
            <div className="mb-3.5 font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Application Performance
            </div>
            <div className="mb-8 flex gap-5">
              {apm.map((m) => (
                <StatTile key={m.label} metric={m} />
              ))}
            </div>

            <div className="mb-3.5 font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Business KPIs
            </div>
            <div className="flex gap-5">
              {kpi.map((m) => {
                const cfg = KPI_ICON_PATHS[m.label];
                return (
                  <StatTile
                    key={m.label}
                    metric={m}
                    icon={
                      cfg && (
                        <div
                          className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-[7px] ${cfg.bg}`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={cfg.stroke}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {cfg.path}
                          </svg>
                        </div>
                      )
                    }
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}

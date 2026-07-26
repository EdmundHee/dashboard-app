import type { Metric } from "@/lib/dashboard-data";

export function StatTile({ metric, icon }: { metric: Metric; icon?: React.ReactNode }) {
  const deltaGood = metric.good;

  return (
    <div className="box-border flex-1 rounded-panel border border-border bg-card p-5">
      <div className="mb-3.5 flex items-start justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
            {metric.label}
          </span>
        </div>
        <span
          className={`rounded-full px-2 py-[3px] font-sans text-[11px] font-bold ${
            deltaGood ? "bg-success-tint text-success" : "bg-danger-tint text-danger"
          }`}
        >
          {metric.delta}
        </span>
      </div>
      <div className="mb-3 font-mono text-2xl font-extrabold text-ink">{metric.value}</div>
      <div className="flex h-6 items-end gap-[3px]">
        {metric.sparkline.map((v, i) => {
          const isLast = i === metric.sparkline.length - 1;
          return (
            <span
              key={i}
              className={`w-2 rounded-sm ${
                isLast ? (deltaGood ? "bg-primary" : "bg-danger") : deltaGood ? "bg-[#C7D0FB]" : "bg-[#F6C9C9]"
              }`}
              style={{ height: `${Math.max(8, v * 0.24)}px` }}
            />
          );
        })}
      </div>
    </div>
  );
}

const STYLES = {
  ADMIN: "bg-purple-tint text-purple",
  USER: "bg-neutral-pill text-neutral-pill-fg",
  Active: "bg-success-tint text-success",
  Pending: "bg-warning-tint text-warning",
  Deactivated: "bg-border-soft text-faint",
} as const;

export function Pill({ children, tone }: { children: React.ReactNode; tone: keyof typeof STYLES }) {
  return (
    <span
      className={`inline-block w-fit rounded-full px-2.5 py-1 font-sans text-[11px] font-bold ${STYLES[tone]}`}
    >
      {children}
    </span>
  );
}

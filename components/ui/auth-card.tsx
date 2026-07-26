import { LogoMark } from "./logo";

export function AuthCard({
  title,
  subtitle,
  children,
  wide,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-6">
      <div
        className={`box-border rounded-card border border-border bg-card p-10 shadow-[0_8px_24px_rgba(20,20,30,0.06)] ${
          wide ? "w-[460px]" : "w-[440px]"
        }`}
      >
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-3">
            <LogoMark size={52} />
          </div>
        </div>
        <h2 className="mb-1.5 text-center font-sans text-[22px] font-extrabold text-ink">
          {title}
        </h2>
        {subtitle && (
          <p className="mb-7 text-center font-sans text-[13.5px] leading-relaxed text-muted">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

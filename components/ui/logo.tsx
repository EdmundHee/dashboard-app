export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <div
      className="flex flex-shrink-0 items-center justify-center rounded-[10px] bg-primary"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="14" width="4" height="7" rx="1" fill="#fff" />
        <rect x="10" y="9" width="4" height="12" rx="1" fill="#fff" />
        <rect x="17" y="3" width="4" height="18" rx="1" fill="#fff" />
      </svg>
    </div>
  );
}

export function LogoLockup({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-[10px]">
      <LogoMark />
      <span className={`font-sans text-[17px] font-extrabold ${dark ? "text-white" : "text-ink"}`}>
        Tracker
      </span>
    </div>
  );
}

import { logout } from "@/app/actions/auth";
import { LogoLockup } from "@/components/ui/logo";

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-border px-10">
        <LogoLockup />
        <form action={logout}>
          <button className="font-sans text-[12.5px] font-semibold text-faint">Log out</button>
        </form>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-danger-tint">
          <svg
            width="38"
            height="38"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D64545"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3 L19 6 V11 C19 16 16 19.5 12 21 C8 19.5 5 16 5 11 V6 Z" />
            <line x1="9.5" y1="9.5" x2="14.5" y2="13.5" />
            <line x1="14.5" y1="9.5" x2="9.5" y2="13.5" />
          </svg>
        </div>
        <h2 className="font-sans text-2xl font-extrabold text-ink">
          You don&rsquo;t have access to this page
        </h2>
        <p className="max-w-[420px] text-center font-sans text-sm leading-relaxed text-faint">
          This area is limited to admins. If you think this is a mistake, contact your team
          admin.
        </p>
        <a
          href="/dashboard"
          className="mt-2.5 rounded-control bg-primary px-[22px] py-3 font-sans text-sm font-bold text-white"
        >
          Back to Dashboard
        </a>
      </div>
    </div>
  );
}

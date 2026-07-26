"use client";

import { usePathname } from "next/navigation";
import { LogoLockup } from "./logo";
import { logout } from "@/app/actions/auth";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: (active: boolean) => (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={active ? "#7C93FF" : "#8A8FA6"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    href: "/settings",
    label: "Settings",
    icon: (active: boolean) => (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={active ? "#7C93FF" : "#8A8FA6"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="4" y1="6" x2="20" y2="6" />
        <circle cx="9" cy="6" r="2" fill={active ? "#7C93FF" : "#8A8FA6"} />
        <line x1="4" y1="12" x2="20" y2="12" />
        <circle cx="16" cy="12" r="2" fill={active ? "#7C93FF" : "#8A8FA6"} />
        <line x1="4" y1="18" x2="20" y2="18" />
        <circle cx="11" cy="18" r="2" fill={active ? "#7C93FF" : "#8A8FA6"} />
      </svg>
    ),
  },
  {
    href: "/admin/users",
    label: "Admin",
    adminOnly: true,
    icon: (active: boolean) => (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={active ? "#7C93FF" : "#8A8FA6"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3 L19 6 V11 C19 16 16 19.5 12 21 C8 19.5 5 16 5 11 V6 Z" />
      </svg>
    ),
  },
];

export function Sidebar({
  fullName,
  role,
}: {
  fullName: string;
  role: "ADMIN" | "USER";
}) {
  const pathname = usePathname();
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-screen w-[236px] flex-shrink-0 flex-col bg-sidebar px-5 py-7">
      <div className="mb-11">
        <LogoLockup dark />
      </div>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.filter((item) => !item.adminOnly || role === "ADMIN").map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-[11px] rounded-control px-3 py-2.5 ${
                active ? "bg-sidebar-active" : ""
              }`}
            >
              {item.icon(active)}
              <span
                className={`font-sans text-[13.5px] ${
                  active ? "font-bold text-white" : "font-semibold text-sidebar-fg"
                }`}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
      <div className="mt-auto flex items-center gap-2.5 border-t border-sidebar-border pt-5">
        <div className="flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-full bg-sidebar-avatar font-sans text-xs font-bold text-[#C9CBD6]">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-sans text-[13px] font-bold text-white">{fullName}</div>
          <div className="font-sans text-[11px] text-sidebar-muted">
            {role === "ADMIN" ? "Admin" : "User"}
          </div>
        </div>
        <form action={logout}>
          <button aria-label="Log out">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8A8FA6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 4 H6 a2 2 0 0 0 -2 2 v12 a2 2 0 0 0 2 2 h3" />
              <path d="M15 16 L20 12 L15 8" />
              <line x1="20" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}

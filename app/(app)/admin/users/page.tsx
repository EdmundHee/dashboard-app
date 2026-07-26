import { redirect } from "next/navigation";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { Pill } from "@/components/ui/status-pill";
import { InviteButton } from "./invite-modal";
import { RowActions } from "./row-actions";

type Row = {
  id: string;
  fullName: string;
  email: string;
  role: "ADMIN" | "USER";
  status: "Active" | "Pending" | "Deactivated";
};

export default async function AdminUsersPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, role, deactivated_at")
    .order("created_at", { ascending: true });

  if (!profiles?.some((p) => p.id === user.id && p.role === "ADMIN")) {
    redirect("/access-denied");
  }

  const {
    data: { users: authUsers },
  } = await createAdminClient().auth.admin.listUsers();
  const emailById = new Map(authUsers.map((u: any) => [u.id, u.email as string]));
  const confirmedById = new Map(authUsers.map((u: any) => [u.id, Boolean(u.confirmed_at)]));

  const rows: Row[] = (profiles ?? []).map((p) => ({
    id: p.id,
    fullName: p.full_name || emailById.get(p.id) || "—",
    email: emailById.get(p.id) ?? "—",
    role: p.role,
    status: p.deactivated_at ? "Deactivated" : confirmedById.get(p.id) ? "Active" : "Pending",
  }));

  return (
    <>
      <div className="flex h-[76px] flex-shrink-0 items-center justify-between border-b border-border px-10">
        <div>
          <h2 className="font-sans text-xl font-extrabold text-ink">Team</h2>
          <div className="font-sans text-xs text-faint">Manage who has access to Tracker</div>
        </div>
        <InviteButton />
      </div>

      <div className="flex-1 overflow-auto px-10 py-7">
        <div className="overflow-hidden rounded-panel border border-border bg-card">
          <div className="grid grid-cols-[2fr_2.2fr_1fr_1fr_1.6fr] border-b border-border bg-surface px-5 py-[13px]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Name
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Email
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Role
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Status
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-faint">
              Actions
            </span>
          </div>

          {rows.map((row, i) => {
            const isSelf = row.id === user.id;
            const initials = row.fullName
              .split(" ")
              .map((p) => p[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return (
              <div
                key={row.id}
                className={`grid grid-cols-[2fr_2.2fr_1fr_1fr_1.6fr] items-center px-5 py-3.5 ${
                  i < rows.length - 1 ? "border-b border-border-soft" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-neutral-pill font-sans text-[11px] font-bold text-muted">
                    {initials}
                  </div>
                  <span className="font-sans text-[13px] font-bold text-ink">{row.fullName}</span>
                  {isSelf && (
                    <span className="rounded-[5px] bg-neutral-pill px-[7px] py-0.5 font-sans text-[10.5px] font-semibold text-faint">
                      You
                    </span>
                  )}
                </div>
                <span className="font-mono text-[12.5px] text-muted">{row.email}</span>
                <Pill tone={row.role}>{row.role === "ADMIN" ? "Admin" : "User"}</Pill>
                <Pill tone={row.status}>{row.status}</Pill>
                <RowActions
                  userId={row.id}
                  fullName={row.fullName}
                  email={row.email}
                  role={row.role}
                  status={row.status}
                  isSelf={isSelf}
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

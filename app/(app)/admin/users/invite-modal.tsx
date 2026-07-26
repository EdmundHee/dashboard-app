"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { inviteUser } from "@/app/actions/admin";

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-control bg-primary px-[18px] py-2.5 font-sans text-[13px] font-bold text-white disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send invite"}
    </button>
  );
}

function InviteModal({ onClose }: { onClose: () => void }) {
  const [role, setRole] = useState<"USER" | "ADMIN">("USER");
  const [state, formAction] = useFormState(inviteUser, undefined);

  if (state?.ok) {
    onClose();
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-[rgba(20,20,26,0.45)]">
      <div className="box-border w-[440px] rounded-card bg-card p-8 shadow-[0_20px_48px_rgba(0,0,0,0.25)]">
        <h3 className="mb-1.5 font-sans text-xl font-extrabold text-ink">Invite a teammate</h3>
        <p className="mb-[22px] font-sans text-[13px] text-faint">
          They&rsquo;ll get an email invite to set a password and join.
        </p>
        <form action={formAction}>
          <input type="hidden" name="role" value={role} />

          <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
            Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="name@company.com"
            required
            className="mb-[18px] w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
          />

          <label className="mb-2 block font-sans text-xs font-semibold text-muted">Role</label>
          <div className="mb-[26px] flex gap-2.5">
            {(["USER", "ADMIN"] as const).map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 rounded-control py-2.5 text-center font-sans text-[13px] ${
                  role === r
                    ? "border-2 border-primary bg-primary-tint font-bold text-primary"
                    : "border border-border-input font-semibold text-muted"
                }`}
              >
                {r === "USER" ? "User" : "Admin"}
              </button>
            ))}
          </div>

          {state?.error && (
            <p className="mb-4 font-sans text-xs font-semibold text-danger">{state.error}</p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-control border border-border-input bg-card px-[18px] py-2.5 font-sans text-[13px] font-semibold text-ink"
            >
              Cancel
            </button>
            <SendButton />
          </div>
        </form>
      </div>
    </div>
  );
}

export function InviteButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-control bg-primary px-4 py-2.5 font-sans text-[13px] font-bold text-white"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Invite user
      </button>
      {open && <InviteModal onClose={() => setOpen(false)} />}
    </>
  );
}

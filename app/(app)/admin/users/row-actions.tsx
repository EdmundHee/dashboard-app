"use client";

import { useState, useTransition } from "react";
import { changeRole, resendInvite, cancelInvite, reactivateUser } from "@/app/actions/admin";
import { DeactivateDialog } from "./deactivate-dialog";

export function RowActions({
  userId,
  fullName,
  email,
  role,
  status,
  isSelf,
}: {
  userId: string;
  fullName: string;
  email: string;
  role: "ADMIN" | "USER";
  status: "Active" | "Pending" | "Deactivated";
  isSelf: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [showDeactivate, setShowDeactivate] = useState(false);

  if (isSelf) {
    return <span className="font-sans text-[13px] font-semibold text-[#C7C4BB]">—</span>;
  }

  function run(action: (prev: any, fd: FormData) => Promise<any>, extra?: Record<string, string>) {
    const fd = new FormData();
    fd.set("userId", userId);
    fd.set("email", email);
    Object.entries(extra ?? {}).forEach(([k, v]) => fd.set(k, v));
    startTransition(() => {
      action(undefined, fd);
    });
  }

  if (status === "Pending") {
    return (
      <div className="flex items-center gap-2.5">
        <button
          disabled={pending}
          onClick={() => run(resendInvite)}
          className="font-sans text-xs font-semibold text-ink"
        >
          Resend
        </button>
        <button
          disabled={pending}
          onClick={() => run(cancelInvite)}
          className="font-sans text-xs font-semibold text-danger"
        >
          Cancel
        </button>
      </div>
    );
  }

  if (status === "Deactivated") {
    return (
      <button
        disabled={pending}
        onClick={() => run(reactivateUser)}
        className="font-sans text-xs font-semibold text-primary"
      >
        Reactivate
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <select
        defaultValue={role}
        disabled={pending}
        onChange={(e) => run(changeRole, { role: e.target.value })}
        className="rounded-[7px] border border-border-input px-2.5 py-[5px] font-sans text-xs font-semibold text-ink"
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
      </select>
      <button
        disabled={pending}
        onClick={() => setShowDeactivate(true)}
        className="font-sans text-xs font-semibold text-danger"
      >
        Remove
      </button>
      {showDeactivate && (
        <DeactivateDialog
          userId={userId}
          fullName={fullName}
          onClose={() => setShowDeactivate(false)}
        />
      )}
    </div>
  );
}

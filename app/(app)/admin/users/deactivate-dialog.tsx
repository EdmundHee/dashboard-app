"use client";

import { useTransition } from "react";
import { deactivateUser } from "@/app/actions/admin";

export function DeactivateDialog({
  userId,
  fullName,
  onClose,
}: {
  userId: string;
  fullName: string;
  onClose: () => void;
}) {
  const [pending, startTransition] = useTransition();

  function confirm() {
    const fd = new FormData();
    fd.set("userId", userId);
    startTransition(async () => {
      await deactivateUser(undefined, fd);
      onClose();
    });
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-[rgba(20,20,26,0.45)]">
      <div className="box-border w-[400px] rounded-card bg-card p-[30px] shadow-[0_20px_48px_rgba(0,0,0,0.25)]">
        <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-danger-tint">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D64545"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.3 4.3 2.7 18a1.5 1.5 0 0 0 1.3 2.2h16a1.5 1.5 0 0 0 1.3-2.2L13.7 4.3a1.5 1.5 0 0 0-2.6 0Z" />
          </svg>
        </div>
        <h3 className="mb-2 font-sans text-lg font-extrabold text-ink">
          Deactivate {fullName}?
        </h3>
        <p className="mb-6 font-sans text-[13px] leading-relaxed text-muted">
          They&rsquo;ll lose access immediately. You can reactivate them anytime from this page.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={pending}
            className="rounded-control border border-border-input bg-card px-[18px] py-2.5 font-sans text-[13px] font-semibold text-ink"
          >
            Cancel
          </button>
          <button
            onClick={confirm}
            disabled={pending}
            className="rounded-control bg-danger px-[18px] py-2.5 font-sans text-[13px] font-bold text-white disabled:opacity-60"
          >
            {pending ? "Deactivating…" : "Deactivate"}
          </button>
        </div>
      </div>
    </div>
  );
}

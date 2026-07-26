"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createClient } from "@/lib/supabase/client";
import { acceptInvite } from "@/app/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-control bg-primary py-3 text-center font-sans text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Activating…" : "Activate account"}
    </button>
  );
}

export function SignupForm() {
  const [email, setEmail] = useState<string | null | undefined>(undefined);
  const [role, setRole] = useState<string>("User");
  const [state, formAction] = useFormState(acceptInvite, undefined);

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => {
        setEmail(data.user?.email ?? null);
        const r = data.user?.user_metadata?.role;
        setRole(r === "ADMIN" ? "Admin" : "User");
      });
  }, []);

  if (email === undefined) return null;

  if (email === null) {
    return (
      <p className="text-center font-sans text-sm font-medium text-danger">
        That invite link is invalid or has expired. Ask your admin to resend it.
      </p>
    );
  }

  return (
    <form action={formAction}>
      <p className="mb-5 text-center font-sans text-[13.5px] leading-relaxed text-muted">
        You&rsquo;ve been invited to join as a <b>{role}</b>. Set a password to activate your
        account.
      </p>

      <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">Email</label>
      <input
        value={email}
        disabled
        className="mb-4 w-full rounded-control border border-border bg-neutral-pill px-3.5 py-[11px] font-sans text-sm text-faint"
      />

      <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
        New password
      </label>
      <input
        name="password"
        type="password"
        placeholder="Create a password"
        required
        className="mb-4 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
      />

      <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
        Confirm password
      </label>
      <input
        name="confirm"
        type="password"
        placeholder="Re-enter password"
        required
        className="mb-6 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
      />

      {state?.error && (
        <p className="mb-4 font-sans text-xs font-semibold text-danger">{state.error}</p>
      )}

      <SubmitButton />
    </form>
  );
}

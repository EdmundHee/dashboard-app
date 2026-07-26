"use client";

import { useFormState, useFormStatus } from "react-dom";
import { requestPasswordReset } from "@/app/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mb-4.5 w-full rounded-control bg-primary py-3 text-center font-sans text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send reset link"}
    </button>
  );
}

export function ForgotPasswordForm() {
  const [state, formAction] = useFormState(requestPasswordReset, {});

  if (state?.sent) {
    return (
      <div>
        <p className="mb-4 font-sans text-sm font-medium text-success">
          Check your email for a reset link.
        </p>
        <p className="text-center font-sans text-[12.5px] font-semibold">
          <a href="/login">← Back to log in</a>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction}>
      <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">Email</label>
      <input
        name="email"
        type="email"
        required
        className="mb-6 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
      />

      {state?.error && (
        <p className="mb-4 font-sans text-xs font-semibold text-danger">{state.error}</p>
      )}

      <SubmitButton />

      <p className="text-center font-sans text-[12.5px] font-semibold">
        <a href="/login">← Back to log in</a>
      </p>
    </form>
  );
}

"use client";

import { useFormState, useFormStatus } from "react-dom";
import { login } from "@/app/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-control bg-primary py-3 text-center font-sans text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Logging in…" : "Log in"}
    </button>
  );
}

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction] = useFormState(login, undefined);

  return (
    <form action={formAction} className="w-full">
      <input type="hidden" name="redirect" value={redirectTo} />

      <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">Email</label>
      <input
        name="email"
        type="email"
        required
        className="mb-4 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
      />

      <div className="mb-1.5 flex items-baseline justify-between">
        <label className="font-sans text-xs font-semibold text-muted">Password</label>
        <a href="/forgot-password" className="font-sans text-xs font-semibold">
          Forgot password?
        </a>
      </div>
      <input
        name="password"
        type="password"
        required
        className="mb-6 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
      />

      {state?.error && (
        <p className="mb-4 font-sans text-xs font-semibold text-danger">{state.error}</p>
      )}

      <SubmitButton />

      <p className="mt-5 text-center font-sans text-[12.5px] font-medium text-faint">
        Need access? Ask your team admin to invite you.
      </p>
    </form>
  );
}

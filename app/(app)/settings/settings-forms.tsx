"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateProfile, updatePassword } from "@/app/actions/settings";

function SaveButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-block rounded-control bg-primary px-[18px] py-2.5 font-sans text-[13px] font-bold text-white disabled:opacity-60"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ProfileForm({ fullName, email }: { fullName: string; email: string }) {
  const [state, formAction] = useFormState(updateProfile, undefined);

  return (
    <div className="box-border flex-1 rounded-panel border border-border bg-card p-6">
      <h3 className="mb-1 font-sans text-[15px] font-extrabold text-ink">Profile</h3>
      <p className="mb-5 font-sans text-[12.5px] text-faint">Your name and email address</p>
      <form action={formAction}>
        <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
          Full name
        </label>
        <input
          name="full_name"
          defaultValue={fullName}
          className="mb-4 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
        />
        <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">Email</label>
        <input
          name="email"
          type="email"
          defaultValue={email}
          className="mb-5 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
        />
        {state?.ok && (
          <p className="mb-3 font-sans text-xs font-semibold text-success">{state.ok}</p>
        )}
        {state?.error && (
          <p className="mb-3 font-sans text-xs font-semibold text-danger">{state.error}</p>
        )}
        <SaveButton label="Save changes" />
      </form>
    </div>
  );
}

export function PasswordForm() {
  const [state, formAction] = useFormState(updatePassword, undefined);

  return (
    <div className="box-border flex-1 rounded-panel border border-border bg-card p-6">
      <h3 className="mb-1 font-sans text-[15px] font-extrabold text-ink">Password</h3>
      <p className="mb-5 font-sans text-[12.5px] text-faint">
        Choose a new password for your account
      </p>
      <form action={formAction}>
        <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
          New password
        </label>
        <input
          name="password"
          type="password"
          className="mb-4 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
        />
        <label className="mb-1.5 block font-sans text-xs font-semibold text-muted">
          Confirm password
        </label>
        <input
          name="confirm"
          type="password"
          className="mb-5 w-full rounded-control border border-border-input bg-surface px-3.5 py-[11px] font-sans text-sm text-ink"
        />
        {state?.ok && (
          <p className="mb-3 font-sans text-xs font-semibold text-success">{state.ok}</p>
        )}
        {state?.error && (
          <p className="mb-3 font-sans text-xs font-semibold text-danger">{state.error}</p>
        )}
        <SaveButton label="Update password" />
      </form>
    </div>
  );
}

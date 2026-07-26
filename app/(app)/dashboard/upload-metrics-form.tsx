"use client";

import { useFormState, useFormStatus } from "react-dom";
import { uploadMetricsCsv } from "@/app/actions/metrics";

function UploadButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-control bg-primary px-3.5 py-2 font-sans text-xs font-bold text-white disabled:opacity-60"
    >
      {pending ? "Uploading…" : "Upload CSV"}
    </button>
  );
}

export function UploadMetricsForm() {
  const [state, formAction] = useFormState(uploadMetricsCsv, undefined);

  return (
    <form action={formAction} className="flex flex-col items-end gap-1.5">
      <div className="flex items-center gap-3">
        <input
          type="file"
          name="csv"
          accept=".csv,text/csv"
          required
          className="font-sans text-xs text-faint"
        />
        <UploadButton />
      </div>
      <span className="font-mono text-[10px] text-faint">
        Columns: date,category,label,value — category is apm or kpi
      </span>
      {state?.ok && <span className="font-sans text-xs font-semibold text-success">{state.ok}</span>}
      {state?.error && (
        <span className="font-sans text-xs font-semibold text-danger">{state.error}</span>
      )}
    </form>
  );
}

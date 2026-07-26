"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { ok?: string; error?: string };

const MAX_FILE_BYTES = 1_000_000;
const MAX_ROWS = 2000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

type ParsedRow = { snapshot_date: string; category: "apm" | "kpi"; label: string; value: number };

function parseCsv(text: string): { rows: ParsedRow[]; error?: string } {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { rows: [], error: "File is empty" };

  const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const expected = ["date", "category", "label", "value"];
  if (expected.some((col, i) => header[i] !== col)) {
    return { rows: [], error: "Header must be: date,category,label,value" };
  }

  const dataLines = lines.slice(1);
  if (dataLines.length > MAX_ROWS) return { rows: [], error: `Max ${MAX_ROWS} rows per upload` };

  const rows: ParsedRow[] = [];
  for (let i = 0; i < dataLines.length; i++) {
    const cols = dataLines[i].split(",").map((c) => c.trim());
    if (cols.length !== 4) return { rows: [], error: `Row ${i + 2}: expected 4 columns` };
    const [date, category, label, valueStr] = cols;

    if (!DATE_RE.test(date) || Number.isNaN(Date.parse(date))) {
      return { rows: [], error: `Row ${i + 2}: invalid date "${date}"` };
    }
    if (category !== "apm" && category !== "kpi") {
      return { rows: [], error: `Row ${i + 2}: category must be "apm" or "kpi"` };
    }
    if (!label || label.length > 60) {
      return { rows: [], error: `Row ${i + 2}: label is required (max 60 chars)` };
    }
    const value = Number(valueStr);
    if (Number.isNaN(value)) {
      return { rows: [], error: `Row ${i + 2}: value "${valueStr}" is not a number` };
    }

    rows.push({ snapshot_date: date, category, label, value });
  }

  return { rows };
}

export async function uploadMetricsCsv(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not signed in" };

  const file = formData.get("csv");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a CSV file" };
  if (file.size > MAX_FILE_BYTES) return { error: "File too large (max 1MB)" };

  const text = await file.text();
  const { rows, error } = parseCsv(text);
  if (error) return { error };
  if (rows.length === 0) return { error: "No data rows found" };

  const { error: insertError } = await supabase
    .from("metric_snapshots")
    .insert(rows.map((r) => ({ ...r, uploaded_by: user.id })));

  if (insertError) {
    if (insertError.code === "23505") {
      return { error: "One or more rows duplicate an existing date+label. Use a new date." };
    }
    return { error: "Couldn't save metrics" };
  }

  revalidatePath("/dashboard");
  return { ok: `Uploaded ${rows.length} metric snapshot${rows.length === 1 ? "" : "s"}` };
}

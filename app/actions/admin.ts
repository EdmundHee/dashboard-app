"use server";

import { revalidatePath } from "next/cache";
import { createClient, createAdminClient } from "@/lib/supabase/server";

export type ActionResult = { ok?: string; error?: string };

async function requireAdmin() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not signed in" as const };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "ADMIN") return { error: "Admins only" as const };

  return { userId: user.id };
}

export async function inviteUser(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const email = String(formData.get("email") ?? "").trim();
  const role = formData.get("role") === "ADMIN" ? "ADMIN" : "USER";
  if (!email) return { error: "Email is required" };

  const { error } = await createAdminClient().auth.admin.inviteUserByEmail(email, {
    data: { role },
  });
  if (error) return { error: "Couldn't send invite" };

  revalidatePath("/admin/users");
  return { ok: "Invite sent" };
}

export async function changeRole(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const targetId = String(formData.get("userId") ?? "");
  const role = formData.get("role") === "ADMIN" ? "ADMIN" : "USER";
  if (targetId === admin.userId) return { error: "You can't change your own role" };

  const { error } = await createClient().from("profiles").update({ role }).eq("id", targetId);
  if (error) return { error: "Couldn't update role" };

  revalidatePath("/admin/users");
  return { ok: "Role updated" };
}

export async function deactivateUser(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const targetId = String(formData.get("userId") ?? "");
  if (targetId === admin.userId) return { error: "You can't deactivate yourself" };

  const { error } = await createClient()
    .from("profiles")
    .update({ deactivated_at: new Date().toISOString() })
    .eq("id", targetId);
  if (error) return { error: "Couldn't deactivate user" };

  revalidatePath("/admin/users");
  return { ok: "User deactivated" };
}

export async function reactivateUser(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const targetId = String(formData.get("userId") ?? "");
  const { error } = await createClient()
    .from("profiles")
    .update({ deactivated_at: null })
    .eq("id", targetId);
  if (error) return { error: "Couldn't reactivate user" };

  revalidatePath("/admin/users");
  return { ok: "User reactivated" };
}

export async function resendInvite(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const email = String(formData.get("email") ?? "");
  const { error } = await createAdminClient().auth.admin.inviteUserByEmail(email);
  if (error) return { error: "Couldn't resend invite" };

  revalidatePath("/admin/users");
  return { ok: "Invite resent" };
}

export async function cancelInvite(
  _prev: ActionResult | undefined,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if ("error" in admin) return admin;

  const targetId = String(formData.get("userId") ?? "");
  const { error } = await createAdminClient().auth.admin.deleteUser(targetId);
  if (error) return { error: "Couldn't cancel invite" };

  revalidatePath("/admin/users");
  return { ok: "Invite cancelled" };
}

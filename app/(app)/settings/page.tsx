import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm, PasswordForm } from "./settings-forms";

export default async function SettingsPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  return (
    <>
      <div className="flex h-[76px] flex-shrink-0 items-center justify-between border-b border-border px-10">
        <div>
          <h2 className="font-sans text-xl font-extrabold text-ink">Settings</h2>
          <div className="font-sans text-xs text-faint">Manage your profile and password</div>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-10 py-8">
        <div className="flex gap-6">
          <ProfileForm fullName={profile?.full_name ?? ""} email={user.email ?? ""} />
          <PasswordForm />
        </div>
      </div>
    </>
  );
}

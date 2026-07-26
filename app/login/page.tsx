import { AuthCard } from "@/components/ui/auth-card";
import { LoginForm } from "./login-form";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { redirect?: string };
}) {
  return (
    <AuthCard title="Welcome back" subtitle="Log in to your Tracker dashboard">
      <LoginForm redirectTo={searchParams.redirect ?? "/dashboard"} />
    </AuthCard>
  );
}

import { AuthCard } from "@/components/ui/auth-card";
import { ForgotPasswordForm } from "./forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter the email on your account and we'll send you a reset link."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}

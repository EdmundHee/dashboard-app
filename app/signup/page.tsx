import { AuthCard } from "@/components/ui/auth-card";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <AuthCard title="You're invited to Tracker" wide>
      <SignupForm />
    </AuthCard>
  );
}

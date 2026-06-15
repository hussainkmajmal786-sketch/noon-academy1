import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = { title: "Sign up — Noon" };

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}

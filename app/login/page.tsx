import type { Metadata } from "next";
import { LoginPageView } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your HBS Steel Solutions personal account.",
};

export default function LoginPage() {
  return <LoginPageView />;
}

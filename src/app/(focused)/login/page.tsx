import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to Cheebo with your mobile number.",
};

export default function LoginPage() {
  return (
    <AuthShell label="Log in" title="Welcome" accent="back." copy="Log in with your mobile number." step={1}>
      <Suspense fallback={<p className="text-muted">Loading sign-in…</p>}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyForm } from "@/components/auth/verify-form";

export const metadata: Metadata = {
  title: "Verify OTP",
  description: "Enter the Cheebo login code.",
};

export default function VerifyPage() {
  return (
    <AuthShell
      label="Verify"
      title="Check your"
      accent="phone."
      copy="Enter the one-time code sent to your number."
      step={2}
    >
      <Suspense fallback={<p className="text-muted">Loading verification…</p>}>
        <VerifyForm />
      </Suspense>
    </AuthShell>
  );
}

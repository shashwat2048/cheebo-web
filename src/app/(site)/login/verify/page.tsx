import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyForm } from "@/components/auth/verify-form";

export const metadata: Metadata = {
  title: "Verify OTP",
  description: "Enter the Cheebo login code.",
};

export default function VerifyPage() {
  return (
    <main className="mx-auto flex max-w-lg flex-col px-5 py-16">
      <p className="text-sm font-semibold text-purple">Check your phone</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Verify OTP</h1>
      <p className="mt-3 text-muted">
        Enter the six-digit sign-in code sent to your phone.
      </p>
      <Suspense fallback={<p className="mt-8 text-muted">Loading verification…</p>}>
        <VerifyForm />
      </Suspense>
    </main>
  );
}

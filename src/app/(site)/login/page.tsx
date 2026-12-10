import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to Cheebo with your phone number.",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex max-w-lg flex-col px-5 py-16">
      <p className="text-sm font-semibold text-purple">Welcome back</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Log in</h1>
      <p className="mt-3 text-muted">
        Use the phone number on your Cheebo account to get a sign-in code.
      </p>
      <Suspense fallback={<p className="mt-8 text-muted">Loading sign-in…</p>}><LoginForm /></Suspense>
    </main>
  );
}

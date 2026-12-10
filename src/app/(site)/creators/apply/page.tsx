import type { Metadata } from "next";
import { ApplyForm } from "@/components/creators/apply-form";

export const metadata: Metadata = {
  title: "Creator registration",
  description: "Apply to become a Cheebo creator.",
};

export default function ApplyPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-purple">Creator registration</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">
          Apply as a creator
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Enter your contact details and preferred language. We’ll confirm when we
          receive your application and contact you after review.
        </p>
      </div>
      <ApplyForm />
    </main>
  );
}

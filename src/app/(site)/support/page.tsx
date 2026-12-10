import type { Metadata } from "next";
import { SupportForm } from "@/components/support-form";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Support",
  description: "Ask Cheebo support about a call, a payment, or your account.",
};

export default function SupportPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Eyebrow>Support</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">
          We are here.
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Tell support about a call, payment, or account issue. The form opens an email draft for you to review and send.
        </p>
      </div>
      <SupportForm />
    </main>
  );
}

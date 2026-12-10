import type { Metadata } from "next";
import { ApplyForm } from "@/components/creators/apply-form";
import { BandHero } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Apply to become a creator",
  description: "Apply to become a Cheebo creator and start talking to your audience.",
};

export default function ApplyPage() {
  return (
    <main>
      <BandHero
        label="Creator application"
        title="Let's get to know you."
        copy="Tell us a little about yourself. Our team will review your application and share next steps."
      />
      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-[18px] px-5 py-5 lg:py-20">
          <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em]">Your details</h2>
          <ApplyForm />
        </div>
      </section>
    </main>
  );
}

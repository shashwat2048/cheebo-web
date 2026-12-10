import type { Metadata } from "next";
import { BandHero } from "@/components/page-sections";
import { SupportForm } from "@/components/support-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Need a hand with Cheebo? Send a message to the team.",
};

export default function SupportPage() {
  return (
    <main>
      <BandHero
        label="Let's talk"
        title="We're listening."
        copy="Need a hand with Cheebo? Send a message to the team. Please don't share passwords or payment credentials."
      />
      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-[22px] px-5 py-5 lg:py-20">
          <h2 className="text-[29px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[40px]">
            Send us a message
          </h2>
          <SupportForm />
        </div>
      </section>
    </main>
  );
}

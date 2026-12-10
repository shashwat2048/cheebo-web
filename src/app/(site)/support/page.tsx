import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BriefcaseIcon, ClockIcon, FlagIcon, HelpIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { BandHero } from "@/components/page-sections";
import { SupportForm } from "@/components/support-form";
import { contact } from "@/constants/contact";

export const metadata: Metadata = {
  title: "Contact support",
  description: "Need a hand with Cheebo? Send a message to the team, or reach us by email or phone.",
};

const heading = "text-[29px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[40px]";
const cardLabel = "text-xs leading-[1.45] font-bold text-purple uppercase";
const cardValue = "text-[15px] leading-[1.45] font-bold break-words hover:text-purple";
const cardNote = "text-[13px] leading-[1.45] text-muted";

/** One way to reach the team: an icon in a white circle, then the label and details. */
function ContactCard({ icon, className, children }: { icon: ReactNode; className: string; children: ReactNode }) {
  return (
    <div className={`flex items-start gap-3.5 rounded-[20px] p-4 ${className}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-purple">{icon}</span>
      <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">{children}</div>
    </div>
  );
}

function ContactDetails() {
  return (
    <aside aria-labelledby="contact-details" className="flex flex-col gap-[22px]">
      <h2 id="contact-details" className={heading}>Contact</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <ContactCard icon={<MailIcon />} className="bg-lavender">
          <p className={cardLabel}>Email</p>
          <a className={cardValue} href={`mailto:${contact.email}`}>{contact.email}</a>
        </ContactCard>
        <ContactCard icon={<PhoneIcon />} className="bg-lavender">
          <p className={cardLabel}>Phone</p>
          <a className={cardValue} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
        </ContactCard>
        <ContactCard icon={<BriefcaseIcon />} className="bg-cream">
          <p className={cardLabel}>Business</p>
          <p className={cardNote}>For partnerships &amp; collaborations</p>
          <a className={cardValue} href={`mailto:${contact.partnerships}`}>{contact.partnerships}</a>
        </ContactCard>
        <ContactCard icon={<FlagIcon />} className="bg-cream">
          <p className={cardLabel}>Grievance</p>
          <p className={cardNote}>Content-related concerns</p>
          <a className={cardValue} href={`mailto:${contact.grievance}`}>{contact.grievance}</a>
        </ContactCard>
        <ContactCard icon={<HelpIcon />} className="bg-cream">
          <p className={cardLabel}>Help</p>
          <p className={cardNote}>Quick answers &amp; support</p>
          <Link className={cardValue} href="/help">
            Visit the help centre <span aria-hidden="true">→</span>
          </Link>
        </ContactCard>
        <ContactCard icon={<PinIcon />} className="bg-cream">
          <p className={cardLabel}>Office address</p>
          <address className="text-[15px] leading-[1.6] text-muted not-italic">
            <span className="block font-bold text-ink">Cheebo</span>
            {contact.company}
            {contact.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </ContactCard>
      </div>
    </aside>
  );
}

export default function SupportPage() {
  return (
    <main>
      <BandHero
        label="Let's talk"
        title="We're listening."
        copy="Need a hand with Cheebo? Send a message to the team. Please don't share passwords or payment credentials."
      >
        <p className="flex items-center gap-2 rounded-full bg-lime py-2 pr-4 pl-2.5 text-[15px] leading-[1.45] font-bold">
          <ClockIcon />
          We&apos;ll respond within 24-48 hours!
        </p>
      </BandHero>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-5 lg:grid-cols-[minmax(0,740px)_minmax(0,1fr)] lg:gap-12 lg:py-20">
          <div className="flex flex-col gap-[22px] rounded-[28px] bg-cream p-5 sm:p-8 lg:self-start [&_input]:bg-white [&_select]:bg-white [&_textarea]:bg-white">
            <h2 className={heading}>Send us a message</h2>
            <SupportForm />
          </div>
          <ContactDetails />
        </div>
      </section>
    </main>
  );
}

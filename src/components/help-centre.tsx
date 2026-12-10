"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CardIcon, ChatIcon, DownloadIcon, ShieldIcon, StarIcon, UserIcon } from "@/components/icons";
import { BandHero } from "@/components/page-sections";
import { ButtonLink, fieldClass } from "@/components/ui";

const topics = [
  { title: "Getting started", Icon: DownloadIcon, copy: "How do I download Cheebo? How do I set up my profile?", href: "/download" },
  { title: "Calls & messages", Icon: ChatIcon, copy: "How do I find creators? What if my call disconnects?", href: "/products" },
  { title: "Payments & refunds", Icon: CardIcon, copy: "How do I check a payment or request help with a transaction?", href: "/legal/refunds" },
  { title: "Creators & earnings", Icon: StarIcon, copy: "How do I apply? Where can I view my earnings?", href: "/creators" },
  { title: "Safety & privacy", Icon: ShieldIcon, copy: "How can I report behaviour or manage my privacy?", href: "/safety" },
  { title: "Account settings", Icon: UserIcon, copy: "How can I update or delete my account?", href: "/legal/account-deletion" },
] as const;

export function HelpCentre() {
  const [query, setQuery] = useState("");
  const searchId = useId();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = topics.filter((topic) =>
    words.every((word) => `${topic.title} ${topic.copy}`.toLowerCase().includes(word)),
  );

  return (
    <main>
      <BandHero
        label="We're here for you"
        title="How can we help?"
        copy="Find answers about your account, calls, payments, privacy and creator onboarding."
      >
        <div className="flex w-full max-w-[700px] flex-col gap-2" role="search">
          <label htmlFor={searchId} className="text-[15px] leading-[1.45] font-bold">
            Search help
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions or topics"
            className={fieldClass}
          />
        </div>
      </BandHero>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-[22px] px-5 py-5 lg:py-20">
          <h2 className="text-[29px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[40px]">
            Browse help topics
          </h2>
          {shown.length > 0 ? (
            <ul className="grid gap-[22px] md:grid-cols-3 md:gap-4">
              {shown.map((topic) => (
                <li key={topic.title}>
                  <Link
                    href={topic.href}
                    className="group flex h-full flex-col gap-3 rounded-[20px] bg-cream p-[22px] transition hover:bg-lavender"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-full bg-white text-purple">
                        <topic.Icon />
                      </span>
                      <span aria-hidden="true" className="text-xl font-bold text-purple transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                    <span className="text-[23px] leading-[1.1] font-extrabold">{topic.title}</span>
                    <span className="text-base leading-[1.45] text-muted">{topic.copy}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="text-base text-muted">
              No topics match “{query}”. Contact support and we’ll help.
            </p>
          )}
          <div className="flex flex-col items-start gap-4 rounded-3xl bg-lime p-6">
            <h3 className="text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em]">Still need a hand?</h3>
            <ButtonLink href="/support" size="lg">
              Contact support
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}

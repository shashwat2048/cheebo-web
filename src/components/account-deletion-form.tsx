"use client";

import { useState } from "react";
import { fieldClass, fieldLabelClass } from "@/components/ui";

/** Opens a pre-filled deletion request to support, the same way the contact form does. */
export function AccountDeletionForm() {
  const [opened, setOpened] = useState(false);

  return (
    <form
      method="post"
      className="mt-8 flex flex-col items-start gap-[18px] rounded-3xl bg-cream p-5 lg:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const address = process.env.NEXT_PUBLIC_CHEEBO_SUPPORT_EMAIL || "social@biffle.ai";
        const subject = encodeURIComponent("Cheebo account deletion request");
        const body = encodeURIComponent(
          `Please delete my Cheebo account and its data.\n\nRegistered phone number: ${form.get("phone")}\nEmail for updates: ${form.get("email")}\n\nI understand that deletion may be permanent.`,
        );
        window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
        setOpened(true);
      }}
    >
      <h2 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em]">Request account deletion</h2>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="deletion-phone">Registered phone number</label>
        <input
          id="deletion-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          pattern="[0-9+ ()\-]{7,20}"
          title="Enter the phone number you use on Cheebo"
          placeholder="+91  Enter your phone number"
          className={fieldClass}
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="deletion-email">Email for updates</label>
        <input
          id="deletion-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          className={fieldClass}
        />
      </div>
      <label className="flex items-start gap-2 text-[15px] leading-[1.45] text-muted">
        <input type="checkbox" name="understood" required className="mt-[3px] size-4 shrink-0 accent-purple" />
        I understand that deletion may be permanent.
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover"
      >
        Submit deletion request <span aria-hidden="true">↗</span>
      </button>
      <p role="status" className="text-[13px] leading-[1.45] text-muted">
        {opened
          ? "Send the draft from your email app. We'll reply to confirm once the request is received."
          : "Submitting opens a pre-filled email draft for you to review and send."}
      </p>
    </form>
  );
}

"use client";

import { useState } from "react";
import { fieldClass, fieldLabelClass } from "@/components/ui";

const topics = ["A call", "A payment", "Safety", "Account deletion", "Something else"] as const;

export function SupportForm() {
  const [opened, setOpened] = useState(false);

  return (
    <form
      method="post"
      className="flex w-full max-w-[740px] flex-col items-start gap-[22px]"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const address = process.env.NEXT_PUBLIC_CHEEBO_SUPPORT_EMAIL || "social@biffle.ai";
        const subject = encodeURIComponent(`Cheebo support — ${form.get("topic")}`);
        const body = encodeURIComponent(
          `${form.get("note")}\n\n—\nName: ${form.get("name")}\nEmail: ${form.get("email")}`,
        );
        window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
        setOpened(true);
      }}
    >
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required placeholder="Your name" className={fieldClass} />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          className={fieldClass}
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="topic">Topic</label>
        <select id="topic" name="topic" required defaultValue="" className={`${fieldClass} invalid:text-muted`}>
          <option value="" disabled>Select a reason</option>
          {topics.map((topic) => (
            <option key={topic} className="text-ink">{topic}</option>
          ))}
        </select>
      </div>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="note">Message</label>
        <textarea
          id="note"
          name="note"
          required
          rows={4}
          placeholder="Tell us what happened"
          className={`${fieldClass} h-auto min-h-14 py-4`}
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover"
      >
        Send message <span aria-hidden="true">↗</span>
      </button>
      <p role="status" className="text-[13px] leading-[1.45] text-muted">
        {opened
          ? "Send the draft from your email app. Your message is still here if you need it."
          : "Sending opens a pre-filled email draft for you to review."}
      </p>
    </form>
  );
}

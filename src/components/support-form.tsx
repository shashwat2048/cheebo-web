"use client";

import { useState } from "react";

const topics = ["A call", "A payment", "Safety", "Account deletion", "Something else"] as const;

export function SupportForm() {
  const [opened, setOpened] = useState(false);

  return (
    <form
      method="post"
      className="rounded-[28px] bg-white p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const address = process.env.NEXT_PUBLIC_CHEEBO_SUPPORT_EMAIL || "social@biffle.ai";
        const subject = encodeURIComponent(`Cheebo support — ${form.get("topic")}`);
        const body = encodeURIComponent(String(form.get("note")));
        window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
        setOpened(true);
      }}
    >
      <label className="block text-sm font-semibold" htmlFor="topic">
        What is this about?
      </label>
      <select
        id="topic"
        name="topic"
        className="mt-2 w-full rounded-2xl border border-muted bg-cream px-4 py-3"
        defaultValue={topics[0]}
      >
        {topics.map((topic) => (
          <option key={topic}>{topic}</option>
        ))}
      </select>
      <label className="mt-5 block text-sm font-semibold" htmlFor="note">
        What happened?
      </label>
      <textarea
        id="note"
        name="note"
        required
        rows={5}
        className="mt-2 w-full rounded-2xl border border-muted bg-cream px-4 py-3"
        placeholder="The call, the payment reference, or the account."
      />
      <button
        type="submit"
        className="mt-5 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white"
      >
        Open email draft
      </button>
      <p role="status" className={opened ? "mt-4 text-sm text-muted" : undefined}>
        {opened ? "Send the draft from your email app. Your message is still here if you need it." : null}
      </p>
    </form>
  );
}

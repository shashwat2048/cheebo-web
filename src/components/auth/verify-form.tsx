"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { biffleApi } from "@/lib/biffle/client";
import { loginDestination, pendingLoginKey } from "@/lib/biffle/login";
import { queueLinkrunnerLogin } from "@/lib/linkrunner";

function pendingPhone() {
  const saved = sessionStorage.getItem(pendingLoginKey);
  const record = saved ? JSON.parse(saved) : null;
  if (record?.country_code !== "91" || !/^\d{10}$/.test(record.phone_number)) {
    throw new Error("Request a new code to continue.");
  }
  return { country_code: "91", phone_number: record.phone_number as string };
}

export function VerifyForm() {
  const destination = loginDestination(useSearchParams().get("next"));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(otp?: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const phone = pendingPhone();
      if (otp) {
        await biffleApi("login", { body: { ...phone, provider: "phone", otp } });
        sessionStorage.removeItem(pendingLoginKey);
        // The session works without the profile; it is only read for attribution.
        await biffleApi("user-details").then(queueLinkrunnerLogin, () => {});
        // Request the destination with the new session cookie after sign-in.
        window.location.replace(destination);
      } else {
        await biffleApi("request-code", { body: phone });
        setNotice("We sent you a new code.");
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not verify your code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className="mt-8 rounded-[28px] bg-white p-6" onSubmit={(event) => {
      event.preventDefault();
      void submit(String(new FormData(event.currentTarget).get("code")));
    }}>
      <label className="text-sm font-semibold" htmlFor="code">One-time code</label>
      <input
        id="code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        required
        disabled={busy}
        className="mt-2 w-full rounded-2xl border border-muted bg-cream px-4 py-3 tracking-[0.4em]"
      />
      {error && <p role="alert" className="mt-2 rounded-lg bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
      {notice && <p role="status" className="mt-2 text-sm text-muted">{notice}</p>}
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-full bg-ink py-3 text-sm font-semibold text-white disabled:opacity-50">Verify</button>
      <div className="mt-4 flex justify-between gap-3 text-sm font-semibold text-purple">
        <button type="button" disabled={busy} onClick={() => void submit()}>Resend code</button>
        <Link href={`/login?next=${encodeURIComponent(destination)}`}>Change phone number</Link>
      </div>
    </form>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { biffleApi } from "@/lib/biffle/client";
import { loginDestination, pendingLoginKey } from "@/lib/biffle/login";

export function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const phone = String(form.get("phone")).replace(/\D/g, "");
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a 10-digit phone number.");
      return;
    }

    const body = { country_code: "91", phone_number: phone };
    setBusy(true);
    setError("");
    try {
      await biffleApi("request-code", { body });
      sessionStorage.setItem(pendingLoginKey, JSON.stringify(body));
      const destination = loginDestination(search.get("next"));
      router.push(`/login/verify?next=${encodeURIComponent(destination)}`);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not send a code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className="mt-8 rounded-[28px] bg-white p-6" onSubmit={submit}>
      <label className="text-sm font-semibold" htmlFor="phone">Indian phone number (+91)</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="98XXXXXXXX"
        required
        maxLength={16}
        disabled={busy}
        className="mt-2 w-full rounded-2xl border border-muted bg-cream px-4 py-3"
      />
      {error && <p role="alert" className="mt-2 rounded-lg bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-full bg-purple py-3 text-sm font-semibold text-white disabled:opacity-50">
        {busy ? "Sending…" : "Send code"}
      </button>
    </form>
  );
}

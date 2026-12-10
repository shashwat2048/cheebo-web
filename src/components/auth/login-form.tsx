"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { fieldClass, fieldLabelClass } from "@/components/ui";
import { API_PATHS } from "@/constants/api";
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
    // Accept "+91 98765 43210" as well as the bare 10-digit number.
    const phone = String(form.get("phone")).replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a 10-digit phone number.");
      return;
    }

    const body = { country_code: "91", phone_number: phone };
    setBusy(true);
    setError("");
    try {
      await biffleApi(API_PATHS.requestOtp, { body });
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
    <form method="post" className="flex w-full flex-col items-start gap-5" onSubmit={submit}>
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="phone">Mobile number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="+91 00000 00000"
          required
          maxLength={16}
          disabled={busy}
          className={`${fieldClass} bg-white`}
        />
        {error && <p role="alert" className="rounded-xl bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
      </div>
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover disabled:opacity-50"
      >
        {busy ? "Sending…" : <>Send OTP <span aria-hidden="true">↗</span></>}
      </button>
      <p className="text-sm leading-[1.45] text-muted">
        By continuing you agree to the{" "}
        <Link href="/legal/terms" className="hover:text-ink">Terms of use</Link> and{" "}
        <Link href="/legal/privacy" className="hover:text-ink">Privacy policy</Link>.
      </p>
    </form>
  );
}

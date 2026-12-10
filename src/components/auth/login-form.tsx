"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { fieldClass, fieldLabelClass } from "@/components/ui";
import { API_PATHS } from "@/constants/api";
import { biffleApi } from "@/lib/biffle/client";
import { loginDestination, pendingLoginKey } from "@/lib/biffle/login";

/** Indian mobile numbers are exactly ten digits. */
const phoneDigits = 10;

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
    if (phone.length !== phoneDigits) {
      setError(`Enter your ${phoneDigits}-digit mobile number.`);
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
        {/* The +91 prefix is part of the field, so it stays put while the number is typed. */}
        <div className={`${fieldClass} flex items-center gap-2 bg-white focus-within:border-purple ${busy ? "opacity-60" : ""}`}>
          <span aria-hidden="true" className="shrink-0 font-bold">+91</span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="00000 00000"
            aria-describedby="phone-hint"
            required
            minLength={phoneDigits}
            maxLength={phoneDigits}
            pattern={`[0-9]{${phoneDigits}}`}
            title={`Enter your ${phoneDigits}-digit mobile number`}
            disabled={busy}
            onInput={(event) => {
              // Digits only, and a pasted "+91 98765 43210" keeps just the number.
              const digits = event.currentTarget.value.replace(/\D/g, "");
              event.currentTarget.value = (digits.length > phoneDigits ? digits.replace(/^(91|0)/, "") : digits).slice(0, phoneDigits);
            }}
            className="h-full min-w-0 flex-1 bg-transparent placeholder:text-muted focus:outline-none"
          />
        </div>
        <p id="phone-hint" className="sr-only">Indian mobile number, {phoneDigits} digits, without the country code.</p>
        {error && <p role="alert" className="rounded-xl bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
      </div>
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover disabled:opacity-50"
      >
        {busy ? "Sending…" : "Send OTP"}
      </button>
      <p className="text-sm leading-[1.45] text-muted">
        By continuing you agree to the{" "}
        <Link href="/legal/terms" className="font-semibold text-ink underline underline-offset-2 hover:text-purple">Terms of service</Link> and{" "}
        <Link href="/legal/privacy" className="font-semibold text-ink underline underline-offset-2 hover:text-purple">Privacy policy</Link>.
      </p>
    </form>
  );
}

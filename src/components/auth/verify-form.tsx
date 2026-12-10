"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { fieldClass, fieldLabelClass } from "@/components/ui";
import { API_PATHS } from "@/constants/api";
import { biffleApi, BiffleApiError } from "@/lib/biffle/client";
import { loginDestination, pendingLoginKey } from "@/lib/biffle/login";
import { saveAuthToken } from "@/lib/biffle/session";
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
        const login = await biffleApi<{ token?: string; data?: { token?: string } }>(API_PATHS.login, {
          body: { provider: "phone", ...phone, otp },
        });
        const token = login.token ?? login.data?.token;
        if (!token) throw new BiffleApiError("Login did not return a session. Please try again.", 502);
        saveAuthToken(token);
        sessionStorage.removeItem(pendingLoginKey);
        // The session works without the profile; it is only read for attribution.
        await biffleApi(API_PATHS.userDetails, { token }).then(queueLinkrunnerLogin, () => {});
        // A full load so server-rendered pages see the new session.
        window.location.replace(destination);
      } else {
        await biffleApi(API_PATHS.requestOtp, { body: phone });
        setNotice("We sent you a new code.");
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not verify your code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      method="post"
      className="flex w-full flex-col items-start gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        void submit(String(new FormData(event.currentTarget).get("code")));
      }}
    >
      <div className="flex w-full flex-col gap-2">
        <label className={fieldLabelClass} htmlFor="code">Verification code</label>
        <input
          id="code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          disabled={busy}
          placeholder="— — — — — —"
          className={`${fieldClass} bg-white tracking-[0.4em]`}
        />
        {error && <p role="alert" className="rounded-xl bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
        {notice && <p role="status" className="text-sm text-muted">{notice}</p>}
      </div>
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover disabled:opacity-50"
      >
        Verify &amp; continue <span aria-hidden="true">↗</span>
      </button>
      <div className="flex items-center gap-3 text-[15px] leading-[1.45] text-purple">
        <button type="button" disabled={busy} className="hover:underline disabled:opacity-50" onClick={() => void submit()}>
          Resend code
        </button>
        <span aria-hidden="true">·</span>
        <Link href={`/login?next=${encodeURIComponent(destination)}`} className="hover:underline">Change number</Link>
      </div>
    </form>
  );
}

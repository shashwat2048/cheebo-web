"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { countryCodes } from "@/lib/biffle/country-codes";

const inputClass = "mt-2 w-full rounded-2xl border border-muted bg-cream px-4 py-3 text-base font-normal";

type Option = { code: string; name: string };
type Choices = { agencies: string[]; languages: Option[] };

export function ApplyForm() {
  const router = useRouter();
  const [choices, setChoices] = useState<Choices>();
  const [error, setError] = useState("");
  const [optionsFailed, setOptionsFailed] = useState(false);
  const [optionsAttempt, setOptionsAttempt] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      biffleApi<BiffleEnvelope<{ agencies: { name: string }[] }>>("agencies", { signal }),
      biffleApi<BiffleEnvelope<{ languages: Option[] }>>("languages", { signal }),
    ]).then(([agencies, languages]) => {
      if (signal.aborted) return;
      const names = agencies.data.agencies.map(({ name }) => name);
      setChoices({
        agencies: [...new Set(["Others", ...names])],
        languages: languages.data.languages,
      });
    }).catch(() => {
      if (!signal.aborted) setOptionsFailed(true);
    });
    return () => controller.abort();
  }, [optionsAttempt]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const fields = new FormData(event.currentTarget);
    const value = (name: string) => String(fields.get(name) ?? "").trim();
    const phone = value("countryCode") + value("phone").replace(/\D/g, "");
    if (!/^\+\d{7,14}$/.test(phone)) {
      setError("Enter a valid phone number with its country code.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      await biffleApi("apply", {
        body: {
          firstName: value("firstName"),
          lastName: value("lastName"),
          email: value("email"),
          phone,
          countryCode: value("countryCode"),
          gender: value("gender"),
          isAbove18: fields.has("isAbove18"),
          instagramHandle: value("instagramHandle") || "@",
          agency: value("agency"),
          languages: [value("language")],
          images: ["null", "null", "null"],
        },
      });
      router.push("/creators/status");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not send your application.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className="rounded-[28px] bg-white p-6 sm:p-8" onSubmit={submit}>
      <fieldset disabled={busy} className="grid gap-5 text-sm font-semibold sm:grid-cols-2">
        <label>First name<input className={inputClass} name="firstName" autoComplete="given-name" maxLength={100} required /></label>
        <label>Last name<input className={inputClass} name="lastName" autoComplete="family-name" maxLength={100} required /></label>
        <label className="sm:col-span-2">Email<input className={inputClass} name="email" type="email" autoComplete="email" required /></label>
        <div>
          <label htmlFor="countryCode">Country code</label>
          <select className={inputClass} id="countryCode" name="countryCode" autoComplete="tel-country-code" defaultValue="+91" required>
            {countryCodes.map(({ code, label }) => <option key={label} value={code}>{label} ({code})</option>)}
          </select>
        </div>
        <label>Phone number
          <input className={inputClass} name="phone" type="tel" autoComplete="tel-national" maxLength={20} required />
        </label>
        <div>
          <label htmlFor="gender">Gender</label>
          <select className={inputClass} id="gender" name="gender" defaultValue="" required>
            <option value="" disabled>Select gender</option>
            {["Female", "Male", "Other"].map((gender) => <option key={gender}>{gender}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="language">Preferred language</label>
          <select className={inputClass} id="language" name="language" defaultValue="" disabled={!choices} required>
            <option value="" disabled>Select language</option>
            {choices?.languages.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="agency">Agency</label>
          <select className={inputClass} id="agency" name="agency" defaultValue="Others" disabled={!choices} required>
            {(choices?.agencies ?? ["Others"]).map((agency) => <option key={agency}>{agency}</option>)}
          </select>
        </div>
        <label>Instagram handle <span className="font-normal text-muted">(optional)</span>
          <input className={inputClass} name="instagramHandle" maxLength={100} />
        </label>
        <label className="flex items-center gap-2 sm:col-span-2">
          <input name="isAbove18" type="checkbox" required /> I confirm I am 18 or older.
        </label>
      </fieldset>
      {optionsFailed ? (
        <p role="alert" className="mt-4 text-sm text-ink">
          Could not load agencies or languages.{" "}
          <button
            type="button"
            className="font-semibold text-purple"
            onClick={() => {
              setOptionsFailed(false);
              setOptionsAttempt((attempt) => attempt + 1);
            }}
          >Try again</button>
        </p>
      ) : !choices && <p role="status" className="mt-4 text-sm text-muted">Loading application options…</p>}
      {error && <p role="alert" className="mt-4 rounded-lg bg-pink px-3 py-2 text-sm text-ink">{error}</p>}
      <button type="submit" disabled={busy || !choices} className="mt-6 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">
        {busy ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}

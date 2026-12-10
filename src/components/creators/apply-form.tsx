"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { API_PATHS } from "@/constants/api";
import { BiffleApiError, biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { fieldClass, fieldLabelClass, primaryButtonClass } from "@/components/ui";
import { countryCodes } from "@/lib/biffle/country-codes";

const field = "flex flex-col gap-2";

type Option = { code: string; name: string };
type Choices = { agencies: string[]; languages: Option[] };

// Used when the option lists cannot be loaded, so the form still works.
// An agency the backend does not recognise is filed under its default agency,
// but an inactive language code is rejected, so these are the active ones.
const fallbackChoices: Choices = {
  agencies: ["Others", "Biffle"],
  languages: [
    { code: "hi", name: "Hindi" },
    { code: "ta", name: "Tamil" },
    { code: "te", name: "Telugu" },
    { code: "bn", name: "Bengali" },
    { code: "kn", name: "Kannada" },
  ],
};

function applicationError(failure: unknown) {
  if (failure instanceof BiffleApiError && failure.code?.toLowerCase() === "creator_applicant_already_exists") {
    return "An application with this email or phone number already exists. Please use a different email or phone.";
  }
  return failure instanceof Error ? failure.message : "Could not send your application.";
}

export function ApplyForm() {
  const router = useRouter();
  const [choices, setChoices] = useState<Choices>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      biffleApi<BiffleEnvelope<{ agencies: { name: string }[] }>>(API_PATHS.agencies, { signal }),
      biffleApi<BiffleEnvelope<{ languages: Option[] }>>(API_PATHS.languages, { signal }),
    ]).then(([agencies, languages]) => {
      if (signal.aborted) return;
      const names = agencies.data.agencies.map(({ name }) => name);
      setChoices({
        agencies: [...new Set(["Others", ...names])],
        languages: languages.data.languages,
      });
    }).catch(() => {
      if (!signal.aborted) setChoices(fallbackChoices);
    });
    return () => controller.abort();
  }, []);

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
      await biffleApi(API_PATHS.createApplication, {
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
      // Read by /creators/status to confirm the application arrived.
      document.cookie = "cheebo_application_received=1; Path=/creators/status; Max-Age=600; SameSite=Lax";
      router.push("/creators/status");
    } catch (failure) {
      setError(applicationError(failure));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" className="w-full max-w-[740px]" onSubmit={submit}>
      <fieldset disabled={busy} className="grid gap-[18px] sm:grid-cols-2">
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="firstName">First name</label>
          <input className={fieldClass} id="firstName" name="firstName" autoComplete="given-name" maxLength={100} required placeholder="Enter your first name" />
        </div>
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="lastName">Last name</label>
          <input className={fieldClass} id="lastName" name="lastName" autoComplete="family-name" maxLength={100} required placeholder="Enter your last name" />
        </div>
        <div className={`${field} sm:col-span-2`}>
          <label className={fieldLabelClass} htmlFor="phone">Mobile number</label>
          <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] sm:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] gap-2.5">
            <select className={fieldClass} name="countryCode" aria-label="Country code" autoComplete="tel-country-code" defaultValue="+91" required>
              {countryCodes.map(({ code, label }) => <option key={label} value={code}>{label} ({code})</option>)}
            </select>
            <input className={fieldClass} id="phone" name="phone" type="tel" autoComplete="tel-national" maxLength={20} required placeholder="Enter your mobile number" />
          </div>
        </div>
        <div className={`${field} sm:col-span-2`}>
          <label className={fieldLabelClass} htmlFor="email">Email address</label>
          <input className={fieldClass} id="email" name="email" type="email" autoComplete="email" required placeholder="Enter your email" />
        </div>
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="gender">Gender</label>
          <select className={`${fieldClass} invalid:text-muted`} id="gender" name="gender" defaultValue="" required>
            <option value="" disabled>Select gender</option>
            {["Female", "Male", "Other"].map((gender) => <option key={gender} className="text-ink">{gender}</option>)}
          </select>
        </div>
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="language">Preferred language</label>
          <select className={`${fieldClass} invalid:text-muted`} id="language" name="language" defaultValue="" disabled={!choices} required>
            <option value="" disabled>Select a language</option>
            {choices?.languages.map(({ code, name }) => <option key={code} value={code} className="text-ink">{name}</option>)}
          </select>
        </div>
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="agency">Agency</label>
          <select className={fieldClass} id="agency" name="agency" defaultValue="Others" disabled={!choices} required>
            {(choices?.agencies ?? ["Others"]).map((agency) => <option key={agency}>{agency}</option>)}
          </select>
        </div>
        <div className={field}>
          <label className={fieldLabelClass} htmlFor="instagramHandle">
            Instagram handle <span className="font-normal text-muted">(optional)</span>
          </label>
          <input className={fieldClass} id="instagramHandle" name="instagramHandle" maxLength={100} placeholder="@yourhandle" />
        </div>
        <label className="flex items-start gap-2 text-sm leading-[1.45] text-muted sm:col-span-2">
          <input name="isAbove18" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-purple" />
          <span>
            I confirm that I am 18 or older, meet the creator eligibility requirements and agree to the{" "}
            <Link href="/legal/terms" className="font-bold text-purple">terms</Link> and{" "}
            <Link href="/legal/privacy" className="font-bold text-purple">privacy policy</Link>.
          </span>
        </label>
      </fieldset>
      {!choices && <p role="status" className="mt-[18px] text-sm text-muted">Loading application options…</p>}
      {error && <p role="alert" className="mt-[18px] rounded-[14px] bg-pink px-4 py-3 text-sm text-ink">{error}</p>}
      <button type="submit" disabled={busy || !choices} className={`${primaryButtonClass} mt-[18px]`}>
        {busy ? "Submitting…" : <>Submit application <span aria-hidden="true">↗</span></>}
      </button>
    </form>
  );
}

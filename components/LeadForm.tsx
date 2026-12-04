"use client";

import { useState } from "react";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries/de";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-line bg-cream/40 px-4 py-3.5 text-base text-charcoal outline-none transition-colors focus:border-amber focus:ring-2 focus:ring-amber/20";

export default function LeadForm({ dict, locale }: { dict: Dictionary; locale: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const f = dict.contact.form;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || "").trim();

    const payload = {
      name: get("name"),
      phone: get("phone"),
      website: get("website"),
      cities: get("cities"),
      taxis: get("taxis"),
      locale,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl bg-white p-10 text-center shadow-xl shadow-black/20"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber text-3xl text-ink">
          ✓
        </div>
        <p className="mt-5 font-display text-2xl md:text-3xl font-bold text-ink">{f.successTitle}</p>
        <p className="mt-3 text-base text-charcoal/75 leading-relaxed">{f.successBody}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-3xl bg-white p-6 md:p-8 shadow-xl shadow-black/20"
    >
      <Field label={f.name} name="name" required autoComplete="name" />
      <Field label={f.phone} name="phone" type="tel" required autoComplete="tel" />

      <Field label={f.website} name="website" optionalLabel={f.optional} autoComplete="url" inputMode="url" placeholder={f.websitePlaceholder} />
      <Field label={f.cities} name="cities" optionalLabel={f.optional} />
      <Field label={f.taxis} name="taxis" optionalLabel={f.optional} inputMode="numeric" />

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {f.errorBody}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex items-center justify-center rounded-full bg-amber px-6 py-4 text-base font-bold text-ink transition-colors hover:bg-amberDark disabled:opacity-60"
      >
        {status === "sending" ? f.sending : f.submit}
      </button>

      <p className="text-center text-xs text-charcoal/50 leading-relaxed">
        {f.privacyPrefix}
        <Link
          href={`/${locale}/privacy`}
          target="_blank"
          className="underline underline-offset-2 hover:text-ink"
        >
          {f.privacyLinkText}
        </Link>
        {f.privacySuffix}
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  optionalLabel,
  autoComplete,
  inputMode,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optionalLabel?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "url";
  placeholder?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-ink">
      <span>
        {label}
        {optionalLabel && <span className="font-normal text-charcoal/40"> ({optionalLabel})</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  );
}

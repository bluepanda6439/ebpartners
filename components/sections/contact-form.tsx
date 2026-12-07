"use client";

import { FormEvent, useState } from "react";

import { contactEmail } from "@/lib/contact-data";
import type { HomeCopy } from "@/lib/home-copy";
import type { SiteCopy } from "@/lib/i18n";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type FieldKey = "name" | "email" | "message";

const defaultState: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

/**
 * Adres usługi formularzy (np. Formspree: https://formspree.io/f/xxxx).
 * Bez niego formularz otwiera program pocztowy i nie udaje sukcesu.
 */
const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type Status = "idle" | "sending" | "sent" | "error" | "mailto";

type ContactFormProps = {
  copy: SiteCopy["contact"]["form"];
  status: HomeCopy["form"];
};

const inputClass =
  "mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-foreground outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10";

export function ContactForm({ copy, status: statusCopy }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(defaultState);
  const [invalid, setInvalid] = useState<FieldKey[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const fieldClass = (key: FieldKey) =>
    `${inputClass} ${invalid.includes(key) ? "border-red-600" : "border-border"}`;

  function update(key: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setInvalid((prev) => prev.filter((item) => item !== key));
  }

  function buildBody() {
    return [
      `${copy.bodyName}: ${form.name}`,
      `${copy.bodyEmail}: ${form.email}`,
      `${copy.bodyPhone}: ${form.phone || copy.bodyPhoneEmpty}`,
      "",
      `${copy.bodyMessage}:`,
      form.message,
    ].join("\n");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const missing = (["name", "email", "message"] as FieldKey[]).filter(
      (key) => !form[key].trim(),
    );
    if (missing.length > 0) {
      setInvalid(missing);
      setStatus("idle");
      return;
    }

    if (!formEndpoint) {
      setStatus("mailto");
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
        copy.subject,
      )}&body=${encodeURIComponent(buildBody())}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          _subject: copy.subject,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setStatus("sent");
      setForm(defaultState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-muted">
          {copy.name}
          <input
            type="text"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            required
            aria-invalid={invalid.includes("name")}
            className={fieldClass("name")}
          />
        </label>
        <label className="text-sm font-medium text-muted">
          {copy.phone}
          <input
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            className={`${inputClass} border-border`}
          />
        </label>
      </div>

      <label className="block text-sm font-medium text-muted">
        {copy.email}
        <input
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          autoComplete="email"
          required
          aria-invalid={invalid.includes("email")}
          className={fieldClass("email")}
        />
      </label>

      <label className="block text-sm font-medium text-muted">
        {copy.message}
        <textarea
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          rows={6}
          required
          aria-invalid={invalid.includes("message")}
          className={`${fieldClass("message")} resize-none`}
          placeholder={copy.placeholder}
        />
      </label>

      <div aria-live="polite" className="text-sm leading-6">
        {invalid.length > 0 ? <p className="text-red-700">{copy.requiredError}</p> : null}
        {status === "sent" ? <p className="text-green-800">{statusCopy.sent}</p> : null}
        {status === "error" ? <p className="text-red-700">{statusCopy.sendError}</p> : null}
        {status === "mailto" ? (
          <p className="text-muted">
            {statusCopy.mailFallback}{" "}
            <a href={`mailto:${contactEmail}`} className="font-semibold text-forest underline">
              {contactEmail}
            </a>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-forest px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_-28px_rgba(12,52,39,0.9)] transition hover:bg-gold hover:text-black disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? statusCopy.sending : copy.send}
        </button>
        <p className="text-xs text-muted">{statusCopy.privacy}</p>
      </div>
    </form>
  );
}

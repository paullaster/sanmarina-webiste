"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { contactProjectTypes, services } from "@/lib/content";
import { Button } from "@/components/Button";
import { trackEvent } from "@/lib/analytics";

const fieldClass =
  "border-border bg-bg-elevated text-ink focus:border-accent focus:ring-accent/20 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2";

const labelClass = "font-display text-ink mb-1.5 block text-sm font-semibold";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const formId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const serviceRef = useRef<HTMLSelectElement>(null);

  // Preselect the service from /contact?service=…
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("service");
    const match = services.find((service) => service.id === id);
    if (match && serviceRef.current) serviceRef.current.value = match.title;
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!accessKey) {
      setStatus("error");
      setErrorMessage("The form is unavailable. Please call or WhatsApp us.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("botcheck")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      access_key: accessKey,
      subject: "SM Engineering Limited — site assessment request",
      from_name: "SM Engineering Limited Website",
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      location: String(formData.get("location") ?? ""),
      project_type: String(formData.get("project_type") ?? ""),
      monthly_bill: String(formData.get("monthly_bill") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrorMessage(
          result.message ??
            "Something went wrong. Please try again or call us.",
        );
        return;
      }

      setStatus("success");
      form.reset();
      trackEvent("site_assessment_submitted", {
        project_type: payload.project_type,
        location: payload.location,
      });
    } catch {
      setStatus("error");
      setErrorMessage("Could not send. Please try again or call us.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border-accent/30 bg-accent/5 rounded-xl border p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <h3 className="font-display text-ink text-lg font-semibold">
          Thank you — we received your request.
        </h3>
        <p className="text-muted mt-2 text-sm leading-relaxed text-pretty">
          We&apos;ll be in touch. Urgent? WhatsApp or call us.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      className="grid gap-4 sm:grid-cols-2"
      noValidate={false}
      aria-describedby={status === "error" ? `${formId}-error` : undefined}
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="sm:col-span-1">
        <label htmlFor={`${formId}-name`} className={labelClass}>
          Name*
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          className={fieldClass}
          placeholder="Jane Wanjiku"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor={`${formId}-phone`} className={labelClass}>
          Phone*
        </label>
        <input
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          className={fieldClass}
          placeholder="+254 7…"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor={`${formId}-location`} className={labelClass}>
          Location*
        </label>
        <input
          id={`${formId}-location`}
          name="location"
          type="text"
          required
          autoComplete="address-level2"
          className={fieldClass}
          placeholder="Kisumu, Kenya"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor={`${formId}-project`} className={labelClass}>
          I need*
        </label>
        <select
          id={`${formId}-project`}
          ref={serviceRef}
          name="project_type"
          required
          className={fieldClass}
          defaultValue=""
        >
          <option value="" disabled>
            Choose one
          </option>
          {contactProjectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-1">
        <label htmlFor={`${formId}-bill`} className={labelClass}>
          Monthly power bill
        </label>
        <input
          id={`${formId}-bill`}
          name="monthly_bill"
          type="text"
          className={fieldClass}
          placeholder="e.g. KES 10,000"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${formId}-message`} className={labelClass}>
          Anything else?
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={3}
          className={`${fieldClass} resize-y`}
        />
      </div>

      {status === "error" ? (
        <p
          id={`${formId}-error`}
          className="text-sm text-red-700 sm:col-span-2"
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted text-xs">We only use your details to reply.</p>
        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Get my quote"}
        </Button>
      </div>
    </form>
  );
}

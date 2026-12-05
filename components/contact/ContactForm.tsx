"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { CONTACT_EMAIL, SERVICE_INTERESTS } from "@/lib/constants";

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string; // honeypot
  service: string;
  message: string;
};

type FieldName = "name" | "email" | "message";

const fieldCls =
  "block w-full mt-2 min-h-[48px] px-3.5 py-3 rounded-md bg-surface border border-line-strong text-body text-ink " +
  "placeholder:text-muted transition-[border-color,box-shadow] duration-fast ease-out " +
  "hover:border-ink-soft focus:outline-none focus:border-brand-600 focus:shadow-[0_0_0_3px_oklch(var(--brand-200))] " +
  "aria-[invalid=true]:border-danger aria-[invalid=true]:shadow-[0_0_0_3px_oklch(var(--danger)/0.15)] " +
  "disabled:bg-wash disabled:text-muted";

const labelCls = "text-caption font-semibold text-ink";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const startedAt = useRef<number>(0);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({ shouldFocusError: true });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (body.fields) {
          for (const [k, v] of Object.entries(body.fields as Record<string, string>)) {
            setError(k as FieldName, { type: "server", message: v });
          }
        }
        throw new Error(body.error || `Something went wrong. Please email ${CONTACT_EMAIL}.`);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof TypeError
          ? `We couldn't reach the server. Check your connection, or email ${CONTACT_EMAIL}.`
          : err instanceof Error
            ? err.message
            : `Something went wrong. Please email ${CONTACT_EMAIL}.`
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="card-surface p-8 md:p-12 focus:outline-none"
      >
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="text-brand-600">
          <rect width="40" height="40" rx="6" fill="currentColor" />
          <path d="M12 20.5 17.5 26 28 14.5" fill="none" stroke="var(--c-canvas)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 className="text-headline text-ink mt-6">Message sent.</h2>
        <p className="text-body text-ink-soft mt-3 max-w-[46ch]">
          We&apos;ll reply within one business day. A confirmation is on its way to your inbox; if it doesn&apos;t
          arrive, check your junk folder.
        </p>
      </div>
    );
  }

  const describe = (name: FieldName, hint?: string) =>
    [errors[name] ? `${name}-error` : null, hint].filter(Boolean).join(" ") || undefined;

  const ErrorText = ({ name }: { name: FieldName }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-caption font-medium text-danger flex items-center gap-1.5">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="6.5" fill="currentColor" />
          <path d="M7 3.8v3.8M7 9.8v.2" stroke="var(--c-canvas)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {errors[name]?.message}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-surface p-6 sm:p-8 md:p-10 relative" noValidate>
      <p className="text-caption text-muted mb-6">
        Fields marked <span className="text-danger font-semibold" aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Name <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register("name", { required: "Please enter your name.", maxLength: 120 })}
            className={fieldCls}
            aria-required="true"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={describe("name")}
          />
          <ErrorText name="name" />
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Work email <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            {...register("email", {
              required: "Please enter your email address.",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "That email address doesn't look complete." },
            })}
            className={fieldCls}
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={describe("email")}
          />
          <ErrorText name="email" />
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="phone" type="tel" autoComplete="tel" {...register("phone")} className={fieldCls} />
        </div>

        <div>
          <label htmlFor="company" className={labelCls}>
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="company" type="text" autoComplete="organization" {...register("company")} className={fieldCls} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="service" className={labelCls}>
            What&apos;s this about?
          </label>
          <div className="relative">
            <select
              id="service"
              {...register("service")}
              className={`${fieldCls} appearance-none pr-10 cursor-pointer`}
              defaultValue=""
            >
              <option value="">Choose one, or leave blank</option>
              {SERVICE_INTERESTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 -translate-y-1/2 text-muted"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              aria-hidden="true"
            >
              <path d="M3.5 5.5 7 9l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="message" className={labelCls}>
            Message <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <p id="message-hint" className="text-caption text-muted mt-1">
            Which systems you use today, roughly how many users, and what isn&apos;t working.
          </p>
          <textarea
            id="message"
            rows={6}
            {...register("message", { required: "Please tell us a little about what you need.", maxLength: 5000 })}
            className={`${fieldCls} resize-y min-h-[150px]`}
            aria-required="true"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={describe("message", "message-hint")}
          />
          <ErrorText name="message" />
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div className="absolute -left-[10000px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div aria-live="assertive">
        {submitError && (
          <div className="mt-6 rounded-md border border-danger/40 bg-danger/5 px-4 py-3 text-caption text-ink" role="alert">
            {submitError}
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" size="lg" loading={loading} loadingLabel="Sending…">
          Send message
        </Button>
        <p className="text-caption text-muted">We reply within one business day.</p>
      </div>
    </form>
  );
}

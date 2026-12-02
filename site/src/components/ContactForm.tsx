"use client";

import { useActionState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { services } from "@/lib/content";

const initial: EnquiryState = { status: "idle" };

const field =
  "w-full rounded border border-kerb bg-slab px-4 py-3 text-base text-asphalt placeholder:text-steel/70 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/25";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-steel">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-sm text-signal-ink">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const err = state.status === "error" ? state.fields ?? {} : {};

  if (state.status === "sent") {
    return (
      <div className="grid gap-3 rounded border border-kerb bg-slab p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-signal" aria-hidden="true" />
        <h3 className="text-2xl font-bold">Enquiry sent</h3>
        <p className="text-steel">Thank you{state.name ? `, ${state.name}` : ""}. We will call you back on the number you gave.</p>
      </div>
    );
  }

  if (state.status === "whatsapp") {
    return (
      <div className="grid gap-4 rounded border border-kerb bg-slab p-8" role="status">
        <MessageCircle className="h-8 w-8 text-signal" aria-hidden="true" />
        <h3 className="text-2xl font-bold">One last step</h3>
        <p className="text-steel">Your enquiry is ready as a WhatsApp message to our office. Open it and press send, and we will reply there.</p>
        <a href={state.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded bg-signal px-5 py-3.5 font-semibold text-white hover:bg-signal-ink">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="relative grid gap-5 rounded border border-kerb bg-slab p-6 sm:p-8">
      {state.status === "error" && (
        <p role="alert" className="rounded border-l-4 border-signal bg-concrete px-4 py-3 text-sm">
          {state.message}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={err.name}>
          <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} />
        </Field>
        <Field id="phone" label="Phone" error={err.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-error" : undefined} />
        </Field>
        <Field id="email" label="Email (optional)" error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} />
        </Field>
        <Field id="work" label="Type of work">
          <select id="work" name="work" className={field} defaultValue="">
            <option value="">Choose one</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Something else</option>
          </select>
        </Field>
      </div>
      <Field id="location" label="Site location" hint="District, town or road name is enough.">
        <input id="location" name="location" className={field} />
      </Field>
      <Field id="message" label="About the work" error={err.message}>
        <textarea id="message" name="message" rows={5} required className={field} placeholder="For example: 2 km village road, earthen track today, needs culverts at two crossings." aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined} />
      </Field>
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-steel">We use these details only to reply to your enquiry.</p>
        <button type="submit" disabled={pending} className="rounded bg-signal px-6 py-3.5 font-semibold text-white transition-colors hover:bg-signal-ink disabled:opacity-60">
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}

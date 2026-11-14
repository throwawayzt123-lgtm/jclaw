"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/utils";

const MATTERS = [
  "Civil & Commercial Litigation",
  "Criminal Litigation",
  "Corporate Law",
  "Family Law",
  "Commercial Law",
  "Banking Law",
  "ADR — Negotiation",
  "ADR — Mediation",
  "ADR — Arbitration",
  "ADR — Reconciliation",
  "Other / Not sure",
];

const field =
  "w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-maroon focus:outline-none";

/** No backend: the enquiry opens in WhatsApp (or email) pre-filled for the chamber to receive. */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", matter: MATTERS[0], message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const body = () =>
    `Hello Jay-Cee Law Chamber,\n\nName: ${form.name}\nPhone: ${form.phone}\nMatter: ${form.matter}\n\n${form.message}`;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink(SITE.phones[0], body()), "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-500 uppercase">Full name</span>
          <input required className={field} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-500 uppercase">Phone</span>
          <input required type="tel" className={field} value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="03XX-XXXXXXX" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-500 uppercase">Nature of matter</span>
        <select className={field} value={form.matter} onChange={set("matter")}>
          {MATTERS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-500 uppercase">Brief description</span>
        <textarea required rows={5} className={field} value={form.message} onChange={set("message")} placeholder="Briefly describe your matter. Please do not include sensitive documents here." />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-maroon">
          <i aria-hidden className="ri-whatsapp-line text-base" /> Send via WhatsApp
        </button>
        <a
          className="btn-glass"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent("Consultation request — " + form.matter)}&body=${encodeURIComponent(body())}`}
        >
          <i aria-hidden className="ri-mail-line text-base" /> Send via Email
        </a>
      </div>
      <p className="text-xs leading-relaxed text-neutral-500">
        Submitting this form does not create an advocate–client relationship. Formal representation begins only on a signed retainer.
      </p>
    </form>
  );
}

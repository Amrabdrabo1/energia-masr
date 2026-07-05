"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, XCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";

/**
 * Contact form posting to Formspree.
 * Replace the endpoint in lib/data.ts (siteConfig.formspreeEndpoint)
 * or set NEXT_PUBLIC_FORMSPREE_ENDPOINT in your environment.
 */
export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  const f = t.contact.form;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-800 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-700">
            {f.name} <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" type="text" required placeholder={f.namePh} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700">
            {f.email} <span className="text-red-500">*</span>
          </label>
          <input id="email" name="email" type="email" required placeholder={f.emailPh} className={inputClasses} dir="ltr" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-700">
            {f.phone} <span className="text-red-500">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required placeholder={f.phonePh} className={inputClasses} dir="ltr" />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy-700">
            {f.company}
          </label>
          <input id="company" name="company" type="text" placeholder={f.companyPh} className={inputClasses} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700">
          {f.message} <span className="text-red-500">*</span>
        </label>
        <textarea id="message" name="message" required rows={5} placeholder={f.messagePh} className={inputClasses} />
      </div>

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {f.sending}
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden="true" />
            {f.submit}
          </>
        )}
      </motion.button>

      {status === "success" ? (
        <p role="status" className="flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          {f.success}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          {f.error}
        </p>
      ) : null}
    </form>
  );
}

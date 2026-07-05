"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  const { t, lang } = useLanguage();
  const [subscribed, setSubscribed] = useState(false);

  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  const socials = [
    { href: siteConfig.social.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: siteConfig.social.facebook, icon: Facebook, label: "Facebook" },
    { href: siteConfig.social.twitter, icon: Twitter, label: "X (Twitter)" },
    { href: siteConfig.social.instagram, icon: Instagram, label: "Instagram" },
  ];

  const onSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-electric text-white">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-white">{t.brand.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.about}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white"
                  dir="ltr"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span dir="ltr">{t.contact.info.phoneValue}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{t.contact.info.addressValue}</span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-brand-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {t.services.items.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-brand-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.newsletterTitle}
            </h3>
            <p className="mt-4 text-sm text-slate-400">{t.footer.newsletterDesc}</p>
            {subscribed ? (
              <p className="mt-4 rounded-lg bg-brand/15 px-4 py-3 text-sm font-medium text-brand-200">
                {t.footer.newsletterSuccess}
              </p>
            ) : (
              <form onSubmit={onSubscribe} className="mt-4 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.footer.newsletterPh}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder={t.footer.newsletterPh}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  {t.footer.newsletterBtn}
                </button>
              </form>
            )}
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.followUs}
            </h3>
            <div className="mt-4 flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-all hover:border-brand hover:bg-brand/10 hover:text-brand-300"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {t.brand.name}. {t.footer.rights}
          </p>
          <Link href="/privacy" className="transition-colors hover:text-brand-300">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X, Zap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const links = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-navy-800/95 shadow-lg shadow-navy-900/20 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-electric text-white shadow-md transition-transform duration-300 group-hover:scale-105">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-white">
              {t.brand.name}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-widest text-brand-300">
              {lang === "en" ? "Energy Solutions" : "حلول الطاقة"}
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, key }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {t.nav[key]}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand"
                  />
                ) : null}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white transition-colors hover:border-brand hover:bg-brand/10"
            aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "en" ? "العربية" : "English"}</span>
          </button>

          <Link
            href="/contact"
            className="hidden rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-600 hover:shadow-lg lg:inline-flex"
          >
            {t.nav.getInTouch}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-lg p-2 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-navy-800/95 backdrop-blur-md lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {links.map(({ href, key }) => (
                <Link
                  key={href}
                  href={href}
                  className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    pathname === href
                      ? "bg-brand/15 text-brand-200"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {t.nav[key]}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-2 block rounded-lg bg-brand px-4 py-3 text-center text-base font-semibold text-white"
              >
                {t.nav.getInTouch}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

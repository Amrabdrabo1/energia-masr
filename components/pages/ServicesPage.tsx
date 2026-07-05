"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { serviceIcons } from "@/lib/data";

export default function ServicesPage() {
  const { t, lang } = useLanguage();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      <PageHero title={t.services.title} subtitle={t.services.subtitle} />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((service, i) => {
              const Icon = serviceIcons[service.slug];
              return (
                <Reveal key={service.slug} delay={(i % 3) * 0.1}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-card-hover">
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-500 text-white transition-all duration-300 group-hover:from-brand group-hover:to-brand-600">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <span className="text-4xl font-extrabold text-slate-100 transition-colors group-hover:text-brand-100">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="mt-6 text-xl font-bold text-navy-700">
                      {service.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.desc}
                    </p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                    >
                      {t.services.learnMore}
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/data";

export default function ContactPage() {
  const { t } = useLanguage();
  const info = t.contact.info;

  const cards = [
    {
      icon: Mail,
      title: info.email,
      value: info.emailValue,
      href: `mailto:${info.emailValue}`,
    },
    {
      icon: Phone,
      title: info.phone,
      value: info.phoneValue,
      href: `tel:${info.phoneValue.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      title: info.whatsapp,
      value: info.whatsappValue,
      href: `https://wa.me/${siteConfig.whatsappNumber}`,
    },
    {
      icon: MapPin,
      title: info.address,
      value: info.addressValue,
      href: undefined,
    },
  ];

  return (
    <>
      <PageHero title={t.contact.title} subtitle={t.contact.subtitle} />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Form */}
            <Reveal className="lg:col-span-3">
              <div className="rounded-3xl bg-white p-8 shadow-card sm:p-10">
                <ContactForm />
              </div>
            </Reveal>

            {/* Info sidebar */}
            <div className="space-y-6 lg:col-span-2">
              <Reveal delay={0.1}>
                <div className="rounded-3xl bg-navy-800 p-8 text-white shadow-card">
                  <h2 className="text-xl font-bold">{info.title}</h2>
                  <ul className="mt-6 space-y-5">
                    {cards.map(({ icon: Icon, title, value, href }) => (
                      <li key={title} className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-slate-400">{title}</p>
                          {href ? (
                            <a
                              href={href}
                              className="mt-0.5 block font-semibold text-white transition-colors hover:text-brand-300"
                              dir={title === info.address ? undefined : "ltr"}
                              target={href.startsWith("https") ? "_blank" : undefined}
                              rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="mt-0.5 font-semibold text-white">{value}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="rounded-3xl bg-white p-8 shadow-card">
                  <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-700">
                    <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
                    {info.hoursTitle}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {info.hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm last:border-0 last:pb-0"
                      >
                        <span className="font-medium text-navy-600">{h.days}</span>
                        <span className="text-slate-500">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Map */}
          <Reveal className="mt-12">
            <h2 className="mb-5 text-2xl font-bold text-navy-700">{info.mapTitle}</h2>
            <div className="overflow-hidden rounded-3xl shadow-card">
              {/*
                Google Maps placeholder — replace the `q=` value below with your
                exact address or plus code once your office location is final.
              */}
              <iframe
                title="Energia Masr office location"
                src="https://maps.google.com/maps?q=Smart%20Village%20Egypt&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-96 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

"use client";

import Image from "next/image";
import { CheckCircle2, Compass, Eye, Gem } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PageHero from "@/components/PageHero";
import { aboutImage, egyptImage } from "@/lib/data";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} />

      {/* Intro */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal direction="right">
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-card lg:h-[28rem]">
              <Image
                src={aboutImage}
                alt="Energia Masr engineers at work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="mb-5 h-1 w-14 rounded-full bg-gradient-to-r from-brand to-electric" />
            <p className="text-lg leading-relaxed text-slate-700">{t.about.intro}</p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="h-full rounded-3xl border-t-4 border-brand bg-white p-10 shadow-card">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Compass className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-navy-700">
                {t.about.missionTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">{t.about.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-3xl border-t-4 border-electric bg-white p-10 shadow-card">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-electric/10 text-electric-dark">
                <Eye className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-navy-700">
                {t.about.visionTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">{t.about.vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t.about.valuesTitle} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.about.values.map((value, i) => (
              <Reveal key={value.title} delay={(i % 3) * 0.1}>
                <div className="group h-full rounded-2xl border border-slate-100 bg-slate-50/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold-dark transition-colors group-hover:bg-brand/15 group-hover:text-brand-600">
                    <Gem className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-700">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden bg-navy-800 py-24">
        <div className="absolute inset-0">
          <Image src={egyptImage} alt="" fill sizes="100vw" className="object-cover opacity-10" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={t.about.whyTitle}
            subtitle={t.about.whySubtitle}
            light
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.about.why.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.1}>
                <div className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:border-brand/40">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

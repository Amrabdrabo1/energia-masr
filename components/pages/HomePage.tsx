"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowLeft, ChevronDown, MapPin, Zap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import SectionHeading from "@/components/SectionHeading";
import {
  heroImage,
  ctaImage,
  projectImages,
  sectorIcons,
  serviceIcons,
} from "@/lib/data";

export default function HomePage() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const featuredProjects = t.projects.items.slice(0, 3);

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-hero-gradient">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-800/60 to-navy-900" />
        </div>

        {/* Animated glow orbs */}
        {!reduce ? (
          <>
            <motion.div
              aria-hidden="true"
              className="absolute -top-32 -end-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -bottom-40 -start-24 h-[28rem] w-[28rem] rounded-full bg-electric/15 blur-3xl"
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        ) : null}

        {/* Subtle grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand-200"
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-brand-300 via-brand to-electric bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:bg-brand-600 hover:shadow-xl"
              >
                {t.hero.ctaPrimary}
                <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:border-white/50 hover:bg-white/10"
              >
                {t.hero.ctaSecondary}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 sm:flex"
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">{t.hero.scroll}</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </section>

      {/* ============================== STATS ============================== */}
      <section className="relative bg-navy-800 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t.stats.title} subtitle={t.stats.subtitle} light />
          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {t.stats.items.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur transition-colors hover:border-brand/40">
                  <div className="text-4xl font-extrabold text-white sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-3 text-sm font-medium text-brand-200">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={t.home.servicesTitle}
            subtitle={t.home.servicesSubtitle}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.slice(0, 6).map((service, i) => {
              const Icon = serviceIcons[service.slug];
              return (
                <Reveal key={service.slug} delay={(i % 3) * 0.1}>
                  <Link
                    href="/services"
                    className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-500 text-white transition-all duration-300 group-hover:from-brand group-hover:to-brand-600">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-navy-700">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.desc}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-navy-700 px-7 py-3.5 text-base font-semibold text-navy-700 transition-all hover:bg-navy-700 hover:text-white"
            >
              {t.home.servicesCta}
              <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ SECTORS ============================ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={t.home.sectorsTitle}
            subtitle={t.home.sectorsSubtitle}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.sectors.map((sector, i) => {
              const Icon = sectorIcons[i];
              return (
                <Reveal key={sector.name} delay={(i % 4) * 0.08}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-6 transition-colors hover:border-brand/30 hover:bg-brand-50/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-700/5 text-navy-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-navy-700">{sector.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {sector.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================== FEATURED PROJECTS ======================== */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={t.home.projectsTitle}
            subtitle={t.home.projectsSubtitle}
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.12}>
                <Link
                  href="/projects"
                  className="group block overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={projectImages[project.id]}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute start-4 top-4 rounded-full bg-navy-800/85 px-3 py-1 text-xs font-semibold text-brand-200 backdrop-blur">
                      {t.projects.categories[project.category as keyof typeof t.projects.categories]}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-navy-700 transition-colors group-hover:text-brand-600">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                      {project.location}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-navy-700 px-7 py-3.5 text-base font-semibold text-navy-700 transition-all hover:bg-navy-700 hover:text-white"
            >
              {t.home.projectsCta}
              <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0">
          <Image src={ctaImage} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-cta-gradient opacity-90" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
              {t.home.ctaSubtitle}
            </p>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-navy-700 shadow-xl transition-all hover:bg-gold-light hover:text-navy-800"
            >
              {t.home.ctaButton}
              <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

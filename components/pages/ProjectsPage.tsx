"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Gauge, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import PageHero from "@/components/PageHero";
import { projectCategories, projectImages, type ProjectCategory } from "@/lib/data";

type Filter = "all" | ProjectCategory;

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all"
      ? t.projects.items
      : t.projects.items.filter((p) => p.category === filter);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t.projects.filterAll },
    ...projectCategories.map((c) => ({
      key: c as Filter,
      label: t.projects.categories[c],
    })),
  ];

  return (
    <>
      <PageHero title={t.projects.title} subtitle={t.projects.subtitle} />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Project categories">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  filter === key
                    ? "bg-navy-700 text-white shadow-md"
                    : "bg-white text-slate-600 shadow-sm hover:bg-navy-50 hover:text-navy-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Portfolio grid */}
          <motion.div layout className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={projectImages[project.id]}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                    <span className="absolute start-4 top-4 rounded-full bg-navy-800/85 px-3.5 py-1.5 text-xs font-semibold text-brand-200 backdrop-blur">
                      {t.projects.categories[project.category as keyof typeof t.projects.categories]}
                    </span>
                  </div>
                  <div className="p-7">
                    <h2 className="text-xl font-bold text-navy-700">{project.title}</h2>
                    <div className="mt-4 space-y-2 text-sm">
                      <p className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span className="font-medium text-navy-600">{t.projects.location}:</span>
                        {project.location}
                      </p>
                      <p className="flex items-center gap-2 text-slate-600">
                        <Gauge className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span className="font-medium text-navy-600">{t.projects.capacity}:</span>
                        <span dir="ltr">{project.capacity}</span>
                      </p>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {project.desc}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}

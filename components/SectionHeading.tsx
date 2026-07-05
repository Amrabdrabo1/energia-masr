"use client";

import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Use light text (for dark backgrounds). */
  light?: boolean;
  align?: "center" | "start";
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-2xl ${
        align === "center" ? "mx-auto text-center" : "text-start"
      }`}
    >
      <div
        className={`mx-auto mb-5 h-1 w-14 rounded-full bg-gradient-to-r from-brand to-electric ${
          align === "start" ? "ms-0" : ""
        }`}
      />
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-700"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}

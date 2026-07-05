import {
  Sun,
  Network,
  Zap,
  Factory,
  HardHat,
  Cpu,
  Gauge,
  Wrench,
  Lightbulb,
  Building2,
  Landmark,
  Flame,
  Construction,
  Home,
  Sprout,
  type LucideIcon,
} from "lucide-react";

/** Icons for the nine services, keyed by service slug (order matches i18n services.items). */
export const serviceIcons: Record<string, LucideIcon> = {
  solar: Sun,
  infrastructure: Network,
  distribution: Zap,
  industrial: Factory,
  epc: HardHat,
  smart: Cpu,
  efficiency: Gauge,
  om: Wrench,
  consulting: Lightbulb,
};

/** Icons for the seven target sectors (order matches i18n sectors). */
export const sectorIcons: LucideIcon[] = [
  Factory,
  Building2,
  Landmark,
  Flame,
  Construction,
  Home,
  Sprout,
];

/** Royalty-free Unsplash imagery, keyed by project id (order matches i18n projects.items). */
export const projectImages: Record<string, string> = {
  "aswan-solar":
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
  "ramadan-substation":
    "https://images.unsplash.com/photo-1413882353314-73389f63b6fd?auto=format&fit=crop&w=1400&q=80",
  "newcairo-tower":
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
  "october-rooftop":
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=80",
  "suez-transmission":
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
  "alex-mall":
    "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1400&q=80",
  "delta-water":
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
  "minya-agri":
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=80",
};

export const heroImage =
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80";

export const aboutImage =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80";

export const egyptImage =
  "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1400&q=80";

export const ctaImage =
  "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=2000&q=80";

export const projectCategories = [
  "solar",
  "industrial",
  "infrastructure",
  "commercial",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

/** Site-wide configuration — update these in one place. */
export const siteConfig = {
  url: "https://www.energiamasr.com",
  email: "info@energiamasr.com",
  /** WhatsApp Business number, digits only, international format. Replace the placeholder. */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "20XXXXXXXXXX",
  /** Formspree endpoint. Replace `your-form-id` with your real form ID from formspree.io. */
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
    "https://formspree.io/f/your-form-id",
  social: {
    linkedin: "https://www.linkedin.com/company/energia-masr",
    facebook: "https://www.facebook.com/energiamasr",
    twitter: "https://x.com/energiamasr",
    instagram: "https://www.instagram.com/energiamasr",
  },
};

# Energia Masr — إنيرجيا مصر

Corporate website for Energia Masr, an Egyptian energy solutions company.
Built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons**.

## Features

- Fully bilingual (English LTR / Arabic RTL) with instant language switching, persisted in localStorage
- Inter (English) and Cairo (Arabic) fonts via `next/font`
- 6 pages: Home, About, Services, Projects (filterable portfolio), Contact, Privacy Policy
- Animated hero, scroll-reveal sections, count-up statistics (respects `prefers-reduced-motion`)
- Contact form via Formspree, floating WhatsApp button, Google Maps embed
- SEO: metadata, Open Graph, Twitter Cards, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`
- Optimized responsive images (`next/image` + Unsplash), lazy loading, accessible markup

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy to Vercel

Push the repo to GitHub and import it at vercel.com — zero configuration needed.

## Things to replace before launch

| What | Where |
|---|---|
| Formspree form ID | `lib/data.ts` → `siteConfig.formspreeEndpoint` (or set `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) |
| WhatsApp number | `lib/data.ts` → `siteConfig.whatsappNumber` (or set `NEXT_PUBLIC_WHATSAPP_NUMBER`) |
| Phone / email / address | `lib/i18n.ts` → `contact.info` (both `en` and `ar`) |
| Domain | `lib/data.ts` → `siteConfig.url` |
| Google Maps location | `components/pages/ContactPage.tsx` → iframe `src` |
| Social media URLs | `lib/data.ts` → `siteConfig.social` |
| Placeholder images | `lib/data.ts` → replace Unsplash URLs with real project photos |

## Editing content

All text lives in `lib/i18n.ts` in two mirrored dictionaries (`en`, `ar`).
Services/sector icons and project images are mapped in `lib/data.ts`.

## Structure

```
app/            pages (server components with per-page SEO metadata)
components/     shared UI + client page content (components/pages/*)
lib/            i18n dictionaries, data, site config
public/         static assets
```

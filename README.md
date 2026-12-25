# NyelipGuide

Independent Indonesian-language fan guide (plus one English summary) to **NYELIP!**, the free browser motorcycle game made by **INSYNTIVE**.

> NyelipGuide is not affiliated with INSYNTIVE, does not host or embed the game, and links every play button to the official `insyntive.com` route page.

Production: <https://nyelipguide.com> — apex is canonical and `www` permanently redirects to apex. DNS is hosted on Cloudflare; the domain is registered at Dynadot. The `nyelipguide.vercel.app` deployment URL also serves the site but declares the custom apex as canonical.

## What is in this repo

- Static-exported **Next.js 16** site (App Router, TypeScript, React 19, Tailwind CSS 4 tooling).
- 18 indexable pages: four city routes, how to play, score rules and an original score calculator, motorcycle selection, high-score tips, download clarification, a “Nyelip simulator” search-intent explainer, FAQ, update log, English guide, about/privacy/service pages.
- Editorial visual system: road-sign typography, custom SVG illustration, self-hosted fonts, no copied game assets.
- Technical SEO/GEO: unique titles/H1s, canonical URLs, Open Graph/Twitter images, JSON-LD (Article, FAQPage, HowTo, BreadcrumbList, WebSite, Service), `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, and an original social preview image.
- Optional GA4 and Google site verification via public environment variables; no analytics or ads are hard-coded.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
NEXT_PUBLIC_SITE_URL=https://nyelipguide.com npm run build
```

The static site is exported to `out/`. Deploy that folder or let Vercel build the repo with `npm run build`.

## Environment variables

Copy `.env.example` to `.env.local` for local work. Only `NEXT_PUBLIC_*` values are embedded in the static build.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used by metadata, sitemap, robots and absolute links. |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID. When empty, no analytics script is rendered. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag verification token. |

## Content and editorial rules

1. Primary facts come from official INSYNTIVE route pages and the official sponsor/statistics page.
2. Secondary context comes from linked Indonesian media reports from 24–25 December 2026.
3. Numbers not specified in those sources (for example clean-overtake bonus amounts) are **not invented** and are excluded from the calculator.
4. Derived arithmetic (500 points = 16.7 seconds) is labelled as editorial calculation, not an official score.
5. The prize conditions and route availability can change. Always re-check the official route page before updating a page.
6. Do not add copied screenshots, logos, game code, or scraped game assets. The hero illustration and icons are original SVG.

## Key files

- `app/page.tsx` — home.
- `app/rute/[slug]/page.tsx` — statically generated route pages.
- `components/score-calculator.tsx` — original client-side basic score calculator.
- `lib/content.ts`, `lib/routes.ts` — sourced facts and page copy.
- `lib/schema.ts` — structured data helpers.
- `public/llms.txt`, `public/llms-full.txt` — AI-search reference files.
- `public/og.png` — 1200×630 social preview.
- `scripts/make_og.py` — reproducible OG/favicon/app icon generator (macOS font paths).

## Corrections

Open an issue: <https://github.com/sddzlsc/nyelipguide/issues>

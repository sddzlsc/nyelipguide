# NyelipGuide

Independent Indonesian-language fan guide (plus one English summary) to **NYELIP!**, the free browser motorcycle game made by **INSYNTIVE**.

> NyelipGuide is not affiliated with INSYNTIVE, does not host or embed the game, and links every play button to the official `insyntive.com` route page.

Production: <https://nyelipguide.com> — apex is canonical and `www` permanently redirects to apex. DNS is hosted on Cloudflare; the domain is registered at Dynadot. The `nyelipguide.vercel.app` deployment URL also serves the site but declares the custom apex as canonical.

## What is in this repo

- Static-exported **Next.js 16** site (App Router, TypeScript, React 19, Tailwind CSS 4 tooling).
- 19 indexable pages: four city routes, how to play, score rules and an original score calculator, motorcycle selection, high-score tips, download clarification, a “Nyelip simulator” search-intent explainer, FAQ, update log, English guide, about/privacy pages, and Indonesian + English service pages.
- Editorial visual system: road-sign typography, custom SVG illustration, self-hosted fonts, no copied game assets.
- Technical SEO/GEO: unique titles/H1s, canonical URLs, Open Graph/Twitter images, JSON-LD (Article, FAQPage, HowTo, BreadcrumbList, WebSite, Service), `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, and an original social preview image.
- GA4 and Google site verification use public environment variables. The AdSense publisher tag (`ca-pub-3849638363928733`) is in the root layout and `public/ads.txt` is live for site review. **No ad units or Auto ads are placed yet** while AdSense is pending.
- 2026-12-25: AdSense site ownership verified and review requested; GSC sitemap shows 18 URLs, and six priority URLs were submitted for indexing via URL Inspection.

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
- `components/adsense.tsx` — official AdSense site tag (review pending; no ad units).
- `public/ads.txt` — AdSense authorised seller record for publisher `pub-3849638363928733`.
- `.github/ISSUE_TEMPLATE/layanan.yml` — public inquiry form for the site-building service.

## Services

The maker offers static SEO landing pages and product microsites from US$149: <https://nyelipguide.com/layanan/>. Public inquiries go through the [service issue form](https://github.com/sddzlsc/nyelipguide/issues/new?template=layanan.yml). Do not put passwords, OTPs, or sensitive personal data in a public issue.

## Corrections

Open an issue: <https://github.com/sddzlsc/nyelipguide/issues>

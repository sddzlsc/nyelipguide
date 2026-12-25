import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  FaqList,
  ReadNext,
} from "@/components/page-parts";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SEO Landing Page & Microsite Development — from US$149",
  description:
    "Static SEO landing pages and product microsites built with Next.js: mobile-first, schema, sitemap, GA4/GSC, and Vercel deployment. Starter package from US$149.",
  alternates: {
    canonical: "/layanan/en/",
    languages: {
      en: "/layanan/en/",
      "id-ID": "/layanan/",
      "x-default": "/layanan/",
    },
  },
};

const ISSUES_URL =
  "https://github.com/sddzlsc/nyelipguide/issues/new?template=layanan.yml";

const serviceFaqs = [
  {
    q: "Is this suitable for a game or app launch?",
    a: "Yes. The Starter package fits a single product landing page: what the product is, features, how to use it, FAQ, and a signup or download link. Multi-page sites and interactive tools are scoped after a short discussion.",
  },
  {
    q: "Which languages are available?",
    a: "English or Indonesian by default. A bilingual site can use separate URLs and clean hreflang annotations. This site is an Indonesian guide with an English summary and a separate English services page.",
  },
  {
    q: "How does payment and ownership work?",
    a: "The Starter package is paid 50% when the scope is agreed and 50% before handover, via PayPal or IDR bank transfer; other options can be discussed. Source files and project access are transferred after the final payment. Your domain and hosting accounts stay yours.",
  },
  {
    q: "Can I edit the content myself?",
    a: "Yes. You receive a static site with content stored in a structured repository, not a heavy CMS. Handover includes a short guide for changing text, adding pages, and redeploying. Larger design changes can be quoted separately.",
  },
];

export default function EnglishServicePage() {
  return (
    <div lang="en">
      <JsonLd
        data={[
          articleSchema({
            title: "SEO Landing Page & Microsite Development — from US$149",
            description:
              "Static SEO landing pages and product microsites built with Next.js.",
            path: "/layanan/en/",
            section: "Services",
            language: "en",
          }),
          faqSchema(serviceFaqs),
          breadcrumbSchema([
            { name: "Services", path: "/layanan/en/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "SEO landing page and product microsite development",
            serviceType: "Web design and development",
            provider: {
              "@type": "Organization",
              name: "NyelipGuide Studio",
              url: absoluteUrl("/layanan/en/"),
            },
            areaServed: "Worldwide",
            availableLanguage: ["en", "id"],
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: "149",
              priceValidUntil: "2027-03-31",
              url: `${SITE_URL}/layanan/en/`,
              description:
                "Starter package: one static landing page with a technical SEO foundation.",
            },
          },
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Services" }]}
        kicker="Built by the maker of this site"
        title="SEO Landing Pages & Product Microsites"
        lead="A fast, mobile-first product page that search engines and AI answer tools can read. I build static Next.js microsites — like NyelipGuide, but for your product. Starter package from US$149."
        accent="blue"
        readingTime="4 min read"
      />
      <ArticleBody
        toc={[
          { id: "fit", label: "Who it is for" },
          { id: "package", label: "Starter package" },
          { id: "process", label: "How it works" },
          { id: "pricing", label: "Pricing & contact" },
          { id: "faq", label: "FAQ" },
        ]}
      >
        <Callout tone="dark" title="This site is the live portfolio">
          <p>
            NyelipGuide is a working static microsite: mobile-first design,
            metadata and schema, sitemap, robots.txt, llms.txt, an original
            score calculator, and a documented editorial process. Look around
            before you order — the same foundation can be built for your
            product.
          </p>
        </Callout>

        <ContentSection id="fit" title="Who it is for">
          <ul>
            <li>
              Game and app makers who need a launch page and a readable guide.
            </li>
            <li>
              Digital products, communities, events, or B2B services that need
              one clear offer explained well.
            </li>
            <li>
              Small teams that want a static asset with no server to maintain
              and a simple redeploy workflow.
            </li>
          </ul>
          <p>
            It is not for large e-commerce stores, logins and complex
            databases, or anyone expecting a guaranteed number-one ranking.
            For those needs, I will suggest a different scope.
          </p>
        </ContentSection>

        <ContentSection id="package" title="Starter package — from US$149">
          <div className="step-cards">
            <div className="step-card">
              <span className="step-no">01</span>
              <h3>Structure &amp; copy</h3>
              <p>
                One landing page with up to six sections: hero, product
                explanation, features, proof or process, FAQ, and CTA. Copy is
                edited from your brief.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">02</span>
              <h3>Design &amp; build</h3>
              <p>
                Original responsive design, a static Next.js build, original
                illustrations or SVG, one lightweight interactive component if
                useful, and careful page performance.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">03</span>
              <h3>SEO + handover</h3>
              <p>
                Metadata, canonical URLs, Open Graph, schema, sitemap,
                robots.txt, llms.txt, GA4/GSC guidance, Vercel deployment,
                repository, and a short editing guide.
              </p>
            </div>
          </div>
          <p>
            Estimated delivery: 3–5 business days after the complete brief,
            access, and first payment are received. Includes one revision
            round against the agreed brief. Extra pages or features are quoted
            separately before work begins.
          </p>
        </ContentSection>

        <ContentSection id="process" title="A simple process">
          <ol>
            <li>
              <strong>Send a short brief.</strong> Product, page goal, audience,
              references, existing material, and deadline.
            </li>
            <li>
              <strong>Agree the scope.</strong> I reply with the exact
              deliverables, final price, timing, and exclusions.
            </li>
            <li>
              <strong>Build &amp; review.</strong> You get a preview link to
              comment on. One revision round is included.
            </li>
            <li>
              <strong>Final payment &amp; handover.</strong> After the balance
              clears, the repository, access, and editing guide are handed
              over. Your domain and hosting accounts remain yours.
            </li>
          </ol>
        </ContentSection>

        <ContentSection id="pricing" title="Pricing, payment, and contact">
          <p>
            The opening price is <strong>US$149</strong> for one static landing
            page with the scope above. Add-ons such as extra pages, another
            language, a payment integration, or a complex interactive tool are
            quoted separately. Domain and third-party fees are not included.
          </p>
          <p>
            50% is due when the scope is agreed and 50% before handover, by{" "}
            <strong>PayPal</strong> or <strong>IDR bank transfer</strong>;
            other options can be discussed. I will never ask for your
            passwords; access is shared by invitation or another safe method.
          </p>
          <div className="hero-actions" style={{ marginTop: "21px" }}>
            <a
              href={ISSUES_URL}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Send a brief on GitHub <ArrowUpRight />
            </a>
            <Link href="/layanan/" className="btn btn-secondary">
              Versi Indonesia
            </Link>
          </div>
          <p
            style={{
              marginTop: "14px",
              fontSize: "0.82rem",
              color: "var(--muted)",
            }}
          >
            The public issue form labels are in Indonesian. Briefs in English
            are welcome. Post goals and non-confidential details only — never
            passwords, OTPs, API keys, or private documents.
          </p>
        </ContentSection>

        <ContentSection id="faq" title="Questions about the service">
          <FaqList items={serviceFaqs} />
        </ContentSection>

        <ReadNext
          links={[
            {
              href: "/layanan/",
              label: "Versi Indonesia",
              blurb: "Halaman layanan dalam bahasa Indonesia.",
              index: "01",
            },
            {
              href: "/en/",
              label: "Nyelip! English guide",
              blurb: "See the site's English game guide in context.",
              index: "02",
            },
            {
              href: "/",
              label: "Main guide",
              blurb: "Contoh nyata struktur dan desain situs ini.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </div>
  );
}

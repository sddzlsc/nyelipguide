import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  FaqList,
  ReadNext,
  SourceList,
} from "@/components/page-parts";
import { ROUTES, ROUTE_BY_SLUG, type RouteSlug } from "@/lib/routes";
import { faqSchema, articleSchema, breadcrumbSchema } from "@/lib/schema";
import { UPDATED_LABEL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROUTES.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const route = ROUTE_BY_SLUG[slug as RouteSlug];
  if (!route) return {};
  return {
    title: route.metaTitle,
    description: route.metaDescription,
    alternates: {
      canonical: `/rute/${route.slug}/`,
    },
    openGraph: {
      title: route.metaTitle,
      description: route.metaDescription,
      locale: "id_ID",
      type: "article",
    },
  };
}

export default async function RoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = ROUTE_BY_SLUG[slug as RouteSlug];
  if (!route) notFound();

  const allRoutes = ROUTES.filter((item) => item.slug !== route.slug).slice(0, 2);
  const toc = [
    ...route.sections.map((section) => ({
      id: section.id,
      label: section.title,
    })),
    { id: "faq", label: "Pertanyaan" },
    { id: "sumber", label: "Sumber" },
  ];

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: route.h1,
            description: route.metaDescription,
            path: `/rute/${route.slug}/`,
            section: "Rute",
          }),
          faqSchema(route.faqs),
          breadcrumbSchema([
            { name: "Rute", path: "/rute/" },
            { name: route.name, path: `/rute/${route.slug}/` },
          ]),
        ]}
      />
      <ArticleHero
        crumbs={[
          { label: "Rute", href: "/rute/" },
          { label: route.name },
        ]}
        kicker={`Rute ${route.city} · ${route.code}`}
        title={route.h1}
        lead={route.excerpt}
        accent={route.accent}
      />
      <ArticleBody toc={toc}>
        {route.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <div className="formula-grid" aria-label={`Ringkasan rute ${route.name}`}>
          {route.facts.map((fact) => (
            <div className="formula-card" key={fact.label}>
              <strong>{fact.value}</strong>
              <p>{fact.label}</p>
            </div>
          ))}
        </div>

        <div className="hero-actions" style={{ marginBottom: "38px" }}>
          <a
            href={route.officialHref}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {route.officialLabel} <ArrowUpRight />
          </a>
          <Link href="/cara-main-game-nyelip/" className="btn btn-secondary">
            Baca kontrol lengkap
          </Link>
        </div>

        {route.hasPrize && (
          <Callout tone="warning" title="Hadiah hanya di rute ini">
            <p>
              Berdasarkan ketentuan resmi 25 Desember 2026, hadiah Rp200.000
              diberikan kepada peringkat 1 Sepanjang Masa TB Simatupang pada 31
              Desember 2026. Rute lain tidak dihitung. Ketentuan bisa berubah;
              baca syarat di halaman resmi.
            </p>
          </Callout>
        )}

        {route.sections.map((section) => (
          <ContentSection id={section.id} title={section.title} key={section.id}>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </ContentSection>
        ))}

        <ContentSection id="faq" title="Pertanyaan tentang rute ini">
          <FaqList items={route.faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber &amp; tanggal cek</h2>
          <p className="sources-intro">
            Diperiksa {UPDATED_LABEL}. Halaman resmi bisa berubah setelah
            tanggal ini. Kami bukan pembuat game dan tidak menerima pembayaran
            dari INSYNTIVE.
          </p>
          <SourceList sources={route.sources} />
        </section>

        <ReadNext
          links={[
            ...allRoutes.map((other, index) => ({
              href: `/rute/${other.slug}/`,
              label: `Rute ${other.name}`,
              blurb: other.excerpt,
              index: `0${index + 1}`,
            })),
            {
              href: "/skor-dan-hadiah/",
              label: "Hitung skor",
              blurb: "Kalkulator dasar dan syarat hadiah.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

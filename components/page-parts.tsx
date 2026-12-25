import Link from "next/link";
import type { ReactNode } from "react";
import { UPDATED_LABEL } from "@/lib/site";
import { cn } from "@/lib/site";
import type { Source } from "@/lib/content";
import { AlertTriangle, ArrowUpRight, Check, Info } from "./icons";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Beranda</Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="breadcrumb-part">
          <span className="breadcrumb-slash" aria-hidden="true">
            /
          </span>
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ArticleHero({
  crumbs,
  kicker,
  title,
  lead,
  accent = "orange",
  readingTime,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  accent?: "orange" | "lime" | "blue" | "yellow";
  readingTime?: string;
}) {
  return (
    <header className={cn("article-hero", `accent-${accent}`)}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="article-hero-grid">
          <div className="article-hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-set" aria-hidden="true">
                ◆
              </span>{" "}
              {kicker}
            </p>
            <h1>{title}</h1>
            <p className="article-lead">{lead}</p>
          </div>
          <div className="article-stamp" aria-label={`Diperbarui ${UPDATED_LABEL}`}>
            <span className="stamp-top">CEK &amp; EDIT</span>
            <strong>{UPDATED_LABEL}</strong>
            <span className="stamp-bottom">PANDUAN INDEPENDEN</span>
          </div>
        </div>
        <div className="article-meta">
          <span>Oleh NyelipGuide Editorial</span>
          <span className="meta-dot" aria-hidden="true">
            •
          </span>
          <span>Diperbarui {UPDATED_LABEL}</span>
          {readingTime && (
            <>
              <span className="meta-dot" aria-hidden="true">
                •
              </span>
              <span>{readingTime}</span>
            </>
          )}
          <span className="meta-dot" aria-hidden="true">
            •
          </span>
          <span>Bukan situs resmi</span>
        </div>
      </div>
    </header>
  );
}

export function ArticleBody({
  toc,
  children,
}: {
  toc?: Array<{ id: string; label: string }>;
  children: ReactNode;
}) {
  return (
    <div className="container article-layout">
      {toc && toc.length > 0 && (
        <aside className="article-aside">
          <div className="toc">
            <p className="toc-title">Di halaman ini</p>
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </aside>
      )}
      <div className={cn("article-content", !toc && "article-content-wide")}>
        {children}
      </div>
    </div>
  );
}

export function ContentSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="content-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warning" | "success" | "dark";
  title?: string;
  children: ReactNode;
}) {
  const Icon = tone === "warning" ? AlertTriangle : tone === "success" ? Check : Info;
  return (
    <aside className={cn("callout", `callout-${tone}`)}>
      <span className="callout-icon">
        <Icon />
      </span>
      <div>
        {title && <p className="callout-title">{title}</p>}
        <div className="callout-body">{children}</div>
      </div>
    </aside>
  );
}

export function FaqList({
  items,
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
}) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary>
            <span className="faq-question">{item.q}</span>
            <span className="faq-plus" aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function SourceList({
  sources,
  compact = false,
}: {
  sources: Source[];
  compact?: boolean;
}) {
  return (
    <div className={cn("source-list", compact && "source-list-compact")}>
      {sources.map((source) => (
        <a
          key={source.href}
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="source-item"
        >
          <span className="source-main">
            <span className="source-label">
              {source.official && (
                <span className="source-badge">RESMI</span>
              )}
              {source.label}
            </span>
            {source.note && <span className="source-note">{source.note}</span>}
          </span>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}

export function ReadNext({
  links,
}: {
  links: Array<{ href: string; label: string; blurb: string; index: string }>;
}) {
  return (
    <section className="read-next" aria-label="Baca berikutnya">
      <div className="section-heading-row">
        <div>
          <p className="kicker">Lanjut baca</p>
          <h2 className="h2-small">Biar makin paham.</h2>
        </div>
      </div>
      <div className="read-next-grid">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="read-next-card">
            <span className="read-next-index">{link.index}</span>
            <strong>{link.label}</strong>
            <span>{link.blurb}</span>
            <span className="read-next-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

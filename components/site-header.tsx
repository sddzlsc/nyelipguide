import Link from "next/link";
import { NAV, OFFICIAL, UPDATED_LABEL } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import { Wordmark } from "./logo";

export function SiteHeader() {
  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span className="topline-dot" aria-hidden="true" />
          <span>Panduan penggemar independen</span>
          <span className="topline-sep" aria-hidden="true">
            /
          </span>
          <span>Diperbarui {UPDATED_LABEL}</span>
          <span className="topline-sep topline-long" aria-hidden="true">
            /
          </span>
          <span className="topline-long">Bukan situs resmi NYELIP!</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-row">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a
              href={OFFICIAL.tb}
              className="btn btn-lime btn-header"
              target="_blank"
              rel="noopener"
            >
              Main resmi <ArrowUpRight />
            </a>
            <details className="mobile-menu">
              <summary aria-label="Buka menu navigasi">Menu</summary>
              <div className="mobile-menu-panel">
                {NAV.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
                <Link href="/rute/">Semua rute</Link>
                <Link href="/faq/">FAQ</Link>
                <Link href="/en/" lang="en">
                  English guide
                </Link>
                <a href={OFFICIAL.tb} target="_blank" rel="noopener">
                  Main resmi ↗
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

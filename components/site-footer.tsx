import Link from "next/link";
import {
  FOOTER_EXPLORE,
  FOOTER_GUIDES,
  OFFICIAL,
  SITE_NAME,
  UPDATED_LABEL,
} from "@/lib/site";
import { ArrowUpRight } from "./icons";
import { Wordmark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <p>
            Panduan penggemar independen untuk NYELIP!: cara main, rute, skor,
            dan tips. Kami bukan INSYNTIVE dan tidak mengaku sebagai situs
            resmi.
          </p>
          <a
            href={OFFICIAL.tb}
            className="footer-official"
            target="_blank"
            rel="noopener"
          >
            Buka game di situs resmi <ArrowUpRight />
          </a>
        </div>
        <div className="footer-col">
          <p className="footer-title">Panduan</p>
          {FOOTER_GUIDES.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <p className="footer-title">Jelajahi</p>
          {FOOTER_EXPLORE.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-col footer-official-col">
          <p className="footer-title">Rute resmi</p>
          <a href={OFFICIAL.tb} target="_blank" rel="noopener">
            Jakarta — TB Simatupang
          </a>
          <a href={OFFICIAL.kopo} target="_blank" rel="noopener">
            Bandung — Kopo
          </a>
          <a href={OFFICIAL.surabaya} target="_blank" rel="noopener">
            Surabaya — Tunjungan
          </a>
          <a href={OFFICIAL.medan} target="_blank" rel="noopener">
            Medan — Binjai
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © 2026 {SITE_NAME}. Diperbarui {UPDATED_LABEL}. Fakta bersumber dari
          halaman resmi dan liputan yang ditautkan di setiap panduan.
        </p>
        <p className="footer-disclaimer">
          Jangan tiru berkendara ugal-ugalan di jalan nyata. Pakai helm,
          patuhi lampu merah, dan jangan main HP sambil menyetir.
        </p>
        <div className="footer-legal">
          <Link href="/tentang/">Tentang</Link>
          <Link href="/privasi/">Privasi</Link>
        </div>
      </div>
    </footer>
  );
}

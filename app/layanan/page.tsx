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
  title: "Jasa Landing Page SEO & Microsite Produk",
  description:
    "Jasa pembuatan landing page dan microsite SEO untuk game, aplikasi, dan produk digital: Next.js cepat, mobile-first, schema, sitemap, GA4, GSC, deploy Vercel.",
  alternates: {
    canonical: "/layanan/",
    languages: {
      "id-ID": "/layanan/",
      en: "/layanan/en/",
      "x-default": "/layanan/",
    },
  },
};

const ISSUES_URL =
  "https://github.com/sddzlsc/nyelipguide/issues/new?template=layanan.yml";

const serviceFaqs = [
  {
    q: "Apakah ini cocok untuk peluncuran game atau aplikasi?",
    a: "Cocok. Paket Starter dapat dipakai untuk satu halaman peluncuran produk: penjelasan produk, fitur, cara main, FAQ, dan tautan pendaftaran atau unduhan. Untuk situs dengan banyak halaman atau tools interaktif, lingkup akan disesuaikan setelah diskusi.",
  },
  {
    q: "Bahasa apa saja yang bisa dibuat?",
    a: "Default-nya bahasa Indonesia atau Inggris. Halaman bisa dibuat dua bahasa dengan struktur URL dan hreflang yang rapi bila diperlukan.",
  },
  {
    q: "Bagaimana pembayaran dan kepemilikan hasil?",
    a: "Paket Starter dibayar 50% saat lingkup disetujui dan 50% sebelum handover, melalui PayPal atau transfer IDR; opsi lain bisa didiskusikan. Kode sumber dan akses proyek diserahkan ke klien setelah pelunasan.",
  },
  {
    q: "Apakah saya bisa mengubah konten sendiri?",
    a: "Ya. Paket ini berupa situs statis dengan konten terstruktur di repositori, bukan CMS berat yang mudah rusak. Kami serahkan repositori dan panduan singkat untuk mengubah teks, menambah halaman, dan deploy ulang. Perubahan desain besar dapat dikerjakan terpisah.",
  },
];

export default function ServicePage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Jasa Pembuatan Landing Page SEO & Microsite Produk",
            description:
              "Jasa landing page dan microsite SEO untuk game, aplikasi, dan produk digital.",
            path: "/layanan/",
            section: "Layanan",
          }),
          faqSchema(serviceFaqs),
          breadcrumbSchema([{ name: "Layanan", path: "/layanan/" }]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Pembuatan landing page SEO & microsite produk digital",
            serviceType: "Web design and development",
            provider: {
              "@type": "Organization",
              name: "NyelipGuide Studio",
              url: absoluteUrl("/layanan/"),
            },
            areaServed: "Worldwide",
            availableLanguage: ["id", "en"],
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: "149",
              priceValidUntil: "2027-03-31",
              url: `${SITE_URL}/layanan/`,
              description: "Paket Starter: satu landing page statis dengan fondasi SEO teknis.",
            },
          },
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Layanan" }]}
        kicker="Dikerjakan oleh pembuat situs ini"
        title="Jasa Pembuatan Landing Page SEO & Microsite Produk"
        lead="Butuh halaman peluncuran yang cepat, rapi di HP, dan siap ditemukan Google maupun AI search? Saya membuat microsite statis dengan Next.js — seperti NyelipGuide, tetapi untuk produkmu."
        accent="blue"
        readingTime="4 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "cocok", label: "Cocok untuk siapa" },
          { id: "paket", label: "Paket Starter" },
          { id: "alur", label: "Alur kerja" },
          { id: "harga", label: "Harga & pembayaran" },
          { id: "faq", label: "Pertanyaan" },
        ]}
      >
        <Callout tone="dark" title="Situs ini adalah portofolio hidupnya">
          <p>
            NyelipGuide dibangun sebagai microsite statis: cepat, mobile-first,
            dengan metadata, schema, sitemap, robots.txt, llms.txt, dan
            kalkulator skor orisinal. Kamu bisa menilai sendiri kecepatan dan
            kerapiannya sebelum memesan.
          </p>
          <p>
            <Link href="/layanan/en/">Read the English service brief →</Link>
          </p>
        </Callout>

        <ContentSection id="cocok" title="Cocok untuk siapa?">
          <ul>
            <li>
              Pembuat game atau aplikasi yang butuh halaman peluncuran dan
              panduan cara main yang enak dibaca.
            </li>
            <li>
              Produk digital, komunitas, event, atau layanan B2B yang perlu
              menjelaskan satu penawaran dengan jelas.
            </li>
            <li>
              Tim kecil yang ingin aset web statis tanpa biaya server
              berlebihan dan mudah di-deploy ulang.
            </li>
          </ul>
          <p>
            Bukan untuk toko online besar, aplikasi dengan login dan basis data
            kompleks, atau proyek yang butuh jaminan peringkat nomor satu.
            Untuk kebutuhan itu kami bisa merekomendasikan lingkup berbeda.
          </p>
        </ContentSection>

        <ContentSection id="paket" title="Paket Starter — mulai US$149">
          <div className="step-cards">
            <div className="step-card">
              <span className="step-no">01</span>
              <h3>Struktur &amp; copy</h3>
              <p>
                Satu landing page dengan hingga enam bagian: hero, penjelasan
                produk, fitur, bukti/cara kerja, FAQ, dan CTA. Copy dirapikan
                dari brief yang kamu kirim.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">02</span>
              <h3>Desain &amp; build</h3>
              <p>
                Desain orisinal yang responsif, Next.js statis, gambar/SVG
                orisinal, satu komponen interaktif ringan bila relevan, dan
                performa halaman yang dijaga.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">03</span>
              <h3>Fondasi SEO + handover</h3>
              <p>
                Metadata, canonical, Open Graph, schema, sitemap, robots.txt,
                llms.txt, GA4/GSC, deploy Vercel, repositori, dan panduan
                mengubah konten.
              </p>
            </div>
          </div>
          <p>
            Estimasi pengerjaan 3–5 hari kerja setelah materi lengkap dan
            pembayaran tahap pertama diterima. Termasuk satu putaran revisi
            terhadap brief awal. Penambahan halaman atau fitur di luar lingkup
            dihitung terpisah setelah disepakati.
          </p>
        </ContentSection>

        <ContentSection id="alur" title="Alur kerja yang simpel">
          <ol>
            <li>
              <strong>Kirim brief singkat.</strong> Produk, tujuan halaman,
              audiens, tautan referensi, materi yang sudah ada, dan tenggat.
            </li>
            <li>
              <strong>Kita sepakati lingkup.</strong> Saya balas dengan
              rincian pekerjaan, harga final, waktu, dan apa yang tidak
              termasuk.
            </li>
            <li>
              <strong>Build &amp; review.</strong> Kamu mendapat tautan preview
              untuk dikomentari. Satu putaran revisi sesuai kesepakatan.
            </li>
            <li>
              <strong>Pelunasan &amp; handover.</strong> Setelah pelunasan,
              repositori, akses, dan panduan diserahkan. Domain dan akun
              hosted tetap atas namamu.
            </li>
          </ol>
        </ContentSection>

        <ContentSection id="harga" title="Harga, pembayaran, dan kontak">
          <p>
            Harga pembuka <strong>US$149</strong> untuk satu landing page
            statis dengan lingkup di atas. Harga dapat berbeda untuk bahasa
            tambahan, halaman tambahan, integrasi pembayaran, atau tools
            kompleks. Harga ini tidak termasuk domain dan biaya layanan
            pihak ketiga.
          </p>
          <p>
            Pembayaran 50% saat lingkup disetujui dan 50% sebelum handover,
            melalui <strong>PayPal</strong> atau transfer IDR; opsi lain bisa
            didiskusikan. Saya tidak meminta kata sandi akunmu;
            akses diberikan lewat undangan kolaborasi atau cara yang aman.
          </p>
          <div className="hero-actions" style={{ marginTop: "21px" }}>
            <a
              href={ISSUES_URL}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kirim brief via GitHub <ArrowUpRight />
            </a>
            <a
              href="https://github.com/sddzlsc/nyelipguide"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat kode situs ini
            </a>
          </div>
          <p style={{ marginTop: "14px", fontSize: "0.82rem", color: "var(--muted)" }}>
            Saat mengirim brief, tulis tujuan proyek saja. Jangan menaruh
            dokumen rahasia, kata sandi, atau data pribadi di issue publik.
          </p>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan tentang layanan">
          <FaqList items={serviceFaqs} />
        </ContentSection>

        <ReadNext
          links={[
            {
              href: "/tentang/",
              label: "Tentang situs",
              blurb: "Metode editorial dan identitas NyelipGuide.",
              index: "01",
            },
            {
              href: "/skor-dan-hadiah/",
              label: "Contoh interaktif",
              blurb: "Lihat kalkulator skor orisinal di situs ini.",
              index: "02",
            },
            {
              href: "/",
              label: "Kembali ke panduan",
              blurb: "Contoh nyata desain dan struktur halaman.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

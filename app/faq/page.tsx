import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  ContentSection,
  FaqList,
  ReadNext,
  SourceList,
} from "@/components/page-parts";
import { GENERAL_FAQ, PRIMARY_SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ Nyelip Game: Arti, Cara Main, Rute, Skor & Hadiah",
  description:
    "Jawaban atas pertanyaan umum tentang NYELIP!: arti kata nyelip, siapa pembuatnya, cara main, empat rute, aturan skor, hadiah, mode Mata, dan apakah perlu download.",
  alternates: {
    canonical: "/faq/",
  },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "FAQ Nyelip Game: Arti, Cara Main, Rute, Skor & Hadiah",
            description:
              "Pertanyaan umum tentang NYELIP! game dan jawabannya.",
            path: "/faq/",
            section: "FAQ",
          }),
          faqSchema(GENERAL_FAQ),
          breadcrumbSchema([{ name: "FAQ", path: "/faq/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "FAQ" }]}
        kicker="Jawaban singkat"
        title="FAQ Nyelip Game: Arti, Cara Main, Rute, Skor & Hadiah"
        lead="Pertanyaan yang paling sering muncul saat orang pertama kali mendengar NYELIP!. Kami jawab berdasarkan halaman resmi dan liputan yang bisa dirujuk, bukan desas-desus."
        accent="lime"
      />
      <ArticleBody
        toc={[
          { id: "pertanyaan", label: "Pertanyaan umum" },
          { id: "mana-lagi", label: "Panduan terkait" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <ContentSection id="pertanyaan" title="Pertanyaan umum tentang NYELIP!">
          <FaqList items={GENERAL_FAQ} />
        </ContentSection>

        <ContentSection id="mana-lagi" title="Masih ingin tahu lebih dalam?">
          <div className="step-cards">
            <div className="step-card">
              <span className="step-no">01</span>
              <h3>Kontrol</h3>
              <p>
                Keyboard, layar sentuh, dan mode Mata dijelaskan langkah demi
                langkah di panduan cara main.
              </p>
              <Link href="/cara-main-game-nyelip/" className="text-link">
                Baca kontrol
              </Link>
            </div>
            <div className="step-card">
              <span className="step-no">02</span>
              <h3>Rute</h3>
              <p>
                Bandingkan TB Simatupang, Kopo, Tunjungan, dan Medan–Binjai
                beserta papan skornya.
              </p>
              <Link href="/rute/" className="text-link">
                Buka peta rute
              </Link>
            </div>
            <div className="step-card">
              <span className="step-no">03</span>
              <h3>Skor</h3>
              <p>
                Lihat aturan poin, coba kalkulator, dan pahami syarat hadiah
                Rp200.000.
              </p>
              <Link href="/skor-dan-hadiah/" className="text-link">
                Hitung skor
              </Link>
            </div>
          </div>
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber jawaban</h2>
          <p className="sources-intro">
            Jika kamu menemukan jawaban yang berbeda di sumber resmi yang lebih
            baru, halaman resmi itu yang berlaku. Silakan kabari kami lewat
            tautan koreksi di halaman Tentang.
          </p>
          <SourceList sources={PRIMARY_SOURCES.slice(0, 8)} />
        </section>

        <ReadNext
          links={[
            {
              href: "/update/",
              label: "Update terbaru",
              blurb: "Apa yang berubah sejak game pertama viral.",
              index: "01",
            },
            {
              href: "/en/",
              label: "English guide",
              blurb: "Ringkasan untuk pembaca internasional.",
              index: "02",
            },
            {
              href: "/tentang/",
              label: "Tentang kami",
              blurb: "Identitas situs dan metode editorial.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

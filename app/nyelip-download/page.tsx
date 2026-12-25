import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Shield } from "@/components/icons";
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
import { SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nyelip Download: Tidak Perlu APK, Main di Browser",
  description:
    "Cari Nyelip download atau APK? Game resmi NYELIP! dimainkan lewat browser HP dan PC tanpa unduh. Baca tautan resmi dan risiko APK tidak resmi.",
  alternates: {
    canonical: "/nyelip-download/",
  },
};

const faqs = [
  {
    q: "Apakah Nyelip! bisa diunduh sebagai APK?",
    a: "Halaman resmi dan liputan media yang kami periksa pada 25 Desember 2026 menyebut game ini dimainkan lewat browser dan tidak mencantumkan tautan APK resmi. Kami tidak menemukan pengumuman APK resmi. Jangan memasang file APK dari sumber tak dikenal.",
  },
  {
    q: "Apakah ada di Google Play Store?",
    a: "Belum ada tautan Play Store resmi yang kami verifikasi per 25 Desember 2026. Media menyebut versi browser lebih dulu; kabar tentang rilis lain belum menjadi fakta sampai diumumkan di halaman resmi. Cek sumber resmi sebelum mengunduh apa pun.",
  },
  {
    q: "Kenapa ada situs yang menyediakan file download?",
    a: "Kata kunci 'download' dan 'APK' selalu punya pencari. Situs tidak resmi bisa memanfaatkannya untuk iklan atau file berisiko. Kami tidak bisa menilai setiap situs; cara paling aman adalah bermain lewat tautan resmi insyntive.com yang tercantum di halaman ini.",
  },
];

export default function DownloadPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Nyelip Download: Tidak Perlu APK, Main di Browser",
            description:
              "Penjelasan tentang download NYELIP!: game berjalan di browser dan tidak membutuhkan APK.",
            path: "/nyelip-download/",
            section: "Download",
          }),
          faqSchema(faqs),
          breadcrumbSchema([{ name: "Download", path: "/nyelip-download/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Download" }]}
        kicker="Tidak perlu install"
        title="Nyelip Download: Tidak Perlu APK, Main di Browser"
        lead="Mencari file download NYELIP!? Kamu mungkin tidak membutuhkannya. Game resminya berjalan di browser HP dan PC, jadi jangan asal pasang APK dari sumber tak dikenal."
        accent="orange"
        readingTime="4 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "kenapa", label: "Kenapa tanpa download" },
          { id: "tautan", label: "Cara main sekarang" },
          { id: "apk", label: "Soal APK & keamanan" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <Callout tone="success" title="Jawaban singkat">
          <p>
            Buka tautan resmi di bawah, isi nama panggilan, pilih motor, lalu
            tekan GAS!. Tidak perlu mengunduh aplikasi atau membuat akun.
          </p>
        </Callout>
        <div className="hero-actions" style={{ marginBottom: "34px" }}>
          <a
            href={OFFICIAL.tb}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Main rute Jakarta <ArrowUpRight />
          </a>
          <a
            href={OFFICIAL.kopo}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rute Bandung <ArrowUpRight />
          </a>
        </div>

        <ContentSection id="kenapa" title="Kenapa NYELIP! tidak perlu diunduh">
          <p>
            NYELIP! adalah game berbasis browser. Media pada 24 Desember 2026
            berulang kali menyebutnya bisa dimainkan di HP maupun PC tanpa
            mengunduh aplikasi tambahan. Halaman resmi INSYNTIVE juga langsung
            membuka layar permainan di browser.
          </p>
          <p>
            Artinya, tidak ada file yang perlu dipasang untuk mencoba versi
            resmi. Selama browser dan koneksi internet bekerja, kamu bisa
            langsung main. Kamu tetap membutuhkan nama panggilan untuk
            mengirim skor ke papan peringkat.
          </p>
          <p>
            Kalau yang kamu cari adalah &ldquo;simulator macet&rdquo;-nya,
            baca juga{" "}
            <Link href="/nyelip-simulator/">penjelasan istilah Nyelip simulator</Link>.
          </p>
        </ContentSection>

        <ContentSection id="tautan" title="Cara main sekarang, tanpa unduh">
          <ol>
            <li>
              <strong>Pilih kota.</strong> Jakarta (TB Simatupang), Bandung
              (Kopo), Surabaya (Tunjungan), atau Medan–Binjai.
            </li>
            <li>
              <strong>Buka tautan resmi.</strong> Pakai tombol resmi di halaman
              ini. Jika kamu sudah membuka game, pilih kota dari menu rute.
            </li>
            <li>
              <strong>Isi garasi.</strong> Ketik nama panggilan, pilih motor
              dan kamera, lalu tekan GAS!.
            </li>
          </ol>
          <div className="hero-actions" style={{ marginTop: "20px" }}>
            <a
              href={OFFICIAL.surabaya}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rute Surabaya <ArrowUpRight />
            </a>
            <a
              href={OFFICIAL.medan}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rute Medan <ArrowUpRight />
            </a>
          </div>
        </ContentSection>

        <ContentSection id="apk" title="Soal APK, Play Store, dan keamanan">
          <p>
            <AlertTriangle width={21} height={21} style={{ display: "inline", verticalAlign: "-4px", marginRight: "5px" }} />
            Per 25 Desember 2026, sumber resmi yang kami periksa tidak
            mencantumkan tautan APK atau Play Store. Bila suatu saat ada rilis
            resmi, seharusnya diumumkan lewat halaman dan akun resmi
            pengembang. Kami akan memperbarui halaman ini ketika ada pengumuman
            resmi yang bisa diverifikasi.
          </p>
          <ul>
            <li>
              <Shield width={18} height={18} style={{ display: "inline", verticalAlign: "-3px", marginRight: "5px" }} />
              Jangan memasang APK dari situs yang mengaku sebagai &ldquo;versi
              resmi&rdquo; tanpa tautan dari INSYNTIVE.
            </li>
            <li>
              Jangan memberikan nama, nomor HP, atau kata sandi ke halaman
              yang meminta &ldquo;verifikasi akun&rdquo; untuk mengunduh game.
            </li>
            <li>
              Waspadai tombol unduh palsu dan iklan yang menyamar sebagai file
              game.
            </li>
          </ul>
          <Callout tone="warning" title="Situs ini tidak menyediakan file">
            <p>
              NyelipGuide tidak meng-hosting APK, installer, atau salinan game.
              Tautan di halaman ini hanya menuju situs resmi INSYNTIVE dan
              sumber berita sebagai rujukan.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan tentang download">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber</h2>
          <p className="sources-intro">
            Pernyataan &ldquo;tanpa unduh&rdquo; berasal dari halaman resmi
            dan liputan media. Status APK dapat berubah; periksa sumber resmi
            sebelum memasang apa pun.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.officialKopo,
              SOURCES.officialSurabaya,
              SOURCES.officialMedan,
              SOURCES.medcomHow,
              SOURCES.merahputihFitur,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/cara-main-game-nyelip/",
              label: "Cara main",
              blurb: "Kontrol lengkap untuk HP dan PC.",
              index: "01",
            },
            {
              href: "/rute/",
              label: "Empat rute",
              blurb: "Pilih kota dan papan skor yang tepat.",
              index: "02",
            },
            {
              href: "/faq/",
              label: "FAQ",
              blurb: "Pertanyaan umum tentang NYELIP!.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

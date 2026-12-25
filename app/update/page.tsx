import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  ReadNext,
  SourceList,
} from "@/components/page-parts";
import { SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Update Nyelip: 4 Rute, Data Server & Aturan Terbaru",
  description:
    "Update NYELIP! per 25 Desember 2026: empat rute, ketentuan resmi, dan potret data server resmi. Kami pisahkan fakta, tanggal, dan hal yang masih bisa berubah.",
  alternates: {
    canonical: "/update/",
  },
};

export default function UpdatePage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Update Nyelip: 4 Rute, Data Server & Aturan Terbaru",
            description:
              "Update NYELIP! per 25 Desember 2026: empat rute, ketentuan resmi, dan data server.",
            path: "/update/",
            section: "Update",
          }),
          breadcrumbSchema([{ name: "Update", path: "/update/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Update" }]}
        kicker="Log perubahan"
        title="Update Nyelip: 4 Rute, Data Server & Aturan Terbaru"
        lead="NYELIP! bergerak cepat. Halaman ini mencatat apa yang berubah, kapan kami memeriksanya, dan mana yang masih bisa berubah lagi."
        accent="yellow"
        readingTime="4 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "ringkasan", label: "Ringkasan 25 Des" },
          { id: "timeline", label: "Timeline" },
          { id: "server", label: "Potret data server" },
          { id: "pantau", label: "Yang kami pantau" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <Callout tone="info" title="Terakhir dicek: 25 Desember 2026">
          <p>
            Semua waktu di halaman ini memakai WIB (UTC+7) bila sumber media
            menyebut waktu Indonesia. Data server bergerak, jadi angka di bawah
            adalah potret saat halaman resmi diakses, bukan angka tetap.
          </p>
        </Callout>

        <ContentSection id="ringkasan" title="Ringkasan cepat">
          <ul>
            <li>
              <strong>Empat rute tersedia:</strong> TB Simatupang (Jakarta),
              Kopo (Bandung), Tunjungan (Surabaya), dan Medan–Binjai.
            </li>
            <li>
              <strong>Hadiah Rp200.000 hanya untuk TB Simatupang.</strong>{" "}
              Peringkat 1 Sepanjang Masa per 31 Desember 2026, sesuai ketentuan
              resmi yang berlaku 25 Desember 2026.
            </li>
            <li>
              <strong>Halaman ketentuan resmi bertanggal 25 Desember 2026.</strong>{" "}
              Ini bukan berarti semua angka sudah final; ketentuan tetap bisa
              berubah.
            </li>
            <li>
              <strong>Data resmi menunjukkan pemain lintas kota.</strong>{" "}
              Halaman iklan INSYNTIVE mencatat 261.693 pemain saat kami akses.
            </li>
          </ul>
        </ContentSection>

        <ContentSection id="timeline" title="Timeline peluncuran & liputan">
          <div className="timeline">
            <article className="timeline-item">
              <span className="timeline-date">22 Desember 2026</span>
              <h3>Game mulai tayang di browser</h3>
              <p>
                Halaman resmi INSYNTIVE menyebut NYELIP! mulai tayang pada 22
                Desember 2026. Game gratis, langsung jalan di browser HP, dan
                memakai latar kemacetan Indonesia.
              </p>
            </article>
            <article className="timeline-item">
              <span className="timeline-date">23 Desember 2026</span>
              <h3>Diperkenalkan lewat X dan Threads</h3>
              <p>
                Liputan Medcom mencatat Dhany Indraswara mempopulerkan NYELIP!
                lewat X dan Threads. Versi awal yang paling dikenal adalah rute
                TB Simatupang dari Lebak Bulus ke Pasar Rebo.
              </p>
            </article>
            <article className="timeline-item">
              <span className="timeline-date">24 Desember 2026</span>
              <h3>Empat kota dan gelombang liputan</h3>
              <p>
                Media melaporkan penambahan rute Kopo di Bandung, Tunjungan di
                Surabaya, dan Medan–Binjai. Inilah.com menyebut keempat rute
                memiliki alamat dan papan skor berbeda. Liputan juga mencatat
                lebih dari 80 ribu pemain pada hari itu.
              </p>
            </article>
            <article className="timeline-item">
              <span className="timeline-date">25 Desember 2026</span>
              <h3>Ketentuan resmi bertanggal 25 Desember</h3>
              <p>
                Halaman rute resmi menampilkan ketentuan yang berlaku mulai 25
                Desember 2026. Poin pentingnya: hadiah hanya untuk TB
                Simatupang, skor dihitung ulang di server, skor di atas 10.000
                diperiksa, dan papan bisa direset.
              </p>
            </article>
          </div>
        </ContentSection>

        <ContentSection id="server" title="Potret data server resmi">
          <p>
            Halaman iklan resmi INSYNTIVE di{" "}
            <a
              href={OFFICIAL.stats}
              target="_blank"
              rel="noopener noreferrer"
            >
              insyntive.com/tbsimatupangendorse
            </a>{" "}
            menampilkan angka langsung dari server saat kami buka pada 25
            Desember 2026:
          </p>
          <div className="formula-grid">
            <div className="formula-card">
              <strong>261.693</strong>
              <p>pemain unik menurut hitungan server resmi.</p>
            </div>
            <div className="formula-card">
              <strong>635.373</strong>
              <p>ronde yang dimainkan.</p>
            </div>
            <div className="formula-card">
              <strong>126.670</strong>
              <p>skor yang dikirim pemain.</p>
            </div>
            <div className="formula-card">
              <strong>1.764</strong>
              <p>orang sedang main bersamaan saat dicek.</p>
            </div>
          </div>
          <Callout tone="warning" title="Angka ini akan berubah">
            <p>
              Data di atas adalah potret sesaat dari halaman resmi, bukan
              jaminan aktivitas hari ini. Buka sumber resmi untuk angka terkini.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="pantau" title="Yang kami pantau untuk pembaruan berikutnya">
          <ul>
            <li>Penambahan rute atau perubahan tautan resmi.</li>
            <li>Perubahan aturan poin, denda, dan mekanisme hadiah.</li>
            <li>Kabar resmi soal aplikasi/Play Store atau API baru.</li>
            <li>Klarifikasi atas aturan yang belum dirinci di sumber kami.</li>
          </ul>
          <p>
            Punya koreksi atau melihat perubahan? Buka issue di{" "}
            <Link href="/tentang/#koreksi">halaman Tentang</Link> atau kirim
            tautan sumber resminya. Kami akan memperbarui dengan tanggal dan
            catatan perubahan.
          </p>
          <div className="hero-actions" style={{ marginTop: "20px" }}>
            <a
              href={OFFICIAL.stats}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cek data server terbaru <ArrowUpRight />
            </a>
            <Link href="/rute/" className="btn btn-secondary">
              Lihat empat rute
            </Link>
          </div>
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber pembaruan</h2>
          <p className="sources-intro">
            Tanggal dan fakta di atas berasal dari halaman resmi serta liputan
            media yang ditautkan. Bila ada perbedaan, halaman resmi yang
            berlaku.
          </p>
          <SourceList
            sources={[
              SOURCES.officialStats,
              SOURCES.officialTb,
              SOURCES.officialKopo,
              SOURCES.officialSurabaya,
              SOURCES.officialMedan,
              SOURCES.medcomViral,
              SOURCES.inilahEmpatKota,
              SOURCES.medcomHow,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Ketentuan yang berlaku dan kalkulator.",
              index: "01",
            },
            {
              href: "/rute/tb-simatupang/",
              label: "Rute Jakarta",
              blurb: "Satu-satunya rute dengan hadiah utama.",
              index: "02",
            },
            {
              href: "/faq/",
              label: "FAQ",
              blurb: "Jawaban singkat untuk pertanyaan umum.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

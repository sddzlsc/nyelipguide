import type { Metadata } from "next";
import Link from "next/link";
import { HeroScene } from "@/components/hero-scene";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/page-parts";
import { RouteCard } from "@/components/route-card";
import {
  HOME_FAQS,
  SCORE_RULES,
  SOURCES,
} from "@/lib/content";
import { ROUTES } from "@/lib/routes";
import { faqSchema } from "@/lib/schema";
import { OFFICIAL, UPDATED_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Nyelip! Game — Cara Main, 4 Rute & Tips Skor | NyelipGuide",
  },
  description:
    "Panduan lengkap NYELIP! game: cara main di HP/PC, empat rute, pilihan motor, aturan skor, dan tips menembus macet. Fan guide independen, bukan situs resmi.",
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
      en: "/en/",
      "x-default": "/",
    },
  },
};

const pathways = [
  {
    href: "/cara-main-game-nyelip/",
    label: "Cara main",
    blurb:
      "Dari klik GAS sampai Kirim Skor, termasuk kontrol HP, PC, dan mode Mata.",
  },
  {
    href: "/rute/",
    label: "Pilih rute",
    blurb:
      "TB Simatupang, Kopo, Tunjungan, atau Medan–Binjai? Lihat bedanya sebelum gas.",
  },
  {
    href: "/skor-dan-hadiah/",
    label: "Hitung skor",
    blurb:
      "Aturan poin, kalkulator transparan, dan syarat hadiah Rp200 ribu.",
  },
  {
    href: "/tips-skor-tinggi/",
    label: "Cari celah",
    blurb:
      "Kebiasaan yang menyelamatkan poin dan kebiasaan yang bikin modal bocor.",
  },
];

const tickerItems = [
  "4 rute resmi",
  "10 pilihan motor",
  "12.000 poin awal",
  "−30 poin per detik",
  "gratis tanpa unduhan",
  "bukan situs resmi",
];

const motorNames = [
  "Honda Supra Fit",
  "Honda BeAT",
  "Yamaha NMAX",
  "Yamaha RX-King",
  "Ducati Panigale V4",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span aria-hidden="true">●</span> Panduan penggemar independen ·{" "}
              {UPDATED_LABEL}
            </p>
            <h1 className="hero-title">
              <span>Nyelip! Game</span>
              <span>Cara Main, 4 Rute &amp; Tips Skor</span>
            </h1>
            <p className="hero-lead">
              NYELIP! mengubah macet Jakarta jadi arena balap motor di browser.
              Ini panduan ringkas untuk memahami cara main, empat kota, aturan
              poin, dan cara menjaga modal 12.000 poin tetap hidup.
            </p>
            <div className="hero-actions">
              <Link href="/cara-main-game-nyelip/" className="btn btn-primary">
                Cara main lengkap <ArrowRight />
              </Link>
              <a
                href={OFFICIAL.tb}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Main di situs resmi <ArrowUpRight />
              </a>
            </div>
            <p className="hero-note">
              Situs penggemar independen. Kami tidak meng-embed game dan bukan
              bagian dari INSYNTIVE. Aturan bisa berubah — rujukan akhir tetap
              halaman resmi.
            </p>
          </div>
          <div className="hero-art-wrap" aria-label="Ilustrasi orisinal NYELIP!">
            <div className="hero-art-frame">
              <HeroScene />
            </div>
            <div className="hero-sticker hero-sticker-a">
              <strong>4 RUTE</strong>10 motor · 1 panduan
            </div>
            <div className="hero-sticker hero-sticker-b">
              <strong>CEK DULU</strong>aturan bisa berubah
            </div>
            <div className="hero-sticker hero-sticker-c">
              <strong>12.000</strong>poin awal
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} style={{ display: "flex", gap: "28px" }}>
              {tickerItems.map((item) => (
                <span className="ticker-item" key={`${copy}-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="quick-answer" aria-labelledby="quick-answer-title">
        <div className="container">
          <div className="answer-card">
            <div className="answer-copy">
              <p className="kicker">Jawaban singkat</p>
              <h2 id="quick-answer-title">Apa itu NYELIP! game?</h2>
              <p>
                <strong>NYELIP!</strong> adalah game motor gratis yang
                dimainkan langsung di browser. Kamu menyelinap di antara
                kendaraan, menjaga poin, lalu mengirim skor ke papan
                peringkat. Game ini dibuat studio Indonesia{" "}
                <strong>INSYNTIVE</strong>, didirikan Dhany Indraswara, dan
                mulai viral setelah diperkenalkan lewat X dan Threads pada 23
                Desember 2026.
              </p>
              <p>
                Tidak perlu unduh aplikasi. Ada empat rute dengan papan skor
                terpisah. Satu-satunya rute yang saat ini masuk perhitungan
                hadiah Rp200.000 adalah TB Simatupang. Di pencarian, game ini
                juga sering disebut{" "}
                <Link href="/nyelip-simulator/">Nyelip simulator</Link>.{" "}
                <Link href="/faq/">Lihat FAQ lengkap →</Link>
              </p>
            </div>
            <div className="answer-side" aria-label="Fakta cepat">
              <div className="answer-stat">
                <strong>4</strong>
                <span>kota &amp; papan skor terpisah</span>
              </div>
              <div className="answer-stat">
                <strong>0</strong>
                <span>unduhan atau akun wajib</span>
              </div>
              <div className="answer-stat">
                <strong>Rp200rb</strong>
                <span>hadiah #1 TB Simatupang</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pathways" aria-labelledby="pathways-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="kicker">Mulai dari sini</p>
              <h2 className="h2" id="pathways-title">
                Empat pintu.
                <br />
                Pilih yang kamu butuh.
              </h2>
            </div>
            <p className="section-intro" style={{ maxWidth: "430px" }}>
              Baru dengar NYELIP! hari ini? Jangan langsung hafal semua aturan.
              Ikuti satu jalur dulu, lalu kembali ke peta ini.
            </p>
          </div>
          <div className="pathways-grid">
            {pathways.map((path, index) => (
              <Link
                href={path.href}
                key={path.href}
                className="path-card"
                aria-label={`${path.label}: ${path.blurb}`}
              >
                <span className="path-number">0{index + 1}</span>
                <h3>{path.label}</h3>
                <p>{path.blurb}</p>
                <span className="path-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="routes-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="kicker">Peta rute</p>
              <h2 className="h2" id="routes-title">
                Empat kota.
                <br />
                Satu misi.
              </h2>
            </div>
            <div>
              <p className="section-intro" style={{ marginTop: 0 }}>
                Mulai dari Jakarta lalu pilih kota lain dari menu rute. Setiap
                kota punya papan skor sendiri, jadi adu skormu hanya dengan
                pemain di lintasan yang sama.
              </p>
              <Link href="/rute/" className="text-link" style={{ marginTop: "16px" }}>
                Bandingkan semua rute <ArrowRight />
              </Link>
            </div>
          </div>
          <div className="route-grid">
            {ROUTES.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="score-title">
        <div className="container score-board-grid">
          <div className="score-board-copy">
            <p className="kicker">Aturan skor</p>
            <h2 className="h2" id="score-title">
              Skormu bocor
              <br />
              tiap detik.
            </h2>
            <p>
              Poin bukan cuma soal siapa paling cepat sampai finis. Setiap
              detik, tabrakan, dan lampu merah memotong modalmu. Kabar baiknya:
              kamu bisa menghitung risikonya sebelum menekan gas.
            </p>
            <div className="formula-strip">
              <div className="formula-item">
                <strong>16,7 dtk</strong>
                <span>nilai 500 poin lampu merah</span>
              </div>
              <div className="formula-item">
                <strong>8,3 dtk</strong>
                <span>nilai 250 poin tabrakan</span>
              </div>
              <div className="formula-item">
                <strong>5 dtk</strong>
                <span>nilai 150 poin barang langka</span>
              </div>
            </div>
            <Link
              href="/skor-dan-hadiah/"
              className="text-link"
              style={{ marginTop: "27px" }}
            >
              Buka aturan &amp; kalkulator <ArrowRight />
            </Link>
          </div>
          <div className="rule-board" aria-label="Ringkasan aturan poin NYELIP!">
            {SCORE_RULES.map((rule) => (
              <div
                className={`rule-row ${rule.tone}`}
                key={rule.event}
              >
                <span className="rule-name">
                  {rule.event}
                  <small>{rule.note}</small>
                </span>
                <span className="rule-value">{rule.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="motor-title">
        <div className="container motor-split">
          <div className="motor-number-block">
            <span className="motor-number" aria-hidden="true">
              10
            </span>
            <p>
              pilihan motor di garasi. Empat angka, banyak gaya main. Tidak ada
              satu motor yang menang di semuanya.
            </p>
          </div>
          <div className="motor-copy">
            <p className="kicker">Memilih kendaraan</p>
            <h2 className="h2-small" id="motor-title">
              Cocok-cocokan,
              <br />
              bukan cari yang paling cepat.
            </h2>
            <div className="motor-chips" aria-label="Model motor yang disebut media">
              {motorNames.map((name) => (
                <span className="motor-chip" key={name}>
                  {name}
                </span>
              ))}
            </div>
            <p>
              Di garasi, tiap kendaraan punya nilai{" "}
              <strong>Ngebut, Tarikan, Lincah,</strong> dan{" "}
              <strong>Tahan senggol</strong>. Pemain baru lebih diuntungkan
              dengan motor yang lincah dan tahan senggol; motor super cepat
              berguna setelah kamu hafal posisi lampu dan celah.
            </p>
            <p>
              Media menyebut beberapa model di atas. Daftar lengkap, nama
              samaran, dan nilai tiap kendaraan tampil di garasi resmi — cek
              batang nilainya langsung sebelum memilih.
            </p>
            <Link href="/motor-nyelip/" className="text-link">
              Cara memilih motor <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="updates-title">
        <div className="container timeline-collage">
          <div>
            <p className="kicker">Update terbaru</p>
            <h2 className="h2" id="updates-title">
              Baru panas,
              <br />
              masih bergerak.
            </h2>
            <div className="timeline" style={{ marginTop: "29px" }}>
              <article className="timeline-item">
                <span className="timeline-date">22 Des 2026</span>
                <h3>Game mulai tayang di browser</h3>
                <p>
                  Halaman resmi menyebut NYELIP! mulai tayang 22 Desember 2026.
                  Versi awalnya memakai latar kemacetan Jakarta.
                </p>
              </article>
              <article className="timeline-item">
                <span className="timeline-date">23–24 Des 2026</span>
                <h3>Dari satu Jakarta ke empat kota</h3>
                <p>
                  Game diperkenalkan di X dan Threads, lalu menyebar cepat.
                  Media mencatat rute Kopo, Tunjungan, dan Medan–Binjai masuk
                  pada 24 Desember, masing-masing dengan papan skor sendiri.
                </p>
              </article>
              <article className="timeline-item">
                <span className="timeline-date">25 Des 2026</span>
                <h3>Ketentuan resmi diperbarui</h3>
                <p>
                  Halaman ketentuan resmi mencantumkan tanggal berlaku 25
                  Desember 2026. Angka server di halaman resmi mencatat lebih
                  dari 261 ribu pemain.
                </p>
              </article>
            </div>
            <Link href="/update/" className="text-link" style={{ marginTop: "8px" }}>
              Baca timeline &amp; sumbernya <ArrowRight />
            </Link>
          </div>
          <aside className="snapshot-card" aria-label="Potret server resmi 25 Desember 2026">
            <p className="kicker">Potret server resmi · 25 Des</p>
            <strong className="snapshot-number">261.693</strong>
            <p className="snapshot-desc">
              pemain menurut halaman resmi INSYNTIVE
            </p>
            <ul className="snapshot-list">
              <li>
                Ronde dimainkan <strong>635.373</strong>
              </li>
              <li>
                Skor dikirim <strong>126.670</strong>
              </li>
              <li>
                Sedang main <strong>1.764</strong>
              </li>
            </ul>
            <a
              href={SOURCES.officialStats.href}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cek angka di sumber resmi <ArrowUpRight />
            </a>
          </aside>
        </div>
      </section>

      <section className="section faq-section" aria-labelledby="home-faq-title">
        <div className="container faq-layout">
          <div>
            <p className="kicker">Masih ragu?</p>
            <h2 className="h2" id="home-faq-title">
              Tanya
              <br />
              dulu.
            </h2>
            <p className="section-intro">
              Jawaban singkat untuk pertanyaan yang paling sering muncul.
              Semua fakta di sini dirujuk ke situs resmi atau liputan yang
              kami baca.
            </p>
            <Link href="/faq/" className="text-link">
              Semua pertanyaan <ArrowRight />
            </Link>
          </div>
          <FaqList items={HOME_FAQS} />
        </div>
      </section>

      <section className="container" aria-label="Ajakan bermain di situs resmi">
        <div className="closing-cta">
          <div className="closing-cta-inner">
            <div>
              <p className="kicker">Satu hal terakhir</p>
              <h2>Kalau mau gas, gas di situs resmi.</h2>
              <p>
                NyelipGuide cuma peta dan catatan. Game, skor, dan hadiah
                diatur INSYNTIVE. Pastikan kamu membaca ketentuan di halaman
                resmi sebelum mengejar peringkat.
              </p>
            </div>
            <div className="closing-actions">
              <a
                href={OFFICIAL.tb}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Main TB Simatupang <ArrowUpRight />
              </a>
              <Link href="/cara-main-game-nyelip/" className="btn">
                Baca cara main <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

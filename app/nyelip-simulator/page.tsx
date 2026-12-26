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
  SourceList,
} from "@/components/page-parts";
import { SOURCES } from "@/lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  howToSchema,
} from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nyelip Simulator: Game Motor Browser & Terobos Macet",
  description:
    "Nyelip simulator adalah game motor browser gratis NYELIP! Terobos Macet. Tanpa download atau APK: main di HP/PC lewat tautan resmi, 4 rute, aturan skor.",
  alternates: {
    canonical: "/nyelip-simulator/",
  },
};

const faqs = [
  {
    q: "Apakah Nyelip simulator tersedia untuk download?",
    a: "Per 25 Desember 2026, halaman resmi dan liputan media yang kami periksa menyebut NYELIP! dimainkan lewat browser dan tidak mencantumkan APK atau tautan Play Store resmi. Kami tidak memverifikasi file 'simulator mobil' terpisah. Mainlah lewat tautan resmi, bukan installer dari situs tak dikenal.",
  },
  {
    q: "Apakah Nyelip simulator mobil atau motor?",
    a: "Permainan resminya memakai motor. Halaman dan liputan yang kami periksa menyebut pemain mengendarai motor di antara kendaraan. Istilah 'simulator mobil' memang muncul di saran pencarian, tetapi tautan resmi yang kami verifikasi adalah empat rute motor NYELIP! Terobos Macet.",
  },
  {
    q: "Apakah Nyelip simulator gratis dan perlu akun?",
    a: "Gratis. Kamu tidak perlu membuat akun atau memasang aplikasi. Cukup buka halaman rute resmi, isi nama panggilan, pilih motor dan kamera, lalu tekan GAS!. Nama panggilan dipakai untuk tampil di papan skor.",
  },
  {
    q: "Apakah ada Nyelip mod atau cheat?",
    a: "Kami tidak menemukan mod resmi dari INSYNTIVE, dan tidak menyediakan file semacam itu. Ketentuan resmi menyebut skor dihitung ulang di server; skor mustahil dapat disembunyikan dan kecurangan, termasuk bot, dapat dihapus. Hindari mod atau APK dari sumber tak dikenal karena berisiko ke perangkatmu.",
  },
  {
    q: "Apakah 'nyalip simulator' atau 'nyelipi' itu Nyelip?",
    a: "Kemungkinan besar ya. Nama resmi yang kami verifikasi adalah NYELIP! Terobos Macet karya INSYNTIVE; 'nyalip simulator', 'nyempil simulator', 'nyelipi', dan 'nyelio' adalah variasi ejaan atau salah ketik yang muncul di pencarian. Situs ini tidak mengelola aplikasi dengan nama-nama varian tersebut.",
  },
];

export default function SimulatorPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Nyelip Simulator: Game Motor Browser & Terobos Macet",
            description:
              "Penjelasan istilah Nyelip simulator, fitur NYELIP! Terobos Macet, cara main di browser, rute, dan jawaban soal download serta mod.",
            path: "/nyelip-simulator/",
            section: "Simulator",
          }),
          faqSchema(faqs),
          howToSchema({
            name: "Cara main Nyelip simulator di browser",
            description:
              "Langkah dasar memainkan NYELIP! Terobos Macet di HP atau komputer tanpa mengunduh aplikasi.",
            steps: [
              {
                name: "Pilih rute",
                text: "Pilih TB Simatupang, Kopo, Tunjungan, atau Medan–Binjai.",
              },
              {
                name: "Isi garasi",
                text: "Ketik nama panggilan, pilih motor dan kamera, lalu tekan GAS!.",
              },
              {
                name: "Atur gas dan setir",
                text: "Di komputer gunakan tombol panah; di HP gunakan stik virtual. Tekan V untuk mengganti kamera di komputer.",
              },
              {
                name: "Jaga poin",
                text: "Hindari tabrakan, lampu merah, dan trotoar; ambil barang langka bila aman.",
              },
              {
                name: "Kirim skor",
                text: "Setelah finis, tekan Kirim Skor untuk masuk ke papan peringkat rute.",
              },
            ],
          }),
          breadcrumbSchema([
            { name: "Nyelip simulator", path: "/nyelip-simulator/" },
          ]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Nyelip simulator" }]}
        kicker="Dari pencarian ke rute resmi"
        title="Nyelip Simulator: Game Motor Browser & Terobos Macet"
        lead="Mencari 'Nyelip simulator' atau 'Nyelip simulator mobil'? Yang kamu cari kemungkinan besar adalah NYELIP! Terobos Macet, game motor browser gratis dari INSYNTIVE. Ini bedanya dengan simulator kendaraan biasa, cara mainnya, dan tautan resminya."
        accent="lime"
        readingTime="6 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "apa-itu", label: "Apa itu simulator" },
          { id: "ciri", label: "Ciri utama" },
          { id: "cara-main", label: "Cara main" },
          { id: "rute", label: "Empat rute" },
          { id: "download", label: "Download & mod" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <Callout tone="success" title="Jawaban singkat">
          <p>
            <strong>Nyelip simulator</strong> adalah sebutan pencarian untuk{" "}
            <strong>NYELIP! Terobos Macet</strong>, game motor di browser yang
            dibuat INSYNTIVE. Tidak perlu unduh aplikasi: buka salah satu
            tautan rute resmi, isi nama, pilih motor, lalu tekan GAS!.
          </p>
        </Callout>
        <div className="hero-actions" style={{ marginBottom: "34px" }}>
          <a
            href={OFFICIAL.tb}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Main TB Simatupang <ArrowUpRight />
          </a>
          <Link href="/rute/" className="btn btn-secondary">
            Bandingkan 4 rute
          </Link>
        </div>

        <ContentSection id="apa-itu" title="Apa yang dimaksud 'Nyelip simulator'?">
          <p>
            Saat panduan ini diperbarui pada 25 Desember 2026, saran
            autocomplete Google untuk kata <em>nyelip</em> memuat frasa
            &ldquo;nyelip simulator&rdquo;, &ldquo;nyelip terobos macet&rdquo;,
            &ldquo;nyelip game simulator&rdquo;, dan &ldquo;nyelip game
            browser&rdquo;. Sebutan itu merujuk pada permainan yang sama:
            NYELIP! karya studio Indonesia INSYNTIVE.
          </p>
          <p>
            Halaman resmi memberi judul <strong>NYELIP! Terobos Macet</strong>{" "}
            untuk rute TB Simatupang, Kopo, Surabaya, dan Medan. FIN.co.id
            menyebut permainan ini sebagai game browser yang memakai data
            OpenStreetMap. Liputan Medcom dan Inilah.com menjelaskan pemain
            menyelinap di antara kendaraan di sepanjang rute kota.
          </p>
          <p>
            Karena mengangkat situasi macet dan rute kota, orang menyebutnya
            &ldquo;simulator&rdquo;. Meski begitu, ini bukan klaim bahwa game
            punya fisika kendaraan selengkap simulator berkendara. Sumber
            resmi yang kami periksa memakai nama dan tautan{" "}
            <strong>NYELIP! Terobos Macet</strong>, bukan aplikasi simulator
            mobil terpisah.
          </p>
        </ContentSection>

        <ContentSection id="ciri" title="Ciri utama Nyelip simulator">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Aspek</th>
                  <th>Yang kami verifikasi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pembuat</td>
                  <td>INSYNTIVE, studio Indonesia yang didirikan Dhany Indraswara.</td>
                </tr>
                <tr>
                  <td>Bentuk</td>
                  <td>Game browser gratis; berjalan di HP maupun komputer tanpa unduh.</td>
                </tr>
                <tr>
                  <td>Kendaraan</td>
                  <td>Motor; tersedia pilihan motor dan sudut pandang kamera.</td>
                </tr>
                <tr>
                  <td>Rute</td>
                  <td>TB Simatupang, Kopo, Tunjungan, dan Medan–Binjai; tiap rute punya papan skor sendiri.</td>
                </tr>
                <tr>
                  <td>Kontrol</td>
                  <td>Tombol panah di komputer, joystick virtual di HP; ada kontrol Mata opsional lewat kamera depan.</td>
                </tr>
                <tr>
                  <td>Skor dan hadiah</td>
                  <td>Mulai 12.000 poin, waktu −30 per detik, ada penalti dan item langka. Hadiah Rp200.000 hanya untuk peringkat 1 Sepanjang Masa TB Simatupang.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ingin melihat hitungan skornya? Buka{" "}
            <Link href="/skor-dan-hadiah/">aturan skor dan kalkulator dasar</Link>.
            Kalkulator itu memakai angka yang sudah diberitakan, bukan skor
            resmi server.
          </p>
        </ContentSection>

        <ContentSection id="cara-main" title="Cara main sebagai simulator macet">
          <ol>
            <li>
              <strong>Pilih rute.</strong> Kamu bisa mulai dari TB Simatupang
              (Jakarta), Kopo (Bandung), Tunjungan (Surabaya), atau Medan–Binjai.
            </li>
            <li>
              <strong>Isi garasi.</strong> Ketik nama panggilan, pilih motor
              dan kamera, lalu tekan <strong>GAS!</strong>.
            </li>
            <li>
              <strong>Atur gas dan setir.</strong> Di komputer, panah atas
              menambah gas, panah bawah mengerem, dan panah kiri/kanan
              berbelok. Setelah berhenti, tekan panah bawah lagi untuk mundur.
              Tombol V mengganti kamera.
            </li>
            <li>
              <strong>Di HP, pakai stik virtual.</strong> Geser kiri/kanan untuk
              berbelok dan tarik ke bawah untuk mengerem. Mode Mata opsional
              memakai kamera depan; izin kamera diminta saat kamu memilihnya.
            </li>
            <li>
              <strong>Jaga poin.</strong> Hindari tabrakan, lampu merah, dan
              trotoar. Ambil barang langka bila aman. Setelah finis, tekan{" "}
              <strong>Kirim Skor</strong>.
            </li>
          </ol>
          <p>
            Kontrol lengkap dan pemecahan masalah ada di{" "}
            <Link href="/cara-main-game-nyelip/">panduan cara main</Link>.
          </p>
        </ContentSection>

        <ContentSection id="rute" title="Empat rute kota untuk dimainkan">
          <ul>
            <li>
              <Link href="/rute/tb-simatupang/">TB Simatupang, Jakarta</Link>{" "}
              — rute Lebak Bulus–Pasar Rebo; satu-satunya rute yang masuk
              hitungan hadiah Rp200.000.
            </li>
            <li>
              <Link href="/rute/kopo-bandung/">Kopo, Bandung</Link> — rute
              Bandung dengan papan skor sendiri.
            </li>
            <li>
              <Link href="/rute/tunjungan-surabaya/">Tunjungan, Surabaya</Link>{" "}
              — rute Surabaya dengan papan skor sendiri.
            </li>
            <li>
              <Link href="/rute/medan-binjai/">Medan–Binjai</Link> — rute Medan
              dengan papan skor sendiri.
            </li>
          </ul>
          <p>
            Setiap rute punya tautan resmi dan papan peringkat terpisah. Jika
            kamu mengetik &ldquo;nyelip terobos macet Kopo Bandung&rdquo; atau
            &ldquo;nyelip terobos macet TB Simatupang&rdquo;, pilih halaman
            rute yang sesuai agar tidak salah membaca syarat hadiah.
          </p>
        </ContentSection>

        <ContentSection id="download" title="Download, mod, dan keamanan">
          <p>
            Frasa &ldquo;nyelip simulator download&rdquo; dan &ldquo;game
            nyelip mod&rdquo; juga muncul di pencarian. Sampai 25 Desember
            2026, kami tidak menemukan APK, aplikasi Play Store, atau mod
            resmi dari INSYNTIVE. Halaman dan laporan yang kami baca menyebut
            versi browser lebih dulu.
          </p>
          <p>
            Jangan mengunduh installer atau mod dari situs yang mengaku
            &ldquo;resmi&rdquo; tanpa tautan dari INSYNTIVE. Jangan pula
            menyerahkan kata sandi, OTP, atau data pribadi untuk membuka
            &ldquo;versi lengkap&rdquo;. Baca{" "}
            <Link href="/nyelip-download/">penjelasan download dan APK</Link>{" "}
            untuk daftar hal yang perlu dicek.
          </p>
          <Callout tone="warning" title="Ejaan yang sering tertukar">
            <p>
              Karena nama ini baru populer, orang juga menulis &ldquo;nyelip
              trobos&rdquo;, &ldquo;nyalip motor&rdquo;, &ldquo;nyalip
              simulator&rdquo;, &ldquo;nyempil simulator&rdquo;, &ldquo;nyelipi&rdquo;,
              atau &ldquo;nyelio&rdquo;.
              Yang dimaksud biasanya NYELIP! Terobos Macet di situs resmi
              INSYNTIVE. Kami tidak memiliki situs atau aplikasi lain dengan
              nama tersebut.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan tentang Nyelip simulator">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber</h2>
          <p className="sources-intro">
            Istilah &ldquo;simulator&rdquo; adalah bahasa pencarian; nama resmi
            dan tautan bermain berasal dari INSYNTIVE. Status APK dan mod dapat
            berubah, jadi periksa halaman resmi sebelum memasang file apa pun.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.officialKopo,
              SOURCES.officialSurabaya,
              SOURCES.officialMedan,
              SOURCES.finOsm,
              SOURCES.medcomHow,
              SOURCES.inilahEmpatKota,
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
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Aturan poin dan kalkulator dasar.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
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
import { ScoreCalculator } from "@/components/score-calculator";
import { SCORE_RULES, SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skor Nyelip Game: Aturan Poin, Kalkulator & Hadiah",
  description:
    "Aturan skor Nyelip!: modal 12.000, −30 per detik, lampu merah −500, tabrakan −250, barang langka +150. Coba kalkulator dasar dan cek syarat hadiah Rp200.000.",
  alternates: {
    canonical: "/skor-dan-hadiah/",
  },
};

const faqs = [
  {
    q: "Berapa modal poin awal di Nyelip!?",
    a: "Setiap sesi dimulai dengan 12.000 poin menurut petunjuk game yang dikutip media pada 24 Desember 2026.",
  },
  {
    q: "Berapa poin yang hilang setiap detik?",
    a: "Waktu mengurangi 30 poin setiap detik. Artinya satu menit berkurang 1.800 poin dan lima menit berkurang 9.000 poin, sebelum menghitung penalti.",
  },
  {
    q: "Apakah kalkulator di halaman ini menghitung skor resmi?",
    a: "Bukan. Kalkulator hanya memakai aturan dasar yang sudah diberitakan: modal, waktu, tabrakan, lampu merah, dan barang langka. Bonus salipan bersih, denda trotoar, dan ketentuan khusus tiap kota tidak dirinci sehingga tidak dihitung. Skor resmi tetap ditentukan server game.",
  },
  {
    q: "Bagaimana cara memenangkan hadiah Rp200.000?",
    a: "Menurut ketentuan resmi yang berlaku 25 Desember 2026, hadiah diberikan kepada peringkat 1 papan Sepanjang Masa rute TB Simatupang pada 31 Desember 2026. Rute lain tidak ikut dihitung. Pengembang akan menghubungi peringkat 1 dan pemain dapat mengisi akun Instagram atau Threads.",
  },
];

export default function ScorePage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Skor Nyelip Game: Aturan Poin, Kalkulator & Hadiah",
            description:
              "Aturan skor Nyelip, kalkulator dasar, dan ketentuan hadiah Rp200.000.",
            path: "/skor-dan-hadiah/",
            section: "Skor",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Skor & hadiah", path: "/skor-dan-hadiah/" },
          ]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Skor & hadiah" }]}
        kicker="Hitung sebelum gas"
        title="Skor Nyelip Game: Aturan Poin, Kalkulator & Hadiah"
        lead="12.000 poin di awal, 30 poin menguap tiap detik. Ini aturan yang sudah terverifikasi, kalkulator untuk melatih keputusan, dan syarat hadiah tanpa bumbu."
        accent="yellow"
        readingTime="8 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "aturan", label: "Aturan poin" },
          { id: "kalkulator", label: "Kalkulator dasar" },
          { id: "matematika", label: "Matematika cepat" },
          { id: "papan-hadiah", label: "Papan & hadiah" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <Callout tone="info" title="Cara kami memisahkan fakta">
          <p>
            Aturan di bawah berasal dari petunjuk game yang dikutip media dan
            ketentuan resmi INSYNTIVE per 25 Desember 2026. Kalau ada angka
            yang tidak dirinci, kami menuliskannya sebagai belum jelas — bukan
            mengarang angka.
          </p>
        </Callout>

        <ContentSection id="aturan" title="Aturan poin yang perlu kamu hafal">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kejadian</th>
                  <th>Nilai</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {SCORE_RULES.map((rule) => (
                  <tr key={rule.event}>
                    <td>{rule.event}</td>
                    <td>{rule.value}</td>
                    <td>{rule.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Angka yang dikutip media: 12.000 poin awal, −30 per detik, −500
            untuk menerobos lampu merah, −250 untuk tabrakan, 10 barang langka
            bernilai +150 masing-masing, serta bonus salipan bersih yang
            bertambah bila beruntun. Denda trotoar disebut ada, tetapi
            besarnya tidak dirinci dalam sumber yang kami baca.
          </p>
          <p>
            Ketentuan resmi juga menyebut skor dihitung ulang di server.
            Skor yang mustahil akan disembunyikan, dan skor yang diakali —
            termasuk memakai bot — dapat dihapus.
          </p>
        </ContentSection>

        <ContentSection id="kalkulator" title="Kalkulator skor dasar">
          <p>
            Geser perkiraan waktumu, lalu tambahkan seberapa sering kamu
            menabrak, menerobos lampu merah, atau mengambil barang langka.
            Hasilnya adalah <strong>skor dasar</strong>, belum termasuk bonus
            dan denda yang belum dirinci.
          </p>
          <ScoreCalculator />
        </ContentSection>

        <ContentSection id="matematika" title="Matematika cepat di jalan">
          <div className="formula-grid">
            <div className="formula-card">
              <strong>1.800</strong>
              <p>poin yang habis dalam satu menit, sebelum penalti.</p>
            </div>
            <div className="formula-card">
              <strong>16,7 detik</strong>
              <p>nilai waktu dari denda menerobos lampu merah (−500).</p>
            </div>
            <div className="formula-card">
              <strong>8,3 detik</strong>
              <p>nilai waktu dari satu tabrakan kendaraan (−250).</p>
            </div>
            <div className="formula-card">
              <strong>5 detik</strong>
              <p>nilai satu barang langka (+150) bila tidak ada penalti.</p>
            </div>
          </div>
          <p>
            Dari angka-angka itu, menunggu lampu merah biasanya lebih murah.
            Menunggu 10 detik menghabiskan 300 poin waktu; menerobos memotong
            500 poin langsung, belum termasuk waktu yang tetap berjalan dan
            risiko tabrakan.
          </p>
          <Callout tone="warning" title="Ini hitungan permainan, bukan ajakan melanggar">
            <p>
              Di jalan nyata, jangan meniru apa pun dari game. Pakai helm,
              berhenti di lampu merah, jangan naik trotoar, dan jangan main HP
              sambil menyetir.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="papan-hadiah" title="Papan skor dan hadiah Rp200.000">
          <p>
            Setelah finis, pilih <strong>Kirim Skor</strong>. Papan tiap kota
            berdiri sendiri. Hadiah Rp200.000 hanya untuk peringkat 1 papan{" "}
            <strong>Sepanjang Masa TB Simatupang</strong> pada 31 Desember 2026.
            Rute Kopo, Tunjungan, dan Medan memiliki papan sendiri dan tidak
            ikut dihitung.
          </p>
          <ul>
            <li>
              Periksa nama panggilan sebelum mengirim karena nama itulah yang
              tampil di papan.
            </li>
            <li>
              Peringkat 1 akan dihubungi pengembang. Akun Instagram atau
              Threads hanya diminta untuk keperluan kontak dan tidak tampil di
              papan.
            </li>
            <li>
              Ketentuan resmi menyebut papan dapat direset dan game dapat
              berubah atau ditutup sewaktu-waktu. Rujuk halaman resmi untuk
              informasi terbaru.
            </li>
          </ul>
          <div className="hero-actions" style={{ marginTop: "23px" }}>
            <a
              href={OFFICIAL.tb}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka TB Simatupang resmi ↗
            </a>
            <Link href="/rute/tb-simatupang/" className="btn btn-secondary">
              Panduan rute Jakarta
            </Link>
          </div>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan hitungan">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber aturan &amp; hadiah</h2>
          <p className="sources-intro">
            Kami membandingkan halaman ketentuan resmi dengan beberapa liputan
            media pada 24–25 Desember 2026. Bila ada perbedaan, halaman resmi
            yang berlaku.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.merahputihFitur,
              SOURCES.medcomHow,
              SOURCES.finOsm,
              SOURCES.inilahEmpatKota,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/tips-skor-tinggi/",
              label: "Tips skor tinggi",
              blurb: "Mengubah hitungan menjadi kebiasaan main.",
              index: "01",
            },
            {
              href: "/motor-nyelip/",
              label: "Pilih motor",
              blurb: "Kenapa motor paling cepat belum tentu terbaik.",
              index: "02",
            },
            {
              href: "/faq/",
              label: "FAQ lengkap",
              blurb: "Semua pertanyaan umum dalam satu halaman.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

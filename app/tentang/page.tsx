import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  SourceList,
} from "@/components/page-parts";
import { SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Tentang & Metode Editorial",
  description:
    "NyelipGuide adalah situs panduan penggemar independen untuk NYELIP!. Baca identitas situs, metode editorial, kebijakan koreksi, dan batasannya.",
  alternates: {
    canonical: "/tentang/",
  },
};

const REPO_URL = "https://github.com/sddzlsc/nyelipguide";
const ISSUES_URL = `${REPO_URL}/issues`;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Tentang NyelipGuide: Panduan Independen & Metode Editorial",
            description:
              "Identitas, metode editorial, koreksi, dan batasan NyelipGuide.",
            path: "/tentang/",
            section: "Tentang",
          }),
          breadcrumbSchema([{ name: "Tentang", path: "/tentang/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Tentang" }]}
        kicker="Identitas & metode"
        title="Tentang NyelipGuide: Panduan Independen & Metode Editorial"
        lead="Situs ini adalah catatan penggemar, bukan kantor pers resmi NYELIP!. Kami menjelaskan siapa kami, bagaimana fakta dipilih, dan bagaimana kamu bisa mengoreksi kami."
        accent="lime"
        readingTime="4 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "identitas", label: "Identitas" },
          { id: "metode", label: "Metode editorial" },
          { id: "iklan", label: "Iklan & afiliasi" },
          { id: "koreksi", label: "Koreksi" },
          { id: "sumber", label: "Sumber utama" },
        ]}
      >
        <ContentSection id="identitas" title="Situs penggemar independen">
          <p>
            <strong>NyelipGuide</strong> adalah situs panduan berbahasa
            Indonesia (dengan satu ringkasan bahasa Inggris) yang membahas
            game <strong>NYELIP!</strong> karya studio <strong>INSYNTIVE</strong>.
            Situs ini terbit pertama kali pada 25 Desember 2026 dan dikelola
            oleh <strong>NyelipGuide Editorial</strong>.
          </p>
          <p>
            Kami <strong>bukan</strong> INSYNTIVE, bukan karyawan atau
            perwakilan resmi Dhany Indraswara, dan tidak memiliki afiliasi
            dengan merek kendaraan yang muncul di game. Kami tidak meng-hosting
            dan tidak meng-embed salinan NYELIP!.
          </p>
          <Callout tone="warning" title="Jangan tertukar dengan situs resmi">
            <p>
              Semua tombol bermain menuju situs resmi{" "}
              <a
                href="https://insyntive.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                insyntive.com
              </a>
              . Halaman resmi adalah rujukan akhir untuk aturan, papan skor,
              dan hadiah.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="metode" title="Bagaimana kami menulis">
          <ul>
            <li>
              <strong>Mulai dari sumber primer.</strong> Halaman rute dan
              ketentuan resmi INSYNTIVE diperiksa lebih dulu.
            </li>
            <li>
              <strong>Lalu liputan yang bisa ditautkan.</strong> Kami memakai
              liputan media Indonesia 24–25 Desember 2026 untuk konteks dan
              angka yang belum dirinci di halaman resmi.
            </li>
            <li>
              <strong>Tidak mengarang angka.</strong> Jika bonus salipan,
              denda trotoar, atau nilai motor belum terverifikasi, kami
              menuliskannya sebagai belum jelas dan tidak memasukkannya ke
              kalkulator.
            </li>
            <li>
              <strong>Membedakan fakta dan hitungan.</strong> Pernyataan
              seperti &ldquo;500 poin setara 16,7 detik&rdquo; adalah
              perhitungan turunan dari aturan waktu, bukan klaim resmi.
            </li>
            <li>
              <strong>Menandai tanggal.</strong> Setiap panduan menampilkan
              tanggal pembaruan. Game baru bisa berubah cepat; periksa lagi
              sumber resmi sebelum mengandalkan detail.
            </li>
            <li>
              <strong>Tidak menyalin aset.</strong> Ilustrasi situs ini
              digambar sebagai SVG orisinal. Kami tidak mengambil tangkapan
              layar atau logo game.
            </li>
          </ul>
          <p>
            Kami belum melakukan sesi bermain langsung untuk semua klaim teknis
            di situs ini. Karena itu halaman ini adalah panduan berbasis
            sumber, bukan klaim pengalaman bermain pribadi. Hal-hal yang belum
            terverifikasi tidak kami jadikan angka pasti.
          </p>
        </ContentSection>

        <ContentSection id="iklan" title="Iklan, afiliasi, dan layanan">
          <p>
            Saat halaman ini diterbitkan, NyelipGuide belum menampilkan iklan
            pihak ketiga. Bila nanti kami memakai jaringan iklan atau tautan
            afiliasi, tautan atau iklan tersebut akan diberi label yang jelas
            dan kebijakan privasi akan diperbarui.
          </p>
          <p>
            Kami tidak menerima bayaran dari pembuat game atau merek kendaraan
            untuk isi panduan ini. Kami juga tidak menjual peringkat
            &ldquo;motor terbaik&rdquo;. Halaman layanan menyediakan jasa
            pembuatan microsite; itu bukan bagian dari penilaian editorial.
          </p>
        </ContentSection>

        <ContentSection id="koreksi" title="Koreksi, sumber, dan kontak">
          <p>
            Kalau kamu menemukan angka yang keliru, tautan resmi yang berubah,
            atau klaim yang perlu diklarifikasi, buka issue di repositori
            publik:
          </p>
          <div className="hero-actions" style={{ marginBottom: "20px" }}>
            <a
              href={ISSUES_URL}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka issue koreksi ↗
            </a>
            <a
              href={REPO_URL}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat repositori
            </a>
          </div>
          <p>
            Sertakan tautan sumber dan tanggal agar kami bisa memeriksa lebih
            cepat. Kami mencatat perubahan penting di halaman{" "}
            <a href="/update/">Update</a>. Hindari mengirim data pribadi atau
            kata sandi lewat issue publik.
          </p>
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber utama yang kami pantau</h2>
          <p className="sources-intro">
            Daftar ini bukan daftar lengkap semua tautan di situs; setiap
            halaman panduan mencantumkan sumber yang relevan.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.officialKopo,
              SOURCES.officialSurabaya,
              SOURCES.officialMedan,
              SOURCES.officialStats,
              SOURCES.medcomHow,
              SOURCES.merahputihFitur,
              SOURCES.inilahEmpatKota,
            ]}
          />
        </section>
      </ArticleBody>
    </>
  );
}

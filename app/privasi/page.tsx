import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  ContentSection,
} from "@/components/page-parts";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi NyelipGuide: data apa yang diproses, penggunaan analitik, iklan, tautan keluar, dan cara menghubungi kami.",
  alternates: {
    canonical: "/privasi/",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Kebijakan Privasi NyelipGuide",
            description: "Kebijakan privasi situs NyelipGuide.",
            path: "/privasi/",
            section: "Legal",
          }),
          breadcrumbSchema([{ name: "Privasi", path: "/privasi/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Privasi" }]}
        kicker="Privasi, tanpa basa-basi"
        title="Kebijakan Privasi NyelipGuide"
        lead="Kami tidak meminta akun, nama, email, atau nomor HP untuk membaca situs ini. Halaman ini menjelaskan data teknis yang tetap mungkin diproses saat kamu berkunjung."
        accent="lime"
      />
      <ArticleBody
        toc={[
          { id: "ringkasan", label: "Ringkasan" },
          { id: "analitik", label: "Analitik & cookie" },
          { id: "iklan", label: "Iklan" },
          { id: "tautan", label: "Tautan keluar" },
          { id: "hak", label: "Pilihan & kontak" },
        ]}
      >
        <p>
          <strong>Terakhir diperbarui:</strong> 26 Desember 2026. Kebijakan
          ini berlaku untuk situs NyelipGuide. Situs resmi NYELIP! dan situs
          lain yang ditautkan memiliki kebijakan sendiri.
        </p>

        <ContentSection id="ringkasan" title="Ringkasan singkat">
          <ul>
            <li>
              Kami tidak menyediakan pendaftaran akun, formulir komentar,
              newsletter, atau kuis yang meminta data pribadi.
            </li>
            <li>
              Kami tidak sengaja mengumpulkan nama, alamat, nomor HP, atau
              dokumen identitas.
            </li>
            <li>
              Hosting dan CDN memproses data teknis standar (misalnya alamat
              IP, user agent, waktu akses) untuk menyajikan halaman, keamanan,
              dan pencegahan penyalahgunaan.
            </li>
          </ul>
        </ContentSection>

        <ContentSection id="analitik" title="Analitik dan cookie">
          <p>
            Situs ini menggunakan <strong>Google Analytics 4</strong> dengan
            ID pengukuran <strong>G-YB30XV2B4Z</strong> untuk memahami halaman
            yang paling membantu dan memperbaiki situs. Google dapat menerima
            data penggunaan seperti halaman yang dibuka, perkiraan lokasi,
            jenis perangkat, perujuk, dan interaksi, serta dapat menetapkan
            cookie atau pengenal di browser. Kami tidak memakai analitik untuk
            mengidentifikasi kamu secara pribadi.
          </p>
          <p>
            Kamu dapat memblokir cookie pihak ketiga lewat pengaturan browser
            atau ekstensi privasi. Memblokir analitik tidak menghalangi akses
            ke panduan di situs ini. Untuk informasi lebih lanjut, lihat
            kebijakan privasi Google.
          </p>
        </ContentSection>

        <ContentSection id="iklan" title="Iklan dan afiliasi">
          <p>
            Untuk menutup biaya hosting dan riset, NyelipGuide menampilkan
            iklan dari <strong>Adsterra</strong>. Adsterra dan mitranya dapat
            memproses alamat IP, user agent, perkiraan lokasi, halaman yang
            dibuka, serta interaksi dengan iklan, dan dapat memakai cookie
            atau pengenal di browser untuk menayangkan, membatasi, dan
            mengukur iklan. Baca{" "}
            <a
              href="https://adsterra.com/privacy-policy-managed/"
              target="_blank"
              rel="noopener noreferrer"
            >
              kebijakan privasi Adsterra
            </a>
            .
          </p>
          <p>
            Kami juga mengajukan penggunaan{" "}
            <strong>Google AdSense</strong>. Kode AdSense sudah dipasang untuk
            verifikasi dan persiapan, tetapi <strong>iklan Google baru akan
            tampil setelah situs disetujui</strong>. Setelah aktif, Google dan
            mitranya dapat memakai cookie atau pengenal untuk menayangkan,
            membatasi, dan mengukur iklan berdasarkan kunjungan ke situs ini
            dan situs lain. Kami akan memberi label pada iklan dan tidak
            sengaja menargetkan anak-anak.
          </p>
          <p>
            Kamu dapat mengatur iklan personal lewat{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              setelan iklan Google
            </a>{" "}
            atau membaca{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              cara Google memakai cookie untuk iklan
            </a>
            . Memblokir cookie pihak ketiga dapat membuat iklan kurang relevan,
            tetapi tidak menghalangi akses ke panduan ini.
          </p>
          <p>
            Tautan afiliasi, bila ada, akan diberi keterangan. Kami tidak
            menjual data pribadi pembaca.
          </p>
        </ContentSection>

        <ContentSection id="tautan" title="Tautan ke situs lain">
          <p>
            Tombol bermain mengarah ke <strong>insyntive.com</strong>; tautan
            sumber mengarah ke media dan halaman resmi. Saat kamu mengklik
            tautan keluar, situs tujuan dapat memproses data sesuai kebijakan
            privasinya sendiri. Kami tidak mengendalikan situs tersebut.
          </p>
        </ContentSection>

        <ContentSection id="hak" title="Anak-anak, perubahan, dan kontak">
          <p>
            Situs ini ditujukan untuk pembaca umum. Kami tidak dengan sengaja
            mengumpulkan data pribadi dari anak-anak. Jika kamu merasa data
            seperti itu terkirim melalui situs ini, hubungi kami.
          </p>
          <p>
            Kebijakan ini dapat diperbarui sewaktu-waktu. Tanggal pembaruan di
            atas akan disesuaikan. Untuk pertanyaan privasi atau koreksi,
            gunakan{" "}
            <Link href="/tentang/#koreksi">kanal kontak publik di halaman Tentang</Link>.
            Jangan mencantumkan data pribadi sensitif dalam pesan publik.
          </p>
        </ContentSection>
      </ArticleBody>
    </>
  );
}

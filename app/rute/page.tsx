import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  ReadNext,
  SourceList,
} from "@/components/page-parts";
import { RouteCard } from "@/components/route-card";
import { ArrowUpRight } from "@/components/icons";
import { ROUTES } from "@/lib/routes";
import { SOURCES } from "@/lib/content";
import {
  articleSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rute Nyelip Game: TB Simatupang, Kopo, Surabaya & Medan",
  description:
    "Bandingkan 4 rute NYELIP! Terobos Macet karya INSYNTIVE: TB Simatupang, Kopo Bandung, Tunjungan Surabaya, dan Medan–Binjai. Cek papan skor, hadiah, & link resmi.",
  alternates: {
    canonical: "/rute/",
    languages: {
      "id-ID": "/rute/",
      "x-default": "/rute/",
    },
  },
};

const crumbs = [
  { name: "Rute", path: "/rute/" },
];

export default function RoutesPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Rute Nyelip Game: TB Simatupang, Kopo, Surabaya & Medan",
            description:
              "Bandingkan 4 rute NYELIP! Terobos Macet: TB Simatupang, Kopo Bandung, Tunjungan Surabaya, dan Medan–Binjai.",
            path: "/rute/",
            section: "Rute",
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Rute" }]}
        kicker="Peta empat kota"
        title="Rute Nyelip Game: TB Simatupang, Kopo, Surabaya & Medan"
        lead="Empat kota, empat papan skor, satu aturan main yang sama. Pilih rute berdasarkan lokasi, tujuan main, atau kesempatan mengejar hadiah Rp200.000."
        accent="lime"
      />
      <ArticleBody
        toc={[
          { id: "peta-rute", label: "Peta empat rute" },
          { id: "pilih-rute", label: "Cara memilih rute" },
          { id: "papan-hadiah", label: "Papan & hadiah" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <p>
          NYELIP! mulai viral dari rute Jakarta, lalu dalam hitungan hari
          menambah Bandung, Surabaya, dan Medan–Binjai. Setiap kota punya
          tautan resmi dan papan skor sendiri. Artinya, skor di Jakarta tidak
          akan muncul di Bandung, dan sebaliknya.
        </p>
        <p>
          Halaman ini merangkum perbedaan yang sudah dikonfirmasi dari halaman
          resmi INSYNTIVE dan liputan media 24–25 Desember 2026. Detail kecil
          seperti jenis halangan atau angka khusus tiap kota bisa berubah;
          kami tidak mengarang yang belum terverifikasi.
        </p>

        <ContentSection id="peta-rute" title="Empat rute, satu pandangan">
          <div className="route-grid">
            {ROUTES.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
        </ContentSection>

        <ContentSection id="pilih-rute" title="Cara memilih rute">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kota</th>
                  <th>Rute</th>
                  <th>Papan skor</th>
                  <th>Hadiah Rp200rb</th>
                </tr>
              </thead>
              <tbody>
                {ROUTES.map((route) => (
                  <tr key={route.slug}>
                    <td>{route.city}</td>
                    <td>{route.routeLabel}</td>
                    <td>Terpisah</td>
                    <td>{route.hasPrize ? "Ya — #1 Sepanjang Masa" : "Tidak"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Pemain baru sebaiknya mulai dari TB Simatupang: rute ini paling
            banyak dibahas, metadatanya paling lengkap, dan hadiahnya ada di
            sini. Setelah nyaman dengan kontrol, pindah ke Kopo atau Tunjungan
            untuk menguji kebiasaanmu di lintasan baru.
          </p>
          <ul>
            <li>
              Mau memahami kontrol dulu? Baca{" "}
              <Link href="/cara-main-game-nyelip/">panduan cara main</Link>.
            </li>
            <li>
              Mau mengejar bonus? Pelajari{" "}
              <Link href="/skor-dan-hadiah/">aturan poin &amp; kalkulator</Link>.
            </li>
            <li>
              Baru punya satu motor? Lihat{" "}
              <Link href="/motor-nyelip/">cara memilih motor</Link>.
            </li>
          </ul>
        </ContentSection>

        <ContentSection id="papan-hadiah" title="Papan skor dan hadiah">
          <p>
            Ketentuan resmi yang kami baca pada 25 Desember 2026 menyatakan
            setiap rute punya papan skor sendiri. Juara 1 yang dihubungi pada
            31 Desember 2026 hanya berasal dari rute <strong>TB Simatupang</strong>.
            Kopo, Surabaya, dan Medan tidak ikut perhitungan hadiah Rp200.000.
          </p>
          <Callout tone="warning" title="Jangan tertukar papan">
            <p>
              Kirim skor dari rute yang benar. Papan Jakarta tidak menampilkan
              skor Bandung, begitu pula sebaliknya. Nama panggilan yang kamu
              pakai di garasi juga yang tampil di papan.
            </p>
          </Callout>
          <p>
            Mau tahu angka yang bisa dihitung dan yang belum diumumkan? Baca{" "}
            <Link href="/skor-dan-hadiah/">halaman skor dan hadiah</Link>.
            Kami memisahkan fakta resmi, hitungan turunan, dan hal yang masih
            belum jelas.
          </p>
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber &amp; catatan</h2>
          <p className="sources-intro">
            Empat tautan resmi di bawah membuka game; halaman sumber lain
            dipakai untuk verifikasi. Jika ada perbedaan, halaman resmi
            INSYNTIVE yang berlaku.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.officialKopo,
              SOURCES.officialSurabaya,
              SOURCES.officialMedan,
              SOURCES.inilahEmpatKota,
              SOURCES.medcomHow,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/cara-main-game-nyelip/",
              label: "Cara main",
              blurb: "Megang kontrol di HP, PC, dan mode Mata.",
              index: "01",
            },
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Aturan poin, kalkulator, dan ketentuan juara.",
              index: "02",
            },
            {
              href: OFFICIAL.tb,
              label: "Main resmi",
              blurb: "Pintu masuk rute TB Simatupang di INSYNTIVE.",
              index: "03",
            },
          ]}
        />
        <div style={{ marginTop: "24px" }}>
          <a
            href={OFFICIAL.tb}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Main di situs resmi <ArrowUpRight />
          </a>
        </div>
      </ArticleBody>
    </>
  );
}

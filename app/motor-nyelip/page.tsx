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
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Motor Nyelip: 10 Pilihan & Cara Memilih yang Cocok",
  description:
    "Panduan memilih motor di game Nyelip!: kenali Ngebut, Tarikan, Lincah, dan Tahan senggol. Model yang disebut media serta tips memilih sesuai gaya main.",
  alternates: {
    canonical: "/motor-nyelip/",
  },
};

const namedModels = [
  "Honda Supra Fit",
  "Honda BeAT",
  "Yamaha NMAX",
  "Yamaha RX-King",
  "Ducati Panigale V4",
];

const faqs = [
  {
    q: "Ada berapa pilihan motor di Nyelip!?",
    a: "Media yang memeriksa game pada 24 Desember 2026 menyebut ada 10 pilihan motor. Beberapa nama yang dikutip antara lain Honda Supra Fit, Honda BeAT, Yamaha NMAX, Yamaha RX-King, dan Ducati Panigale V4.",
  },
  {
    q: "Motor apa yang paling bagus untuk pemula?",
    a: "Tidak ada satu jawaban untuk semua orang, dan kami belum memverifikasi ranking resmi seluruh motor. Untuk pemain baru, prioritaskan motor dengan kelincahan dan ketahanan senggol yang tinggi, lalu bandingkan batang nilai langsung di garasi. Setelah hafal rute, coba motor dengan tarikan atau kecepatan lebih tinggi.",
  },
  {
    q: "Apa arti empat angka di garasi?",
    a: "Menurut media yang mengutip tampilan game, empat ukuran itu adalah kecepatan (Ngebut), tarikan/akselerasi, kelincahan (Lincah), dan ketahanan saat tersenggol (Tahan senggol). Tidak ada kendaraan yang unggul di semua nilai.",
  },
  {
    q: "Apakah mengganti motor di tengah rute bisa?",
    a: "Kendaraan dipilih di garasi sebelum menekan GAS!. Untuk mencoba motor lain, selesaikan atau ulangi rute, lalu pilih kendaraan lain di garasi. Jangan mengandalkan pengaturan yang belum kamu lihat sendiri di layar game.",
  },
];

export default function MotorPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Motor Nyelip: 10 Pilihan & Cara Memilih yang Cocok",
            description:
              "Panduan memilih motor di game Nyelip berdasarkan empat nilai kendaraan.",
            path: "/motor-nyelip/",
            section: "Motor",
          }),
          faqSchema(faqs),
          breadcrumbSchema([{ name: "Motor", path: "/motor-nyelip/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Motor" }]}
        kicker="Isi garasi"
        title="Motor Nyelip: 10 Pilihan & Cara Memilih yang Cocok"
        lead="Ngebut, Tarikan, Lincah, Tahan senggol. Empat nilai itu lebih penting daripada label merek. Ini cara membacanya tanpa tertipu motor paling cepat."
        accent="lime"
        readingTime="5 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "empat-nilai", label: "Empat nilai di garasi" },
          { id: "model", label: "Model yang disebut media" },
          { id: "cara-memilih", label: "Cocokkan dengan gaya main" },
          { id: "kesalahan", label: "Kesalahan umum" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <p>
          Di garasi NYELIP!, kendaraan tidak dinilai dari harga atau nama
          mereknya. Setiap motor menampilkan empat ukuran yang bisa
          dibandingkan sebelum kamu menekan GAS!. Masalahnya, banyak pemain
          langsung mengambil angka tertinggi tanpa melihat bentuk rute.
        </p>
        <Callout tone="info" title="Kami hanya menulis yang terverifikasi">
          <p>
            Kami belum memverifikasi tabel nilai lengkap semua kendaraan dari
            sumber resmi, jadi halaman ini tidak mencantumkan angka per motor.
            Gunakan batang nilai di garasi sebagai sumber utama saat bermain.
          </p>
        </Callout>

        <ContentSection id="empat-nilai" title="Empat nilai yang perlu dibaca">
          <div className="formula-grid">
            <div className="formula-card">
              <strong>Ngebut</strong>
              <p>
                Kemampuan melaju kencang di ruas panjang. Berguna setelah kamu
                bisa menjaga garis, bukan saat baru belajar menghindari mobil.
              </p>
            </div>
            <div className="formula-card">
              <strong>Tarikan</strong>
              <p>
                Kecepatan menambah laju dari posisi pelan. Membantu saat sering
                berhenti lalu perlu menyusul antrean.
              </p>
            </div>
            <div className="formula-card">
              <strong>Lincah</strong>
              <p>
                Kemudahan berpindah arah dan masuk celah sempit. Nilai penting
                untuk rute padat yang banyak belokan.
              </p>
            </div>
            <div className="formula-card">
              <strong>Tahan senggol</strong>
              <p>
                Ketahanan saat bersentuhan dengan kendaraan lain. Membantu
                pemain yang masih sering tersenggol, meski bukan izin menabrak.
              </p>
            </div>
          </div>
          <p>
            Media yang mencoba game menyebut empat nilai ini tampil sebagai
            ukuran yang dapat dibandingkan. Tidak ada kendaraan yang menang di
            semua angka: motor dengan kecepatan tinggi biasanya mengorbankan
            kelincahan atau ketahanan.
          </p>
        </ContentSection>

        <ContentSection id="model" title="Model yang disebut media">
          <p>
            Media pada 24 Desember 2026 menyebut beberapa kendaraan yang bisa
            dipilih, dari motor harian sampai sport bike. Nama lengkap dan
            daftar 10 pilihan tampil di garasi resmi.
          </p>
          <div className="motor-chips" aria-label="Model yang disebut media">
            {namedModels.map((name) => (
              <span className="motor-chip" key={name}>
                {name}
              </span>
            ))}
          </div>
          <p>
            Ada juga nama samaran di layar game. Jangan bingung bila tulisan
            merek terlihat terbalik atau berbeda — itu bagian dari permainan.
            Pilih berdasarkan batang nilai dan rasa kendaraan, bukan tebakan
            dari nama.
          </p>
          <div className="hero-actions" style={{ marginTop: "22px" }}>
            <a
              href={OFFICIAL.tb}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat garasi di situs resmi <ArrowUpRight />
            </a>
          </div>
        </ContentSection>

        <ContentSection id="cara-memilih" title="Cocokkan motor dengan gaya mainmu">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kalau kamu sering…</th>
                  <th>Prioritaskan</th>
                  <th>Alasannya</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mentok lalu susah menyalip</td>
                  <td>Tarikan</td>
                  <td>Lebih cepat pulih dari kecepatan rendah.</td>
                </tr>
                <tr>
                  <td>Kesulitan masuk celah sempit</td>
                  <td>Lincah</td>
                  <td>Motor lebih mudah diarahkan di antara kendaraan.</td>
                </tr>
                <tr>
                  <td>Sering tersenggol saat berpindah jalur</td>
                  <td>Tahan senggol</td>
                  <td>Lebih stabil saat bersentuhan, tetapi tetap hindari tabrakan.</td>
                </tr>
                <tr>
                  <td>Sudah hafal rute dan ingin mengejar waktu</td>
                  <td>Ngebut</td>
                  <td>Kecepatan puncak berguna di ruas yang sudah kamu kuasai.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Untuk percobaan pertama, pilih satu motor yang seimbang untuk
            dirimu, lalu pakai di rute yang sama selama beberapa putaran.
            Mengganti kendaraan setiap kali kalah membuatmu sulit tahu apakah
            yang berubah adalah skill atau motornya.
          </p>
          <Callout tone="success" title="Aturan praktis">
            <p>
              Satu rute, satu motor, tiga putaran. Setelah itu baru
              membandingkan. Catat skor di kertas atau aplikasi catatan:
              waktu, tabrakan, lampu merah, dan barang langka.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="kesalahan" title="Tiga kesalahan yang bikin modal bocor">
          <ul>
            <li>
              <strong>Mengambil motor tercepat di percobaan pertama.</strong>{" "}
              Kecepatan tinggi menyulitkan pengereman dan belokan yang belum
              kamu hafal.
            </li>
            <li>
              <strong>Menilai motor hanya dari Ngebut.</strong> Rute padat
              sering membutuhkan Lincah dan Tarikan lebih dari kecepatan
              puncak.
            </li>
            <li>
              <strong>Berganti motor tiap ronde.</strong> Kamu tidak punya
              pembanding yang adil. Simpan variabel lain tetap sama dulu.
            </li>
          </ul>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan tentang motor">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber</h2>
          <p className="sources-intro">
            Nama model dan empat ukuran kendaraan berasal dari liputan media
            yang memeriksa game pada 24 Desember 2026. Nilai lengkap tiap motor
            tidak kami salin karena belum terverifikasi dari sumber resmi.
          </p>
          <SourceList
            sources={[
              SOURCES.merahputihFitur,
              SOURCES.finOsm,
              SOURCES.inilahEmpatKota,
              SOURCES.officialTb,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/cara-main-game-nyelip/",
              label: "Kontrol lengkap",
              blurb: "Keyboard, layar sentuh, dan mode Mata.",
              index: "01",
            },
            {
              href: "/tips-skor-tinggi/",
              label: "Tips skor",
              blurb: "Kebiasaan yang menghemat poin setiap ronde.",
              index: "02",
            },
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Hitung dampak setiap kesalahan.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

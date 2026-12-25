import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Shield } from "@/components/icons";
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
  title: "Tips Skor Tinggi Nyelip: Hemat Waktu & Hindari Penalti",
  description:
    "Tips skor tinggi NYELIP!: berhenti lebih awal di lampu merah, hitung nilai barang langka, jaga ritme salipan bersih, dan latihan tiga putaran.",
  alternates: {
    canonical: "/tips-skor-tinggi/",
  },
};

const faqs = [
  {
    q: "Apa tips paling penting untuk pemula?",
    a: "Jangan mengejar kecepatan dulu. Gunakan kamera Dari belakang, pilih satu motor, hafalkan satu rute, dan biasakan berhenti sebelum lampu merah. Setelah tiga putaran, baru coba menambah kecepatan di bagian yang sudah kamu kuasai.",
  },
  {
    q: "Apakah mengambil barang langka selalu menguntungkan?",
    a: "Belum tentu. Satu barang bernilai 150 poin, setara lima detik waktu. Kalau memutar jalur menghabiskan lebih dari lima detik atau memaksa tabrakan, nilainya bisa habis. Hitung dengan kalkulator dasar di halaman skor.",
  },
  {
    q: "Apakah ada trik curang atau bot?",
    a: "Jangan. Ketentuan resmi menyatakan skor dihitung ulang di server. Skor mustahil bisa disembunyikan dan skor yang memakai bot atau diubah dari console bisa dihapus. Selain itu, kamu tidak akan belajar mengendarai motor dengan lebih baik.",
  },
];

export default function TipsPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Tips Skor Tinggi Nyelip: Hemat Waktu & Hindari Penalti",
            description:
              "Tips skor tinggi NYELIP berdasarkan aturan poin yang terverifikasi dan latihan yang bisa diulang.",
            path: "/tips-skor-tinggi/",
            section: "Tips",
          }),
          faqSchema(faqs),
          breadcrumbSchema([{ name: "Tips", path: "/tips-skor-tinggi/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Tips" }]}
        kicker="Main lebih tenang"
        title="Tips Skor Tinggi Nyelip: Hemat Waktu & Hindari Penalti"
        lead="Skor tinggi bukan lahir dari terus menekan gas. Ia lahir dari keputusan kecil: kapan berhenti, celah mana yang dilewati, dan seberapa sering kamu mengulang satu rute."
        accent="blue"
        readingTime="6 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "prinsip", label: "Tiga prinsip" },
          { id: "tips", label: "Delapan kebiasaan" },
          { id: "latihan", label: "Latihan 15 menit" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <p>
          Aturan poin NYELIP! memberi sinyal yang jelas: waktu, tabrakan, dan
          pelanggaran semuanya berbiaya. Di bawah ini tips yang bisa kamu
          terapkan tanpa mengubah pengaturan atau memakai cara curang.
        </p>
        <div className="hero-actions" style={{ marginBottom: "37px" }}>
          <a
            href={OFFICIAL.tb}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Praktikkan di situs resmi <ArrowUpRight />
          </a>
          <Link href="/skor-dan-hadiah/#kalkulator" className="btn btn-secondary">
            Buka kalkulator skor
          </Link>
        </div>

        <ContentSection id="prinsip" title="Tiga prinsip sebelum tips teknis">
          <div className="step-cards">
            <div className="step-card">
              <span className="step-no">01</span>
              <h3>Waktu itu poin</h3>
              <p>
                Setiap detik berharga 30 poin. Jangan berhenti lama di tempat
                aman, tetapi jangan juga menukar 10 detik dengan denda 500.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">02</span>
              <h3>Celah bersih dulu</h3>
              <p>
                Satu senggol memotong 250 poin. Itu setara delapan detik lebih
                lama di jalan. Lebih baik menunggu celah terbuka.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">03</span>
              <h3>Ulangi yang sama</h3>
              <p>
                Satu rute, satu motor, tiga putaran. Perbandingan yang adil
                membantumu tahu keputusan mana yang benar-benar membantu.
              </p>
            </div>
          </div>
        </ContentSection>

        <ContentSection id="tips" title="Delapan kebiasaan yang menghemat poin">
          <h3>1. Berhenti lebih awal di lampu merah</h3>
          <p>
            Jangan menambah gas saat lampu sudah kuning bila masih bisa
            berhenti aman. Menerobos lampu merah memotong 500 poin — setara
            16,7 detik. Menunggu 10 detik hanya menghabiskan 300 poin waktu.
          </p>
          <h3>2. Lihat dua kendaraan di depan, bukan satu</h3>
          <p>
            Celah di depan mungkin cukup lebar, tetapi bisa menutup saat mobil
            berikutnya berhenti. Sebelum menyalip, pastikan ada ruang untuk
            kembali ke jalur setelah melewati kendaraan pertama.
          </p>
          <h3>3. Jangan menyalip di sisi kendaraan yang berbelok</h3>
          <p>
            Sisi dalam tikungan adalah tempat paling mudah tersenggol. Tunggu
            kendaraan menyelesaikan belokan atau ambil sisi yang ruangnya
            terlihat penuh.
          </p>
          <h3>4. Hitung barang langka dalam satuan detik</h3>
          <p>
            Satu barang langka bernilai 150 poin atau lima detik waktu. Jika
            jalan tikus membuatmu lebih lambat dari lima detik tanpa penalti
            lain, nilainya habis. Kejar hanya bila selisihnya masuk akal.
          </p>
          <h3>5. Bangun ritme salipan bersih</h3>
          <p>
            Bonus menyalip bersih bertambah jika dilakukan beruntun. Karena
            itu, tiga salipan bersih lebih baik daripada lima salipan yang
            diselingi satu tabrakan. Fokus pada konsistensi, bukan jumlah.
          </p>
          <h3>6. Pakai kamera belakang dulu</h3>
          <p>
            Tampilan Dari belakang memperlihatkan posisi motor terhadap mobil
            di kiri dan kanan. Setelah terbiasa, coba First person atau mode
            Mata sebagai variasi — bukan syarat untuk skor tinggi.
          </p>
          <h3>7. Jangan langsung mengganti motor</h3>
          <p>
            Kalau hasil belum membaik, jangan buru-buru menuduh motornya.
            Konsisten dengan satu kendaraan selama tiga putaran lebih mudah
            dievaluasi. Catat waktu dan jumlah penaltimu.
          </p>
          <h3>8. Jangan pakai bot atau mengubah angka</h3>
          <p>
            <Shield width={20} height={20} style={{ display: "inline", verticalAlign: "-3px", marginRight: "5px" }} />
            Ketentuan resmi menyebut server memutar ulang rekaman gas dan setir.
            Skor mustahil akan disembunyikan dan skor curang dapat dihapus.
          </p>
          <Callout tone="warning" title="Keselamatan di dunia nyata">
            <p>
              Semua tips ini hanya untuk permainan. Jangan meniru terobos lampu
              merah, trotoar, atau menyelinap berbahaya di jalan sebenarnya.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="latihan" title="Rencana latihan 15 menit">
          <p>
            Kamu tidak perlu bermain berjam-jam. Tiga putaran dengan tujuan
            yang jelas lebih berguna daripada sepuluh putaran tanpa catatan.
          </p>
          <ol>
            <li>
              <strong>Putaran 1 — kenali rute (5 menit).</strong> Pakai motor
              yang sama, kamera belakang, dan fokus pada lampu serta percabangan.
              Abaikan skor.
            </li>
            <li>
              <strong>Putaran 2 — satu perbaikan (5 menit).</strong> Pilih satu
              kebiasaan saja: berhenti lebih awal, menjaga jarak, atau
              menyalip bersih. Jangan mencoba semuanya sekaligus.
            </li>
            <li>
              <strong>Putaran 3 — ukur (5 menit).</strong> Bandingkan skor,
              waktu, tabrakan, dan lampu merah dengan putaran sebelumnya. Tulis
              satu hal yang akan kamu ulangi.
            </li>
          </ol>
          <p>
            Setelah tiga putaran, jangan langsung mengganti rute atau motor.
            Beri kesempatan satu putaran lagi untuk mengukur apakah perubahanmu
            konsisten. Baru setelah itu eksperimen dengan kendaraan lain.
          </p>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan tentang tips">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber &amp; dasar hitungan</h2>
          <p className="sources-intro">
            Nilai poin berasal dari petunjuk game yang dikutip media dan
            ketentuan resmi. Strategi seperti jarak pandang dan latihan tiga
            putaran adalah saran editorial, bukan jaminan skor.
          </p>
          <SourceList
            sources={[
              SOURCES.merahputihFitur,
              SOURCES.medcomHow,
              SOURCES.officialTb,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Lihat perhitungan lengkap dan kalkulator.",
              index: "01",
            },
            {
              href: "/rute/tb-simatupang/",
              label: "Rute Jakarta",
              blurb: "Panduan khusus TB Simatupang.",
              index: "02",
            },
            {
              href: "/motor-nyelip/",
              label: "Pilih motor",
              blurb: "Cocokkan empat nilai dengan gaya main.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

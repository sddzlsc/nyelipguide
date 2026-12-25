import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Eye, Keyboard, Phone } from "@/components/icons";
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
import { CONTROL_ROWS, SOURCES } from "@/lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  howToSchema,
} from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cara Main Game Nyelip di HP & PC: Kontrol Lengkap",
  description:
    "Cara main game Nyelip! di HP dan PC: buka situs resmi, isi nama, pilih motor dan kamera, tekan GAS, atur kontrol panah atau joystick, lalu kirim skor.",
  alternates: {
    canonical: "/cara-main-game-nyelip/",
  },
};

const faqs = [
  {
    q: "Apakah main Nyelip! harus daftar akun?",
    a: "Tidak. Pemain cukup mengisi nama panggilan di garasi. Ketentuan resmi menyebut permainan gratis dan tidak meminta pendaftaran nomor HP atau email. Data nama panggilan, kendaraan, hasil, dan perkiraan provinsi disimpan saat kamu mengirim skor ke papan.",
  },
  {
    q: "Bagaimana cara mundur saat motor mentok?",
    a: "Di komputer, rem dengan panah bawah sampai motor berhenti, lepas, lalu tekan panah bawah lagi untuk mundur. Setelah ada ruang, belok dan lanjutkan dengan panah atas. Jangan terus menekan gas ke arah penghalang.",
  },
  {
    q: "Apa bedanya kamera First person dan mode Mata?",
    a: "Kamera mengatur sudut pandang. Mode Mata adalah pilihan kontrol yang membaca lirikan lewat kamera depan. Memilih First person saja tidak otomatis mengaktifkan kendali mata; keduanya pengaturan berbeda.",
  },
  {
    q: "Apakah kamera Mata wajib?",
    a: "Tidak. Kontrol Mata bersifat opsional. Kamu bisa bermain dengan joystick di HP atau keyboard di komputer tanpa memberi akses kamera.",
  },
];

const steps = [
  {
    name: "Buka situs resmi",
    text: "Pilih rute di insyntive.com: TB Simatupang, Kopo, Surabaya, atau Medan, atau pilih kota dari menu rute di dalam game.",
  },
  {
    name: "Isi nama dan pilih kendaraan",
    text: "Ketik nama panggilan, pilih satu dari kendaraan di garasi, lalu tentukan sudut pandang kamera.",
  },
  {
    name: "Atur kontrol",
    text: "Di HP gunakan stik virtual, di komputer gunakan tombol panah. Mode Mata opsional lewat kamera depan.",
  },
  {
    name: "Tekan GAS dan jaga poin",
    text: "Hindari lampu merah, tabrakan, dan trotoar. Ambil barang langka serta salip dengan bersih jika aman.",
  },
  {
    name: "Kirim skor",
    text: "Setelah finis, pilih Kirim Skor agar hasil masuk ke papan peringkat rute tersebut.",
  },
];

export default function HowToPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: "Cara Main Game Nyelip di HP & PC: Kontrol Lengkap",
            description:
              "Panduan langkah demi langkah cara main game Nyelip di HP dan PC.",
            path: "/cara-main-game-nyelip/",
            section: "Cara main",
          }),
          howToSchema({
            name: "Cara main NYELIP! di HP dan PC",
            description:
              "Langkah bermain NYELIP! dari membuka situs resmi sampai mengirim skor ke papan peringkat.",
            steps,
          }),
          faqSchema(faqs),
          breadcrumbSchema([{ name: "Cara main", path: "/cara-main-game-nyelip/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "Cara main" }]}
        kicker="Panduan kontrol"
        title="Cara Main Game Nyelip di HP & PC: Kontrol Lengkap"
        lead="Dari layar garasi sampai Kirim Skor. Ini urutan yang benar, kontrol keyboard dan sentuh, plus dua hal yang sering tertukar: sudut kamera dan mode Mata."
        accent="orange"
        readingTime="7 menit baca"
      />
      <ArticleBody
        toc={[
          { id: "langkah", label: "Lima langkah main" },
          { id: "kontrol", label: "Kontrol HP & PC" },
          { id: "mode-mata", label: "Mode Mata" },
          { id: "mentok", label: "Kalau motor mentok" },
          { id: "nama-data", label: "Nama & data" },
          { id: "faq", label: "Pertanyaan" },
          { id: "sumber", label: "Sumber" },
        ]}
      >
        <Callout tone="dark" title="Versi satu tarikan napas">
          <p>
            Buka tautan resmi → isi nama panggilan → pilih motor dan kamera →
            tekan GAS! → kendalikan dengan panah atau stik → hindari −500/−250
            → tekan Kirim Skor setelah finis.
          </p>
        </Callout>

        <div className="hero-actions" style={{ marginBottom: "35px" }}>
          <a
            href={OFFICIAL.tb}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka rute resmi Jakarta <ArrowUpRight />
          </a>
          <Link href="/rute/" className="btn btn-secondary">
            Lihat empat rute
          </Link>
        </div>

        <ContentSection id="langkah" title="Lima langkah sebelum dan sesudah GAS!">
          <div className="step-cards">
            <div className="step-card">
              <span className="step-no">01</span>
              <h3>Masuk garasi</h3>
              <p>
                Buka tautan resmi atau pilih kota dari menu rute. Game berjalan
                di browser, tanpa perlu memasang aplikasi.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">02</span>
              <h3>Siapkan motor</h3>
              <p>
                Isi nama panggilan, geser pilihan kendaraan, lalu tentukan
                sudut pandang kamera. Kontrol bisa diganti di menu jeda.
              </p>
            </div>
            <div className="step-card">
              <span className="step-no">03</span>
              <h3>Gas &amp; kirim</h3>
              <p>
                Tekan GAS!, jaga poin selama di jalan, lalu pilih Kirim Skor
                setelah finis. Skor yang tidak dikirim tidak masuk papan.
              </p>
            </div>
          </div>

          <h3>Detail urutannya</h3>
          <ol>
            <li>
              <strong>Pilih pintu masuk.</strong> Jakarta, Bandung, Surabaya,
              dan Medan punya tautan resmi berbeda. Boleh juga mulai dari satu
              tautan lalu mengganti kota lewat menu di dalam game.
            </li>
            <li>
              <strong>Isi nama panggilan.</strong> Gunakan nama yang nyaman
              dilihat orang lain. Kalau ingin main sendiri, kamu dapat
              mematikan opsi bermain bareng di menu jeda.
            </li>
            <li>
              <strong>Pilih motor.</strong> Geser daftar kendaraan atau pakai
              panah di sisi gambar. Empat ukuran yang ditampilkan membantu
              membandingkan kecepatan, tarikan, kelincahan, dan ketahanan
              terhadap senggol.
            </li>
            <li>
              <strong>Pilih kamera dan kontrol.</strong> Tampilan Dari belakang
              membantu pemain baru melihat posisi motor terhadap mobil.
              First person memberi sudut pengendara. Di komputer pilih
              Keyboard; di HP gunakan kontrol layar sentuh.
            </li>
            <li>
              <strong>Tekan GAS!</strong> Setelah hitung mundur, mulailah
              bergerak. Jangan menunggu terlalu lama di tempat: waktu tetap
              mengurangi 30 poin per detik.
            </li>
            <li>
              <strong>Kirim skor.</strong> Setelah mencapai finis, periksa nama
              dan pilih Kirim Skor. Buka Papan skor untuk melihat peringkat
              rute tersebut.
            </li>
          </ol>
        </ContentSection>

        <ContentSection id="kontrol" title="Kontrol di HP dan komputer">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Perangkat</th>
                  <th>Gas</th>
                  <th>Rem</th>
                  <th>Belok</th>
                  <th>Kamera</th>
                </tr>
              </thead>
              <tbody>
                {CONTROL_ROWS.map((row) => (
                  <tr key={row.device}>
                    <td>{row.device}</td>
                    <td>{row.gas}</td>
                    <td>{row.brake}</td>
                    <td>{row.steer}</td>
                    <td>{row.camera}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>
            <Keyboard width={22} height={22} style={{ display: "inline", verticalAlign: "-3px", marginRight: "7px" }} />
            Komputer
          </h3>
          <p>
            Panah atas untuk menambah kecepatan, panah bawah untuk mengerem,
            panah kiri dan kanan untuk berbelok. Tombol{" "}
            <strong>V</strong> mengganti sudut pandang. Kalau tombol panah
            justru menggulir halaman, klik dulu area jalan di dalam game agar
            fokus keyboard kembali ke sana.
          </p>
          <h3>
            <Phone width={22} height={22} style={{ display: "inline", verticalAlign: "-3px", marginRight: "7px" }} />
            HP dan tablet
          </h3>
          <p>
            Gunakan stik virtual di layar untuk maju dan membelok. Kontrol
            sentuh membutuhkan ruang jari; bila perlu, main dalam posisi
            mendatar atau layar penuh. Pengaturan kamera tetap bisa diubah
            lewat menu jeda.
          </p>
          <Callout tone="info" title="Beda tombol, beda fungsi">
            <p>
              Kamera mengatur apa yang kamu lihat. Mode kontrol mengatur apa
              yang menggerakkan motor. Di komputer, keduanya pengaturan
              terpisah di garasi.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="mode-mata" title="Mode Mata: seru, opsional, dan perlu izin">
          <p>
            <Eye width={22} height={22} style={{ display: "inline", verticalAlign: "-3px", marginRight: "7px" }} />
            NYELIP! menyediakan kontrol Mata yang membaca lirikan ke kiri atau
            kanan lewat kamera depan. Ini bukan syarat untuk bermain. Kamu
            tetap bisa memakai joystick atau keyboard tanpa memberi akses
            kamera.
          </p>
          <ul>
            <li>
              Kamera hanya menyala saat kamu mencoba dan bermain dengan mode
              Mata; berhenti saat dijeda, finis, atau pindah aplikasi.
            </li>
            <li>
              Menurut ketentuan resmi, gambar diproses di perangkat untuk
              mendeteksi arah lirikan lalu dibuang; tidak dikirim atau
              disimpan sebagai foto/video.
            </li>
            <li>
              Pemain di bawah 18 tahun perlu izin orang tua. Kamera bukan
              kewajiban, jadi tidak apa-apa melewatinya.
            </li>
          </ul>
          <Callout tone="warning" title="Jangan tertukar dengan First person">
            <p>
              Memilih tampilan &ldquo;Dari mata pengendara&rdquo; hanya
              mengubah kamera. Untuk mengaktifkan kendali lirikan, pilih mode{" "}
              <strong>Mata</strong> di baris &ldquo;Main pakai&rdquo;. Jika
              ragu, tetap di Keyboard atau kontrol sentuh.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="mentok" title="Kalau motor mentok atau halaman terasa aneh">
          <p>
            Mobil di depan bisa berhenti mendadak, dan motor yang terlalu dekat
            dengan penghalang akan kehilangan ruang manuver. Saat itu terjadi,
            jangan terus menekan gas.
          </p>
          <ol>
            <li>
              <strong>Berhenti dulu.</strong> Tahan panah bawah atau rem sampai
              motor diam.
            </li>
            <li>
              <strong>Mundur.</strong> Lepas rem, lalu tekan panah bawah lagi.
            </li>
            <li>
              <strong>Arahkan ke ruang kosong.</strong> Gunakan kiri atau kanan
              untuk memutar motor, baru gas setelah hidung motor punya jalan.
            </li>
          </ol>
          <p>
            Bila halaman resmi tidak mau dimuat, pastikan alamat yang dibuka
            benar, coba muat ulang, atau gunakan tautan rute resmi lain. Game
            dapat berubah, error, atau ditutup kapan saja sesuai ketentuan
            resmi; halaman ini tidak meng-hosting salinan game.
          </p>
        </ContentSection>

        <ContentSection id="nama-data" title="Nama panggilan dan data yang dikirim">
          <p>
            Untuk mulai bermain, kamu tidak perlu membuat akun. Nama panggilan
            dipakai sebagai identitas di garasi dan papan skor. Saat mengirim
            skor, ketentuan resmi menyebut nama panggilan, kendaraan, hasil,
            dan perkiraan provinsi dari jaringan internet ikut disimpan.
            Rekaman gas dan setir ronde dikirim untuk pemeriksaan lalu
            dibuang.
          </p>
          <p>
            Kamu bisa mematikan bermain bareng lewat menu jeda. Jangan memakai
            nama asli atau data pribadi di nama panggilan. Ketentuan lengkap
            ada di halaman rute resmi yang kamu buka.
          </p>
        </ContentSection>

        <ContentSection id="faq" title="Pertanyaan singkat">
          <FaqList items={faqs} />
        </ContentSection>

        <section className="sources-block" id="sumber">
          <h2>Sumber yang kami rujuk</h2>
          <p className="sources-intro">
            Langkah main, kontrol, aturan poin, dan fitur kamera di atas
            dirujuk dari halaman ketentuan resmi serta liputan 24 Desember
            2026. Rujukan akhir tetap halaman resmi.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.medcomHow,
              SOURCES.merahputihFitur,
              SOURCES.inilahEmpatKota,
              SOURCES.inilahMata,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & hadiah",
              blurb: "Kenali nilai tiap kesalahan sebelum main.",
              index: "01",
            },
            {
              href: "/motor-nyelip/",
              label: "Pilih motor",
              blurb: "Cocokkan empat nilai kendaraan dengan gaya mainmu.",
              index: "02",
            },
            {
              href: "/nyelip-download/",
              label: "Download?",
              blurb: "Kenapa game ini tidak butuh APK.",
              index: "03",
            },
          ]}
        />
      </ArticleBody>
    </>
  );
}

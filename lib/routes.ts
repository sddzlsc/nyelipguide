import { OFFICIAL } from "./site";
import { SOURCES, type Source } from "./content";

export type RouteSlug =
  | "tb-simatupang"
  | "kopo-bandung"
  | "tunjungan-surabaya"
  | "medan-binjai";

export type RouteInfo = {
  slug: RouteSlug;
  city: string;
  code: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  routeLabel: string;
  officialHref: string;
  officialLabel: string;
  accent: "orange" | "lime" | "blue" | "yellow";
  hasPrize: boolean;
  intro: string[];
  facts: Array<{ label: string; value: string }>;
  sections: Array<{
    id: string;
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }>;
  faqs: Array<{ q: string; a: string }>;
  sources: Source[];
};

export const ROUTES: RouteInfo[] = [
  {
    slug: "tb-simatupang",
    city: "Jakarta",
    code: "JKT",
    name: "TB Simatupang",
    h1: "Nyelip TB Simatupang: Terobos Macet Jakarta, Skor & Hadiah",
    metaTitle: "Nyelip TB Simatupang: Terobos Macet Jakarta, Skor & Hadiah",
    metaDescription:
      "Panduan rute Nyelip TB Simatupang: dari Lebak Bulus ke Pasar Rebo, kontrol, hitungan poin, dan syarat hadiah Rp200.000. Bukan situs resmi.",
    excerpt:
      "Rute pertama yang paling dikenal, satu-satunya rute untuk hadiah Rp200.000, dan pintu masuk paling ramah untuk pemain baru.",
    routeLabel: "Lebak Bulus → Pasar Rebo",
    officialHref: OFFICIAL.tb,
    officialLabel: "Main TB Simatupang di situs resmi INSYNTIVE",
    accent: "orange",
    hasPrize: true,
    intro: [
      "TB Simatupang adalah rute pertama NYELIP! yang diperkenalkan dan rute yang paling banyak dibicarakan. Kamu mulai dari kawasan Lebak Bulus lalu menyelinap di antara kendaraan sampai Pasar Rebo. Media menyebut lintasannya mengacu pada data OpenStreetMap, sementara halaman resmi menyebut panjang rute di dalam game sekitar 2,3 km.",
      "Karena rute ini juga satu-satunya yang masuk perhitungan hadiah, banyak pemain mengulangnya untuk mengejar skor terbaik. Berikut yang perlu kamu tahu tanpa perlu menebak aturan.",
    ],
    facts: [
      { label: "Kota", value: "Jakarta Selatan" },
      { label: "Start → finis", value: "Lebak Bulus → Pasar Rebo" },
      { label: "Panjang di game", value: "±2,3 km" },
      { label: "Hadiah", value: "Rp200.000 untuk #1" },
    ],
    sections: [
      {
        id: "pintu-masuk",
        title: "Pintu masuk dan papan skor",
        paragraphs: [
          "Buka halaman rute TB Simatupang di situs INSYNTIVE. Papan skor Jakarta berdiri sendiri, tidak digabung dengan Bandung, Surabaya, atau Medan. Setelah finis, pilih Kirim Skor; skor yang tidak dikirim tidak akan muncul di peringkat.",
          "Nama yang kamu isi di garasi adalah nama yang tampil di papan. Gunakan nama panggilan yang sopan dan tidak menyamar sebagai orang lain.",
        ],
      },
      {
        id: "hitung-waktu",
        title: "Cara membaca skor TB Simatupang",
        paragraphs: [
          "Modalmu 12.000 poin dan waktu memakan 30 poin setiap detik. Artinya satu menit di jalan sama dengan 1.800 poin. Menerobos lampu merah menghabiskan 500 poin — setara 16,7 detik — sedangkan menabrak kendaraan menghabiskan 250 poin atau sekitar 8,3 detik.",
          "Menunggu lampu merah 10 detik menghabiskan 300 poin. Menerobosnya memang menyelamatkan waktu, tetapi denda 500 poin langsung lebih besar 200 poin, belum termasuk risiko tabrakan. Jadi berhenti lebih awal biasanya lebih murah.",
        ],
        bullets: [
          "Barang langka bernilai 150 poin, setara 5 detik waktu. Hanya kejar jalan tikus bila selisih waktunya lebih kecil dari nilai barang.",
          "Bonus menyalip bersih bertambah bila beruntun. Prioritaskan celah yang bersih daripada memaksa masuk lalu menyenggol.",
          "Denda trotoar dan besaran bonus tidak dirinci dalam sumber kami. Jangan menganggap kalkulator kami sebagai skor resmi.",
        ],
      },
      {
        id: "hadiah",
        title: "Syarat hadiah Rp200.000",
        paragraphs: [
          "Hadiah hanya untuk peringkat 1 papan Sepanjang Masa rute TB Simatupang pada 31 Desember 2026. Rute Kopo, Surabaya, dan Medan punya papan sendiri dan tidak dihitung. Menurut ketentuan resmi, peringkat 1 akan dihubungi dan dapat mengisi akun Instagram atau Threads untuk keperluan itu.",
          "Aturan resmi juga menyatakan skor dapat dihitung ulang di server, skor di atas 10.000 akan diperiksa, dan papan bisa direset atau game ditutup sewaktu-waktu. Perlakukan ketentuan di situs resmi sebagai rujukan akhir.",
        ],
      },
      {
        id: "latihan",
        title: "Latihan yang masuk akal untuk pemula",
        paragraphs: [
          "Mulai dengan sudut pandang Dari belakang supaya lebar motor terhadap mobil lebih mudah dibaca. Fokus satu putaran untuk menghafal posisi lampu, kendaraan yang melambat, dan titik percabangan. Setelah tahu ritmenya, baru kejar waktu.",
        ],
        bullets: [
          "Hindari menyalip di sisi kendaraan yang sedang berbelok atau ruang yang belum jelas ujungnya.",
          "Bila mentok, berhenti dulu, tekan bawah lagi untuk mundur, arahkan ke ruang kosong, baru gas lagi.",
          "Ulangi rute yang sama dengan motor yang sama sebelum membandingkan skor.",
        ],
      },
    ],
    faqs: [
      {
        q: "Apakah hadiah hanya ada di TB Simatupang?",
        a: "Ya, berdasarkan ketentuan resmi per 25 Desember 2026, hadiah Rp200.000 untuk peringkat 1 Sepanjang Masa hanya berlaku di rute TB Simatupang.",
      },
      {
        q: "Dari mana rute TB Simatupang dimulai?",
        a: "Di dalam game, perjalanan dimulai dari kawasan Lebak Bulus dan berakhir di Pasar Rebo. Halaman resmi menyebut panjang rutenya sekitar 2,3 km.",
      },
      {
        q: "Apakah skor saya bisa berubah setelah dikirim?",
        a: "Ketentuan resmi menyebut skor dihitung ulang di server dari rekaman permainan. Skor yang dianggap mustahil dapat disembunyikan, dan skor curang dapat dihapus.",
      },
    ],
    sources: [
      SOURCES.officialTb,
      SOURCES.officialStats,
      SOURCES.merahputihFitur,
      SOURCES.medcomHow,
      SOURCES.finOsm,
    ],
  },
  {
    slug: "kopo-bandung",
    city: "Bandung",
    code: "BDG",
    name: "Kopo",
    h1: "Nyelip Kopo Bandung: Terobos Macet & Link Resmi INSYNTIVE",
    metaTitle: "Nyelip Kopo Bandung: Terobos Macet & Link Resmi INSYNTIVE",
    metaDescription:
      "Link resmi INSYNTIVE Kopo dan panduan rute Nyelip Kopo Bandung: cara main, kontrol, aturan poin, papan skor. Bukan rute hadiah Jakarta.",
    excerpt:
      "Rute Bandung yang membawa suasana Jalan Kopo ke browser. Papan skornya berdiri sendiri dan tidak masuk hitungan hadiah Jakarta.",
    routeLabel: "Kawasan Kopo, Bandung",
    officialHref: OFFICIAL.kopo,
    officialLabel: "Main Kopo di situs resmi INSYNTIVE",
    accent: "lime",
    hasPrize: false,
    intro: [
      "Kopo adalah rute Bandung di NYELIP! karya INSYNTIVE. Halaman resmi INSYNTIVE Kopo menyediakan pintu masuknya sendiri, dan papan skornya tidak dicampur dengan Jakarta. Media yang memeriksa game pada 24 Desember menyebut Kopo sebagai salah satu dari empat rute yang bisa dipilih lewat menu kota.",
      "Bila kamu sudah mencoba TB Simatupang, Kopo berguna untuk menguji kebiasaan menyelinap di rute lain tanpa mengejar hadiah. Aturan poin dasarnya sama, tetapi ketentuan khusus tiap rute tetap mengikuti halaman resmi.",
    ],
    facts: [
      { label: "Kota", value: "Bandung, Jawa Barat" },
      { label: "Rute", value: "Kopo" },
      { label: "Pintu resmi", value: "insyntive.com/kopo/" },
      { label: "Hadiah utama", value: "Tidak termasuk" },
    ],
    sections: [
      {
        id: "cara-masuk",
        title: "Cara masuk ke rute Kopo",
        paragraphs: [
          "Buka tautan resmi Kopo langsung atau pilih Bandung dari menu kota di halaman game. Kamu dapat tetap memakai nama panggilan yang sama. Karena papan skor Kopo terpisah, skor Jakarta tidak akan muncul di sini.",
          "Ketentuan resmi yang kami baca menyatakan peringkat 1 yang dihubungi pada 31 Desember 2026 hanya berasal dari rute TB Simatupang. Jadi jangan mengejar hadiah Rp200.000 di Kopo.",
        ],
      },
      {
        id: "main",
        title: "Kontrol dan ritme main",
        paragraphs: [
          "Di komputer, arahkan motor dengan tombol panah: atas untuk gas, bawah untuk mengerem, dan kiri-kanan untuk berbelok. Setelah berhenti, tekan bawah sekali lagi untuk mundur. Di HP tersedia kontrol layar sentuh, dan tombol V atau menu jeda dapat mengubah sudut pandang.",
          "Karena bentuk jalan dan kepadatan kendaraan bisa berubah, jangan mengandalkan hafalan rute Jakarta. Mulai pelan, baca dua mobil di depan, lalu cari celah yang ujungnya benar-benar terbuka.",
        ],
      },
      {
        id: "skor",
        title: "Aturan poin yang perlu dijaga",
        paragraphs: [
          "Media yang mengutip petunjuk game menyebut modal 12.000 poin, pengurangan 30 poin per detik, denda 500 poin untuk menerobos lampu merah, serta 250 poin untuk tabrakan. Ada 10 barang langka bernilai 150 poin dan bonus untuk salipan bersih berturut-turut.",
          "Aturan tersebut kami pakai untuk kalkulator dasar di halaman skor. Nilai denda trotoar, besaran bonus, dan kemungkinan perbedaan tiap kota tidak kami karang. Cek petunjuk di game untuk angka yang berlaku saat kamu bermain.",
        ],
      },
      {
        id: "papan",
        title: "Papan skor dan kelanjutan rute",
        paragraphs: [
          "Setelah mencapai finis, pilih Kirim Skor. Buka Papan skor di menu untuk melihat peringkat Kopo. Untuk melihat rute lain, kembali ke menu kota atau gunakan tautan resmi di bawah. Halaman ini akan diperbarui bila ada perubahan rute atau ketentuan resmi.",
        ],
      },
    ],
    faqs: [
      {
        q: "Apa itu INSYNTIVE Kopo?",
        a: "Sebutan pencarian untuk halaman resmi rute Kopo milik INSYNTIVE di insyntive.com/kopo/. Halaman itu adalah pintu bermain dan papan skor resmi; NyelipGuide hanya panduan penggemar independen.",
      },
      {
        q: "Apakah rute Kopo punya papan skor sendiri?",
        a: "Ya. Ketentuan resmi menyatakan papan skor Kopo terpisah dari rute lain.",
      },
      {
        q: "Apakah hadiah Rp200.000 berlaku di Kopo?",
        a: "Tidak. Hadiah tersebut hanya untuk peringkat 1 Sepanjang Masa rute TB Simatupang, sesuai ketentuan resmi yang berlaku 25 Desember 2026.",
      },
      {
        q: "Apakah saya perlu akun untuk main Kopo?",
        a: "Tidak. Media dan halaman resmi menyebut pemain cukup memakai nama panggilan, tanpa pendaftaran nomor HP atau email untuk bermain.",
      },
    ],
    sources: [
      SOURCES.officialKopo,
      SOURCES.inilahEmpatKota,
      SOURCES.medcomHow,
      SOURCES.merahputihFitur,
    ],
  },
  {
    slug: "tunjungan-surabaya",
    city: "Surabaya",
    code: "SBY",
    name: "Tunjungan",
    h1: "Nyelip Surabaya: Terobos Macet Tunjungan & Cara Main",
    metaTitle: "Nyelip Surabaya: Terobos Macet Tunjungan & Cara Main",
    metaDescription:
      "Panduan rute Nyelip Surabaya dari Bundaran Waru depan CITO sampai Jalan Tunjungan: kontrol, aturan skor, dan papan peringkat terpisah.",
    excerpt:
      "Rute Surabaya membentang dari Bundaran Waru depan CITO sampai Jalan Tunjungan, dengan papan skor kota sendiri.",
    routeLabel: "Bundaran Waru → Jl. Tunjungan",
    officialHref: OFFICIAL.surabaya,
    officialLabel: "Main Tunjungan di situs resmi INSYNTIVE",
    accent: "blue",
    hasPrize: false,
    intro: [
      "Rute Surabaya tersedia lewat halaman resmi insyntive.com/surabaya/. Judul resminya menyebut perjalanan dari Bundaran Waru di depan CITO sampai Jalan Tunjungan. Liputan media pada 24 Desember juga memasukkan Tunjungan sebagai salah satu dari empat kota dalam game.",
      "Papan skor Surabaya terpisah dari Jakarta, Bandung, dan Medan. Tidak ada hadiah Rp200.000 di rute ini menurut ketentuan resmi yang kami periksa.",
    ],
    facts: [
      { label: "Kota", value: "Surabaya, Jawa Timur" },
      { label: "Start", value: "Bundaran Waru depan CITO" },
      { label: "Finis", value: "Jalan Tunjungan" },
      { label: "Papan skor", value: "Terpisah" },
    ],
    sections: [
      {
        id: "membuka",
        title: "Membuka rute Surabaya",
        paragraphs: [
          "Klik tautan resmi Surabaya di halaman ini, lalu ikuti layar garasi: isi nama panggilan, pilih motor dan kamera, kemudian tekan GAS!. Bila kamu sudah berada di situs resmi, pilih kota Surabaya dari deretan kota di bagian atas.",
        ],
      },
      {
        id: "jalan",
        title: "Yang perlu diperhatikan di perjalanan",
        paragraphs: [
          "Perjalanan dimulai dari Bundaran Waru, titik pertemuan arus kendaraan di sisi selatan Surabaya, lalu mengarah ke pusat kota hingga Jalan Tunjungan. Di dalam game, kepadatan dan posisi kendaraan dapat berubah; tidak ada jalur ajaib yang selalu kosong.",
        ],
        bullets: [
          "Gunakan kamera Dari belakang pada percobaan pertama untuk membaca celah di antara mobil.",
          "Jangan menambah gas saat lampu sudah kuning bila masih bisa berhenti dengan aman.",
          "Hindari menyalip di sisi kendaraan yang mulai berbelok.",
          "Bila terjebak, rem sampai berhenti, tekan bawah lagi untuk mundur, lalu cari ruang terbuka.",
        ],
      },
      {
        id: "skor-sby",
        title: "Skor dan papan peringkat",
        paragraphs: [
          "Aturan dasar yang dikutip media: mulai 12.000 poin, waktu −30 poin per detik, lampu merah −500, tabrakan −250, barang langka +150, dan bonus salipan bersih beruntun. Ketentuan resmi Surabaya sendiri menegaskan papan skornya berdiri sendiri dan tidak ikut perhitungan juara 1 TB Simatupang.",
          "Setelah finis, pilih Kirim Skor agar hasil masuk ke papan Surabaya. Skor yang hanya tampil di layar belum tentu masuk ke peringkat.",
        ],
      },
    ],
    faqs: [
      {
        q: "Di mana rute Surabaya dimulai dan berakhir?",
        a: "Judul resmi halaman Surabaya menyebut perjalanan dari Bundaran Waru di depan CITO sampai Jalan Tunjungan.",
      },
      {
        q: "Apakah rute Surabaya punya papan skor sendiri?",
        a: "Ya. Ketentuan resmi menyatakan setiap rute memiliki papan sendiri, termasuk Surabaya.",
      },
      {
        q: "Bisakah main Surabaya lewat HP?",
        a: "Bisa. Media dan halaman resmi menyebut game berjalan di browser HP maupun PC, dengan kontrol layar sentuh di HP.",
      },
    ],
    sources: [
      SOURCES.officialSurabaya,
      SOURCES.inilahEmpatKota,
      SOURCES.merahputihFitur,
      SOURCES.medcomHow,
    ],
  },
  {
    slug: "medan-binjai",
    city: "Medan",
    code: "MDN",
    name: "Medan–Binjai",
    h1: "Nyelip Medan–Binjai: Terobos Macet, Rute & Papan Skor",
    metaTitle: "Nyelip Medan–Binjai: Terobos Macet, Rute & Papan Skor",
    metaDescription:
      "Panduan rute Nyelip Medan–Binjai: pintu masuk resmi, kontrol HP dan PC, aturan poin dasar, dan status hadiah. Papan skor Medan terpisah.",
    excerpt:
      "Rute terbaru di Sumatera Utara: Medan–Binjai, dengan papan skor sendiri dan pintu masuk resmi terpisah.",
    routeLabel: "Medan → Binjai",
    officialHref: OFFICIAL.medan,
    officialLabel: "Main Medan–Binjai di situs resmi INSYNTIVE",
    accent: "yellow",
    hasPrize: false,
    intro: [
      "Medan–Binjai adalah rute di Sumatera Utara yang mendapat halaman resmi sendiri di insyntive.com/medan/. Media pada 24 Desember malam mencatat rute ini sebagai pilihan keempat setelah Jakarta, Bandung, dan Surabaya.",
      "Papan skornya terpisah dan tidak ikut menentukan pemenang hadiah Rp200.000, yang menurut ketentuan resmi hanya dihitung dari TB Simatupang.",
    ],
    facts: [
      { label: "Kota", value: "Medan, Sumatera Utara" },
      { label: "Rute", value: "Medan–Binjai" },
      { label: "Pintu resmi", value: "insyntive.com/medan/" },
      { label: "Hadiah utama", value: "Tidak termasuk" },
    ],
    sections: [
      {
        id: "membuka",
        title: "Membuka rute Medan",
        paragraphs: [
          "Gunakan tautan resmi Medan untuk masuk langsung. Kamu juga dapat memilih kota Medan dari menu rute di dalam game. Seperti rute lain, isi nama panggilan, pilih motor dan kamera, lalu tekan GAS!.",
          "Karena halaman resmi bisa berubah, rujuk petunjuk di layar untuk kondisi rute terkini.",
        ],
      },
      {
        id: "main",
        title: "Kontrol dan menjaga poin",
        paragraphs: [
          "Di komputer, tombol panah mengendalikan motor; V mengganti kamera. Di HP, gunakan stik virtual. Jika motor menghadap penghalang dan berhenti, tekan bawah lagi untuk mundur sebelum melanjutkan.",
          "Aturan dasar yang dikutip media: modal 12.000 poin, waktu −30 poin per detik, lampu merah −500, tabrakan −250, 10 barang langka masing-masing +150, serta bonus menyalip bersih beruntun. Untuk angka khusus rute Medan, cek petunjuk di game karena tidak dirinci dalam sumber kami.",
        ],
      },
      {
        id: "papan",
        title: "Papan skor dan hadiah",
        paragraphs: [
          "Selesaikan rute, lalu pilih Kirim Skor. Papan Medan berdiri sendiri. Ketentuan resmi yang berlaku 25 Desember 2026 menyatakan juara 1 yang dihubungi pada 31 Desember hanya berasal dari TB Simatupang, sehingga Medan tidak memperebutkan hadiah tersebut.",
          "Skor diproses server. Jangan mencoba mengubah angka dari console atau memakai bot; ketentuan resmi menyebut skor seperti itu dapat dihapus.",
        ],
      },
    ],
    faqs: [
      {
        q: "Apa saja rute yang ada di Nyelip!?",
        a: "Ada empat: TB Simatupang di Jakarta, Kopo di Bandung, Tunjungan di Surabaya, dan Medan–Binjai.",
      },
      {
        q: "Apakah rute Medan masuk perhitungan hadiah?",
        a: "Tidak. Berdasarkan ketentuan resmi, hadiah Rp200.000 hanya untuk peringkat 1 Sepanjang Masa di rute TB Simatupang.",
      },
      {
        q: "Apakah rute Medan sudah bisa dimainkan?",
        a: "Ya. Halaman resmi insyntive.com/medan/ tersedia, dan liputan media 24 Desember mencatatnya sebagai rute keempat.",
      },
    ],
    sources: [
      SOURCES.officialMedan,
      SOURCES.inilahEmpatKota,
      SOURCES.medcomHow,
      SOURCES.merahputihFitur,
    ],
  },
];

export const ROUTE_BY_SLUG = Object.fromEntries(
  ROUTES.map((route) => [route.slug, route]),
) as Record<RouteSlug, RouteInfo>;

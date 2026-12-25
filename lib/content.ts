import { OFFICIAL } from "./site";

export type Source = {
  label: string;
  href: string;
  note?: string;
  official?: boolean;
};

export const SOURCES: Record<string, Source> = {
  officialTb: {
    label: "INSYNTIVE — NYELIP! Terobos Macet TB Simatupang",
    href: OFFICIAL.tb,
    note: "Halaman resmi rute Jakarta",
    official: true,
  },
  officialKopo: {
    label: "INSYNTIVE — NYELIP! Terobos Macet Kopo Bandung",
    href: OFFICIAL.kopo,
    note: "Halaman resmi rute Bandung",
    official: true,
  },
  officialSurabaya: {
    label: "INSYNTIVE — NYELIP! Terobos Macet Surabaya",
    href: OFFICIAL.surabaya,
    note: "Halaman resmi rute Surabaya",
    official: true,
  },
  officialMedan: {
    label: "INSYNTIVE — NYELIP! Terobos Macet Medan",
    href: OFFICIAL.medan,
    note: "Halaman resmi rute Medan",
    official: true,
  },
  officialStats: {
    label: "INSYNTIVE — Pasang brand di TB Simatupang",
    href: OFFICIAL.stats,
    note: "Halaman resmi berisi data server per 25 Des 2026",
    official: true,
  },
  medcomHow: {
    label: "Medcom.id — Ini Cara Main Game Nyelip! yang Lagi Viral",
    href: "https://www.medcom.id/teknologi/game/nN9d90EK-ini-cara-main-game-nyelip-yang-lagi-viral",
    note: "24 Des 2026 · langkah main, aturan poin, fitur mata",
  },
  merahputihFitur: {
    label: "MerahPutih — Game Nyelip! Viral, Cara Main Gratis dan Fitur Uniknya",
    href: "https://www.merahputih.com/post/read/game-nyelip-cara-main-fitur",
    note: "24 Des 2026 · kontrol, rute, hitungan skor, hadiah",
  },
  finOsm: {
    label: "FIN.co.id — Game Browser Nyelip! Berbasis OpenStreetMap",
    href: "https://fin.co.id/2026/12/24/game-browser-nyelip-bawa-sensasi-kemacetan-tb-simatupang-berbasis-openstreetmap-ada-hadiah-rp200-ribu",
    note: "24 Des 2026 · motor, OpenStreetMap, hadiah",
  },
  inilahEmpatKota: {
    label: "Inilah.com — Link Main Nyelip Gratis di 4 Kota",
    href: "https://www.inilah.com/link-main-nyelip-gratis-4-kota-medan-binjai",
    note: "24 Des 2026 · empat rute, kontrol, mundur saat mentok",
  },
  inilahMata: {
    label: "Inilah.com — Game Nyelip Bisa Dikendalikan Pakai Mata",
    href: "https://www.inilah.com/game-nyelip-cara-main-pakai-mata-izin-kamera",
    note: "24 Des 2026 · perbedaan kamera dan pilihan kontrol",
  },
  medcomViral: {
    label: "Medcom.id — Viral Game Nyelip! Macet TB Simatupang Kini Jadi Hiburan",
    href: "https://www.medcom.id/teknologi/game/VNxAYqyb-viral-game-nyelip-macet-tb-simatupang-kini-jadi-hiburan",
    note: "24 Des 2026 · asal game dan konteks viralnya",
  },
};

export const SCORE_RULES = [
  {
    event: "Modal awal",
    value: "+12.000",
    tone: "plus",
    note: "Saldo awal setiap sesi",
  },
  {
    event: "Waktu berjalan",
    value: "−30 / detik",
    tone: "minus",
    note: "Poin menyusut selama di perjalanan",
  },
  {
    event: "Menerobos lampu merah",
    value: "−500",
    tone: "minus",
    note: "Setara sekitar 16,7 detik waktu",
  },
  {
    event: "Menabrak kendaraan",
    value: "−250",
    tone: "minus",
    note: "Setara sekitar 8,3 detik waktu",
  },
  {
    event: "Naik trotoar",
    value: "Denda",
    tone: "minus",
    note: "Media menyebut ada pengurangan; nilainya tidak dirinci",
  },
  {
    event: "Barang langka",
    value: "+150 / item",
    tone: "plus",
    note: "Ada 10 item; sebagian besar di jalur alternatif",
  },
  {
    event: "Menyalip bersih",
    value: "Bonus",
    tone: "plus",
    note: "Bertambah bila beruntun; besarannya tidak diumumkan",
  },
] as const;

export const QUICK_FACTS = [
  { label: "Rute", value: "4 kota" },
  { label: "Motor", value: "10 pilihan" },
  { label: "Modal awal", value: "12.000" },
  { label: "Biaya waktu", value: "30/detik" },
] as const;

export const HOME_FAQS = [
  {
    q: "Apa itu Nyelip! game?",
    a: "NYELIP! adalah game motor gratis yang dimainkan langsung di browser. Pemain menyelinap di antara kendaraan, menjaga poin, lalu mengirim skor ke papan peringkat tiap kota. Game ini dibuat oleh studio Indonesia INSYNTIVE dan dipopulerkan Dhany Indraswara pada 23 Desember 2026. Di pencarian, permainan ini juga sering disebut 'Nyelip simulator' atau 'Nyelip terobos macet'.",
  },
  {
    q: "Apakah Nyelip! bisa dimainkan di HP dan PC?",
    a: "Bisa. Di HP tersedia kontrol layar sentuh; di PC gunakan tombol panah. Tombol V mengganti sudut pandang kamera. Kamu juga bisa memilih kontrol Mata yang memakai kamera depan secara opsional.",
  },
  {
    q: "Berapa rute yang tersedia di Nyelip!?",
    a: "Ada empat rute dengan papan skor terpisah: TB Simatupang di Jakarta, Kopo di Bandung, Tunjungan di Surabaya, dan Medan–Binjai. Pilihan kota ada di menu rute di dalam game.",
  },
  {
    q: "Apakah hadiah Rp200.000 berlaku untuk semua rute?",
    a: "Tidak. Menurut ketentuan resmi yang berlaku 25 Desember 2026, hadiah untuk peringkat 1 Sepanjang Masa hanya berlaku di rute TB Simatupang. Rute lain memiliki papan skor sendiri dan tidak ikut dihitung.",
  },
] as const;

export const CONTROL_ROWS = [
  {
    device: "Komputer",
    gas: "Panah atas",
    brake: "Panah bawah",
    steer: "Panah kiri / kanan",
    camera: "V",
  },
  {
    device: "HP / tablet",
    gas: "Stik virtual di layar",
    brake: "Tahan / tarik ke bawah",
    steer: "Geser kiri / kanan",
    camera: "Pilihan kamera di garasi atau jeda",
  },
  {
    device: "Mata (opsional)",
    gas: "Pilih mode Mata",
    brake: "—",
    steer: "Lirikan ke kiri / kanan",
    camera: "Kamera depan, diproses di perangkat",
  },
] as const;

export const GENERAL_FAQ = [
  {
    q: "Apa arti kata 'nyelip'?",
    a: "Dalam bahasa Indonesia, 'nyelip' berarti menyelip atau menyusup ke celah sempit. Dalam bahasa gaul sehari-hari, kata ini menggambarkan orang atau kendaraan yang menyelinap di sela-sela keramaian; ini bukan singkatan. Dalam konteks NYELIP! game, kata itu menggambarkan sepeda motor yang menyelinap di antara kendaraan padat. Padanan deskriptif dalam bahasa Inggris adalah 'weave through traffic' atau 'slip through traffic'.",
  },
  {
    q: "Apa itu Nyelip! game?",
    a: "NYELIP! adalah game simulator lalu lintas berbasis browser buatan INSYNTIVE, studio teknologi Indonesia yang didirikan Dhany Indraswara. Pemain mengendarai motor di antara kendaraan, menjaga poin, dan mengirim skor ke papan peringkat rute.",
  },
  {
    q: "Kapan Nyelip! mulai viral?",
    a: "Halaman resmi menyebut game tayang sejak 22 Desember 2026. Liputan media mencatat game diperkenalkan di X dan Threads pada 23 Desember 2026, lalu menyebar cepat pada 24 Desember.",
  },
  {
    q: "Apakah Nyelip! gratis dan perlu akun?",
    a: "Gratis dan bisa dimainkan tanpa membuat akun. Pemain cukup membuka situs resmi, mengisi nama panggilan, memilih motor dan kamera, lalu menekan GAS! Tidak ada kewajiban mengunduh aplikasi.",
  },
  {
    q: "Di mana alamat resmi Nyelip!?",
    a: "Empat pintu masuk resmi yang kami verifikasi adalah insyntive.com/tbsimatupang/, /kopo/, /surabaya/, dan /medan/. NyelipGuide tidak meng-embed game dan tidak mengaku sebagai situs resmi.",
  },
  {
    q: "Apakah game ini tersedia di HP?",
    a: "Ya. Situs resmi dan media menyebut game bisa dimainkan lewat browser HP maupun komputer. Di HP, kendali utama memakai joystick virtual di layar.",
  },
  {
    q: "Kontrol Nyelip! di keyboard apa saja?",
    a: "Panah atas untuk gas, panah bawah untuk mengerem (tekan lagi setelah berhenti untuk mundur), panah kiri dan kanan untuk berbelok, serta V untuk mengganti sudut pandang. Klik area game lebih dulu agar fokus keyboard tidak tertinggal di halaman.",
  },
  {
    q: "Bagaimana cara menghitung poin Nyelip!?",
    a: "Aturan yang dikutip media: mulai dari 12.000 poin, berkurang 30 poin per detik, menerobos lampu merah memotong 500 poin, menabrak kendaraan memotong 250 poin, dan tiap barang langka bernilai 150 poin. Ada juga bonus menyalip bersih beruntun dan denda trotoar yang nilainya tidak dirinci dalam sumber kami.",
  },
  {
    q: "Berapa hadiah Nyelip!?",
    a: "Pengembang menjanjikan Rp200.000 untuk peringkat 1 papan Sepanjang Masa rute TB Simatupang pada 31 Desember 2026. Hanya rute TB Simatupang yang ikut dihitung. Ketentuan lengkap dan kemungkinan perubahannya ada di halaman resmi.",
  },
  {
    q: "Apakah skor bisa dicurangi?",
    a: "Halaman ketentuan resmi menyatakan skor dihitung ulang di server dari rekaman gas dan setir. Skor mustahil akan disembunyikan dan skor curang, termasuk memakai bot, dapat dihapus. Karena itu latih rute secara jujur saja.",
  },
  {
    q: "Apakah ada APK atau aplikasi Play Store resmi Nyelip!?",
    a: "Setakat 25 Desember 2026, sumber resmi yang kami periksa tidak mencantumkan tautan APK atau Play Store. Game berjalan di browser. Jangan memasang APK dari sumber tak dikenal; bila ada rilis resmi, halaman ini akan diperbarui.",
  },
] as const;

export const PRIMARY_SOURCES = [
  SOURCES.officialTb,
  SOURCES.officialKopo,
  SOURCES.officialSurabaya,
  SOURCES.officialMedan,
  SOURCES.officialStats,
  SOURCES.medcomHow,
  SOURCES.merahputihFitur,
  SOURCES.finOsm,
  SOURCES.inilahEmpatKota,
  SOURCES.inilahMata,
];

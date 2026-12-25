export const SITE_NAME = "NyelipGuide";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nyelipguide.com"
).replace(/\/+$/, "");
export const SITE_DESCRIPTION =
  "Panduan penggemar independen untuk NYELIP! game: cara main di HP dan PC, empat rute, motor, aturan poin, hadiah, dan tips skor tinggi.";
export const UPDATED_ISO = "2026-12-25";
export const UPDATED_LABEL = "25 Des 2026";
export const LAUNCH_LABEL = "25 Desember 2026";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "";

export const OFFICIAL = {
  home: "https://insyntive.com/",
  tb: "https://insyntive.com/tbsimatupang/",
  kopo: "https://insyntive.com/kopo/",
  surabaya: "https://insyntive.com/surabaya/",
  medan: "https://insyntive.com/medan/",
  stats: "https://insyntive.com/tbsimatupangendorse",
} as const;

export const NAV = [
  { href: "/cara-main-game-nyelip/", label: "Cara main" },
  { href: "/rute/", label: "Rute" },
  { href: "/skor-dan-hadiah/", label: "Skor" },
  { href: "/motor-nyelip/", label: "Motor" },
  { href: "/tips-skor-tinggi/", label: "Tips" },
] as const;

export const FOOTER_GUIDES = [
  { href: "/cara-main-game-nyelip/", label: "Cara main" },
  { href: "/skor-dan-hadiah/", label: "Skor & hadiah" },
  { href: "/motor-nyelip/", label: "Pilihan motor" },
  { href: "/tips-skor-tinggi/", label: "Tips skor tinggi" },
  { href: "/nyelip-download/", label: "Download & APK" },
  { href: "/nyelip-simulator/", label: "Nyelip simulator" },
] as const;

export const FOOTER_EXPLORE = [
  { href: "/rute/", label: "Semua rute" },
  { href: "/update/", label: "Update terbaru" },
  { href: "/faq/", label: "FAQ" },
  { href: "/en/", label: "English guide" },
  { href: "/tentang/", label: "Tentang & metode" },
  { href: "/layanan/", label: "Jasa pembuatan situs" },
] as const;

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "/" : clean}`;
}

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Use the build time so sitemap lastmod never claims a future update date.
const lastModified = new Date();

const paths: Array<{
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
}> = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/cara-main-game-nyelip/", priority: 0.95, changeFrequency: "weekly" },
  { path: "/rute/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/rute/tb-simatupang/", priority: 0.95, changeFrequency: "daily" },
  { path: "/rute/kopo-bandung/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/rute/tunjungan-surabaya/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/rute/medan-binjai/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/skor-dan-hadiah/", priority: 0.95, changeFrequency: "weekly" },
  { path: "/motor-nyelip/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/tips-skor-tinggi/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/nyelip-download/", priority: 0.75, changeFrequency: "weekly" },
  { path: "/nyelip-simulator/", priority: 0.85, changeFrequency: "weekly" },
  { path: "/faq/", priority: 0.75, changeFrequency: "weekly" },
  { path: "/update/", priority: 0.65, changeFrequency: "daily" },
  { path: "/en/", priority: 0.65, changeFrequency: "weekly" },
  { path: "/layanan/", priority: 0.45, changeFrequency: "monthly" },
  { path: "/layanan/en/", priority: 0.45, changeFrequency: "monthly" },
  { path: "/tentang/", priority: 0.45, changeFrequency: "monthly" },
  { path: "/privasi/", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    ...(entry.path === "/"
      ? {
          alternates: {
            languages: {
              "id-ID": absoluteUrl("/"),
              en: absoluteUrl("/en/"),
            },
          },
        }
      : {}),
  }));
}

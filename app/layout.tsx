import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue/latin.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { AdsterraAds } from "@/components/adsterra-ads";
import { AdSenseScript } from "@/components/adsense";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { websiteSchema } from "@/lib/schema";
import {
  GOOGLE_SITE_VERIFICATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nyelip! Game — Cara Main, 4 Rute & Tips Skor | NyelipGuide",
    template: "%s | NyelipGuide",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "NyelipGuide Editorial" }],
  creator: "NyelipGuide",
  publisher: "NyelipGuide",
  category: "Games / Panduan",
  keywords: [
    "nyelip game",
    "game nyelip",
    "cara main nyelip",
    "nyelip tb simatupang",
    "nyelip kopo",
    "nyelip surabaya",
    "nyelip medan",
    "skor nyelip",
    "nyelip hadiah",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
      en: "/en/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Nyelip! Game — Cara Main, 4 Rute & Tips Skor",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "NyelipGuide — panduan independen NYELIP! game",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyelip! Game — Cara Main, 4 Rute & Tips Skor",
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#10140f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <AdSenseScript />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Lewati ke konten
        </a>
        <JsonLd data={websiteSchema()} />
        <SiteHeader />
        <main id="main">{children}</main>
        <AdsterraAds />
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}

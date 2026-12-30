import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site";
import localFont from "next/font/local";
import "./globals.css";

const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-dm",
});
const displayFont = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "André Brunetto | Ciência, Saúde e Desenvolvimento Humano",
  description:
    "Palestras e experiências corporativas com André Brunetto. Ciência, prevenção, longevidade, inovação e conhecimento transformados em novas perspectivas para pessoas e organizações.",
  applicationName: "André Brunetto",
  keywords: [
    "André Brunetto",
    "palestrante de saúde",
    "palestras corporativas",
    "longevidade",
    "prevenção",
    "epigenética",
    "futuro da saúde",
    "ciência e desenvolvimento humano",
    "imersão corporativa Esphera",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: getSiteUrl(),
    locale: "pt_BR",
    title: "André Brunetto — Ciência, Saúde e Desenvolvimento Humano",
    description:
      "Palestras e experiências que aproximam a ciência das pessoas e das organizações.",
    siteName: "André Brunetto",
    images: [
      {
        url: "/social.jpg",
        width: 1200,
        height: 630,
        alt: "Retrato de André Brunetto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "André Brunetto | Ciência, Saúde e Desenvolvimento Humano",
    description:
      "Palestras e experiências corporativas guiadas por ciência e visão humana.",
    images: ["/social.jpg"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1e9",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={bodyFont.variable + " " + displayFont.variable}
    >
      <body>{children}</body>
    </html>
  );
}

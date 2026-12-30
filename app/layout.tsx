import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site";
import "@fontsource-variable/dm-sans";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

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
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

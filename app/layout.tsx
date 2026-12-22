import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "André Brunetto | Ciência, Saúde e Desenvolvimento Humano",
  description: "Palestras e experiências corporativas com André Brunetto. Ciência, prevenção, longevidade, inovação e conhecimento transformados em novas perspectivas para pessoas e organizações.",
  applicationName: "André Brunetto",
  keywords: [
    "André Brunetto", "palestrante de saúde", "palestras corporativas",
    "longevidade", "prevenção", "epigenética", "futuro da saúde",
    "ciência e desenvolvimento humano", "imersão corporativa Esphera"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "André Brunetto — Ciência, Saúde e Desenvolvimento Humano",
    description: "Palestras e experiências que aproximam a ciência das pessoas e das organizações.",
    siteName: "André Brunetto",
    images: [{ url: "/images/andre-hero.jpg", width: 1000, height: 1500, alt: "Retrato de André Brunetto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "André Brunetto | Ciência, Saúde e Desenvolvimento Humano",
    description: "Palestras e experiências corporativas guiadas por ciência e visão humana.",
    images: ["/images/andre-hero.jpg"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1e9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&amp;family=DM+Sans:wght@400;500;600;700&amp;display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

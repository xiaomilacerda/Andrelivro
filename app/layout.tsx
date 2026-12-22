import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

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
  return <html lang="pt-BR"><body className={editorial.variable + " " + sans.variable}>{children}</body></html>;
}

export function getSiteUrl(): string {
  const custom = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (custom) return custom.replace(/\/$/, "");
  // A URL de uma implantação muda a cada build.
  if (process.env.NODE_ENV === "production")
    return "https://andre-brunetto-previa.vercel.app";
  return "http://localhost:3000";
}

export function getWhatsAppUrl(message: string): string | null {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!number || number.length < 10) return null;
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}

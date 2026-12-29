"use client";
import { useEffect, useState } from "react";

const google = [
  process.env.NEXT_PUBLIC_GA4_ID,
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
].filter((id): id is string => !!id && /^(G|AW)-[A-Z0-9]+$/.test(id));
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const meta = !!pixel && /^\d+$/.test(pixel);
const enabled = meta || google.length > 0;
type Tracker = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  version?: string;
  loaded?: boolean;
};
const key = "andre-metricas";
function load(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}
export default function Measurement() {
  const [choice, setChoice] = useState<string | null>("loading");
  useEffect(() => {
    if (enabled) {
      try {
        setChoice(localStorage.getItem(key));
      } catch {
        setChoice(null);
      }
    }
  }, []);
  useEffect(() => {
    if (choice !== "yes") return;
    const w = window as Window & {
      dataLayer?: unknown[];
      gtag?: Tracker;
      fbq?: Tracker;
    };
    if (google.length && !w.gtag) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () {
        w.dataLayer?.push(arguments);
      };
      w.gtag("js", new Date());
      google.forEach((id) => w.gtag?.("config", id));
      load("https://www.googletagmanager.com/gtag/js?id=" + google[0]);
    }
    if (meta && !w.fbq) {
      const fb: Tracker = (...args) => {
        if (fb.callMethod) fb.callMethod(...args);
        else fb.queue?.push(args);
      };
      fb.queue = [];
      fb.version = "2.0";
      fb.loaded = true;
      w.fbq = fb;
      fb("init", pixel);
      fb("track", "PageView");
      load("https://connect.facebook.net/pt_BR/fbevents.js");
    }
    function report(name: string, product: string) {
      w.gtag?.("event", name, { product });
      if (name === "generate_lead")
        w.fbq?.("track", "Lead", { content_name: product });
      else w.fbq?.("trackCustom", name, { product });
    }
    function click(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a?.dataset.interest) report("proposal_click", a.dataset.interest);
      if (a?.dataset.channel === "amazon") report("book_click", "amazon");
      if (a?.dataset.channel === "whatsapp")
        report(
          "whatsapp_click",
          document.querySelector<HTMLSelectElement>("select[name=interest]")
            ?.value || "geral",
        );
    }
    const sent = (e: Event) =>
      report("generate_lead", (e as CustomEvent<string>).detail);
    document.addEventListener("click", click);
    window.addEventListener("proposal-sent", sent);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("proposal-sent", sent);
    };
  }, [choice]);
  function decide(value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
    if (value === "no" && choice === "yes") {
      location.reload();
      return;
    }
    setChoice(value);
  }
  if (!enabled || choice === "loading") return null;
  if (choice)
    return (
      <button
        className="link"
        onClick={() => (choice === "yes" ? decide("no") : setChoice(null))}
      >
        {choice === "yes" ? "Desativar métricas" : "Preferências de cookies"}
      </button>
    );
  return (
    <aside className="consent" aria-label="Cookies opcionais">
      Podemos usar cookies do Google e da Meta para medir visitas e resultados
      de campanhas?
      <div className="actions">
        <button className="link" onClick={() => decide("no")}>
          Recusar
        </button>
        <button className="button" onClick={() => decide("yes")}>
          Aceitar
        </button>
      </div>
    </aside>
  );
}

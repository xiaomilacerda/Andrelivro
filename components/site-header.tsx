"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#palestras", label: "Palestras" },
  { href: "#imersao-esphera", label: "Imersão Esphera" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#livro", label: "O livro" },
  { href: "#valores", label: "Vida pessoal" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1211px)");
    const close = () => setOpen(false);
    function outside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <div className="container nav-shell">
        <a
          href="#inicio"
          aria-label="André Brunetto — voltar ao início"
          className="brand-mark"
          onClick={() => setOpen(false)}
        >
          <span className="brand-name">André Brunetto</span>
          <svg
            viewBox="0 0 44 52"
            aria-hidden="true"
            width="40"
            height="46"
            fill="none"
            stroke="currentColor"
          >
            <path d="M9 49 Q22 37 21 19" strokeWidth="1.8" />
            {Array.from({ length: 16 }, (_, i) => (
              <g key={i} transform={"rotate(" + i * 22.5 + " 21 19)"}>
                <path d="M21 19V5m-2-3 2 3 2-3" />
                <circle cx="21" cy="5" r="1" />
              </g>
            ))}
          </svg>
        </a>
        <nav className="desktop-nav" aria-label="Menu principal">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contato">
          Solicitar proposta <ArrowUpRight size={16} />
        </a>
        <button
          type="button"
          className="mobile-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Menu para celular"
        >
          {[...links, { href: "#contato", label: "Solicitar proposta" }].map(
            (link) => (
              <a
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={17} />
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}

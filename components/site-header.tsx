"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#palestras", label: "Palestras" },
  { href: "#imersao-esphera", label: "Imersão Esphera" },
  { href: "#livro", label: "O livro" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a href="#inicio" aria-label="André Brunetto — voltar ao início" className="brand-mark" onClick={() => setOpen(false)}>
          <span className="brand-name">ANDRÉ <i>BRUNETTO</i></span>
          <span className="brand-subline">CIÊNCIA · SAÚDE · VIDA</span>
        </a>
        <nav className="desktop-nav" aria-label="Menu principal">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <a className="nav-cta" href="#contato">Solicitar proposta <ArrowUpRight size={16} /></a>
        <button type="button" className="mobile-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
      {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Menu para celular">
        {[...links, { href: "#contato", label: "Solicitar proposta" }].map((link) => <a href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={17} /></a>)}
      </nav>}
    </header>
  );
}

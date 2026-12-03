"use client";

import { useEffect, useState } from "react";
import { SiteConfig } from "@/types/site";
import BrandLogo from "./BrandLogo";

interface HeaderProps {
  config: SiteConfig;
}

const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#ouca", label: "Ouça" },
  { href: "#redes", label: "Redes ao Vivo" },
  { href: "#numeros", label: "Números" },
  { href: "#presskit", label: "Press Kit" },
  { href: "#agenda", label: "Agenda" },
];

export default function Header({ config }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-sheik-black/92 backdrop-blur-md border-b border-sheik-purple/30 py-3"
            : "bg-gradient-to-b from-sheik-black/85 via-sheik-black/35 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            className="focus-visible:outline-sheik-cyan shrink-0 transition-transform duration-300 hover:scale-[1.02]"
            aria-label={`${config.brand.producerName} — Início`}
          >
            <BrandLogo brand={config.brand} size="md" />
          </a>

          {/* Navegação Desktop */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Navegação principal"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-widest text-sheik-muted hover:text-sheik-cyan transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-2.5">
            <a
              href={config.presskit.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest border border-sheik-purple/50 text-sheik-text hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-200 rounded-full"
            >
              Press Kit
            </a>
            <a
              href="#contrate"
              className="inline-flex items-center justify-center px-4 py-2 text-[11px] font-extrabold uppercase tracking-widest bg-sheik-gradient text-sheik-black transition-all duration-200 hover:scale-[1.03] rounded-full shadow-glow"
            >
              Contrate
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden px-3 py-2 text-[11px] font-bold uppercase tracking-widest border border-sheik-purple/50 text-sheik-text rounded-full hover:border-sheik-cyan hover:text-sheik-cyan transition-colors duration-200"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile Fullscreen com transição suave */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-0 z-40 bg-sheik-black/98 backdrop-blur-xl pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        <div className="space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3.5 text-2xl font-extrabold uppercase tracking-tight text-sheik-text hover:text-sheik-cyan border-b border-sheik-purple/25 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="pt-8 space-y-3">
          <a
            href="#contrate"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center py-4 text-xs font-extrabold uppercase tracking-widest bg-sheik-gradient text-sheik-black rounded-full shadow-glow"
          >
            Contratar Show Agora
          </a>
          <a
            href={config.presskit.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center py-3.5 text-xs font-bold uppercase tracking-widest border border-sheik-purple/50 text-sheik-text rounded-full"
          >
            Baixar Press Kit (Google Drive)
          </a>
        </div>
      </div>
    </>
  );
}

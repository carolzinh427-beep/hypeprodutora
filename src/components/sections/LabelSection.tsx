"use client";

import Image from "next/image";
import Script from "next/script";
import { SiteConfig } from "@/types/site";
import { InstagramIcon } from "../SocialIcons";
import Reveal from "../Reveal";

interface LabelSectionProps {
  config: SiteConfig;
}

export default function LabelSection({ config }: LabelSectionProps) {
  const { label, brand } = config;

  return (
    <section
      id="label"
      className="py-16 sm:py-24 bg-sheik-black relative overflow-hidden"
    >
      <Script
        id="sociablekit-instagram"
        src="https://widgets.sociablekit.com/instagram-feed/widget.js"
        strategy="afterInteractive"
      />

      <div className="animate-glow-breathe absolute top-1/2 -left-24 -translate-y-1/2 w-80 h-80 rounded-full bg-sheik-purple/18 blur-[120px] pointer-events-none" />
      <div className="animate-glow-breathe absolute bottom-0 -right-24 w-72 h-72 rounded-full bg-sheik-cyan/14 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <div className="relative rounded-3xl bg-sheik-surface border border-sheik-purple/50 overflow-hidden shadow-glow-purple sheik-orbit-rings">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Conteúdo principal */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-6">
                <div className="h-1.5 w-20 rounded-full bg-sheik-cyan" />

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient leading-[1.05]">
                  {label.title}
                </h2>

                {/* Destaque de público (+ de 2 mil pessoas) */}
                <div className="relative p-5 rounded-2xl bg-sheik-card/90 border border-sheik-purple/45 overflow-hidden flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                  <span className="absolute left-0 inset-y-3 w-1.5 rounded-r-full bg-sheik-mint" />
                  <span className="text-3xl sm:text-4xl font-black tracking-tight text-sheik-gradient pl-2 shrink-0">
                    {label.highlightNumber}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-sheik-text leading-snug pl-2 sm:pl-0">
                    {label.highlightLabel}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-sheik-muted leading-relaxed">
                  {label.description}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={label.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-sheik-gradient text-sheik-black text-xs sm:text-sm font-extrabold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-glow"
                  >
                    <InstagramIcon className="w-4 h-4 shrink-0" />
                    <span>Acompanhar {label.handle}</span>
                  </a>
                  <a
                    href="#contrate"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-sheik-card border border-sheik-purple/50 text-sheik-text text-xs sm:text-sm font-bold uppercase tracking-widest hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-300"
                  >
                    Levar para sua cidade
                  </a>
                </div>
              </div>

              {/* Painel visual da Label / Turnê */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex items-center justify-center">
                <div className="relative w-full max-w-sm rounded-3xl border border-sheik-purple/50 bg-sheik-black/85 p-8 sm:p-10 flex flex-col items-center text-center gap-5 shadow-glow-purple">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sheik-purple/15 via-transparent to-sheik-cyan/15 pointer-events-none" />
                  <Image
                    src={brand.artistLogoUrl}
                    alt={label.title}
                    width={538}
                    height={414}
                    className="relative z-10 w-44 sm:w-52 h-auto object-contain drop-shadow-[0_10px_28px_rgba(139,92,246,0.45)]"
                  />
                  <div className="relative z-10 space-y-1">
                    <p className="text-lg sm:text-xl font-black uppercase tracking-tight text-sheik-text">
                      Label & Turnê Oficial
                    </p>
                    <a
                      href={label.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-mono font-bold text-sheik-cyan hover:text-sheik-mint transition-colors"
                    >
                      {label.handle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Feed Ao Vivo do Instagram @crsheikconvida (Widget Elfsight) */}
        {label.elfsightAppId && (
          <Reveal delayMs={120}>
            <div className="rounded-[28px] bg-sheik-card border border-sheik-purple/45 overflow-hidden shadow-glow-purple transition-all duration-300 hover:border-sheik-cyan/50">
              <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-purple/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-sheik-gradient text-sheik-black flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-sheik-text block truncate">
                      {label.handle}
                    </span>
                    <span className="text-xs text-sheik-subtle block">
                      Instagram Oficial • Edições & Bastidores
                    </span>
                  </div>
                </div>

                <a
                  href={label.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-sheik-gradient text-sheik-black text-[11px] font-extrabold uppercase tracking-wider shrink-0 hover:scale-[1.03] transition-transform"
                >
                  Seguir
                </a>
              </div>

              <div className="p-3 sm:p-4 bg-sheik-black/45">
                <div className="rounded-2xl overflow-hidden bg-white text-neutral-900 p-2 sm:p-3 border border-sheik-purple/30">
                  <div
                    className="sk-instagram-feed w-full"
                    data-embed-id="25733687"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

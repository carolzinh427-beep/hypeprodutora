"use client";

import { useEffect, useState } from "react";

const PRELOADER_DURATION_MS = 3000;
const INTERACTIVE_AT_MS = 2500;

/**
 * Textura geométrica fiel de Keffiyeh / Shemagh (trama pied-de-poule / quadriculada)
 * em SVG inline de altíssima nitidez para o super close-up da Etapa 1.
 */
function KeffiyehFabricPattern({ idSuffix }: { idSuffix: string }) {
  const patternId = `keffiyeh-weave-${idSuffix}`;
  const grainId = `keffiyeh-grain-${idSuffix}`;

  return (
    <svg
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Trama geométrica característica do Keffiyeh em preto fosco + branco nítido */}
        <pattern
          id={patternId}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(14) scale(1.25)"
        >
          <rect width="64" height="64" fill="#080B14" />
          {/* Blocos principais pied-de-poule */}
          <path
            d="M0 0 H32 V16 L16 32 H0 Z M32 32 H64 V48 L48 64 H32 Z"
            fill="#F4F7FF"
            fillOpacity="0.92"
          />
          {/* Trançado interno diagonal característico do tecido */}
          <path
            d="M32 0 L48 16 H32 Z M0 32 L16 48 H0 Z M48 16 L64 0 V16 Z M16 48 L32 32 V48 Z"
            fill="#F4F7FF"
            fillOpacity="0.88"
          />
          {/* Linhas sutis de fios tecidos */}
          <path
            d="M0 8 H64 M0 24 H64 M0 40 H64 M0 56 H64"
            stroke="#080B14"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <path
            d="M8 0 V64 M24 0 V64 M40 0 V64 M56 0 V64"
            stroke="#080B14"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
        </pattern>

        {/* Micro-textura sutil de fibra têxtil */}
        <pattern
          id={grainId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 L8 8 M8 0 L0 8"
            stroke="#8B5CF6"
            strokeOpacity="0.06"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      <rect width="100%" height="100%" fill={`url(#${grainId})`} />
    </svg>
  );
}

export default function KeffiyehPreloader() {
  const [mounted, setMounted] = useState(true);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setInteractive(true);
      const fastTimer = window.setTimeout(() => setMounted(false), 320);
      return () => window.clearTimeout(fastTimer);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const unlockPointerTimer = window.setTimeout(() => {
      setInteractive(true);
      document.body.style.overflow = prevOverflow;
    }, INTERACTIVE_AT_MS);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
      document.body.style.overflow = prevOverflow;
    }, PRELOADER_DURATION_MS);

    return () => {
      window.clearTimeout(unlockPointerTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`preloader-backdrop fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden bg-sheik-black flex items-center justify-center select-none ${
        interactive ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Brilho radial sutil nas cores oficiais (roxo + turquesa) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.22)_0%,rgba(56,232,198,0.08)_32%,rgba(8,11,20,0.98)_72%)] pointer-events-none" />

      {/* ETAPA 3: Silhueta completa do Keffiyeh fazendo zoom-out fluido enquadrando a logo HYPE */}
      <div className="preloader-keffiyeh relative z-10 w-[86vw] max-w-[440px] sm:max-w-[500px] aspect-[800/741] flex items-center justify-center will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/keffiyeh.png"
          alt=""
          className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(139,92,246,0.32)]"
        />
      </div>

      {/* ETAPA 2: Logo HYPE revelada no centro da abertura do tecido e enquadrada pelo Keffiyeh */}
      <div className="preloader-logo absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none will-change-transform">
        <div className="relative flex flex-col items-center">
          <div className="absolute -inset-8 rounded-full bg-sheik-purple/25 blur-2xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hype-logo.png"
            alt="Hype Entretenimento"
            className="relative w-32 sm:w-40 md:w-44 h-auto object-contain drop-shadow-[0_0_28px_rgba(56,232,198,0.45)]"
          />
        </div>
      </div>

      {/* ETAPA 1 & 2: Cortinas de tecido Keffiyeh em super close-up que se abrem a partir do centro */}
      <div className="absolute inset-0 z-30 flex pointer-events-none">
        {/* Metade Esquerda do Tecido */}
        <div className="preloader-curtain-left relative w-1/2 h-full overflow-hidden will-change-transform shadow-[12px_0_40px_rgba(8,11,20,0.95)]">
          <div className="w-[200%] h-full">
            <KeffiyehFabricPattern idSuffix="left" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-sheik-black/45 via-transparent to-sheik-black/55" />
          <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-sheik-cyan/80 to-transparent" />
        </div>

        {/* Metade Direita do Tecido */}
        <div className="preloader-curtain-right relative w-1/2 h-full overflow-hidden will-change-transform shadow-[-12px_0_40px_rgba(8,11,20,0.95)]">
          <div className="w-[200%] -ml-[100%] h-full">
            <KeffiyehFabricPattern idSuffix="right" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-sheik-black/45 via-transparent to-sheik-black/55" />
          <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-sheik-purple/90 to-transparent" />
        </div>
      </div>

      {/* Feixe luminoso central no instante da fenda/abertura */}
      <div className="preloader-seam-glow absolute inset-y-12 left-1/2 -translate-x-1/2 z-40 w-[3px] rounded-full bg-gradient-to-b from-transparent via-sheik-cyan to-transparent shadow-[0_0_24px_4px_rgba(56,232,198,0.75)] pointer-events-none will-change-transform" />
    </div>
  );
}

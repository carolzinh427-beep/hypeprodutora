"use client";

import { useEffect, useState } from "react";

const PRELOADER_DURATION_MS = 5000;
const INTERACTIVE_AT_MS = 4300;

export default function KeffiyehPreloader() {
  const [mounted, setMounted] = useState(true);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setInteractive(true);
      const fastTimer = window.setTimeout(() => setMounted(false), 300);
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
      {/* Fundo radial leve sem filtros pesados */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.18)_0%,rgba(56,232,198,0.06)_36%,rgba(8,11,20,0.98)_75%)] pointer-events-none" />

      {/* Keffiyeh surgindo suavemente como cortina enquanto a logo diminui no centro */}
      <div className="preloader-keffiyeh relative z-10 w-[84vw] max-w-[420px] sm:max-w-[480px] aspect-[800/741] flex items-center justify-center will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/keffiyeh.png"
          alt=""
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Logo HYPE aparece na abertura da cortina e diminui no centro até sumir */}
      <div className="preloader-logo absolute inset-0 z-20 flex items-center justify-center pointer-events-none will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hype-logo.png"
          alt="Hype Entretenimento"
          decoding="async"
          className="w-36 sm:w-44 md:w-48 h-auto object-contain"
        />
      </div>

      {/* Cortina leve e natural (duas metades que deslizam e somem suavemente) */}
      <div className="absolute inset-0 z-30 flex pointer-events-none">
        <div className="preloader-curtain-left keffiyeh-curtain-weave relative w-1/2 h-full will-change-transform border-r border-sheik-cyan/30" />
        <div className="preloader-curtain-right keffiyeh-curtain-weave relative w-1/2 h-full will-change-transform border-l border-sheik-purple/35" />
      </div>
    </div>
  );
}

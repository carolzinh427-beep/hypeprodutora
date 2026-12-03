"use client";

import { useEffect, useRef } from "react";

/**
 * Marca d'água estática e centralizada no fundo do site:
 * Logo DJ CR SHEIK (topo) + Keffiyeh (meio) + Logo Hype Entretenimento (embaixo).
 * Baixa opacidade e pointer-events-none para nunca atrapalhar leitura ou imagens.
 */
export default function FloatingKeffiyeh() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      // Aparece suavemente ao sair do Hero e permanece estático até o final
      const appearOpacity = Math.min(Math.max((scrollY - 240) / 300, 0), 1);
      el.style.opacity = String((appearOpacity * 0.085).toFixed(3));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed inset-0 z-[5] flex items-center justify-center pointer-events-none select-none opacity-0"
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:gap-5">
        {/* 1. Logo DJ CR SHEIK em cima */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dj-cr-sheik-logo.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-28 sm:w-36 md:w-40 h-auto object-contain"
        />

        {/* 2. Keffiyeh reduzido no meio */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/keffiyeh.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-36 sm:w-44 md:w-52 h-auto object-contain"
        />

        {/* 3. Logo Hype Entretenimento embaixo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hype-logo.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-20 sm:w-24 md:w-28 h-auto object-contain"
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Marca d'água estática e centralizada do Keffiyeh no fundo do site.
 * Aparece suavemente após o Hero e permanece fixa no centro até o final,
 * em tamanho maior e baixa opacidade para não atrapalhar a leitura.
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
      el.style.opacity = String((appearOpacity * 0.095).toFixed(3));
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/keffiyeh.png"
        alt=""
        loading="lazy"
        decoding="async"
        className="w-64 sm:w-80 md:w-[370px] lg:w-[440px] h-auto object-contain"
      />
    </div>
  );
}

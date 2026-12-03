"use client";

import { useEffect, useRef } from "react";

/**
 * Keffiyeh flutuante ultra-leve que acompanha a rolagem migrando suavemente
 * da esquerda para a direita sem interferir na leitura ou nos cliques.
 * Atualização direta via GPU transform (zero re-renders durante o scroll).
 */
export default function FloatingKeffiyeh() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.style.display = "none";
      return;
    }

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      // Só aparece suavemente depois de começar a sair do Hero para não poluir a dobra inicial
      const appearOpacity = Math.min(Math.max((scrollY - 220) / 300, 0), 1);

      // Oscila suavemente da esquerda para a direita ao longo da página
      const vw = window.innerWidth;
      const itemWidth = vw < 640 ? 96 : 148;
      const horizontalRange = Math.max(40, vw - itemWidth - 24);
      const wave = (Math.sin(progress * Math.PI * 3 - Math.PI / 2) + 1) / 2;
      const x = 12 + wave * horizontalRange;

      // Leve balanço vertical e rotação orgânica
      const yOffset = Math.cos(progress * Math.PI * 4) * 28;
      const rotate = Math.cos(progress * Math.PI * 3) * 8;

      el.style.opacity = String((appearOpacity * 0.16).toFixed(3));
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${yOffset.toFixed(
        1
      )}px, 0) rotate(${rotate.toFixed(2)}deg)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed top-[22%] left-0 z-[5] w-24 sm:w-36 pointer-events-none select-none opacity-0 will-change-transform"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/keffiyeh.png"
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full h-auto object-contain"
      />
    </div>
  );
}

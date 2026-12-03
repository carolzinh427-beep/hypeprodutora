"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAX_FALLBACK_MS = 8000;
const FADE_DURATION_MS = 500;

export default function MobileVideoPreloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setFading(true);
    document.body.style.overflow = "";
    window.setTimeout(() => {
      setMounted(false);
    }, FADE_DURATION_MS);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Desktop ou preferência de movimento reduzido: desmonta imediatamente sem baixar o vídeo
    if (!mobileQuery.matches || reducedMotion) {
      setMounted(false);
      return;
    }

    setIsMobile(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Garante reprodução automática no iOS Safari e Android Chrome
    const tryPlay = () => {
      const video = videoRef.current;
      if (!video) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Caso o modo economia de energia bloqueie autoplay, encerra suavemente
          window.setTimeout(dismiss, 900);
        });
      }
    };

    const playTimer = window.setTimeout(tryPlay, 40);
    const safetyTimer = window.setTimeout(dismiss, MAX_FALLBACK_MS);

    return () => {
      window.clearTimeout(playTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [dismiss]);

  if (!mounted) return null;

  return (
    <div
      role="presentation"
      className={`md:hidden fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden bg-sheik-black transition-opacity duration-500 ease-out ${
        fading
          ? "opacity-0 pointer-events-none"
          : "opacity-100 pointer-events-auto"
      }`}
    >
      {isMobile && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={dismiss}
          onError={dismiss}
          className="w-full h-full object-cover object-center"
        >
          <source src="/videos/mobile-preloader.mp4" type="video/mp4" />
        </video>
      )}

      {/* Botão discreto para pular em 1 toque */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-5 right-4 z-10 px-3.5 py-1.5 rounded-full bg-sheik-black/60 backdrop-blur-md border border-sheik-purple/45 text-[11px] font-bold uppercase tracking-widest text-sheik-text/90 hover:border-sheik-cyan hover:text-sheik-cyan transition-colors"
      >
        Pular
      </button>
    </div>
  );
}

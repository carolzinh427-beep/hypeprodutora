"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAX_FALLBACK_MS = 7500;
const FADE_DURATION_MS = 400;

export default function MobileVideoPreloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);
  const [playing, setPlaying] = useState(false);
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

  const ensurePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || dismissedRef.current) return;
    video.muted = true;
    if (video.paused) {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Se o sistema bloquear autoplay (ex: modo economia de energia), fecha rápido
          window.setTimeout(dismiss, 700);
        });
      }
    }
  }, [dismiss]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // No desktop ou com movimento reduzido, desmonta de imediato
    if (!mobileQuery.matches || reducedMotion) {
      setMounted(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Dispara play imediatamente sem esperar timeout
    ensurePlay();

    const safetyTimer = window.setTimeout(dismiss, MAX_FALLBACK_MS);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [dismiss, ensurePlay]);

  if (!mounted) return null;

  return (
    <div
      role="presentation"
      className={`md:hidden fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden bg-sheik-black transition-opacity duration-400 ease-out ${
        fading
          ? "opacity-0 pointer-events-none"
          : "opacity-100 pointer-events-auto"
      }`}
    >
      {/* Marca discreta instantânea apenas nos primeiros milissegundos antes do frame 1 */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hype-logo.png"
            alt=""
            className="w-24 h-auto opacity-80 animate-pulse"
          />
        </div>
      )}

      {/* Vídeo já presente no HTML inicial (SSR) com moov no início (faststart) para começar no primeiro instante */}
      <video
        ref={videoRef}
        src="/videos/mobile-preloader.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={ensurePlay}
        onCanPlay={ensurePlay}
        onPlaying={() => setPlaying(true)}
        onEnded={dismiss}
        onError={dismiss}
        className={`w-full h-full object-cover object-center transition-opacity duration-200 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />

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

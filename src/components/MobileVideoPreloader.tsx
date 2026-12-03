"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PRELOADER_VIDEO_SRC = "/videos/preloader-v2.mp4";
const STALL_SAFETY_MS = 9000;
const VIDEO_FADE_OUT_MS = 550;
const SITE_FADE_IN_MS = 650;

type Phase = "playing" | "video-fade-out" | "site-fade-in" | "done";

const INSTANT_PLAY_SCRIPT = `(function(){try{if(window.innerWidth>=768)return;var m=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(m)return;var v=document.getElementById('hype-preloader-video');if(!v)return;v.defaultMuted=true;v.muted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}})();`;

export default function MobileVideoPreloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("playing");
  const transitioningRef = useRef(false);

  const startCinemaTransition = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    // 1. Fade out suave do vídeo completo para o fundo escuro (#080B14)
    setPhase("video-fade-out");

    // 2. Fade in suave revelando o site logo após o vídeo apagar
    window.setTimeout(() => {
      document.body.style.overflow = "";
      setPhase("site-fade-in");
    }, VIDEO_FADE_OUT_MS);

    // 3. Desmonta completamente do DOM ao terminar o fade in do site
    window.setTimeout(() => {
      setPhase("done");
    }, VIDEO_FADE_OUT_MS + SITE_FADE_IN_MS + 50);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!mobileQuery.matches || reducedMotion) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");

      if (video.ended) {
        startCinemaTransition();
      } else if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Não corta o vídeo em AbortError
          });
        }
      }
    }

    // Segurança apenas se o vídeo travar sem nunca conseguir iniciar (currentTime === 0)
    const stallTimer = window.setTimeout(() => {
      const v = videoRef.current;
      if (!v || (v.paused && v.currentTime === 0)) {
        startCinemaTransition();
      }
    }, STALL_SAFETY_MS);

    return () => {
      window.clearTimeout(stallTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [startCinemaTransition]);

  if (phase === "done") return null;

  const isVideoFading = phase === "video-fade-out" || phase === "site-fade-in";
  const isBackdropFading = phase === "site-fade-in";

  return (
    <div
      role="presentation"
      style={{
        transitionDuration: `${SITE_FADE_IN_MS}ms`,
      }}
      className={`md:hidden fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden bg-sheik-black transition-opacity ease-out ${
        isBackdropFading
          ? "opacity-0 pointer-events-none"
          : "opacity-100 pointer-events-auto"
      }`}
    >
      {/* Vídeo inicia de imediato no parse do HTML (faststart + script inline) e faz fade out ao terminar */}
      <video
        id="hype-preloader-video"
        ref={videoRef}
        src={PRELOADER_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={startCinemaTransition}
        onError={startCinemaTransition}
        style={{
          transitionDuration: `${VIDEO_FADE_OUT_MS}ms`,
        }}
        className={`w-full h-full object-cover object-center transition-opacity ease-out ${
          isVideoFading ? "opacity-0" : "opacity-100"
        }`}
      />
      <script dangerouslySetInnerHTML={{ __html: INSTANT_PLAY_SCRIPT }} />

      {/* Botão discreto para pular em 1 toque */}
      {phase === "playing" && (
        <button
          type="button"
          onClick={startCinemaTransition}
          className="absolute top-5 right-4 z-10 px-3.5 py-1.5 rounded-full bg-sheik-black/60 backdrop-blur-md border border-sheik-purple/45 text-[11px] font-bold uppercase tracking-widest text-sheik-text/90 hover:border-sheik-cyan hover:text-sheik-cyan transition-colors"
        >
          Pular
        </button>
      )}
    </div>
  );
}

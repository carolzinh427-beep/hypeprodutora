"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PRELOADER_VIDEO_SRC = "/videos/preloader-v2.mp4";
const PRELOADER_DURATION_MS = 3000;
const VIDEO_FADE_OUT_MS = 550;
const SITE_FADE_IN_MS = 650;

type Phase = "playing" | "video-fade-out" | "site-fade-in" | "done";

declare global {
  interface Window {
    __hypePreloaderStart?: number;
  }
}

// Renderizado em HTML puro no SSR para preservar o atributo `muted` desde o byte 0
// (corrige bug do React 18 que omite `muted` no SSR e faz o Safari exibir botão de play).
const RAW_VIDEO_HTML = `<video id="hype-preloader-video" src="${PRELOADER_VIDEO_SRC}" autoplay muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback class="no-native-controls w-full h-full object-cover object-center pointer-events-none select-none"></video>`;

// Marca o instante exato em que o preloader começou (antes da hidratação) e dispara o play.
const INSTANT_PLAY_SCRIPT = `(function(){try{window.__hypePreloaderStart=performance.now();if(window.innerWidth>=768)return;var m=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(m)return;var v=document.getElementById('hype-preloader-video');if(!v)return;v.defaultMuted=true;v.muted=true;v.controls=false;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}})();`;

export default function MobileVideoPreloader() {
  const [phase, setPhase] = useState<Phase>("playing");
  const transitioningRef = useRef(false);

  const startCinemaTransition = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    // 1. Fade out suave do vídeo para o fundo escuro (#080B14)
    setPhase("video-fade-out");

    // 2. Fade in suave revelando o site
    window.setTimeout(() => {
      document.body.style.overflow = "";
      setPhase("site-fade-in");
    }, VIDEO_FADE_OUT_MS);

    // 3. Desmonta completamente do DOM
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

    const video = document.getElementById(
      "hype-preloader-video"
    ) as HTMLVideoElement | null;

    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.controls = false;
      if (video.paused && !video.ended) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    }

    // Duração fixa de 3s contados desde o início real do carregamento
    const startedAt = window.__hypePreloaderStart ?? performance.now();
    const elapsed = performance.now() - startedAt;
    const remaining = Math.max(0, PRELOADER_DURATION_MS - elapsed);
    const timer = window.setTimeout(startCinemaTransition, remaining);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [startCinemaTransition]);

  if (phase === "done") return null;

  const isVideoFading = phase === "video-fade-out" || phase === "site-fade-in";
  const isBackdropFading = phase === "site-fade-in";

  return (
    <div
      role="presentation"
      style={{ transitionDuration: `${SITE_FADE_IN_MS}ms` }}
      className={`md:hidden fixed inset-0 z-[100] h-[100svh] w-screen overflow-hidden bg-sheik-black transition-opacity ease-out select-none ${
        isBackdropFading
          ? "opacity-0 pointer-events-none"
          : "opacity-100 pointer-events-auto"
      }`}
    >
      <div
        style={{ transitionDuration: `${VIDEO_FADE_OUT_MS}ms` }}
        className={`w-full h-full transition-opacity ease-out ${
          isVideoFading ? "opacity-0" : "opacity-100"
        }`}
        dangerouslySetInnerHTML={{ __html: RAW_VIDEO_HTML }}
      />
      <script dangerouslySetInnerHTML={{ __html: INSTANT_PLAY_SCRIPT }} />
    </div>
  );
}

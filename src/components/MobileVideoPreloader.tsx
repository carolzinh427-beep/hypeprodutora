"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PRELOADER_VIDEO_SRC = "/videos/preloader-v3.mp4";
// Se o aparelho bloquear autoplay (ex: Modo Pouca Energia do iOS), libera o site suavemente sem exibir botão de play
const STALL_TIMEOUT_MS = 2500;
const PLAYBACK_MAX_MS = 4500;
const VIDEO_FADE_IN_MS = 160;
const VIDEO_FADE_OUT_MS = 550;
const SITE_FADE_IN_MS = 650;

type Phase =
  | "buffering"
  | "playing"
  | "video-fade-out"
  | "site-fade-in"
  | "done";

export default function MobileVideoPreloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("buffering");
  const transitioningRef = useRef(false);
  const hasStartedRef = useRef(false);

  const startCinemaTransition = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    // Se nunca chegou a mostrar o vídeo, faz fade in direto do site sem atraso extra
    if (!hasStartedRef.current) {
      document.body.style.overflow = "";
      setPhase("site-fade-in");
      window.setTimeout(() => {
        setPhase("done");
      }, SITE_FADE_IN_MS + 50);
      return;
    }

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

    const video = videoRef.current;
    if (!video) {
      startCinemaTransition();
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    // Atributos obrigatórios para autoplay silencioso inline no iOS Safari e Android
    video.defaultMuted = true;
    video.muted = true;
    video.controls = false;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.removeAttribute("controls");

    let playbackCapTimer: number | null = null;

    const markStarted = () => {
      if (hasStartedRef.current || transitioningRef.current) return;
      hasStartedRef.current = true;
      setPhase("playing");
      if (playbackCapTimer === null) {
        playbackCapTimer = window.setTimeout(
          startCinemaTransition,
          PLAYBACK_MAX_MS
        );
      }
    };

    const tryPlay = () => {
      if (transitioningRef.current || !video) return;
      video.muted = true;
      video.controls = false;
      if (video.ended) {
        startCinemaTransition();
        return;
      }
      if (!video.paused && video.currentTime > 0) {
        markStarted();
        return;
      }
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!video.paused) {
            markStarted();
          }
        }).catch(() => {
          // Mantém vídeo invisível (opacity-0) até canplay ou stallTimer — nunca exibe botão de play
        });
      }
    };

    const handlePlaying = () => markStarted();
    const handleTimeUpdate = () => {
      if (video.currentTime > 0.02) {
        markStarted();
      }
    };
    const handleEnded = () => startCinemaTransition();
    const handleError = () => startCinemaTransition();

    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleError);

    if (video.readyState === 0) {
      video.load();
    }
    tryPlay();

    // Segurança: se após 2.5s o dispositivo não iniciou o vídeo, revela o site sem exibir play
    const stallTimer = window.setTimeout(() => {
      if (!hasStartedRef.current) {
        startCinemaTransition();
      }
    }, STALL_TIMEOUT_MS);

    return () => {
      window.clearTimeout(stallTimer);
      if (playbackCapTimer !== null) {
        window.clearTimeout(playbackCapTimer);
      }
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleError);
      document.body.style.overflow = prevOverflow;
    };
  }, [startCinemaTransition]);

  if (phase === "done") return null;

  const isVideoVisible = phase === "playing";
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
      {/* Vídeo só fica visível (opacity-100) após estar efetivamente rodando — zero chance de piscar botão de play/pause */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        style={{
          transitionDuration: `${
            isVideoVisible ? VIDEO_FADE_IN_MS : VIDEO_FADE_OUT_MS
          }ms`,
        }}
        className={`no-native-controls w-full h-full object-cover object-center pointer-events-none select-none transition-opacity ease-out ${
          isVideoVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={PRELOADER_VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Camada transparente que bloqueia qualquer toque de pausar/abrir controles nativos */}
      <div className="absolute inset-0 z-10" aria-hidden="true" />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { SpotifyIcon } from "./SocialIcons";

interface ListenersResponse {
  monthlyListeners: number | null;
  artistName?: string;
  updatedAt?: string;
  error?: string;
}

const numberFormatter = new Intl.NumberFormat("pt-BR");

export default function SpotifyMonthlyListeners() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [listeners, setListeners] = useState<number | null>(null);
  const [animatedValue, setAnimatedValue] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [inView, setInView] = useState<boolean>(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;

    async function loadListeners() {
      try {
        setLoading(true);
        const res = await fetch("/api/spotify");
        const data: ListenersResponse = await res.json();

        if (!active) return;

        if (res.ok && typeof data.monthlyListeners === "number") {
          setListeners(data.monthlyListeners);
        }
      } catch {
        // Silencioso caso haja falha de rede temporária
      } finally {
        if (active) setLoading(false);
      }
    }

    loadListeners();
    return () => {
      active = false;
    };
  }, []);

  // Contagem crescente suave quando o card entra na tela e o dado já chegou
  useEffect(() => {
    if (listeners === null || !inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setAnimatedValue(listeners);
      return;
    }

    let rafId = 0;
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(listeners * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setAnimatedValue(listeners);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [listeners, inView]);

  return (
    <div
      ref={cardRef}
      className="relative h-full p-7 sm:p-8 rounded-3xl bg-sheik-card border border-sheik-purple/45 hover:border-sheik-cyan hover:-translate-y-1 hover:shadow-glow transition-all duration-300 flex flex-col justify-between gap-4 overflow-hidden"
    >
      <span className="absolute left-0 inset-y-5 w-1.5 rounded-r-full bg-sheik-mint" />
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-sheik-cyan/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 pl-2 flex items-center justify-between gap-3">
        {loading ? (
          <div className="h-12 sm:h-14 w-36 rounded-xl bg-sheik-purple/25 animate-pulse" aria-busy="true" />
        ) : listeners !== null ? (
          <div className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight tabular-nums leading-none text-sheik-mint">
            {numberFormatter.format(animatedValue)}
          </div>
        ) : (
          <div className="text-3xl sm:text-4xl font-black tracking-tight text-sheik-mint leading-none">
            —
          </div>
        )}

        <span className="w-10 h-10 rounded-xl bg-sheik-mint/15 border border-sheik-mint/35 text-sheik-mint flex items-center justify-center shrink-0">
          <SpotifyIcon className="w-5 h-5" />
        </span>
      </div>

      <p className="relative z-10 pl-2 text-sm sm:text-base font-medium text-sheik-muted leading-snug">
        ouvintes mensais no Spotify
      </p>
    </div>
  );
}

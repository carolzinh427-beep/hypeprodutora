"use client";

import { useEffect, useState } from "react";
import { SpotifyIcon } from "./SocialIcons";

interface SpotifyMonthlyListenersProps {
  artistId?: string;
  spotifyUrl: string;
}

interface ListenersResponse {
  monthlyListeners: number | null;
  artistName?: string;
  updatedAt?: string;
  configured?: boolean;
  error?: string;
}

const numberFormatter = new Intl.NumberFormat("pt-BR");

export default function SpotifyMonthlyListeners({
  artistId,
  spotifyUrl,
}: SpotifyMonthlyListenersProps) {
  const [listeners, setListeners] = useState<number | null>(null);
  const [animatedValue, setAnimatedValue] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [unavailable, setUnavailable] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function loadListeners() {
      try {
        setLoading(true);
        setUnavailable(false);
        const query = artistId ? `?artistId=${encodeURIComponent(artistId)}` : "";
        const res = await fetch(`/api/spotify-listeners${query}`);
        const data: ListenersResponse = await res.json();

        if (!active) return;

        if (res.ok && typeof data.monthlyListeners === "number") {
          setListeners(data.monthlyListeners);
        } else {
          setUnavailable(true);
        }
      } catch {
        if (active) setUnavailable(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadListeners();
    return () => {
      active = false;
    };
  }, [artistId]);

  // Efeito de contagem crescente quando o número real é carregado
  useEffect(() => {
    if (listeners === null) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setAnimatedValue(listeners);
      return;
    }

    let rafId = 0;
    const duration = 1400;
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
  }, [listeners]);

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl bg-sheik-card border border-sheik-purple/50 hover:border-sheik-cyan hover:shadow-glow transition-all duration-300 overflow-hidden">
      <span className="absolute left-0 inset-y-5 w-1.5 rounded-r-full bg-sheik-mint" />
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-sheik-cyan/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 pl-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <span className="w-12 h-12 rounded-2xl bg-sheik-mint/15 border border-sheik-mint/35 text-sheik-mint flex items-center justify-center shrink-0">
            <SpotifyIcon className="w-6 h-6" />
          </span>

          <div className="min-w-0">
            {loading ? (
              <div className="space-y-2.5" aria-busy="true" aria-live="polite">
                <div className="h-9 sm:h-11 w-44 rounded-xl bg-sheik-purple/25 animate-pulse" />
                <div className="h-4 w-56 rounded-lg bg-sheik-purple/15 animate-pulse" />
              </div>
            ) : listeners !== null ? (
              <div>
                <div className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums text-sheik-mint leading-none">
                  {numberFormatter.format(animatedValue)}
                </div>
                <p className="text-sm sm:text-base font-medium text-sheik-muted mt-1.5">
                  ouvintes mensais no Spotify
                </p>
              </div>
            ) : (
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-sheik-text leading-tight">
                  Ouvintes Mensais no Spotify
                </div>
                <p className="text-xs sm:text-sm text-sheik-muted mt-1">
                  {unavailable
                    ? "Configure APIFY_API_TOKEN na Vercel para exibir a contagem automática diária."
                    : "Acompanhe os lançamentos oficiais direto no Spotify."}
                </p>
              </div>
            )}
          </div>
        </div>

        <a
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-sheik-gradient text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-glow shrink-0"
        >
          Ouvir no Spotify
        </a>
      </div>
    </div>
  );
}

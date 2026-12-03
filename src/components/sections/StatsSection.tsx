"use client";

import { useEffect, useRef, useState } from "react";
import { SiteConfig, StatItem } from "@/types/site";
import Reveal from "../Reveal";
import SpotifyMonthlyListeners from "../SpotifyMonthlyListeners";

interface StatsSectionProps {
  config: SiteConfig;
}

function AnimatedStatCard({
  item,
  start,
  delayMs,
}: {
  item: StatItem;
  start: boolean;
  delayMs: number;
}) {
  const [displayValue, setDisplayValue] = useState<string>("0");

  useEffect(() => {
    if (!start) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDisplayValue(
        item.decimals ? item.target.toFixed(item.decimals) : String(item.target)
      );
      return;
    }

    let rafId = 0;
    const duration = 1600;
    const timeoutId = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        if (item.target <= 3 && progress < 1) {
          const val = (item.target * eased).toFixed(1).replace(".", ",");
          setDisplayValue(val);
        } else {
          const current = Math.round(item.target * eased);
          setDisplayValue(String(current));
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(
            item.decimals
              ? item.target.toFixed(item.decimals)
              : String(item.target)
          );
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [start, item.target, item.decimals, delayMs]);

  return (
    <div className="relative p-7 sm:p-9 rounded-3xl bg-sheik-card border border-sheik-purple/45 hover:border-sheik-cyan hover:-translate-y-1 hover:shadow-glow transition-all duration-300 flex flex-col justify-between gap-4 overflow-hidden">
      <span className="absolute left-0 inset-y-5 w-1.5 rounded-r-full bg-sheik-cyan" />
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-sheik-purple/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 pl-2 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight tabular-nums leading-none text-sheik-mint">
        <span>{item.prefix}</span>
        <span>{displayValue}</span>
        <span className="text-sheik-cyan">{item.suffix}</span>
      </div>
      <p className="relative z-10 pl-2 text-sm sm:text-base font-medium text-sheik-muted leading-snug">
        {item.label}
      </p>
    </div>
  );
}

export default function StatsSection({ config }: StatsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="numeros"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              {config.stats.title}
            </h2>
            <p className="text-sm text-sheik-muted max-w-md">
              {config.stats.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {config.stats.items.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 120} direction="scale">
              <AnimatedStatCard
                item={item}
                start={hasEntered}
                delayMs={idx * 140}
              />
            </Reveal>
          ))}
        </div>

        {/* Ouvintes mensais do Spotify (via API backend Apify com cache de 24h) */}
        <Reveal delayMs={200}>
          <SpotifyMonthlyListeners
            artistId={config.media.spotifyArtistId}
            spotifyUrl={config.media.spotifyArtistUrl}
          />
        </Reveal>
      </div>
    </section>
  );
}

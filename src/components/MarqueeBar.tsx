import { SiteConfig } from "@/types/site";

interface MarqueeBarProps {
  config: SiteConfig;
}

export default function MarqueeBar({ config }: MarqueeBarProps) {
  const items = [
    config.brand.artistName,
    ...config.brand.genres,
    config.brand.origin,
    "Booking Aberto",
    config.brand.handle,
  ];

  const repeated = [...items, ...items];

  return (
    <div className="bg-sheik-surface border-y border-sheik-border py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-sheik-text/90">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-sheik-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}

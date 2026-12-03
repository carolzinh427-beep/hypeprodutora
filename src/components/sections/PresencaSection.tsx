import { SiteConfig } from "@/types/site";
import Reveal from "../Reveal";

interface PresencaSectionProps {
  config: SiteConfig;
}

export default function PresencaSection({ config }: PresencaSectionProps) {
  const { presence } = config;

  return (
    <section
      id="presenca"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sheik-purple/15 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              {presence.title}
            </h2>
            <p className="text-sm text-sheik-muted max-w-md">
              {presence.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {presence.places.map((place, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");
            return (
              <Reveal key={place.id} delayMs={index * 70} direction="up">
                <div className="relative p-5 sm:p-6 rounded-2xl bg-sheik-card border border-sheik-purple/45 hover:border-sheik-cyan hover:-translate-y-1 hover:shadow-glow transition-all duration-300 flex items-start gap-4 overflow-hidden">
                  {/* Barra lateral turquesa inspirada nos cards do Rider Técnico */}
                  <span className="absolute left-0 inset-y-3.5 w-1.5 rounded-r-full bg-sheik-cyan" />

                  <span className="pl-2 text-2xl sm:text-3xl font-black font-mono text-sheik-mint leading-none shrink-0">
                    {numberLabel}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-sheik-text truncate">
                      {place.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-sheik-muted">
                      {place.city} • {place.state}
                    </p>
                    <p className="text-xs font-mono text-sheik-cyan/90 pt-0.5">
                      {place.highlight}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

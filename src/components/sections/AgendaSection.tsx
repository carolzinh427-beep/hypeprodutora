import Image from "next/image";
import { SiteConfig } from "@/types/site";
import Reveal from "../Reveal";

interface AgendaSectionProps {
  config: SiteConfig;
}

export default function AgendaSection({ config }: AgendaSectionProps) {
  const { agenda } = config;
  if (!agenda.enabled) return null;

  return (
    <section
      id="agenda"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Foto editorial exclusiva desta seção (editorial-green.jpg) */}
          <Reveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border-2 border-sheik-purple/50 bg-sheik-card shadow-glow-purple group">
              <Image
                src={agenda.imageUrl}
                alt={agenda.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Conteúdo da Agenda */}
          <Reveal direction="right" delayMs={100} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
                Agenda DJ CR Sheik
              </h2>
              <a
                href="#contrate"
                className="text-xs font-bold uppercase tracking-widest text-sheik-cyan hover:text-sheik-mint transition-colors"
              >
                Booking Hype Entretenimento →
              </a>
            </div>

            {agenda.shows.length > 0 ? (
              <div className="space-y-3">
                {agenda.shows.map((show) => (
                  <div
                    key={show.id}
                    className="relative p-5 rounded-2xl bg-sheik-card border border-sheik-purple/45 hover:border-sheik-cyan transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden"
                  >
                    <span className="absolute left-0 inset-y-3 w-1 rounded-r-full bg-sheik-cyan" />
                    <div className="flex items-center gap-5 pl-2">
                      <span className="px-3.5 py-2 rounded-xl bg-sheik-black border border-sheik-purple/40 text-sm font-mono font-bold text-sheik-mint shrink-0">
                        {show.date}
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold uppercase text-sheik-text">
                          {show.eventName}
                        </h3>
                        <p className="text-xs sm:text-sm text-sheik-muted">
                          {show.venue} • {show.city}/{show.state}
                        </p>
                      </div>
                    </div>
                    {show.ticketUrl && (
                      <a
                        href={show.ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-sheik-gradient text-sheik-black text-xs font-extrabold uppercase tracking-wider text-center"
                      >
                        Ingressos
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative p-7 sm:p-9 rounded-3xl bg-sheik-card border border-sheik-purple/45 space-y-4 overflow-hidden shadow-glow-purple">
                <span className="absolute left-0 inset-y-5 w-1.5 rounded-r-full bg-sheik-cyan" />
                <div className="pl-2 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-sheik-text">
                    {agenda.emptyTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-sheik-muted leading-relaxed">
                    {agenda.emptyDescription}
                  </p>
                  <div className="pt-2">
                    <a
                      href="#contrate"
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-sheik-gradient text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-glow"
                    >
                      Consultar Datas com o Booking
                    </a>
                  </div>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

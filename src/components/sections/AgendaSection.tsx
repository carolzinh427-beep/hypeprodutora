import { SiteConfig } from "@/types/site";

interface AgendaSectionProps {
  config: SiteConfig;
}

export default function AgendaSection({ config }: AgendaSectionProps) {
  const { agenda } = config;
  if (!agenda.enabled) return null;

  return (
    <section
      id="agenda"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-sheik-accent block">
              Tour & Próximas Datas
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text">
              Agenda de Shows
            </h2>
          </div>
          <a
            href="#contrate"
            className="text-xs font-bold uppercase tracking-widest text-sheik-accent hover:underline"
          >
            Leve DJ CR Sheik para sua cidade →
          </a>
        </div>

        {agenda.shows.length > 0 ? (
          <div className="space-y-3">
            {agenda.shows.map((show) => (
              <div
                key={show.id}
                className="p-5 rounded-2xl bg-sheik-card border border-sheik-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-5">
                  <span className="px-3.5 py-2 rounded-xl bg-sheik-black border border-sheik-border text-sm font-mono font-bold text-sheik-accent shrink-0">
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
                    className="px-5 py-2.5 rounded-full bg-sheik-accent text-sheik-black text-xs font-extrabold uppercase tracking-wider text-center"
                  >
                    Ingressos
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 sm:p-10 rounded-3xl bg-sheik-card border border-sheik-border text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Agenda Aberta
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-sheik-text">
              {agenda.emptyTitle}
            </h3>
            <p className="text-sm text-sheik-muted leading-relaxed">
              {agenda.emptyDescription}
            </p>
            <div className="pt-2">
              <a
                href="#contrate"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-sheik-accent text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:bg-sheik-accentHover transition-colors"
              >
                Consultar Datas com o Booking
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

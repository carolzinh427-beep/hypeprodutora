import Image from "next/image";
import { SiteConfig } from "@/types/site";
import { DriveIcon, WhatsAppIcon } from "../SocialIcons";

interface BioSectionProps {
  config: SiteConfig;
}

export default function BioSection({ config }: BioSectionProps) {
  const { bio, presskit, booking } = config;
  const primaryContact = booking.contacts[0];

  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 bg-sheik-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Foto Editorial de Palco (stage-mic.jpg) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-sheik-border bg-sheik-card shadow-2xl">
              <Image
                src={bio.imageUrl}
                alt={bio.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sheik-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-sheik-black/75 backdrop-blur-md border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sheik-cyan block">
                  {config.brand.origin}
                </span>
                <span className="text-sm font-bold text-sheik-text mt-0.5 block">
                  {config.brand.artistName} • {config.brand.handle}
                </span>
              </div>
            </div>
          </div>

          {/* Texto Biográfico + Destaques */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-sheik-accent block">
                Sobre o artista
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text leading-[1.05]">
                {bio.title}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-sheik-text/95 font-medium leading-relaxed">
              {bio.lead}
            </p>

            <div className="space-y-4">
              {bio.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-sheik-muted leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Grade de Destaques Técnicos (Sem números inventados) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {bio.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-2xl bg-sheik-card border border-sheik-border"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-sheik-subtle block">
                    {item.label}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-sheik-text mt-1 block">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Ações Diretas */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              {primaryContact && (
                <a
                  href={`${primaryContact.whatsappUrl}?text=${encodeURIComponent(
                    primaryContact.defaultMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sheik-accent text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:bg-sheik-accentHover transition-colors shadow-glow"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Consultar Disponibilidade</span>
                </a>
              )}
              <a
                href={presskit.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sheik-card border border-sheik-border text-sheik-text text-xs font-bold uppercase tracking-widest hover:border-sheik-accent hover:text-sheik-accent transition-colors"
              >
                <DriveIcon className="w-4 h-4" />
                <span>Abrir Press Kit</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { SiteConfig } from "@/types/site";
import { DriveIcon, WhatsAppIcon } from "../SocialIcons";
import Reveal from "../Reveal";
import ScrollFloat from "../ScrollFloat";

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
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sheik-purple/15 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Foto Editorial de Palco com moldura roxa */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border-2 border-sheik-purple/50 bg-sheik-card shadow-glow-purple group">
              <Image
                src={bio.imageUrl}
                alt={bio.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Texto Biográfico */}
          <Reveal direction="right" delayMs={100} className="lg:col-span-7 space-y-6">
            <ScrollFloat
              effect="float"
              splitBy="chars"
              direction="up"
              order="start"
              fromColor="#38E8C6"
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=35%"
              stagger={0.03}
              distance={120}
              stretch={2.2}
              smoothing={0}
              containerClassName="!my-0 text-left"
              textClassName="!text-3xl sm:!text-4xl lg:!text-5xl !leading-[1.08] !text-left font-black uppercase tracking-tight text-sheik-text"
            >
              {bio.title}
            </ScrollFloat>

            <p className="text-base sm:text-lg text-sheik-text/95 font-medium leading-relaxed">
              {bio.lead}
            </p>

            {bio.paragraphs.length > 0 && (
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
            )}

            {/* Ações Diretas */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              {primaryContact && (
                <a
                  href={`${primaryContact.whatsappUrl}?text=${encodeURIComponent(
                    primaryContact.defaultMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sheik-gradient text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-glow"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Consultar Disponibilidade</span>
                </a>
              )}
              <a
                href={presskit.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sheik-card border border-sheik-purple/50 text-sheik-text text-xs font-bold uppercase tracking-widest hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-300"
              >
                <DriveIcon className="w-4 h-4" />
                <span>Abrir Press Kit</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

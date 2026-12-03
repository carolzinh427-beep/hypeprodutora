import Image from "next/image";
import { SiteConfig } from "@/types/site";
import { DriveIcon } from "../SocialIcons";
import Reveal from "../Reveal";

interface PressKitSectionProps {
  config: SiteConfig;
}

export default function PressKitSection({ config }: PressKitSectionProps) {
  const { presskit } = config;

  return (
    <section
      id="presskit"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <div className="relative rounded-3xl bg-sheik-surface border border-sheik-purple/50 overflow-hidden shadow-glow-purple sheik-orbit-rings">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6">
                <div className="h-1.5 w-20 rounded-full bg-sheik-mint" />

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
                  {presskit.title}
                </h2>

                <p className="text-sm sm:text-base text-sheik-muted leading-relaxed">
                  {presskit.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {presskit.includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs sm:text-sm text-sheik-text/90"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-sheik-cyan mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={presskit.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-sheik-gradient text-sheik-black text-xs sm:text-sm font-extrabold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-glow"
                  >
                    <DriveIcon className="w-4 h-4" />
                    <span>Acessar Pasta no Google Drive</span>
                  </a>
                  <a
                    href="#contrate"
                    className="inline-flex items-center justify-center px-6 py-4 rounded-full border border-sheik-purple/50 text-sheik-text text-xs font-bold uppercase tracking-widest hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-300"
                  >
                    Falar com a Produção
                  </a>
                </div>
              </div>

              {/* Foto oficial de estúdio exclusiva desta seção (studio-portrait.jpg) */}
              <div className="lg:col-span-5 p-6 sm:p-10 lg:p-8 flex items-center justify-center">
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden border-2 border-sheik-purple/55 bg-sheik-black shadow-glow-purple group">
                  <Image
                    src={presskit.coverImageUrl}
                    alt="Retrato oficial de estúdio DJ CR Sheik para Press Kit"
                    fill
                    sizes="(max-width: 1024px) 90vw, 384px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

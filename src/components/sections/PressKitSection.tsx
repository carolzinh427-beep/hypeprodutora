import Image from "next/image";
import { SiteConfig } from "@/types/site";
import { DriveIcon } from "../SocialIcons";

interface PressKitSectionProps {
  config: SiteConfig;
}

export default function PressKitSection({ config }: PressKitSectionProps) {
  const { presskit } = config;

  return (
    <section
      id="presskit"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-sheik-card via-sheik-surface to-sheik-card border border-sheik-border overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Conteúdo Press Kit */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sheik-accent/15 border border-sheik-accent/35 text-[11px] font-mono font-bold uppercase tracking-widest text-sheik-accent">
                  Para Contratantes & Imprensa
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text">
                  {presskit.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-sheik-muted leading-relaxed">
                {presskit.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {presskit.includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-xs sm:text-sm text-sheik-text/90"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sheik-accent mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={presskit.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-sheik-accent text-sheik-black text-xs sm:text-sm font-extrabold uppercase tracking-widest hover:bg-sheik-accentHover transition-colors shadow-glow"
                >
                  <DriveIcon className="w-4 h-4" />
                  <span>Acessar Pasta no Google Drive</span>
                </a>
                <a
                  href="#contrate"
                  className="inline-flex items-center justify-center px-6 py-4 rounded-full border border-sheik-border text-sheik-text text-xs font-bold uppercase tracking-widest hover:border-white/30 transition-colors"
                >
                  Falar com a Produção
                </a>
              </div>
            </div>

            {/* Imagem Editorial do Press Kit (studio-portrait.jpg + editorial-green.jpg) */}
            <div className="lg:col-span-5 p-6 sm:p-10 lg:p-8 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-sheik-black shadow-xl">
                  <Image
                    src="/images/crsheik/studio-portrait.jpg"
                    alt="Retrato oficial de estúdio DJ CR Sheik para Press Kit"
                    fill
                    sizes="(max-width: 1024px) 44vw, 220px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-sheik-black shadow-xl translate-y-4">
                  <Image
                    src="/images/crsheik/editorial-green.jpg"
                    alt="Foto editorial oficial DJ CR Sheik para divulgação"
                    fill
                    sizes="(max-width: 1024px) 44vw, 220px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

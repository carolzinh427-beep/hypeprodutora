import Image from "next/image";
import { SiteConfig } from "@/types/site";
import {
  InstagramIcon,
  SoundCloudIcon,
  SpotifyIcon,
  TikTokIcon,
  YouTubeIcon,
} from "./SocialIcons";

interface HeroProps {
  config: SiteConfig;
}

export default function Hero({ config }: HeroProps) {
  const { hero, brand, socials } = config;

  const quickSocials = [
    { name: "Instagram", href: socials.instagramUrl, Icon: InstagramIcon },
    { name: "Spotify", href: socials.spotifyUrl, Icon: SpotifyIcon },
    { name: "TikTok", href: socials.tiktokUrl, Icon: TikTokIcon },
    { name: "YouTube", href: socials.youtubeUrl, Icon: YouTubeIcon },
    { name: "SoundCloud", href: socials.soundcloudUrl, Icon: SoundCloudIcon },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full flex items-end lg:items-center overflow-hidden bg-sheik-black pt-24 pb-12 lg:py-24"
    >
      {/* MOBILE: Foto oficial 100% como fundo do Hero, nítida e sem escurecimento excessivo */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={hero.imageUrl}
          alt={hero.imageAlt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[50%_15%]"
        />
        {/* Gradiente suave apenas no topo (menu) e na base (legibilidade do texto) */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sheik-black/70 via-sheik-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-sheik-black via-sheik-black/75 to-transparent" />
      </div>

      {/* DESKTOP: Backdrop atmosférico + retrato em destaque */}
      <div className="hidden lg:block absolute inset-0">
        <Image
          src={hero.imageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25 blur-xl scale-110"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sheik-black via-sheik-black/90 to-sheik-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-sheik-black via-transparent to-sheik-black/60" />
        <div className="absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-sheik-cyan/15 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-sheik-accent/15 blur-[130px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Coluna de Conteúdo (sem tags ou selos acima do título) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 pt-56 sm:pt-72 lg:pt-0">
            <h1 className="animate-fade-up text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tight leading-[0.95] text-sheik-text drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              {hero.headline}
            </h1>

            <p className="animate-fade-up-delay-1 text-sm sm:text-base lg:text-lg text-sheik-text/90 max-w-xl leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              {hero.subheadline}
            </p>

            {/* CTAs Principais */}
            <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contrate"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-widest bg-sheik-accent text-sheik-black hover:bg-sheik-accentHover transition-all rounded-full shadow-glow text-center"
              >
                {hero.primaryCtaLabel}
              </a>
              <a
                href="#ouca"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-widest bg-sheik-black/55 backdrop-blur-md border border-white/25 text-sheik-text hover:bg-white/20 transition-all rounded-full text-center"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            {/* Atalhos Rápidos das Redes */}
            <div className="animate-fade-up-delay-3 pt-2 flex items-center gap-2.5 flex-wrap">
              {quickSocials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-11 h-11 rounded-full bg-sheik-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-sheik-text hover:bg-sheik-accent hover:text-sheik-black hover:border-sheik-accent transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Coluna Desktop: Retrato Principal em Moldura Limpa */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[430px] aspect-[9/14] rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/80 bg-sheik-card group">
              <Image
                src={hero.imageUrl}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 430px, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sheik-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-sheik-text">
                  {brand.artistName}
                </span>
                <a
                  href="#redes"
                  className="text-xs font-semibold text-sheik-text/85 hover:text-sheik-accent transition-colors"
                >
                  {brand.handle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

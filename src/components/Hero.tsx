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
      className="relative min-h-[100svh] w-full flex items-end lg:items-center overflow-hidden bg-sheik-black pt-20 pb-10 lg:py-24"
    >
      {/* MOBILE: Foto vertical full-bleed de altíssimo impacto */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={hero.imageUrl}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sheik-black via-sheik-black/65 to-sheik-black/25" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sheik-black/80 to-transparent" />
      </div>

      {/* DESKTOP: Backdrop atmosférico + iluminação de palco */}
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
        {/* Glows sutis nas cores das luzes da foto */}
        <div className="absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-sheik-cyan/15 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-sheik-accent/15 blur-[130px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Coluna de Conteúdo */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 pt-52 sm:pt-64 lg:pt-0">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <span className="w-2 h-2 rounded-full bg-sheik-accent animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-sheik-text">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tight leading-[0.95] text-sheik-text">
              {hero.headline}
            </h1>

            <p className="animate-fade-up-delay-2 text-sm sm:text-base lg:text-lg text-sheik-text/85 max-w-xl leading-relaxed font-medium">
              {hero.subheadline}
            </p>

            {/* Gêneros / Assinatura */}
            <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-mono uppercase tracking-wider text-sheik-cyan font-semibold">
                {brand.origin}
              </span>
              <span className="text-sheik-subtle">•</span>
              <span className="text-xs font-mono text-sheik-muted">
                {brand.handle}
              </span>
            </div>

            {/* CTAs Principais (Thumb-friendly no mobile) */}
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#contrate"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-widest bg-sheik-accent text-sheik-black hover:bg-sheik-accentHover transition-all rounded-full shadow-glow text-center"
              >
                {hero.primaryCtaLabel}
              </a>
              <a
                href="#ouca"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md border border-white/20 text-sheik-text hover:bg-white/20 transition-all rounded-full text-center"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            {/* Atalhos Rápidos das Redes */}
            <div className="animate-fade-up-delay-3 pt-3 flex items-center gap-2.5 flex-wrap">
              {quickSocials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-sheik-text hover:bg-sheik-accent hover:text-sheik-black hover:border-sheik-accent transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Coluna Desktop: Retrato Principal em Moldura Cinematográfica */}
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
              <div className="absolute inset-0 bg-gradient-to-t from-sheik-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-sheik-accent block font-bold">
                    On Stage • Ao Vivo
                  </span>
                  <span className="text-sm font-bold text-sheik-text">
                    {brand.artistName}
                  </span>
                </div>
                <a
                  href="#redes"
                  className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-sheik-text hover:bg-sheik-accent hover:text-sheik-black transition-colors"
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

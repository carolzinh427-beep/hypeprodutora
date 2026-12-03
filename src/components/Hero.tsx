import Image from "next/image";
import { SiteConfig } from "@/types/site";
import EchoText from "./EchoText";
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
      {/* MOBILE: Foto oficial 100% como fundo do Hero */}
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
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sheik-black/75 via-sheik-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-sheik-black via-sheik-black/80 to-transparent" />
      </div>

      {/* DESKTOP: Fundo midnight navy + anéis concêntricos roxos + brilho turquesa */}
      <div className="hidden lg:block absolute inset-0 sheik-orbit-rings">
        <Image
          src={hero.imageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-15 blur-xl scale-110"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sheik-black via-sheik-black/90 to-sheik-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-sheik-black via-transparent to-sheik-black/60" />
        <div className="animate-glow-breathe absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-sheik-purple/20 blur-[130px] pointer-events-none" />
        <div className="animate-glow-breathe absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-sheik-cyan/15 blur-[130px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Conteúdo principal centralizado com DJ CR SHEIK */}
          <div className="lg:col-span-7 flex flex-col items-center text-center space-y-4 sm:space-y-5 pt-56 sm:pt-64 lg:pt-0">
            <div className="flex flex-col items-center gap-2 max-w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/keffiyeh.png"
                alt=""
                aria-hidden="true"
                className="w-12 sm:w-16 h-auto object-contain opacity-95 drop-shadow-[0_6px_18px_rgba(139,92,246,0.45)]"
              />
              <h1 className="max-w-full leading-none">
                <EchoText
                  text={hero.headline}
                  echoes={7}
                  lag={0.22}
                  offset={24}
                  direction="right"
                  fade={0.72}
                  blur={1}
                  echoColors={["#38E8C6", "#8B5CF6"]}
                  echoStyle="solid"
                  echoScale={1}
                  mode="both"
                  trail="auto"
                  clickBurst
                  cursorRadius={300}
                  duration={900}
                  ease="ease-out"
                  fontSize="clamp(2.9rem, 11.5vw, 6.2rem)"
                  fontWeight={900}
                  color="#F4F7FF"
                  className="font-display uppercase echo-text--metallic"
                />
              </h1>
            </div>

            <p className="animate-fade-up-delay-1 text-sm sm:text-base lg:text-lg text-sheik-text/90 max-w-lg mx-auto leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(8,11,20,0.9)]">
              {hero.subheadline}
            </p>

            {/* Botões compactos centralizados */}
            <div className="animate-fade-up-delay-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#contrate"
                className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-sheik-gradient text-sheik-black hover:scale-[1.03] transition-all duration-300 rounded-full shadow-glow"
              >
                {hero.primaryCtaLabel}
              </a>
              <a
                href="#ouca"
                className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-widest bg-sheik-black/65 backdrop-blur-md border border-sheik-purple/55 text-sheik-text hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-300 rounded-full"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            {/* Ícones das redes sociais centralizados */}
            <div className="animate-fade-up-delay-3 pt-1 flex items-center justify-center gap-2.5 flex-wrap">
              {quickSocials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-10 h-10 rounded-full bg-sheik-black/65 backdrop-blur-md border border-sheik-purple/45 flex items-center justify-center text-sheik-text hover:bg-sheik-cyan hover:text-sheik-black hover:border-sheik-cyan hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Retrato Desktop com moldura roxa + detalhe turquesa */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[430px] aspect-[9/14] rounded-3xl overflow-hidden border-2 border-sheik-purple/50 shadow-glow-purple bg-sheik-card group transition-transform duration-500 hover:-translate-y-1">
              <Image
                src={hero.imageUrl}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 430px, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sheik-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-sheik-text">
                  {brand.artistName}
                </span>
                <a
                  href="#redes"
                  className="text-xs font-semibold text-sheik-cyan hover:text-sheik-mint transition-colors"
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

"use client";

import Script from "next/script";
import { SiteConfig } from "@/types/site";
import {
  InstagramIcon,
  SoundCloudIcon,
  SpotifyIcon,
  TikTokIcon,
  YouTubeIcon,
} from "../SocialIcons";
import Reveal from "../Reveal";

interface LiveSocialsSectionProps {
  config: SiteConfig;
}

export default function LiveSocialsSection({ config }: LiveSocialsSectionProps) {
  const { socials } = config;
  const instagramEmbedUrl = `https://www.instagram.com/${socials.instagramHandle}/embed/`;

  const allSocialCards = [
    {
      name: "Instagram",
      handle: `@${socials.instagramHandle}`,
      href: socials.instagramUrl,
      Icon: InstagramIcon,
    },
    {
      name: "TikTok",
      handle: `@${socials.tiktokHandle}`,
      href: socials.tiktokUrl,
      Icon: TikTokIcon,
    },
    {
      name: "Spotify",
      handle: "Hype Entretenimento",
      href: socials.spotifyUrl,
      Icon: SpotifyIcon,
    },
    {
      name: "YouTube",
      handle: config.media.youtubeHandle,
      href: socials.youtubeUrl,
      Icon: YouTubeIcon,
    },
    {
      name: "SoundCloud",
      handle: "crsheikdj",
      href: socials.soundcloudUrl,
      Icon: SoundCloudIcon,
    },
  ];

  return (
    <section
      id="redes"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      <div className="animate-glow-breathe absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-sheik-purple/15 blur-[120px] pointer-events-none" />
      <div className="animate-glow-breathe absolute bottom-1/4 -right-24 w-80 h-80 rounded-full bg-sheik-cyan/12 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabeçalho */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              Redes Sociais ao Vivo
            </h2>
            <p className="text-sm text-sheik-muted max-w-md">
              Acompanhe os bastidores, shows e lançamentos da Hype Entretenimento direto pelo Instagram e TikTok oficiais.
            </p>
          </div>
        </Reveal>

        {/* Telas Ao Vivo lado a lado no desktop, empilhadas no mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* BLOCO 1: INSTAGRAM OFICIAL (Embed nativo do Instagram — sem selo de terceiros e com contraste 100% legível) */}
          <Reveal delayMs={80}>
            <div className="rounded-[28px] bg-sheik-card border border-sheik-purple/45 overflow-hidden shadow-glow-purple transition-all duration-300 hover:border-sheik-cyan/50">
              <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-purple/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-sheik-gradient text-sheik-black flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-sheik-text block truncate">
                      @{socials.instagramHandle}
                    </span>
                    <span className="text-xs text-sheik-subtle block">
                      Instagram Oficial
                    </span>
                  </div>
                </div>

                <a
                  href={socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-sheik-gradient text-sheik-black text-[11px] font-extrabold uppercase tracking-wider shrink-0 hover:scale-[1.03] transition-transform"
                >
                  Seguir
                </a>
              </div>

              <div className="p-3 sm:p-4 bg-sheik-black/45">
                <div className="rounded-2xl overflow-hidden bg-white border border-sheik-purple/30">
                  <iframe
                    src={instagramEmbedUrl}
                    title={`Instagram oficial @${socials.instagramHandle}`}
                    className="w-full h-[500px] sm:h-[540px] border-0 block bg-white"
                    loading="lazy"
                    scrolling="no"
                  />
                </div>
              </div>

              <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-purple/30 flex items-center justify-between gap-3 text-xs">
                <span className="text-sheik-subtle">
                  Perfil oficial @{socials.instagramHandle}
                </span>
                <a
                  href={socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sheik-cyan hover:text-sheik-mint transition-colors shrink-0"
                >
                  Abrir no App →
                </a>
              </div>
            </div>
          </Reveal>

          {/* BLOCO 2: TIKTOK AO VIVO (Creator Embed Oficial) */}
          <Reveal delayMs={140}>
            <div className="rounded-[28px] bg-sheik-card border border-sheik-purple/45 overflow-hidden shadow-glow-purple transition-all duration-300 hover:border-sheik-cyan/50">
              <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-purple/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-sheik-gradient text-sheik-black flex items-center justify-center shrink-0">
                    <TikTokIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-sheik-text block truncate">
                      @{socials.tiktokHandle}
                    </span>
                    <span className="text-xs text-sheik-subtle block">
                      TikTok Oficial
                    </span>
                  </div>
                </div>

                <a
                  href={socials.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-sheik-gradient text-sheik-black text-[11px] font-extrabold uppercase tracking-wider shrink-0 hover:scale-[1.03] transition-transform"
                >
                  Seguir
                </a>
              </div>

              <div className="p-3 sm:p-4 bg-sheik-black/45">
                <div className="rounded-2xl overflow-hidden bg-white min-h-[500px] sm:min-h-[540px] flex items-center justify-center p-2 border border-sheik-purple/30">
                  <blockquote
                    className="tiktok-embed"
                    cite={`https://www.tiktok.com/@${socials.tiktokHandle}`}
                    data-unique-id={socials.tiktokHandle}
                    data-embed-type="creator"
                    style={{
                      maxWidth: "100%",
                      minWidth: "288px",
                      width: "100%",
                      margin: 0,
                    }}
                  >
                    <section>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`https://www.tiktok.com/@${socials.tiktokHandle}?refer=creator_embed`}
                        className="text-sm font-bold text-sheik-black hover:underline"
                      >
                        @{socials.tiktokHandle}
                      </a>
                    </section>
                  </blockquote>
                </div>
              </div>

              <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-purple/30 flex items-center justify-between gap-3 text-xs">
                <span className="text-sheik-subtle">
                  Perfil oficial @{socials.tiktokHandle}
                </span>
                <a
                  href={socials.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sheik-cyan hover:text-sheik-mint transition-colors shrink-0"
                >
                  Abrir no App →
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Barra de Acesso Direto às 5 Plataformas */}
        <Reveal delayMs={180}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            {allSocialCards.map(({ name, handle, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-sheik-card border border-sheik-purple/40 hover:border-sheik-cyan hover:-translate-y-1 hover:shadow-glow transition-all duration-300 flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-sheik-purple/20 border border-sheik-purple/40 text-sheik-cyan group-hover:bg-sheik-gradient group-hover:text-sheik-black group-hover:border-transparent flex items-center justify-center shrink-0 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sheik-text block truncate">
                    {name}
                  </span>
                  <span className="text-[11px] font-mono text-sheik-muted block truncate">
                    {handle}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

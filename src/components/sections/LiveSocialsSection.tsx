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

interface LiveSocialsSectionProps {
  config: SiteConfig;
}

export default function LiveSocialsSection({ config }: LiveSocialsSectionProps) {
  const { socials } = config;

  const allSocialCards = [
    {
      name: "Instagram",
      handle: `@${socials.instagramHandle}`,
      href: socials.instagramUrl,
      accent: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
      Icon: InstagramIcon,
    },
    {
      name: "TikTok",
      handle: `@${socials.tiktokHandle}`,
      href: socials.tiktokUrl,
      accent: "from-[#25F4EE] to-[#FE2C55]",
      Icon: TikTokIcon,
    },
    {
      name: "Spotify",
      handle: "DJ CR SHEIK",
      href: socials.spotifyUrl,
      accent: "from-[#1DB954] to-[#169C46]",
      Icon: SpotifyIcon,
    },
    {
      name: "YouTube",
      handle: config.media.youtubeHandle,
      href: socials.youtubeUrl,
      accent: "from-[#FF0000] to-[#B91C1C]",
      Icon: YouTubeIcon,
    },
    {
      name: "SoundCloud",
      handle: "crsheikdj",
      href: socials.soundcloudUrl,
      accent: "from-[#FF5500] to-[#FF8800]",
      Icon: SoundCloudIcon,
    },
  ];

  return (
    <section
      id="redes"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-border relative overflow-hidden"
    >
      {/* Scripts oficiais carregados de forma otimizada sem bloquear o mobile */}
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      {/* Glows sutis de ambiente */}
      <div className="absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-[#DD2A7B]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-80 h-80 rounded-full bg-sheik-cyan/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-sheik-accent block">
              Contas Oficiais em Tempo Real
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text">
              Redes Sociais ao Vivo
            </h2>
          </div>
          <p className="text-sm text-sheik-muted max-w-md">
            Acompanhe o feed oficial do Instagram e a conta ao vivo no TikTok diretamente aqui, com atualizações automáticas.
          </p>
        </div>

        {/* BLOCO 1: INSTAGRAM AO VIVO (Elfsight Feed Oficial) */}
        <div className="rounded-[28px] bg-sheik-card border border-sheik-border overflow-hidden shadow-2xl">
          <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
                <InstagramIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-sheik-text truncate">
                    @{socials.instagramHandle}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono font-bold uppercase text-emerald-400 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Ao Vivo
                  </span>
                </div>
                <span className="text-xs text-sheik-subtle block">
                  Instagram Oficial • Feed em tempo real
                </span>
              </div>
            </div>

            <a
              href={socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white text-[11px] font-bold uppercase tracking-wider shrink-0 hover:opacity-90 transition-opacity"
            >
              Seguir no Instagram
            </a>
          </div>

          <div className="p-3 sm:p-6 bg-sheik-black/40 min-h-[320px] w-full overflow-x-hidden">
            <div
              className={`elfsight-app-${socials.instagramElfsightAppId}`}
              data-elfsight-app-lazy=""
            />
          </div>

          <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-border flex items-center justify-between gap-3 text-xs">
            <span className="text-sheik-subtle">
              Publicações sincronizadas direto do @{socials.instagramHandle}
            </span>
            <a
              href={socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sheik-accent hover:underline shrink-0"
            >
              Abrir no App →
            </a>
          </div>
        </div>

        {/* BLOCO 2: TIKTOK AO VIVO (Creator Embed Oficial) */}
        <div className="rounded-[28px] bg-sheik-card border border-sheik-border overflow-hidden shadow-2xl">
          <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-full bg-sheik-black border border-white/20 text-white flex items-center justify-center shrink-0">
                <TikTokIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-sheik-text truncate">
                    @{socials.tiktokHandle}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono font-bold uppercase text-emerald-400 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Ao Vivo
                  </span>
                </div>
                <span className="text-xs text-sheik-subtle block">
                  TikTok Oficial • Perfil conectado
                </span>
              </div>
            </div>

            <a
              href={socials.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#FE2C55] text-white text-[11px] font-bold uppercase tracking-wider shrink-0 hover:bg-[#e5264c] transition-colors"
            >
              Seguir no TikTok
            </a>
          </div>

          <div className="p-3 sm:p-6 bg-[#121212] flex justify-center overflow-x-hidden">
            <blockquote
              className="tiktok-embed"
              cite={`https://www.tiktok.com/@${socials.tiktokHandle}`}
              data-unique-id={socials.tiktokHandle}
              data-embed-type="creator"
              style={{ maxWidth: "780px", minWidth: "288px", width: "100%", margin: 0 }}
            >
              <section>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.tiktok.com/@${socials.tiktokHandle}?refer=creator_embed`}
                  className="text-sm font-bold text-sheik-text hover:text-sheik-accent"
                >
                  @{socials.tiktokHandle}
                </a>
              </section>
            </blockquote>
          </div>

          <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-border flex items-center justify-between gap-3 text-xs">
            <span className="text-sheik-subtle">
              Vídeos e perfil direto do TikTok oficial
            </span>
            <a
              href={socials.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sheik-accent hover:underline shrink-0"
            >
              Abrir no App →
            </a>
          </div>
        </div>

        {/* Barra de Acesso Direto a Todas as 5 Plataformas */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
          {allSocialCards.map(({ name, handle, href, accent, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl bg-sheik-card border border-sheik-border hover:border-white/30 transition-all flex items-center gap-3"
            >
              <span
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
              >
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
      </div>
    </section>
  );
}

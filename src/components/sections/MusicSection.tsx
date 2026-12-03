"use client";

import { useState } from "react";
import { SiteConfig } from "@/types/site";
import { SoundCloudIcon, SpotifyIcon, YouTubeIcon } from "../SocialIcons";
import Reveal from "../Reveal";

interface MusicSectionProps {
  config: SiteConfig;
}

export default function MusicSection({ config }: MusicSectionProps) {
  const { media } = config;
  const [spotifyTab, setSpotifyTab] = useState<"artist" | "playlist">("artist");

  const spotifyArtistEmbed = media.spotifyArtistEmbedUrl;
  const spotifyPlaylistEmbed = media.spotifyPlaylistEmbedUrl;

  // Playlist automática de envios do canal a partir do Channel ID (UC... -> UU...)
  const youtubeUploadsPlaylistId = media.youtubeChannelId.startsWith("UC")
    ? `UU${media.youtubeChannelId.slice(2)}`
    : media.youtubeChannelId;
  const youtubeFeaturedEmbed = `https://www.youtube.com/embed/${encodeURIComponent(
    media.youtubeFeaturedVideoId
  )}?rel=0`;
  const youtubeChannelEmbed = `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(
    youtubeUploadsPlaylistId
  )}&rel=0`;

  // SoundCloud player incorporado com lista de sets direto no site (cor turquesa oficial)
  const soundcloudEmbed = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    media.soundcloudApiUserUrl
  )}&color=%2338e8c6&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=false&show_artwork=true`;

  return (
    <section
      id="ouca"
      className="py-16 sm:py-24 bg-sheik-surface relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[420px] h-[420px] sheik-orbit-rings opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabeçalho da Seção */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              Música, Sets & Vídeos
            </h2>
            <div className="text-sm text-sheik-muted max-w-md space-y-1 leading-relaxed">
              <p>
                Dê o play e venha acompanhar os lançamentos no Spotify e salvar a playlist oficial.
              </p>
              <p>Vídeos e LiveSets de Show no YouTube.</p>
              <p>Remixes e Sets no SoundCloud sem sair do site.</p>
            </div>
          </div>
        </Reveal>

        {/* BLOCO 1: SPOTIFY (Perfil do Artista + Playlist Oficial) */}
        <Reveal delayMs={80} className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-sheik-mint/15 border border-sheik-mint/35 text-sheik-mint flex items-center justify-center">
                <SpotifyIcon className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-sheik-text">
                  Spotify Oficial
                </h3>
                <p className="text-xs text-sheik-muted">
                  Perfil do artista e {media.spotifyPlaylistTitle}
                </p>
              </div>
            </div>

            {/* Abas para Mobile */}
            <div className="grid grid-cols-2 gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setSpotifyTab("artist")}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  spotifyTab === "artist"
                    ? "bg-sheik-gradient text-sheik-black shadow-glow"
                    : "bg-sheik-card border border-sheik-purple/40 text-sheik-muted"
                }`}
              >
                Perfil Artista
              </button>
              <button
                type="button"
                onClick={() => setSpotifyTab("playlist")}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  spotifyTab === "playlist"
                    ? "bg-sheik-gradient text-sheik-black shadow-glow"
                    : "bg-sheik-card border border-sheik-purple/40 text-sheik-muted"
                }`}
              >
                Playlist Oficial
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Player Artista */}
            <div
              key={`artist-${spotifyTab}`}
              className={`rounded-2xl bg-sheik-card border border-sheik-purple/45 p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 hover:border-sheik-cyan/60 animate-tab-in ${
                spotifyTab === "artist" ? "block" : "hidden lg:flex"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-sheik-muted font-semibold">
                  Artista • Lançamentos
                </span>
                <a
                  href={media.spotifyArtistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-sheik-mint hover:text-sheik-cyan transition-colors"
                >
                  Abrir no Spotify →
                </a>
              </div>
              <iframe
                data-testid="embed-iframe"
                title="Spotify DJ CR SHEIK"
                style={{ borderRadius: "12px" }}
                src={spotifyArtistEmbed}
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="w-full"
              />
            </div>

            {/* Player Playlist Oficial */}
            <div
              key={`playlist-${spotifyTab}`}
              className={`rounded-2xl bg-sheik-card border border-sheik-purple/45 p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 hover:border-sheik-cyan/60 animate-tab-in ${
                spotifyTab === "playlist" ? "block" : "hidden lg:flex"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-sheik-muted font-semibold">
                  {media.spotifyPlaylistTitle}
                </span>
                <a
                  href={media.spotifyPlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-sheik-mint hover:text-sheik-cyan transition-colors"
                >
                  Salvar Playlist →
                </a>
              </div>
              <iframe
                data-testid="embed-iframe"
                title={media.spotifyPlaylistTitle}
                style={{ borderRadius: "12px" }}
                src={spotifyPlaylistEmbed}
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="w-full"
              />
            </div>
          </div>
        </Reveal>

        {/* BLOCO 2: YOUTUBE OFICIAL (Player do Canal) & SETS SOUNDCLOUD — Cards separados no padrão Instagram/TikTok */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* CARD YOUTUBE OFICIAL (Player embutido pelo ID do canal UCUjYDu-FFKkUjrsgLs71ZnA) */}
          <Reveal delayMs={120}>
            <div className="rounded-[28px] bg-sheik-card border border-sheik-purple/45 overflow-hidden shadow-glow-purple transition-all duration-300 hover:border-sheik-cyan/50">
              <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-purple/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-sheik-gradient text-sheik-black flex items-center justify-center shrink-0">
                    <YouTubeIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-sheik-text block truncate">
                      {media.youtubeHandle}
                    </span>
                    <span className="text-xs text-sheik-subtle block">
                      YouTube Oficial • Vídeos & Livesets
                    </span>
                  </div>
                </div>

                <a
                  href={media.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-sheik-gradient text-sheik-black text-[11px] font-extrabold uppercase tracking-wider shrink-0 hover:scale-[1.03] transition-transform"
                >
                  Inscrever-se
                </a>
              </div>

              <div className="p-3 sm:p-4 bg-sheik-black/45 space-y-3">
                {/* Capa / Destaque #1 */}
                <div className="rounded-2xl overflow-hidden bg-sheik-black border border-sheik-purple/30 aspect-video w-full">
                  <iframe
                    src={youtubeFeaturedEmbed}
                    title={`YouTube destaque ${media.youtubeHandle}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full border-0 block"
                  />
                </div>

                {/* Capa / Canal Oficial #2 (Playlist automática do canal) */}
                <div className="rounded-2xl overflow-hidden bg-sheik-black border border-sheik-purple/30 aspect-video w-full">
                  <iframe
                    src={youtubeChannelEmbed}
                    title={`YouTube oficial ${media.youtubeHandle}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full border-0 block"
                  />
                </div>
              </div>

              <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-purple/30 flex items-center justify-between gap-3 text-xs">
                <span className="text-sheik-subtle">
                  Canal oficial {media.youtubeHandle}
                </span>
                <a
                  href={media.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sheik-cyan hover:text-sheik-mint transition-colors shrink-0"
                >
                  Abrir no YouTube →
                </a>
              </div>
            </div>
          </Reveal>

          {/* CARD SETS • SOUNDCLOUD OFICIAL (Separado, incorporado direto no site) */}
          <Reveal delayMs={180}>
            <div className="rounded-[28px] bg-sheik-card border border-sheik-purple/45 overflow-hidden shadow-glow-purple transition-all duration-300 hover:border-sheik-cyan/50">
              <div className="px-4 sm:px-6 py-4 bg-sheik-surface border-b border-sheik-purple/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-sheik-gradient text-sheik-black flex items-center justify-center shrink-0">
                    <SoundCloudIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-sm sm:text-base font-bold text-sheik-text block truncate">
                      Sets Exclusivos
                    </span>
                    <span className="text-xs text-sheik-subtle block">
                      SoundCloud Oficial • @crsheikdj
                    </span>
                  </div>
                </div>

                <a
                  href={media.soundcloudUrl}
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
                    title="Sets SoundCloud Oficial"
                    src={soundcloudEmbed}
                    width="100%"
                    height="420"
                    scrolling="no"
                    frameBorder="no"
                    allow="autoplay; encrypted-media"
                    loading="lazy"
                    className="w-full h-[380px] sm:h-[420px] border-0 block bg-white"
                  />
                </div>
              </div>

              <div className="px-4 sm:px-6 py-3 bg-sheik-surface border-t border-sheik-purple/30 flex items-center justify-between gap-3 text-xs">
                <span className="text-sheik-subtle">
                  Sets, megas e produções exclusivas
                </span>
                <a
                  href={media.soundcloudUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sheik-cyan hover:text-sheik-mint transition-colors shrink-0"
                >
                  Abrir no SoundCloud →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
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
  const [mediaTab, setMediaTab] = useState<"youtube" | "sets">("youtube");
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  const activeVideo =
    media.youtubeVideos[activeVideoIndex] || media.youtubeVideos[0];

  const spotifyArtistEmbed = media.spotifyArtistEmbedUrl;
  const spotifyPlaylistEmbed = media.spotifyPlaylistEmbedUrl;
  // SoundCloud player estilizado na cor turquesa da paleta oficial
  const soundcloudEmbed = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    media.soundcloudApiUserUrl
  )}&color=%2338e8c6&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=false`;

  return (
    <section
      id="ouca"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[420px] h-[420px] sheik-orbit-rings opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabeçalho da Seção */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              Música, Sets & Vídeos
            </h2>
            <p className="text-sm text-sheik-muted max-w-md">
              Dê o play direto nos players oficiais do Spotify, Playlist do DJ CR Sheik, YouTube e Sets no SoundCloud sem sair da página.
            </p>
          </div>
        </Reveal>

        {/* BLOCO 1: SPOTIFY (Perfil do Artista + Playlist do DJ CR Sheik) */}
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
                className={`px-2.5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  spotifyTab === "playlist"
                    ? "bg-sheik-gradient text-sheik-black shadow-glow"
                    : "bg-sheik-card border border-sheik-purple/40 text-sheik-muted"
                }`}
              >
                Playlist DJ CR Sheik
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

            {/* Player Playlist do DJ CR Sheik */}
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

        {/* BLOCO 2 UNIFICADO: YOUTUBE (@djcrsheik) + SETS (SOUNDCLOUD) */}
        <Reveal delayMs={140}>
          <div className="rounded-3xl bg-sheik-card border border-sheik-purple/45 p-4 sm:p-6 lg:p-8 space-y-6 shadow-glow-purple">
            <div className="h-1 w-20 rounded-full bg-sheik-mint" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-sheik-purple/20 border border-sheik-purple/45 text-sheik-cyan flex items-center justify-center shrink-0">
                  {mediaTab === "youtube" ? (
                    <YouTubeIcon className="w-5 h-5" />
                  ) : (
                    <SoundCloudIcon className="w-5 h-5" />
                  )}
                </span>
                <div>
                  <h3 className="text-base sm:text-xl font-extrabold uppercase tracking-tight text-sheik-text">
                    {mediaTab === "youtube"
                      ? `YouTube Oficial (${media.youtubeHandle})`
                      : "Sets • SoundCloud Oficial"}
                  </h3>
                  <p className="text-xs text-sheik-muted">
                    {mediaTab === "youtube"
                      ? "Lançamentos e faixas direto do canal oficial"
                      : "Sets, megas e produções exclusivas de DJ CR Sheik"}
                  </p>
                </div>
              </div>

              {mediaTab === "youtube" ? (
                <a
                  href={media.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-sheik-purple/20 border border-sheik-purple/50 text-sheik-text text-xs font-bold uppercase tracking-wider hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-200 self-start sm:self-auto"
                >
                  Inscrever-se no Canal
                </a>
              ) : (
                <a
                  href={media.soundcloudUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-sheik-purple/20 border border-sheik-purple/50 text-sheik-text text-xs font-bold uppercase tracking-wider hover:border-sheik-cyan hover:text-sheik-cyan transition-all duration-200 self-start sm:self-auto"
                >
                  Abrir no SoundCloud
                </a>
              )}
            </div>

            {/* Seletor unificado: YouTube | Sets (na paleta oficial) */}
            <div className="grid grid-cols-2 gap-2 sm:max-w-md">
              <button
                type="button"
                onClick={() => setMediaTab("youtube")}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  mediaTab === "youtube"
                    ? "bg-sheik-gradient text-sheik-black shadow-glow"
                    : "bg-sheik-black/70 border border-sheik-purple/40 text-sheik-muted hover:text-sheik-text hover:border-sheik-cyan/50"
                }`}
              >
                <YouTubeIcon className="w-4 h-4 shrink-0" />
                <span>YouTube</span>
              </button>
              <button
                type="button"
                onClick={() => setMediaTab("sets")}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  mediaTab === "sets"
                    ? "bg-sheik-gradient text-sheik-black shadow-glow"
                    : "bg-sheik-black/70 border border-sheik-purple/40 text-sheik-muted hover:text-sheik-text hover:border-sheik-cyan/50"
                }`}
              >
                <SoundCloudIcon className="w-4 h-4 shrink-0" />
                <span>Sets</span>
              </button>
            </div>

            {/* Conteúdo: YouTube */}
            {mediaTab === "youtube" && (
              <div
                key="tab-youtube"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-tab-in"
              >
                {activeVideo && (
                  <div className="lg:col-span-7 space-y-3">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-sheik-black border border-sheik-purple/45">
                      <iframe
                        key={activeVideo.id}
                        src={`https://www.youtube.com/embed/${activeVideo.id}?rel=0`}
                        title={activeVideo.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                    <div className="px-1">
                      <h4 className="text-base sm:text-lg font-bold text-sheik-text">
                        {activeVideo.title}
                      </h4>
                    </div>
                  </div>
                )}

                <div className="lg:col-span-5 space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {media.youtubeVideos.map((video, index) => {
                    const isActive = index === activeVideoIndex;
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => setActiveVideoIndex(index)}
                        className={`relative w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all duration-200 overflow-hidden ${
                          isActive
                            ? "bg-sheik-cardHover border-sheik-cyan shadow-glow"
                            : "bg-sheik-black/60 border-sheik-purple/30 hover:border-sheik-purple/70 hover:bg-sheik-cardHover/60"
                        }`}
                      >
                        {isActive && (
                          <span className="absolute left-0 inset-y-2 w-1 rounded-r-full bg-sheik-cyan" />
                        )}
                        <div className="relative w-20 sm:w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-sheik-surface ml-1">
                          <Image
                            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                            alt={video.title}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-bold text-sheik-text line-clamp-2 leading-snug">
                            {video.title}
                          </p>
                          <span
                            className={`text-[11px] font-mono block mt-1 ${
                              isActive ? "text-sheik-mint" : "text-sheik-subtle"
                            }`}
                          >
                            {isActive ? "No player" : "Clique para tocar"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Conteúdo: Sets (SoundCloud Oficial) */}
            {mediaTab === "sets" && (
              <div
                key="tab-sets"
                className="rounded-2xl overflow-hidden border border-sheik-purple/45 bg-sheik-black animate-tab-in"
              >
                <iframe
                  title="Sets SoundCloud DJ CR SHEIK"
                  width="100%"
                  height="420"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay"
                  loading="lazy"
                  src={soundcloudEmbed}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

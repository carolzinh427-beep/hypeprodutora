"use client";

import Image from "next/image";
import { useState } from "react";
import { SiteConfig } from "@/types/site";
import { SoundCloudIcon, SpotifyIcon, YouTubeIcon } from "../SocialIcons";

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
  const soundcloudEmbed = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    media.soundcloudApiUserUrl
  )}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=false`;

  return (
    <section
      id="ouca"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text">
            Música, Sets & Vídeos
          </h2>
          <p className="text-sm text-sheik-muted max-w-md">
            Dê o play direto nos players oficiais do Spotify, Playlist do DJ CR Sheik, YouTube e Sets no SoundCloud sem sair da página.
          </p>
        </div>

        {/* BLOCO 1: SPOTIFY (Perfil do Artista + Playlist do DJ CR Sheik) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#1DB954]/15 text-[#1DB954] flex items-center justify-center">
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

            {/* Abas para Mobile (no desktop ambos aparecem lado a lado) */}
            <div className="grid grid-cols-2 gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setSpotifyTab("artist")}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  spotifyTab === "artist"
                    ? "bg-[#1DB954] text-sheik-black"
                    : "bg-sheik-card border border-sheik-border text-sheik-muted"
                }`}
              >
                Perfil Artista
              </button>
              <button
                type="button"
                onClick={() => setSpotifyTab("playlist")}
                className={`px-2.5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  spotifyTab === "playlist"
                    ? "bg-[#1DB954] text-sheik-black"
                    : "bg-sheik-card border border-sheik-border text-sheik-muted"
                }`}
              >
                Playlist DJ CR Sheik
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Player Artista */}
            <div
              className={`rounded-2xl bg-sheik-card border border-sheik-border p-4 sm:p-5 flex flex-col gap-3 ${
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
                  className="text-xs font-bold text-[#1DB954] hover:underline"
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
              className={`rounded-2xl bg-sheik-card border border-sheik-border p-4 sm:p-5 flex flex-col gap-3 ${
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
                  className="text-xs font-bold text-[#1DB954] hover:underline"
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
        </div>

        {/* BLOCO 2 UNIFICADO: YOUTUBE (@djcrsheik) + SETS (SOUNDCLOUD) */}
        <div className="rounded-3xl bg-sheik-card border border-sheik-border p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {mediaTab === "youtube" ? (
                <span className="w-10 h-10 rounded-full bg-[#FF0000]/15 text-[#FF3B30] flex items-center justify-center shrink-0">
                  <YouTubeIcon className="w-5 h-5" />
                </span>
              ) : (
                <span className="w-10 h-10 rounded-full bg-sheik-accent/15 text-sheik-accent flex items-center justify-center shrink-0">
                  <SoundCloudIcon className="w-5 h-5" />
                </span>
              )}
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
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#FF0000]/15 border border-[#FF0000]/30 text-[#FF5E57] text-xs font-bold uppercase tracking-wider hover:bg-[#FF0000] hover:text-white transition-colors self-start sm:self-auto"
              >
                Inscrever-se no Canal
              </a>
            ) : (
              <a
                href={media.soundcloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-sheik-accent/15 border border-sheik-accent/40 text-sheik-accent text-xs font-bold uppercase tracking-wider hover:bg-sheik-accent hover:text-sheik-black transition-colors self-start sm:self-auto"
              >
                Abrir no SoundCloud
              </a>
            )}
          </div>

          {/* Seletor unificado: YouTube | Sets (SoundCloud) */}
          <div className="grid grid-cols-2 gap-2 sm:max-w-md">
            <button
              type="button"
              onClick={() => setMediaTab("youtube")}
              className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                mediaTab === "youtube"
                  ? "bg-[#FF0000] text-white"
                  : "bg-sheik-black/70 border border-sheik-border text-sheik-muted hover:text-sheik-text"
              }`}
            >
              <YouTubeIcon className="w-4 h-4 shrink-0" />
              <span>YouTube</span>
            </button>
            <button
              type="button"
              onClick={() => setMediaTab("sets")}
              className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                mediaTab === "sets"
                  ? "bg-sheik-accent text-sheik-black"
                  : "bg-sheik-black/70 border border-sheik-border text-sheik-muted hover:text-sheik-text"
              }`}
            >
              <SoundCloudIcon className="w-4 h-4 shrink-0" />
              <span>Sets</span>
            </button>
          </div>

          {/* Conteúdo: YouTube */}
          {mediaTab === "youtube" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {activeVideo && (
                <div className="lg:col-span-7 space-y-3">
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-sheik-black border border-sheik-border">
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
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                        isActive
                          ? "bg-sheik-accent/15 border-sheik-accent"
                          : "bg-sheik-black/60 border-sheik-border hover:border-white/25"
                      }`}
                    >
                      <div className="relative w-20 sm:w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-sheik-surface">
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
                        <span className="text-[11px] font-mono text-sheik-subtle block mt-1">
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
            <div className="rounded-2xl overflow-hidden border border-sheik-border bg-sheik-black">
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
      </div>
    </section>
  );
}

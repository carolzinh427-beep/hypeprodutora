"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GalleryPhoto, SiteConfig } from "@/types/site";

interface GallerySectionProps {
  config: SiteConfig;
}

export default function GallerySection({ config }: GallerySectionProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="galeria"
      className="py-16 sm:py-24 bg-sheik-surface border-t border-sheik-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-sheik-accent block">
              Fotos Oficiais
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-text">
              Galeria & Editorial
            </h2>
          </div>
          <p className="text-sm text-sheik-muted max-w-md">
            Toque em qualquer fotografia para ampliar. Novas fotos de palco e ensaios poderão ser gerenciadas diretamente pelo painel administrativo.
          </p>
        </div>

        {/* Grid Responsivo Mobile-First (2 colunas no celular, 4 no desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {config.gallery.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-sheik-border bg-sheik-card text-left focus-visible:outline-sheik-accent"
              aria-label={`Ampliar foto: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 46vw, 24vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sheik-black/85 via-sheik-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 inset-x-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sheik-accent block">
                  {photo.category}
                </span>
                <span className="text-xs sm:text-sm font-bold text-sheik-text block mt-0.5 line-clamp-1">
                  {photo.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Acessível */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-sheik-black/95 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-sheik-accent">
                  {selectedPhoto.category}
                </span>
                <p className="text-sm font-bold text-sheik-text">
                  {selectedPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-sheik-text hover:bg-sheik-accent hover:text-sheik-black transition-colors"
              >
                Fechar
              </button>
            </div>

            <div className="relative aspect-[3/4] max-h-[78vh] w-full rounded-2xl overflow-hidden border border-white/15 bg-sheik-card">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="(max-width: 640px) 92vw, 512px"
                className="object-contain bg-sheik-black"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export interface BookingContact {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappUrl: string;
  defaultMessage: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "palco" | "estudio" | "editorial";
  featured?: boolean;
}

export interface YoutubeTrack {
  id: string;
  title: string;
  subtitle: string;
}

export interface StatItem {
  id: string;
  prefix: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface ShowDate {
  id: string;
  date: string;
  city: string;
  state: string;
  venue: string;
  eventName: string;
  ticketUrl?: string;
  status: "confirmado" | "esgotado" | "em_breve";
}

export interface SiteConfig {
  brand: {
    producerName: string;
    artistName: string;
    shortName: string;
    handle: string;
    /**
     * Caminho da imagem da logo (ex: "/images/hype-logo.png").
     * Pronto para troca via Painel ADM.
     */
    logoUrl: string | null;
    artistLogoUrl: string;
    tagline: string;
    origin: string;
    genres: string[];
  };
  hero: {
    imageUrl: string;
    imageAlt: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  bio: {
    imageUrl: string;
    imageAlt: string;
    title: string;
    lead: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
  media: {
    spotifyArtistUrl: string;
    spotifyArtistId: string;
    spotifyArtistEmbedUrl: string;
    spotifyPlaylistUrl: string;
    spotifyPlaylistId: string;
    spotifyPlaylistEmbedUrl: string;
    spotifyPlaylistTitle: string;
    soundcloudUrl: string;
    soundcloudApiUserUrl: string;
    youtubeChannelId: string;
    youtubeFeaturedVideoId: string;
    youtubeChannelUrl: string;
    youtubeHandle: string;
    youtubeVideos: YoutubeTrack[];
  };
  socials: {
    instagramUrl: string;
    instagramHandle: string;
    instagramElfsightAppId: string;
    tiktokUrl: string;
    tiktokHandle: string;
    youtubeUrl: string;
    spotifyUrl: string;
    soundcloudUrl: string;
  };
  stats: {
    title: string;
    subtitle: string;
    items: StatItem[];
  };
  label: {
    title: string;
    handle: string;
    instagramUrl: string;
    elfsightAppId: string;
    highlightNumber: string;
    highlightLabel: string;
    description: string;
  };
  presskit: {
    driveUrl: string;
    title: string;
    description: string;
    coverImageUrl: string;
    includedItems: string[];
  };
  gallery: GalleryPhoto[];
  agenda: {
    enabled: boolean;
    imageUrl: string;
    imageAlt: string;
    emptyTitle: string;
    emptyDescription: string;
    shows: ShowDate[];
  };
  booking: {
    title: string;
    subtitle: string;
    contacts: BookingContact[];
  };
}

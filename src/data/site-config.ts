import { SiteConfig } from "@/types/site";

/**
 * Configuração centralizada do site DJ CR SHEIK.
 * Toda a estrutura foi modelada para ser facilmente lida e atualizada
 * por um futuro Painel Administrativo (CMS / Supabase / API REST).
 */
export const defaultSiteConfig: SiteConfig = {
  brand: {
    artistName: "DJ CR SHEIK",
    shortName: "CR SHEIK",
    handle: "@crsheikdj",
    logoUrl: null,
    tagline: "Media Kit & Booking Oficial",
    origin: "Espírito Santo • 027 / 028",
    genres: ["Funk Capixaba", "Ritmada", "Megas", "Open Format", "Baile"],
  },
  hero: {
    imageUrl: "/images/crsheik/hero-decks.jpg",
    imageAlt: "DJ CR Sheik comandando as pick-ups ao vivo no palco com microfone e público atrás",
    eyebrow: "Media Kit Oficial • Booking Aberto",
    headline: "DJ CR SHEIK",
    subheadline:
      "Energia de palco, batida marcante e presença que transforma qualquer pista em baile inesquecível no Espírito Santo e pelo Brasil.",
    primaryCtaLabel: "Contratar Show",
    secondaryCtaLabel: "Ouvir Agora",
  },
  bio: {
    imageUrl: "/images/crsheik/stage-mic.jpg",
    imageAlt: "DJ CR Sheik com o microfone no palco durante apresentação ao vivo",
    title: "Pressão de pista do início ao fim",
    lead: "Natural do Espírito Santo, DJ CR Sheik une técnica nas pick-ups, leitura de pista afiada e lançamentos que dominam o funk capixaba.",
    paragraphs: [
      "Com produções próprias, sets explosivos e forte presença no microfone, DJ CR Sheik entrega um show pensado para manter o público conectado do primeiro beat ao encerramento.",
      "Do clube fechado aos grandes festivais e eventos open air, o repertório transita entre seus lançamentos autorais, megas, ritmadas e grandes hits que incendeiam qualquer pista.",
    ],
    highlights: [
      { label: "Origem", value: "Espírito Santo" },
      { label: "Formato", value: "Show DJ + MC" },
      { label: "Catálogo", value: "Spotify, YouTube & SoundCloud" },
      { label: "Agenda", value: "Shows & Festivais" },
    ],
  },
  media: {
    spotifyArtistUrl:
      "https://open.spotify.com/artist/2Qi7Th9sy3Js0cY3lVbM2V?si=WhShSRY9QJGjaWW31O_OrQ&utm_source=copy-link",
    spotifyArtistId: "2Qi7Th9sy3Js0cY3lVbM2V",
    spotifyArtistEmbedUrl:
      "https://open.spotify.com/embed/artist/2Qi7Th9sy3Js0cY3lVbM2V?utm_source=generator&si=184aac9c91be447b",
    spotifyPlaylistUrl:
      "https://open.spotify.com/playlist/522MXWZ3pHSPf21zWH9bsi?si=r8fntNQKSPCpsA1m5Cioiw&utm_source=copy-link&pi=iUatKjHkSAy8P",
    spotifyPlaylistId: "522MXWZ3pHSPf21zWH9bsi",
    spotifyPlaylistEmbedUrl:
      "https://open.spotify.com/embed/playlist/522MXWZ3pHSPf21zWH9bsi?utm_source=generator&si=d7b00d4a319942fc",
    spotifyPlaylistTitle: "Playlist do DJ CR Sheik",
    soundcloudUrl: "https://on.soundcloud.com/UZyUfwplzqaSieSo5U",
    soundcloudApiUserUrl: "https://api.soundcloud.com/users/627041562",
    youtubeChannelUrl: "https://youtube.com/@djcrsheik?si=pg5xn02wF536kqhY",
    youtubeHandle: "@djcrsheik",
    youtubeVideos: [
      {
        id: "gkX4bX3Qiao",
        title: "PRA CAIR NAS ALAMEDAS 1.0",
        subtitle: "DJ CR SHEIK • Oficial",
      },
      {
        id: "g7hKCthJ8KE",
        title: "IRIRI OU CACHOEIRO (feat. MC 2n da ilha)",
        subtitle: "DJ CR SHEIK • Oficial",
      },
      {
        id: "cNpkea3ntZU",
        title: "QUE EU VOLTEI PRA RUA RECENTE",
        subtitle: "DJ CR SHEIK • Oficial",
      },
      {
        id: "PdNFN8aQNlA",
        title: "Taca Taca Nessas Novinhas, Popotão Grandão",
        subtitle: "DJ CR SHEIK • Oficial",
      },
      {
        id: "xeYBnKnrvPE",
        title: "EQUIPE SERIE GOLD DA 028",
        subtitle: "DJ CR SHEIK • Oficial",
      },
      {
        id: "v_yVETsuUT8",
        title: "Ela Acordou Cedo Bolou um Fininho, Vai Tomando Chapa do Chato",
        subtitle: "DJ CR SHEIK • Oficial",
      },
    ],
  },
  socials: {
    instagramUrl: "https://www.instagram.com/crsheikdj?cnvx=NWF3NzE5OTM0c2pu",
    instagramHandle: "crsheikdj",
    instagramElfsightAppId: "e62440b5-973d-4065-b96b-e79014719683",
    tiktokUrl: "https://www.tiktok.com/@crsheikdj?_r=1&_t=ZS-9BtQEYILICg",
    tiktokHandle: "crsheikdj",
    youtubeUrl: "https://youtube.com/@djcrsheik?si=pg5xn02wF536kqhY",
    spotifyUrl:
      "https://open.spotify.com/artist/2Qi7Th9sy3Js0cY3lVbM2V?si=WhShSRY9QJGjaWW31O_OrQ&utm_source=copy-link",
    soundcloudUrl: "https://on.soundcloud.com/UZyUfwplzqaSieSo5U",
  },
  stats: {
    title: "Números que falam pela pista",
    subtitle:
      "Alcance orgânico e presença digital que conectam DJ CR Sheik a milhares de fãs nas plataformas e redes sociais.",
    items: [
      {
        id: "seguidores",
        prefix: "+ de ",
        target: 10,
        suffix: "K",
        decimals: 0,
        label: "de seguidores nas redes sociais",
      },
      {
        id: "streams",
        prefix: "+ ",
        target: 15,
        suffix: "M",
        decimals: 0,
        label: "de Streams nas plataformas digitais",
      },
      {
        id: "impressoes",
        prefix: "+",
        target: 1,
        suffix: "M",
        decimals: 0,
        label: "de impressões nas redes sociais",
      },
    ],
  },
  presskit: {
    driveUrl:
      "https://drive.google.com/drive/folders/1ktLee6szeVgzFlTTNueiQ8X4DvMbt-3o",
    title: "Press Kit Oficial",
    description:
      "Pasta oficial no Google Drive com fotos em alta resolução, logos em vetor/PNG, releases, rider técnico e materiais prontos para divulgação de eventos e imprensa.",
    coverImageUrl: "/images/crsheik/studio-portrait.jpg",
    includedItems: [
      "Fotos profissionais em alta resolução (palco e estúdio)",
      "Logotipos oficiais em PNG transparente e vetor",
      "Rider técnico e mapa de palco atualizados",
      "Material pronto para artes de divulgação e banners",
    ],
  },
  gallery: [
    {
      id: "foto-palco-mic",
      src: "/images/crsheik/stage-mic.jpg",
      alt: "DJ CR Sheik comandando a pista no microfone",
      caption: "Presença de palco",
      category: "palco",
    },
    {
      id: "foto-estudio",
      src: "/images/crsheik/studio-portrait.jpg",
      alt: "Retrato editorial de estúdio DJ CR Sheik",
      caption: "Ensaio oficial • Estúdio",
      category: "estudio",
    },
    {
      id: "foto-editorial",
      src: "/images/crsheik/editorial-green.jpg",
      alt: "Foto editorial DJ CR Sheik em estúdio claro",
      caption: "Editorial • Campanha",
      category: "editorial",
    },
  ],
  agenda: {
    enabled: true,
    imageUrl: "/images/crsheik/editorial-green.jpg",
    imageAlt: "Foto editorial oficial de DJ CR Sheik",
    emptyTitle: "Agenda aberta para novas datas",
    emptyDescription:
      "As próximas datas confirmadas serão publicadas diretamente pelo painel administrativo. Para verificar disponibilidade de agenda para seu evento ou casa de shows, fale direto com a equipe comercial.",
    shows: [],
  },
  booking: {
    title: "Contrate DJ CR SHEIK",
    subtitle:
      "Atendimento direto para shows, festivais, formaturas, eventos corporativos e campanhas publicitárias.",
    contacts: [
      {
        id: "bruno-mineiro",
        name: "Bruno Mineiro",
        role: "Booking & Shows",
        phoneDisplay: "(27) 99501-9111",
        whatsappNumber: "5527995019111",
        whatsappUrl: "https://wa.me/5527995019111",
        defaultMessage:
          "Olá Bruno! Vim pelo site oficial do DJ CR Sheik e gostaria de consultar agenda e valores para show.",
      },
      {
        id: "hugo-santos",
        name: "Hugo Santos",
        role: "Booking & Comercial",
        phoneDisplay: "(27) 99772-0723",
        whatsappNumber: "5527997720723",
        whatsappUrl: "https://wa.me/5527997720723",
        defaultMessage:
          "Olá Hugo! Vim pelo site oficial do DJ CR Sheik e gostaria de consultar disponibilidade de data para evento.",
      },
    ],
  },
};

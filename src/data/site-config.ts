import { SiteConfig } from "@/types/site";

/**
 * Configuração centralizada do site DJ CR SHEIK.
 * Toda a estrutura foi modelada para ser facilmente lida e atualizada
 * por um futuro Painel Administrativo (CMS / Supabase / API REST).
 */
export const defaultSiteConfig: SiteConfig = {
  brand: {
    producerName: "Hype Entretenimento",
    artistName: "DJ CR SHEIK",
    shortName: "HYPE",
    handle: "@crsheikdj",
    logoUrl: "/images/hype-logo.png",
    tagline: "Produtora de Eventos & Gestão Artística",
    origin: "Hype Entretenimento • Espírito Santo",
    genres: ["Funk Capixaba", "Ritmada", "Megas", "Open Format", "Baile"],
  },
  hero: {
    imageUrl: "/images/crsheik/hero-decks.jpg",
    imageAlt: "DJ CR Sheik comandando as pick-ups ao vivo no palco com microfone e público atrás",
    eyebrow: "Hype Entretenimento",
    headline: "DJ CR SHEIK",
    subheadline:
      "Produções autorais, sets marcantes e shows sob gestão e produção oficial da Hype Entretenimento.",
    primaryCtaLabel: "Contratar Show",
    secondaryCtaLabel: "Ouvir Agora",
  },
  bio: {
    imageUrl: "/images/crsheik/stage-mic.jpg",
    imageAlt: "Apresentação ao vivo no palco sob produção da Hype Entretenimento",
    title: "Sobre o Show",
    lead: "Com produções próprias, sets explosivos e forte presença no microfone, entrega um show pensado para manter o público conectado do primeiro beat ao encerramento, com gestão e produção da Hype Entretenimento.",
    paragraphs: [],
    highlights: [
      { label: "Produtora", value: "Hype Entretenimento" },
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
    spotifyPlaylistTitle: "Playlist Oficial",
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
    title: "Alcance & Números",
    subtitle:
      "Resultados orgânicos da gestão artística e produções da Hype Entretenimento nas plataformas de streaming e redes sociais.",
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
  presence: {
    title: "Presença CR Sheik",
    subtitle:
      "Casas, eventos e cidades onde o show e a produção da Hype Entretenimento já marcaram presença.",
    places: [
      {
        id: "nova-estrela",
        name: "Nova Estrela",
        city: "Cachoeiro de Itapemirim",
        state: "ES",
        highlight: "Submundo 028",
      },
      {
        id: "chopp-drinks",
        name: "Chopp Drinks",
        city: "Cachoeiro de Itapemirim",
        state: "ES",
        highlight: "SulBMundo 028",
      },
      {
        id: "iriri",
        name: "Iriri",
        city: "Anchieta",
        state: "ES",
        highlight: "Litoral Sul Capixaba",
      },
      {
        id: "guarapari",
        name: "Guarapari",
        city: "Guarapari",
        state: "ES",
        highlight: "Temporada & Bailes de Verão",
      },
      {
        id: "vitoria",
        name: "Vitória",
        city: "Vitória",
        state: "ES",
        highlight: "Cena Funk 027",
      },
      {
        id: "vila-velha",
        name: "Vila Velha",
        city: "Vila Velha",
        state: "ES",
        highlight: "Eventos & Clubes",
      },
    ],
  },
  presskit: {
    driveUrl:
      "https://drive.google.com/drive/folders/1ktLee6szeVgzFlTTNueiQ8X4DvMbt-3o",
    title: "Press Kit Oficial",
    description:
      "Material oficial organizado pela Hype Entretenimento com fotos em alta resolução, logos, rider técnico e arquivos prontos para divulgação de eventos e imprensa.",
    coverImageUrl: "/images/crsheik/studio-portrait.jpg",
    includedItems: [
      "Fotos oficiais em alta resolução (palco e estúdio)",
      "Logotipos oficiais em PNG transparente e vetor",
      "Rider técnico e mapa de palco da produção Hype",
      "Material pronto para artes e divulgação de eventos",
    ],
  },
  gallery: [
    {
      id: "foto-palco-mic",
      src: "/images/crsheik/stage-mic.jpg",
      alt: "Apresentação ao vivo no palco",
      caption: "Presença de palco",
      category: "palco",
    },
    {
      id: "foto-estudio",
      src: "/images/crsheik/studio-portrait.jpg",
      alt: "Retrato editorial de estúdio",
      caption: "Ensaio oficial • Estúdio",
      category: "estudio",
    },
    {
      id: "foto-editorial",
      src: "/images/crsheik/editorial-green.jpg",
      alt: "Foto editorial em estúdio claro",
      caption: "Editorial • Campanha",
      category: "editorial",
    },
  ],
  agenda: {
    enabled: true,
    imageUrl: "/images/crsheik/editorial-green.jpg",
    imageAlt: "Foto editorial oficial Hype Entretenimento",
    emptyTitle: "Datas abertas pela Hype Entretenimento",
    emptyDescription:
      "Consulte a disponibilidade de agenda para sua cidade, casa de shows ou festival diretamente com a equipe comercial da Hype Entretenimento.",
    shows: [],
  },
  booking: {
    title: "Contrate pela Hype",
    subtitle:
      "Booking oficial pela Hype Entretenimento para shows, festivais, eventos privados e publicidade.",
    contacts: [
      {
        id: "bruno-mineiro",
        name: "Bruno Mineiro",
        role: "Booking • Hype Entretenimento",
        phoneDisplay: "(27) 99501-9111",
        whatsappNumber: "5527995019111",
        whatsappUrl: "https://wa.me/5527995019111",
        defaultMessage:
          "Olá Bruno! Vim pelo site oficial da Hype Entretenimento e gostaria de consultar agenda e valores para show.",
      },
      {
        id: "hugo-santos",
        name: "Hugo Santos",
        role: "Comercial • Hype Entretenimento",
        phoneDisplay: "(27) 99772-0723",
        whatsappNumber: "5527997720723",
        whatsappUrl: "https://wa.me/5527997720723",
        defaultMessage:
          "Olá Hugo! Vim pelo site oficial da Hype Entretenimento e gostaria de consultar disponibilidade de data para evento.",
      },
    ],
  },
};

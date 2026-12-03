import { NextResponse } from "next/server";
import { defaultSiteConfig } from "@/data/site-config";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const CACHE_TTL_SECONDS = 86400; // 24 horas
const CACHE_TTL_MS = CACHE_TTL_SECONDS * 1000;
const APIFY_ENDPOINT =
  "https://api.apify.com/v2/acts/augeas~spotify-monthly-listeners/run-sync-get-dataset-items";

const memoryCache = global.__spotifyApiCache || new Map();
global.__spotifyApiCache = memoryCache;

const inFlightRequests = global.__spotifyApiInFlight || new Map();
global.__spotifyApiInFlight = inFlightRequests;

function resolveServerApifyToken() {
  const explicit =
    process.env.APIFY_API_TOKEN ||
    process.env.APIFY_TOKEN ||
    process.env.APIFY_API_KEY ||
    process.env.NEXT_PUBLIC_APIFY_API_TOKEN ||
    process.env.NEXT_PUBLIC_APIFY_TOKEN ||
    process.env.SPOTIFY_APIFY_TOKEN;

  if (explicit && explicit.trim()) {
    return explicit.trim().replace(/^["']|["']$/g, "");
  }

  // Busca automática por qualquer variável de servidor cujo nome contenha APIFY (e não seja URL)
  for (const [key, val] of Object.entries(process.env)) {
    if (
      key.toUpperCase().includes("APIFY") &&
      !key.toUpperCase().includes("URL") &&
      typeof val === "string" &&
      val.trim().length > 10 &&
      !val.trim().startsWith("http")
    ) {
      return val.trim().replace(/^["']|["']$/g, "");
    }
  }

  return "";
}

function parseListenersNumber(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
    return Math.round(raw);
  }
  if (typeof raw === "string") {
    const match = raw.trim().match(/^([\d.,]+)\s*([KMB])?$/i);
    if (match) {
      const unit = (match[2] || "").toUpperCase();
      if (unit) {
        const base = Number.parseFloat(match[1].replace(/,/g, "."));
        const mult =
          unit === "B" ? 1_000_000_000 : unit === "M" ? 1_000_000 : 1_000;
        if (Number.isFinite(base) && base > 0) return Math.round(base * mult);
      }
    }
    const cleaned = raw.replace(/[^\d]/g, "");
    if (!cleaned) return null;
    const parsed = Number.parseInt(cleaned, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function extractMonthlyListeners(item) {
  if (!item || typeof item !== "object") return null;

  const candidates = [
    item.monthlyListeners,
    item.monthly_listeners,
    item.listeners,
    item.stats?.monthlyListeners,
    item.artist?.monthlyListeners,
  ];

  for (const candidate of candidates) {
    const parsed = parseListenersNumber(candidate);
    if (parsed !== null) return parsed;
  }
  return null;
}

async function fetchFromApify(artistUrl, apiToken) {
  const url = process.env.APIFY_SPOTIFY_ACTOR_URL || APIFY_ENDPOINT;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify({
      startUrls: [{ url: artistUrl }],
      maxDepth: 1,
      maxArtists: 1,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => "");
    throw new Error(
      `Apify HTTP ${response.status}${bodyText ? ` - ${bodyText.slice(0, 160)}` : ""}`
    );
  }

  const data = await response.json();
  const firstItem = Array.isArray(data) ? data[0] : data;
  const monthlyListeners = extractMonthlyListeners(firstItem);

  if (monthlyListeners === null) {
    throw new Error("Campo monthlyListeners ausente no retorno da Apify");
  }

  const now = Date.now();
  return {
    monthlyListeners,
    followers: parseListenersNumber(firstItem?.followers),
    artistName:
      (firstItem &&
        typeof firstItem.artist_name === "string" &&
        firstItem.artist_name) ||
      (firstItem && typeof firstItem.name === "string" && firstItem.name) ||
      defaultSiteConfig.brand.artistName,
    artistUrl,
    source: "apify",
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CACHE_TTL_MS,
  };
}

async function fetchFromSpotifyPublicPage(artistUrl) {
  const response = await fetch(artistUrl, {
    headers: {
      "User-Agent": "facebookexternalhit/1.1",
      "Accept-Language": "en-US,en;q=0.9",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Spotify public page HTTP ${response.status}`);
  }

  const html = await response.text();
  const exactMatch = html.match(/monthlyListeners["']?\s*[:=]\s*["']?(\d+)/i);
  const textMatch = html.match(/([\d.,]+\s*[KMB]?)\s*monthly\s+listeners/i);

  const rawValue = exactMatch?.[1] || textMatch?.[1] || null;
  const monthlyListeners = parseListenersNumber(rawValue);

  if (monthlyListeners === null) {
    throw new Error("Não foi possível extrair monthly listeners da página pública do Spotify");
  }

  const titleMatch = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i);
  const now = Date.now();

  return {
    monthlyListeners,
    followers: null,
    artistName: titleMatch?.[1] || defaultSiteConfig.brand.artistName,
    artistUrl,
    source: "spotify-public",
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CACHE_TTL_MS,
  };
}

async function resolveMonthlyListeners(artistUrl) {
  const apiToken = resolveServerApifyToken();

  if (apiToken) {
    try {
      const apifyResult = await fetchFromApify(artistUrl, apiToken);
      memoryCache.set(artistUrl, apifyResult);
      return apifyResult;
    } catch (apifyErr) {
      console.error("Apify falhou, acionando fallback público do Spotify:", apifyErr);
    }
  }

  const publicResult = await fetchFromSpotifyPublicPage(artistUrl);
  memoryCache.set(artistUrl, publicResult);
  return publicResult;
}

export async function GET(request) {
  const rawArtistId = request.nextUrl?.searchParams?.get("artistId");
  const artistId =
    rawArtistId && /^[A-Za-z0-9]{22}$/.test(rawArtistId)
      ? rawArtistId
      : defaultSiteConfig.media.spotifyArtistId;

  const artistUrl = `https://open.spotify.com/artist/${artistId}`;

  // 1. Cache de 24h em memória no servidor
  const cached = memoryCache.get(artistUrl);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json(
      {
        monthlyListeners: cached.monthlyListeners,
        followers: cached.followers ?? null,
        artistName: cached.artistName,
        artistUrl: cached.artistUrl,
        source: cached.source,
        updatedAt: cached.updatedAt,
        cached: true,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=3600`,
        },
      }
    );
  }

  try {
    let pending = inFlightRequests.get(artistUrl);
    if (!pending) {
      pending = resolveMonthlyListeners(artistUrl).finally(() => {
        inFlightRequests.delete(artistUrl);
      });
      inFlightRequests.set(artistUrl, pending);
    }

    const result = await pending;

    return NextResponse.json(
      {
        monthlyListeners: result.monthlyListeners,
        followers: result.followers ?? null,
        artistName: result.artistName,
        artistUrl: result.artistUrl,
        source: result.source,
        updatedAt: result.updatedAt,
        cached: false,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=3600`,
        },
      }
    );
  } catch (error) {
    console.error("Erro na rota /api/spotify:", error);

    if (cached) {
      return NextResponse.json(
        {
          monthlyListeners: cached.monthlyListeners,
          followers: cached.followers ?? null,
          artistName: cached.artistName,
          artistUrl: cached.artistUrl,
          source: cached.source,
          updatedAt: cached.updatedAt,
          cached: true,
          stale: true,
        },
        {
          status: 200,
          headers: {
            "Cache-Control": "public, s-maxage=300",
          },
        }
      );
    }

    return NextResponse.json(
      {
        monthlyListeners: null,
        error: "Não foi possível obter os ouvintes mensais no momento",
      },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}

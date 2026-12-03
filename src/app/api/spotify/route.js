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
  const raw =
    process.env.APIFY_API_TOKEN ||
    process.env.APIFY_TOKEN ||
    process.env.APIFY_API_KEY ||
    process.env.NEXT_PUBLIC_APIFY_API_TOKEN ||
    process.env.NEXT_PUBLIC_APIFY_TOKEN ||
    process.env.SPOTIFY_APIFY_TOKEN ||
    "";

  return raw.trim().replace(/^["']|["']$/g, "");
}

function parseListenersNumber(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
    return Math.round(raw);
  }
  if (typeof raw === "string") {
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

async function fetchMonthlyListenersFromApify(artistUrl, apiToken) {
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
    const err = new Error(
      `Apify HTTP ${response.status}${bodyText ? ` - ${bodyText.slice(0, 200)}` : ""}`
    );
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  const firstItem = Array.isArray(data) ? data[0] : data;
  const monthlyListeners = extractMonthlyListeners(firstItem);

  if (monthlyListeners === null) {
    console.error(
      "Resposta Apify sem campo monthlyListeners:",
      firstItem ? Object.keys(firstItem) : typeof data
    );
    throw new Error("Campo monthlyListeners ausente no retorno da Apify");
  }

  const now = Date.now();
  const result = {
    monthlyListeners,
    followers: parseListenersNumber(firstItem?.followers),
    artistName:
      (firstItem &&
        typeof firstItem.artist_name === "string" &&
        firstItem.artist_name) ||
      (firstItem && typeof firstItem.name === "string" && firstItem.name) ||
      defaultSiteConfig.brand.artistName,
    artistUrl,
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CACHE_TTL_MS,
  };

  memoryCache.set(artistUrl, result);
  return result;
}

export async function GET(request) {
  const apiToken = resolveServerApifyToken();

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
        artistName: cached.artistName,
        artistUrl: cached.artistUrl,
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

  // 2. Chave lida exclusivamente no backend (nunca exposta ao cliente)
  if (!apiToken) {
    console.error("Nenhuma variável APIFY_API_TOKEN encontrada no ambiente do servidor.");
    return NextResponse.json(
      {
        monthlyListeners: null,
        reason: "missing_env",
        expectedEnv: "APIFY_API_TOKEN",
        error: "Serviço temporariamente indisponível",
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    let pending = inFlightRequests.get(artistUrl);
    if (!pending) {
      pending = fetchMonthlyListenersFromApify(artistUrl, apiToken).finally(
        () => {
          inFlightRequests.delete(artistUrl);
        }
      );
      inFlightRequests.set(artistUrl, pending);
    }

    const result = await pending;

    return NextResponse.json(
      {
        monthlyListeners: result.monthlyListeners,
        artistName: result.artistName,
        artistUrl: result.artistUrl,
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
    console.error("Erro na rota /api/spotify ao consultar Apify:", error);

    if (cached) {
      return NextResponse.json(
        {
          monthlyListeners: cached.monthlyListeners,
          artistName: cached.artistName,
          artistUrl: cached.artistUrl,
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

    const status = error && typeof error.status === "number" ? error.status : 502;
    return NextResponse.json(
      {
        monthlyListeners: null,
        reason: status === 401 || status === 403 ? "apify_auth_error" : "apify_error",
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

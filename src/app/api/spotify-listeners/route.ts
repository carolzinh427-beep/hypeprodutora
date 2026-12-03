import { NextRequest, NextResponse } from "next/server";
import { defaultSiteConfig } from "@/data/site-config";

// Cache de 24 horas (86400 segundos) no Next.js e na borda da Vercel
export const revalidate = 86400;
// Permite aguardar a execução síncrona da Apify (apenas 1x a cada 24h)
export const maxDuration = 60;

const CACHE_TTL_SECONDS = 86400;
const CACHE_TTL_MS = CACHE_TTL_SECONDS * 1000;
const DEFAULT_APIFY_ACTOR_URL =
  "https://api.apify.com/v2/acts/augeas~spotify-monthly-listeners/run-sync-get-dataset-items";

interface CachedResult {
  monthlyListeners: number;
  artistName?: string;
  artistUrl: string;
  updatedAt: string;
  expiresAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __spotifyListenersCache: Map<string, CachedResult> | undefined;
  // eslint-disable-next-line no-var
  var __spotifyListenersInFlight:
    | Map<string, Promise<CachedResult>>
    | undefined;
}

const memoryCache =
  global.__spotifyListenersCache ?? new Map<string, CachedResult>();
global.__spotifyListenersCache = memoryCache;

const inFlightRequests =
  global.__spotifyListenersInFlight ?? new Map<string, Promise<CachedResult>>();
global.__spotifyListenersInFlight = inFlightRequests;

function extractMonthlyListeners(firstItem: unknown): number | null {
  if (!firstItem || typeof firstItem !== "object") return null;
  const record = firstItem as Record<string, unknown>;
  const raw = record.monthlyListeners;

  if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.round(raw);
  }
  if (typeof raw === "string") {
    const cleaned = raw.replace(/[^\d]/g, "");
    if (!cleaned) return null;
    const parsed = Number.parseInt(cleaned, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

async function fetchFromApify(
  artistUrl: string,
  apiToken: string
): Promise<CachedResult> {
  const apifyUrl =
    process.env.APIFY_SPOTIFY_ACTOR_URL || DEFAULT_APIFY_ACTOR_URL;

  const response = await fetch(apifyUrl, {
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
    next: { revalidate: CACHE_TTL_SECONDS },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Apify respondeu com status ${response.status}${
        errorText ? `: ${errorText.slice(0, 200)}` : ""
      }`
    );
  }

  const data: unknown = await response.json();
  const firstItem = Array.isArray(data) ? data[0] : null;
  const monthlyListeners = extractMonthlyListeners(firstItem);

  if (monthlyListeners === null) {
    throw new Error(
      "Campo monthlyListeners não encontrado no primeiro item retornado pela Apify"
    );
  }

  const artistName =
    firstItem &&
    typeof firstItem === "object" &&
    typeof (firstItem as Record<string, unknown>).name === "string"
      ? ((firstItem as Record<string, unknown>).name as string)
      : defaultSiteConfig.brand.artistName;

  const now = Date.now();
  const result: CachedResult = {
    monthlyListeners,
    artistName,
    artistUrl,
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CACHE_TTL_MS,
  };

  memoryCache.set(artistUrl, result);
  return result;
}

export async function GET(request: NextRequest) {
  const apiToken = process.env.APIFY_API_TOKEN;

  // Permite consultar opcionalmente outro artistId válido do Spotify (22 chars alfanuméricos)
  const rawArtistId = request.nextUrl.searchParams.get("artistId");
  const artistId =
    rawArtistId && /^[A-Za-z0-9]{22}$/.test(rawArtistId)
      ? rawArtistId
      : defaultSiteConfig.media.spotifyArtistId;

  const artistUrl = `https://open.spotify.com/artist/${artistId}`;

  // 1. Verifica cache em memória (24h) antes de acionar a Apify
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

  // 2. Valida chave EXCLUSIVAMENTE no servidor
  if (!apiToken) {
    return NextResponse.json(
      {
        monthlyListeners: null,
        configured: false,
        error: "Variável de ambiente APIFY_API_TOKEN não configurada no servidor",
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
    // Deduplica chamadas simultâneas para não gastar créditos duplicados da Apify
    let pending = inFlightRequests.get(artistUrl);
    if (!pending) {
      pending = fetchFromApify(artistUrl, apiToken).finally(() => {
        inFlightRequests.delete(artistUrl);
      });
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
    console.error("Erro ao consultar ouvintes mensais na Apify:", error);

    // Se houver cache antigo em memória, devolve como fallback resiliente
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

    return NextResponse.json(
      {
        monthlyListeners: null,
        error: "Não foi possível obter os ouvintes mensais do Spotify no momento",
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

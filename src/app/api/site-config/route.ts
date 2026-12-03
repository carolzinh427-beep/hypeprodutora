import { NextResponse } from "next/server";
import { defaultSiteConfig } from "@/data/site-config";

/**
 * Endpoint preparado para futura integração com Painel Administrativo (ADM).
 * Hoje retorna a configuração oficial centralizada em src/data/site-config.ts.
 * Futuramente poderá ler/gravar via banco de dados (Supabase/Postgres) com autenticação.
 */
export async function GET() {
  return NextResponse.json(defaultSiteConfig, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

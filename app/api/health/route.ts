import { NextResponse } from "next/server";

import { env, startedAt } from "@/lib/env";

/** Never cache a health check — a cached "ok" is worse than no health check. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      version: env.appVersion,
      commit: env.buildSha,
      builtAt: env.buildTime,
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

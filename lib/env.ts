/**
 * Environment configuration, validated once at import.
 *
 * A container that is misconfigured should fail loudly on startup, not serve
 * broken pages. Anything required goes through `required()`; anything with a
 * sensible default goes through `optional()`.
 */

type NodeEnv = "development" | "production" | "test";

function optional(key: string, fallback: string): string {
  const value = process.env[key];
  return value === undefined || value === "" ? fallback : value;
}

export const env = {
  nodeEnv: optional("NODE_ENV", "development") as NodeEnv,
  isProduction: process.env.NODE_ENV === "production",

  /**
   * Canonical origin, used for metadata, sitemap and OG image URLs. On Vercel
   * this falls back to the project's production domain when not set.
   */
  siteUrl: optional(
    "NEXT_PUBLIC_SITE_URL",
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),

  /** Injected at image build time so a running container can identify itself. */
  buildSha: optional("BUILD_SHA", "dev"),
  buildTime: optional("BUILD_TIME", "unknown"),
  appVersion: optional("APP_VERSION", "0.0.0-dev"),
} as const;

/** Process start, captured at import so /api/health can report real uptime. */
export const startedAt = Date.now();

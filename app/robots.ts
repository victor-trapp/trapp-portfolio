import type { MetadataRoute } from "next";

import { SITE_URL } from "@/config/metadata";

export default function robots(): MetadataRoute.Robots {
  // Until a real hostname is configured, SITE_URL is localhost and every URL
  // in the sitemap is unreachable. Publishing that invites a crawler to index
  // broken links, so a local build asks not to be indexed at all.
  const isLocal = SITE_URL.includes("localhost") || SITE_URL.includes("127.0.0.1");

  if (isLocal) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

import type { Metadata } from "next";

import { env } from "@/lib/env";

/**
 * Canonical origin. Defaults to localhost because there is no public domain
 * yet; set NEXT_PUBLIC_SITE_URL to a real hostname and sitemap, robots, OG
 * image URLs and JSON-LD all follow from it.
 */
export const SITE_URL = env.siteUrl;

export const SITE_NAME = "Victor Antunes";
export const SITE_TITLE = "Victor Antunes — Junior Platform Engineer";
export const SITE_DESCRIPTION =
  "I’m Victor, a junior platform engineer based in the UK with a background in Linux support. " +
  "Things I've built: a terminal UI for my Proxmox and Kubernetes lab, self-hosted apps and websites for small businesses.";

export const siteConfig: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: "https://github.com/victor-trapp" }],
  creator: SITE_NAME,
  keywords: [
    "platform engineering",
    "kubernetes",
    "terraform",
    "infrastructure as code",
    "talos linux",
    "kairos",
    "immutable infrastructure",
    "golang",
    "helm",
    "proxmox",
    "edge computing",
    "linux",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

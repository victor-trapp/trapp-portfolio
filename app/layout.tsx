import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Intro } from "@/components/intro/intro";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { StarField } from "@/components/sections/star-field";
import { PersonJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/metadata";
import { introBootScript } from "@/lib/intro";
import { cn } from "@/lib/utils";

import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/** Display face for headings: geometric, a little engineered, not another Inter. */
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Mono carries the technical voice: project names, tags, terminal frames. */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07030f",
  colorScheme: "dark",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    // suppressHydrationWarning: the boot script sets data-intro on <html> before React hydrates.
    <html
      lang="en"
      className={cn("scroll-smooth", sans.variable, display.variable, mono.variable)}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        {/*
          Scroll-in animations render their initial state server-side, so every
          animated element arrives as opacity:0 and is only revealed by JS. If
          JS never runs, the page is blank. This puts it back.
        */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="overflow-x-hidden overflow-y-scroll font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface-raised focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <PersonJsonLd />
        <WebSiteJsonLd />

        <Intro />
        <StarField />
        <Navbar />

        <main id="content" className="pt-nav">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

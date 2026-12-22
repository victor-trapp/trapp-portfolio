"use client";

import { useEffect, useState } from "react";

import { INTRO_REVEAL_EVENT } from "@/lib/intro";

/** False while the intro still covers the page; true once it opens, or if there was no intro. */
export function useIntroRevealed() {
  const [revealed, setRevealed] = useState(
    () =>
      typeof window === "undefined" ||
      !document.documentElement.dataset.intro ||
      Boolean(window.__introRevealed),
  );

  useEffect(() => {
    if (revealed) return;
    const reveal = () => setRevealed(true);
    window.addEventListener(INTRO_REVEAL_EVENT, reveal);
    // The intro may have opened between render and this effect.
    if (window.__introRevealed) reveal();
    return () => window.removeEventListener(INTRO_REVEAL_EVENT, reveal);
  }, [revealed]);

  return revealed;
}

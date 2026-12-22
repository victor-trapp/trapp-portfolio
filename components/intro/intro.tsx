"use client";

import { useLayoutEffect } from "react";

import { INTRO_REVEAL_EVENT } from "@/lib/intro";

import "./intro.css";

/** When the hero starts rising: as the light floods out. In ms from first paint. */
const REVEAL_MS = 2700;

/** When the overlay is gone. Must match the intro-end delay in intro.css. */
const END_MS = 3600;

/** Matches the .intro-skip fade in intro.css. */
const SKIP_FADE_MS = 400;

const SKIP_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

/**
 * The animation is all CSS and starts from the boot script in <head>. This
 * only lets any click, key, scroll or touch skip it, tells the hero when to
 * rise, and clears data-intro once it's over.
 */
export function Intro() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.dataset.intro) return;

    const elapsed = performance.now() - (window.__introAt ?? 0);
    const timers: number[] = [];

    const announce = () => {
      if (window.__introRevealed) return;
      window.__introRevealed = true;
      window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
    };

    const stopListening = () =>
      SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip));

    const finish = () => {
      stopListening();
      delete html.dataset.intro;
      html.classList.remove("intro-skip");
      announce();
    };

    function skip(event: Event) {
      // Holding F5 or Ctrl+R through the reload repeats keydown: not a skip.
      if (event instanceof KeyboardEvent && event.repeat) return;
      stopListening();
      html.classList.add("intro-skip");
      announce();
      timers.push(window.setTimeout(finish, SKIP_FADE_MS));
    }

    if (elapsed >= END_MS) {
      finish();
      return;
    }

    SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    timers.push(window.setTimeout(announce, Math.max(0, REVEAL_MS - elapsed)));
    timers.push(window.setTimeout(finish, END_MS - elapsed));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      stopListening();
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <div className="eclipse">
        <div className="eclipse__sky">
          <div className="eclipse__stage">
            <div className="eclipse__corona" />
            <div className="eclipse__sun" />
            <div className="eclipse__limb" />
            <div className="eclipse__moon" />
          </div>
        </div>
        <div className="eclipse__flare">
          <span className="eclipse__bead" />
        </div>
      </div>
    </div>
  );
}

/** Fired when the overlay starts opening, so the hero rises into view instead of behind it. */
export const INTRO_REVEAL_EVENT = "intro:reveal";

declare global {
  interface Window {
    __introAt?: number;
    __introRevealed?: boolean;
  }
}

/**
 * Runs in <head> before first paint so the overlay is up before any of the
 * page shows. Home page only, once per browser session (sessionStorage, so a
 * reload or coming back to / doesn't replay it), never with reduced motion.
 * If storage is blocked it just plays every time. No JS means no data-intro,
 * and the page renders as normal.
 */
export const introBootScript = `(function(){if(location.pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;try{if(sessionStorage.getItem('intro-seen'))return;sessionStorage.setItem('intro-seen','1');}catch(e){}document.documentElement.dataset.intro='playing';window.__introAt=performance.now();})();`;

import Link from "next/link";

import { FOOTER_DATA } from "@/data";

export const Footer = () => {
  return (
    <footer className="border-t border-edge/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        {/* Closing call: the one thing a visitor should do before leaving. */}
        <div className="hud relative mb-16 flex flex-col items-start justify-between gap-6 overflow-hidden border border-edge/60 bg-surface/40 p-8 sm:p-10 md:flex-row md:items-center">
          <div aria-hidden className="grid-texture absolute inset-0" />
          <div className="relative">
            <p className="telemetry flex items-center gap-3">
              <span className="text-ion">04</span>
              <span aria-hidden className="h-px w-8 bg-edge" />
              Contact
            </p>
            <h2 className="mt-4 font-display text-step-3 font-semibold tracking-tight text-ink">
              Let&apos;s connect
            </h2>
            <p className="mt-2 max-w-[48ch] text-ink-muted">
              Interested in Linux, platform engineering or anything in my home lab? I&apos;m happy
              to talk through any of these projects.
            </p>
          </div>
          <Link
            href="mailto:victorsysadm@gmail.com"
            className="group relative inline-flex shrink-0 items-center gap-2 bg-ink px-6 py-3 font-mono text-step--1 font-semibold text-void transition-colors duration-300 hover:bg-ion"
          >
            Send a message
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {FOOTER_DATA.map((column) => (
            <div key={column.title}>
              <h3 className="telemetry text-ion">{column.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {column.data.map(({ icon: Icon, name, link }) => (
                  <li key={name}>
                    <Link
                      href={link}
                      target={link.startsWith("http") ? "_blank" : undefined}
                      rel={link.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="inline-flex items-center gap-2 text-step--1 text-ink-muted transition-colors hover:text-ink"
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" />}
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-edge/60 pt-6 font-mono text-step--1 text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Victor Antunes</span>
          <span>Next.js on Vercel · end of transmission</span>
        </div>
      </div>
    </footer>
  );
};

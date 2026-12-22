"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

import { NAV_LINKS, SOCIALS } from "@/data";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // The bar only earns its border and blur once content is behind it.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A menu that stays open while the page scrolls away behind it looks broken.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-nav transition-colors duration-300",
        isScrolled ? "bg-void/80 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div
          className={cn(
            "h-full bg-gradient-to-r from-transparent via-nebula to-transparent transition-opacity duration-500",
            isScrolled ? "animate-navbar-pulse opacity-100" : "opacity-0",
          )}
        />
      </div>

      <nav className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2">
          <Image
            src="/images/branding/va-logo.webp"
            alt=""
            width={44}
            height={24}
            draggable={false}
            className="transition-transform duration-300 group-hover:scale-110"
          />
          <span className="hidden font-mono text-step--1 font-semibold text-ink-muted transition-colors duration-300 group-hover:text-ink sm:block">
            victor@antunes-lab
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map(({ title, link }) => {
              const isExternal = link.startsWith("http");
              return (
                <li key={title}>
                  <Link
                    href={link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className="relative font-mono text-step--1 text-ink-muted transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-nebula after:to-ion after:transition-all after:duration-300 hover:text-ink hover:after:w-full"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="flex items-center gap-4">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <li key={name}>
                <Link href={link} target="_blank" rel="noreferrer noopener" aria-label={name}>
                  <Icon className="h-5 w-5 text-ink-faint transition-all duration-300 hover:scale-110 hover:text-nebula" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-edge text-ink transition-colors duration-300 hover:border-nebula/60 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <HiXMark className="h-5 w-5" /> : <HiBars3 className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="absolute inset-x-0 top-nav border-b border-edge bg-surface/95 p-6 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map(({ title, link }) => {
              const isExternal = link.startsWith("http");
              return (
                <li key={title}>
                  <Link
                    href={link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl border border-edge/60 bg-white/[0.03] px-5 py-3 text-center font-mono text-ink-muted transition-colors hover:border-nebula/50 hover:text-ink"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="mt-6 flex justify-center gap-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <li key={name}>
                <Link href={link} target="_blank" rel="noreferrer noopener" aria-label={name}>
                  <Icon className="h-6 w-6 text-ink-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

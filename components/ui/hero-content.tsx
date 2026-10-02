"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { LAB_FACTS } from "@/data";

const rise = (delay: number) => ({
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
});

/** Cutout source is 755x1407; height drives the size so he never outgrows the fold. */
const Portrait = ({ className }: { className?: string }) => (
  <div className={className}>
    {/*
      Tilted orbit behind him. The flattening lives on the wrapper so the inner
      ring can spin in plain circles and still trace an ellipse.
    */}
    <div className="pointer-events-none absolute left-1/2 top-[30%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2">
      <div className="absolute inset-0 rotate-[-16deg] scale-y-[0.32]">
        <div className="absolute inset-0 rounded-full border border-ion/25" />
        <div
          className="absolute inset-0 animate-orbit [--orbit-period:24s]"
          style={{ transformOrigin: "50% 50%" }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ion shadow-[0_0_12px_3px_hsl(var(--ion)/0.7)]" />
        </div>
      </div>
      <div className="absolute inset-[-12%] rotate-[-16deg] scale-y-[0.32]">
        <div className="absolute inset-0 rounded-full border border-dashed border-edge/70" />
      </div>
    </div>

    {/* Backlight. Sits behind the silhouette so he separates from the starfield. */}
    <div className="pointer-events-none absolute inset-x-[-28%] bottom-[6%] top-[4%] bg-[radial-gradient(ellipse_at_50%_58%,hsl(var(--nebula)/0.30),transparent_66%)] blur-2xl" />
    <div className="pointer-events-none absolute inset-x-[-10%] bottom-[10%] top-[26%] bg-[radial-gradient(ellipse_at_50%_70%,hsl(var(--ion)/0.14),transparent_62%)] blur-3xl" />

    <Image
      src="/images/branding/victor-cutout.webp"
      alt="Victor Antunes"
      fill
      priority
      sizes="(max-width: 1024px) 60vw, 420px"
      draggable={false}
      className="portrait-cutout select-none object-contain object-bottom"
    />
  </div>
);

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mx-auto flex w-full max-w-6xl flex-col px-6 lg:min-h-[calc(100svh-var(--nav-h))]"
    >
      {/* Upper zone: copy on the left, portrait anchored bottom-right. */}
      <div className="relative flex flex-1 items-center">
        <div className="relative z-10 w-full max-w-[34rem] py-8 lg:py-16">
          <motion.div
            variants={rise(0.1)}
            className="hud inline-flex items-center gap-3 px-4 py-2 [--hud-size:8px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-beacon rounded-full bg-ion" />
              <span className="relative h-2 w-2 rounded-full bg-ion" />
            </span>
            <span className="font-mono text-step--1 tracking-wide text-ink">
              Junior Platform Engineer
            </span>
            <span className="hidden font-mono text-step--1 text-ink-faint sm:inline">
              · LON 51.5°N
            </span>
          </motion.div>

          <motion.h1
            variants={rise(0.2)}
            className="mt-6 font-display text-step-5 font-bold leading-[1.02] tracking-tight text-ink lg:mt-7"
          >
            Hi, I&apos;m Victor.
            <br />I build <span className="text-ion">platforms</span>.
          </motion.h1>

          <motion.p
            variants={rise(0.3)}
            className="mt-5 max-w-[44ch] text-step-0 text-ink-muted lg:mt-6"
          >
            I&apos;m from Brazil and I&apos;ve been in the UK since 2019. Linux support is where I
            started: services, networking, logs, production going wrong at the worst possible
            moment. That&apos;s the layer everything else sits on. What I do now is Kubernetes,
            Terraform and Go, on a Proxmox lab I can take apart whenever I want.
          </motion.p>

          <motion.div
            variants={rise(0.4)}
            className="mt-7 flex flex-wrap items-center gap-3 lg:mt-9"
          >
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 bg-ink px-6 py-3 font-mono text-step--1 font-semibold text-void transition-colors duration-300 hover:bg-ion"
            >
              See what I&apos;ve built
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/work"
              className="hud px-6 py-3 font-mono text-step--1 text-ink-muted transition-colors duration-300 [--hud-color:hsl(var(--text-faint))] hover:text-ink hover:[--hud-color:hsl(var(--ion))]"
            >
              Read the write-ups
            </Link>
          </motion.div>
        </div>

        {/* Desktop: stands on the divider, bottom-aligned to the facts band. */}
        <motion.div
          variants={rise(0.25)}
          className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block"
        >
          <Portrait className="relative h-full max-h-[760px] w-[clamp(300px,30vw,420px)]" />
        </motion.div>
      </div>

      {/* Mobile: portrait sits between the copy and the facts band. */}
      <motion.div variants={rise(0.25)} className="lg:hidden">
        <Portrait className="relative mx-auto -mt-2 h-[min(38vh,330px)] w-[min(52vw,190px)]" />
      </motion.div>

      {/* Facts band gives the hero a baseline and something for him to stand on. */}
      <motion.dl variants={rise(0.5)} className="relative z-20 grid grid-cols-3 gap-4 py-7">
        {LAB_FACTS.map((fact, index) => (
          <div key={fact.label} className="flex flex-col-reverse">
            <dt className="telemetry mt-2 text-[0.65rem] sm:text-step--1">
              <span className="text-ion">[{String(index + 1).padStart(2, "0")}]</span> {fact.label}
            </dt>
            <dd className="font-display text-step-2 font-semibold leading-none text-ink lg:text-step-3">
              {fact.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </motion.div>
  );
};

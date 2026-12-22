import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

import { Reveal } from "@/components/ui/reveal";

const SHOTS = [
  {
    src: "/images/projects/ktrapp/pods.webp",
    alt: "ktrapp's pods view, with the failing pods sorted to the top",
    caption: "Pods, failing ones first",
  },
  {
    src: "/images/projects/ktrapp/vms.webp",
    alt: "ktrapp's VM view, listing Proxmox VMs and the Kubernetes node each one runs",
    caption: "Proxmox VMs, linked to their Kubernetes nodes",
  },
] as const;

export const KtrappPreview = () => {
  return (
    <section id="ktrapp" className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <Reveal>
        <p className="telemetry flex items-center gap-3">
          <span className="text-ion">02</span>
          <span aria-hidden className="h-px w-8 bg-edge" />
          Latest project
        </p>
        <h2 className="mt-4 font-mono text-step-4 font-semibold tracking-tight text-ink">ktrapp</h2>
        <p className="mt-4 max-w-[62ch] text-ink-muted">
          A terminal UI that puts my Proxmox VMs and Kubernetes nodes, pods, alerts and events on
          one screen, drawn as a solar system. Each planet is a view, and its moons are the things
          that need a look.
        </p>
        <p className="mt-4 max-w-[62ch] text-step--1 text-ink-faint">
          Built in Go with Bubble Tea and client-go. From the same screen I can read logs, get a
          shell in a pod or a VM, restart or scale a deployment and reboot a VM. In Kitty the
          planets are drawn as real images with the Kitty graphics protocol.
        </p>

        <Link
          href="https://github.com/victor-trapp/ktrapp"
          target="_blank"
          rel="noreferrer noopener"
          className="mt-7 inline-flex items-center gap-1 font-mono text-step--1 text-ink-muted transition-colors hover:text-ion"
        >
          View source
          <HiArrowUpRight className="h-4 w-4" />
        </Link>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <div className="hud p-3 [--hud-size:18px]">
          <Image
            src="/images/projects/ktrapp/system.webp"
            alt="ktrapp's overview: the lab drawn as a solar system, a planet per view, with red and amber moons for things that need a look"
            width={1600}
            height={990}
            sizes="(min-width: 1152px) 1080px, 100vw"
            className="h-auto w-full rounded-md border border-edge/70"
          />
        </div>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SHOTS.map((shot, index) => (
          <Reveal key={shot.src} delay={0.15 + index * 0.05}>
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1600}
                height={720}
                sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                className="h-auto w-full rounded-md border border-edge/70"
              />
              <figcaption className="telemetry mt-3 text-[0.65rem]">{shot.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 font-mono text-step--1 text-ink-faint">
        Screenshots from <code>ktrapp --demo</code> running in Kitty, so none of it is a real
        cluster.
      </p>
    </section>
  );
};

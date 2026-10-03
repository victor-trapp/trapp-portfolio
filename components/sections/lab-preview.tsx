import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

import { LabTerminal } from "@/components/ui/lab-terminal";
import { Reveal } from "@/components/ui/reveal";

export const LabPreview = () => {
  return (
    <section id="labtui" className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <p className="telemetry flex items-center gap-3">
            <span className="text-ion">02</span>
            <span aria-hidden className="h-px w-8 bg-edge" />
            Currently building
          </p>
          <h2 className="mt-4 font-mono text-step-4 font-semibold tracking-tight text-ink">
            labtui
          </h2>
          <p className="mt-4 max-w-[52ch] text-ink-muted">
            A terminal dashboard that brings Proxmox VMs and Kubernetes resources into one view. It
            highlights resources that need attention and continues to show available information
            when part of the lab is unreachable.
          </p>
          <p className="mt-4 max-w-[52ch] text-step--1 text-ink-faint">
            Built in Go with Bubble Tea, it uses existing Kubernetes and Proxmox credentials. A demo
            mode lets you explore the interface without connecting to a cluster.
          </p>

          <Link
            href="https://github.com/victor-trapp/antunes-lab/tree/main/apps/labtui"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-7 inline-flex items-center gap-1 font-mono text-step--1 text-ink-muted transition-colors hover:text-ion"
          >
            View source
            <HiArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="hud p-3 [--hud-size:18px]">
            <LabTerminal />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

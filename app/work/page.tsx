import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Project write-ups",
  description: "Notes from the lab: Terraform, Kubernetes, immutable OS images and Go.",
};

export default function WorkIndexPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="telemetry flex items-center gap-3">
        <span className="text-ion">LOG</span>
        <span aria-hidden className="h-px w-8 bg-edge" />
        Field notes
      </p>
      <h1 className="mt-4 font-display text-step-4 font-bold tracking-tight text-ink">Write-ups</h1>
      <p className="mt-4 max-w-[60ch] text-ink-muted">
        What I built, where it went wrong, and what I&apos;d do differently. It&apos;s my own lab,
        so the scope is small and the mistakes are all mine.
      </p>

      <ul className="mt-12 divide-y divide-edge/60 border-y border-edge/60">
        {caseStudies.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`} className="group block py-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-mono text-step-1 font-semibold text-ink transition-colors group-hover:text-ion">
                  {project.title}
                </h2>
                <HiArrowUpRight className="h-4 w-4 shrink-0 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ion" />
              </div>
              <p className="mt-2 text-step--1 leading-relaxed text-ink-muted">
                {project.description}
              </p>
              <p className="mt-3 font-mono text-step--1 text-ink-faint">
                {project.tags.join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

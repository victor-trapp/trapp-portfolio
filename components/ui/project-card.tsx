import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

import { LabOrbit } from "@/components/ui/lab-orbit";
import { StatusSignal } from "@/components/ui/status-signal";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex items-center gap-1 font-mono text-step--1 text-ink-muted transition-colors hover:text-ion";

const ProjectLinks = ({ slug, repo, hasCaseStudy }: ProjectItem) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 whitespace-nowrap md:flex-nowrap">
    {hasCaseStudy && (
      <Link href={`/work/${slug}`} className={linkClass}>
        Read write-up
        <HiArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    )}
    <Link href={repo} target="_blank" rel="noreferrer noopener" className={linkClass}>
      View source
      <HiArrowUpRight className="h-3.5 w-3.5" />
    </Link>
  </div>
);

/** Tags read as a spec line, not a row of pills. */
const TagLine = ({ tags, className }: { tags: readonly string[]; className?: string }) => (
  <p
    className={cn("font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-faint", className)}
  >
    {tags.map((tag, i) => (
      <span key={tag}>
        {i > 0 && " / "}
        <span className="whitespace-nowrap">{tag}</span>
      </span>
    ))}
  </p>
);

/** The lead project: a wide panel with the lab drawn as a star system. */
export const FlagshipProject = (project: ProjectItem) => (
  <article className="hud relative grid overflow-hidden border border-edge/60 bg-surface/40 lg:grid-cols-[1.1fr_1fr]">
    <div className="relative flex flex-col p-7 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="telemetry whitespace-nowrap">
          <span className="text-ion">01</span> · Featured
        </span>
        <StatusSignal status={project.status} />
      </div>

      <h3 className="mt-8 font-mono text-step-3 font-semibold tracking-tight text-ink">
        {project.title}
      </h3>
      <p className="mt-4 max-w-[48ch] text-ink-muted">{project.description}</p>

      <TagLine tags={project.tags} className="mt-6" />

      <div className="mt-auto pt-10">
        <ProjectLinks {...project} />
      </div>
    </div>

    <div className="relative flex items-center justify-center border-t border-edge/60 p-6 lg:border-l lg:border-t-0">
      <div aria-hidden className="grid-texture absolute inset-0" />
      <LabOrbit className="relative w-full max-w-[380px]" />
      <p className="telemetry absolute bottom-4 right-5 text-[0.65rem]">9 VMs · 1 host</p>
    </div>
  </article>
);

/** Every other project: one line in the mission manifest. */
export const ManifestRow = ({ index, ...project }: ProjectItem & { index: number }) => (
  <article className="group relative grid grid-cols-1 gap-x-8 gap-y-3 border-b border-edge/60 py-7 transition-colors duration-300 hover:bg-surface/40 md:grid-cols-[4rem_1fr_17rem] md:px-4">
    {/* Scan line: an accent that sweeps in along the top edge on hover. */}
    <span
      aria-hidden
      className="absolute inset-x-0 top-[-1px] h-px origin-left scale-x-0 bg-gradient-to-r from-ion via-ion/60 to-transparent transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
    />

    <span className="telemetry pt-1 transition-colors group-hover:text-ion">
      {String(index).padStart(2, "0")}
    </span>

    <div className="min-w-0">
      <h3 className="font-mono text-step-1 font-semibold text-ink">{project.title}</h3>
      <p className="mt-2 max-w-[62ch] text-step--1 leading-relaxed text-ink-muted">
        {project.description}
      </p>
      <TagLine tags={project.tags} className="mt-4" />
    </div>

    <div className="flex flex-col items-start gap-3 md:items-end md:pt-1">
      <StatusSignal status={project.status} />
      <ProjectLinks {...project} />
    </div>
  </article>
);

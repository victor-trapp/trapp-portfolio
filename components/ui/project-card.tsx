import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

import { StatusSignal } from "@/components/ui/status-signal";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex items-center gap-1 font-mono text-step--1 text-ink-muted transition-colors hover:text-ion";

const ProjectLinks = ({ repo, site }: ProjectItem) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 whitespace-nowrap md:flex-nowrap">
    {site && (
      <Link href={site} target="_blank" rel="noreferrer noopener" className={linkClass}>
        Visit site
        <HiArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    )}
    {repo && (
      <Link href={repo} target="_blank" rel="noreferrer noopener" className={linkClass}>
        View source
        <HiArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    )}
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

/** One line in the project manifest. */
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

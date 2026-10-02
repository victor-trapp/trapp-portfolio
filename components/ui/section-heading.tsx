import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Two-digit sequence number, e.g. "01". Reads as a flight-plan step. */
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Shared header so every section opens with the same telemetry line. */
export const SectionHeading = ({
  index,
  label,
  title,
  children,
  className,
}: SectionHeadingProps) => (
  <div className={cn("max-w-2xl", className)}>
    <p className="telemetry flex items-center gap-3">
      <span className="text-ion">{index}</span>
      <span aria-hidden className="h-px w-8 bg-edge" />
      {label}
    </p>
    <h2 className="mt-4 font-display text-step-4 font-semibold leading-[1.05] tracking-tight text-ink">
      {title}
    </h2>
    {children && <div className="mt-4 text-ink-muted">{children}</div>}
  </div>
);

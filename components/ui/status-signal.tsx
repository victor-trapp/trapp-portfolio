import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

const SIGNAL: Record<ProjectStatus, { dot: string; text: string; label: string }> = {
  Live: { dot: "bg-emerald-400", text: "text-emerald-300", label: "Live" },
  "In Progress": { dot: "bg-amber-400", text: "text-amber-300", label: "Building" },
  Planned: { dot: "bg-ink-faint", text: "text-ink-faint", label: "Planned" },
};

/** Status as a transmitter light: live projects pulse, the rest hold steady. */
export const StatusSignal = ({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) => {
  const signal = SIGNAL[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em]",
        signal.text,
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        {status === "Live" && (
          <span className={cn("absolute inset-0 animate-beacon rounded-full", signal.dot)} />
        )}
        <span className={cn("relative h-1.5 w-1.5 rounded-full", signal.dot)} />
      </span>
      {signal.label}
    </span>
  );
};

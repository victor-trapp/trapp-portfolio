import { STATUS_LABEL, type ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

const SIGNAL: Record<ProjectStatus, { dot: string; text: string }> = {
  Live: { dot: "bg-emerald-400", text: "text-emerald-300" },
  "In Progress": { dot: "bg-amber-400", text: "text-amber-300" },
  Experiment: { dot: "bg-nebula", text: "text-nebula-text" },
  Planned: { dot: "bg-ink-faint", text: "text-ink-faint" },
  Client: { dot: "bg-ion", text: "text-ion" },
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
        "inline-flex items-center gap-2 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.18em]",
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
      {STATUS_LABEL[status]}
    </span>
  );
};

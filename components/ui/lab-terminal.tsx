"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Browser replica of labtui's frame.
 *
 * Every row here is copied from the real binary's output (`labtui --demo`),
 * including the ordering, glyphs and column widths. It is a depiction, so it
 * has to stay honest: if the tool changes, this changes.
 */

// Mirrors provider.Health in labtui. "idle" is HealthUnknown: a stopped VM
// is intentional in this lab, so it must not render as a failure here either.
type Health = "ok" | "warn" | "down" | "idle";

type Row = { health: Health; cells: string[] };

type Pane = {
  key: string;
  label: string;
  columns: string[];
  rows: Row[];
};

const PANES: Pane[] = [
  {
    key: "vms",
    label: "VMs",
    columns: ["ID", "NAME", "NODE", "STATUS", "CPU", "UPTIME"],
    rows: [
      { health: "warn", cells: ["131", "k8s-worker-01", "pve", "paused", "—", "—"] },
      { health: "idle", cells: ["121", "kairos-agent-01", "pve", "stopped", "—", "—"] },
      { health: "idle", cells: ["122", "kairos-agent-02", "pve", "stopped", "—", "—"] },
      { health: "ok", cells: ["130", "k8s-cp-01", "pve", "running", "9%", "6d"] },
      { health: "ok", cells: ["120", "kairos-cp", "pve", "running", "7%", "4d"] },
      { health: "ok", cells: ["140", "mender-cp", "pve", "running", "31%", "27d"] },
      { health: "ok", cells: ["110", "talos-cp-01", "pve", "running", "11%", "11d"] },
      { health: "ok", cells: ["111", "talos-worker-01", "pve", "running", "23%", "11d"] },
      { health: "ok", cells: ["100", "trapp-cp", "pve", "running", "4%", "19d"] },
    ],
  },
  {
    key: "nodes",
    label: "Nodes",
    columns: ["NAME", "STATUS", "ROLES", "VERSION", "AGE"],
    rows: [
      {
        health: "warn",
        cells: ["kairos-cp", "Ready,SchedulingDisabled", "control-plane", "v1.33.5", "4d"],
      },
      { health: "ok", cells: ["talos-cp-01", "Ready", "control-plane", "v1.33.5", "11d"] },
      { health: "ok", cells: ["talos-worker-01", "Ready", "worker", "v1.33.5", "11d"] },
    ],
  },
  {
    key: "pods",
    label: "Pods",
    columns: ["NAMESPACE", "NAME", "STATUS", "READY", "RS", "AGE"],
    rows: [
      {
        health: "down",
        cells: ["trapp-lab", "edge-status-api-6b9977c5f", "CrashLoopBackOff", "0/1", "7", "12m"],
      },
      {
        health: "warn",
        cells: ["kube-system", "metrics-server-5b8f6c9d7", "Running", "0/1", "4", "26m"],
      },
      { health: "ok", cells: ["kube-system", "coredns-7db6d8ff4d", "Running", "1/1", "1", "11d"] },
      {
        health: "ok",
        cells: ["trapp-lab", "edge-status-api-7d4c9f8b6", "Running", "1/1", "0", "3h"],
      },
    ],
  },
  {
    key: "events",
    label: "Events",
    columns: ["NAMESPACE", "REASON", "OBJECT", "MESSAGE"],
    rows: [
      {
        health: "warn",
        cells: [
          "trapp-lab",
          "BackOff",
          "pod/edge-status-api",
          "Back-off restarting failed container",
        ],
      },
      {
        health: "warn",
        cells: [
          "kube-system",
          "Unhealthy",
          "pod/metrics-server",
          "Readiness probe failed: statuscode 500",
        ],
      },
      {
        health: "ok",
        cells: ["trapp-lab", "Scheduled", "pod/edge-status-api", "Assigned to talos-worker-01"],
      },
    ],
  },
];

const GLYPH: Record<Health, string> = { ok: "●", warn: "▲", down: "✖", idle: "○" };

const HEALTH_CLASS: Record<Health, string> = {
  ok: "text-emerald-400",
  warn: "text-amber-400",
  down: "text-rose-400",
  idle: "text-ink-faint",
};

/** Column widths per pane, so the replica aligns like a real terminal. */
const GRID: Record<string, string> = {
  vms: "grid-cols-[1.2rem_2.2rem_8rem_3rem_4.5rem_3rem_3rem]",
  nodes: "grid-cols-[1.2rem_9rem_13rem_8rem_5rem_3rem]",
  pods: "grid-cols-[1.2rem_7rem_12rem_9rem_3.5rem_2rem_3rem]",
  events: "grid-cols-[1.2rem_7rem_6rem_10rem_1fr]",
};

const CYCLE_MS = 4200;

export const LabTerminal = ({ className }: { className?: string }) => {
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const paused = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;

    const id = setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % PANES.length);
    }, CYCLE_MS);

    return () => clearInterval(id);
  }, [reducedMotion]);

  const pane = useMemo(() => PANES[active]!, [active]);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-edge/70 bg-[#0a0616] font-mono text-[0.72rem] leading-relaxed shadow-[0_18px_50px_rgba(6,2,18,0.5)] sm:text-[0.8rem]",
        className,
      )}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-edge/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate text-ink-faint">
          labtui<span className="hidden sm:inline"> — talos + proxmox</span>
        </span>
        {/* Rows are copied from `labtui --demo`, not fetched from the lab. */}
        <span className="ml-auto shrink-0 text-ink-faint">Demo preview</span>
      </div>

      <div className="p-4">
        {/* Tab strip, mirroring the lipgloss underline on the active tab. */}
        <div className="flex gap-4" role="tablist" aria-label="labtui panes">
          {PANES.map((p, i) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "border-b pb-1 transition-colors",
                i === active
                  ? "border-nebula text-nebula-text"
                  : "border-transparent text-ink-faint hover:text-ink-muted",
              )}
            >
              {p.label} {p.rows.length}
            </button>
          ))}
        </div>

        {/* Rows */}
        {/*
          The table scrolls sideways on narrow screens. A scrollable region with
          no focusable content is unreachable by keyboard, so it takes focus
          itself and announces what it is.
        */}
        <div
          className="mt-4 min-h-[15.5rem] overflow-x-auto [mask-image:linear-gradient(to_right,black_88%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ion"
          tabIndex={0}
          role="group"
          aria-label={`labtui ${pane.label} output`}
        >
          <div className="w-max min-w-full">
            <div className={cn("grid gap-x-3 text-ink-faint", GRID[pane.key])} aria-hidden>
              <span />
              {pane.columns.map((c) => (
                <span key={c} className="truncate">
                  {c}
                </span>
              ))}
            </div>

            <ul className="mt-1">
              {pane.rows.map((row) => (
                <li
                  key={row.cells.join("|")}
                  className={cn("grid gap-x-3 py-0.5 text-ink-muted", GRID[pane.key])}
                >
                  <span className={HEALTH_CLASS[row.health]} aria-label={row.health}>
                    {GLYPH[row.health]}
                  </span>
                  {row.cells.map((cell, i) => (
                    <span key={i} className="truncate">
                      {cell}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 flex flex-wrap gap-x-2 text-ink-faint">
          {["↑/↓ move", "tab switch", "r refresh", "q quit"].map((hint, i, arr) => (
            <span key={hint} className="whitespace-nowrap">
              {hint}
              {i < arr.length - 1 && " ·"}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

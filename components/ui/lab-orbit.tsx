import type { CSSProperties } from "react";

/**
 * antunes-lab drawn as a star system: the Proxmox host at the centre, each
 * cluster on its own orbit, and every VM a body on that orbit.
 *
 * Same nine VMs and states as the labtui replica, so it stays honest: stopped
 * VMs are hollow (stopped is intentional here), paused is amber.
 */

type Vm = { name: string; state: "running" | "stopped" | "paused" };

type Ring = {
  label: string;
  radius: number;
  /** Seconds per revolution; outer rings move slower, like real orbits. */
  period: number;
  reverse?: boolean;
  vms: Vm[];
};

const RINGS: Ring[] = [
  {
    label: "talos",
    radius: 78,
    period: 70,
    vms: [
      { name: "talos-cp-01", state: "running" },
      { name: "talos-worker-01", state: "running" },
    ],
  },
  {
    label: "kairos",
    radius: 126,
    period: 110,
    reverse: true,
    vms: [
      { name: "kairos-cp", state: "running" },
      { name: "kairos-agent-01", state: "stopped" },
      { name: "kairos-agent-02", state: "stopped" },
    ],
  },
  {
    label: "vms",
    radius: 172,
    period: 160,
    vms: [
      { name: "k8s-cp-01", state: "running" },
      { name: "k8s-worker-01", state: "paused" },
      { name: "mender-cp", state: "running" },
      { name: "trapp-cp", state: "running" },
    ],
  },
];

const C = 200;

const bodyProps = (state: Vm["state"]) => {
  if (state === "stopped") {
    return { fill: "hsl(var(--void))", stroke: "hsl(var(--text-faint))", strokeWidth: 1.2 };
  }
  if (state === "paused") return { fill: "#fbbf24" };
  return { fill: "hsl(var(--ion))" };
};

export const LabOrbit = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 400 400"
    className={className}
    role="img"
    aria-label="antunes-lab: a Proxmox host running nine VMs across a Talos cluster, a Kairos cluster and standalone VMs"
  >
    <defs>
      <radialGradient id="core-glow">
        <stop offset="0%" stopColor="hsl(var(--nebula))" stopOpacity="0.55" />
        <stop offset="100%" stopColor="hsl(var(--nebula))" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Orbits and their labels stay still; only the bodies travel. */}
    {RINGS.map((ring) => (
      <g key={ring.label}>
        <circle
          cx={C}
          cy={C}
          r={ring.radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeDasharray={ring.label === "vms" ? "2 5" : undefined}
        />
        <text
          x={C + 6}
          y={C - ring.radius - 5}
          fill="hsl(var(--text-faint))"
          fontSize="9"
          fontFamily="var(--font-mono)"
          letterSpacing="1.5"
        >
          {ring.label.toUpperCase()}
        </text>
      </g>
    ))}

    {RINGS.map((ring) => (
      <g
        key={`${ring.label}-bodies`}
        className={ring.reverse ? "animate-orbit-reverse" : "animate-orbit"}
        style={
          {
            "--orbit-period": `${ring.period}s`,
            transformOrigin: `${C}px ${C}px`,
          } as CSSProperties
        }
      >
        {ring.vms.map((vm, i) => {
          // Offset each ring so bodies don't line up on the same spoke.
          const angle = (i / ring.vms.length) * Math.PI * 2 + ring.radius / 40;
          const x = C + Math.cos(angle) * ring.radius;
          const y = C + Math.sin(angle) * ring.radius;
          return (
            <circle key={vm.name} cx={x} cy={y} r={4.5} {...bodyProps(vm.state)}>
              <title>{`${vm.name} · ${vm.state}`}</title>
            </circle>
          );
        })}
      </g>
    ))}

    {/* The host. */}
    <circle cx={C} cy={C} r={46} fill="url(#core-glow)" />
    <circle cx={C} cy={C} r={20} fill="hsl(var(--surface-raised))" stroke="hsl(var(--nebula))" />
    <text
      x={C}
      y={C + 3.5}
      textAnchor="middle"
      fill="hsl(var(--text))"
      fontSize="10"
      fontFamily="var(--font-mono)"
    >
      pve
    </text>
  </svg>
);

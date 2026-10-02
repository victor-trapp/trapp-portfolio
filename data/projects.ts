export type ProjectStatus = "Live" | "In Progress" | "Planned";

export type ProjectItem = {
  /** Used for the case-study route: /work/<slug>. */
  slug: string;
  title: string;
  /** One line for the card. The case study carries the detail. */
  description: string;
  repo: string;
  tags: readonly string[];
  status: ProjectStatus;
  /** Featured projects lead the grid and get a wider card. */
  featured?: boolean;
  /** Set once a case study exists at content/work/<slug>.mdx. */
  hasCaseStudy?: boolean;
};

const PROJECT_LIST = [
  {
    slug: "antunes-lab",
    title: "antunes-lab",
    description:
      "The lab everything else comes out of. Proxmox on one box, Terraform in front of it, two Kubernetes clusters on top, and whatever I’m pulling apart that month.",
    repo: "https://github.com/victor-trapp/antunes-lab",
    tags: ["Kubernetes", "Terraform", "Proxmox", "Go", "Linux"],
    status: "Live",
    featured: true,
  },
  {
    slug: "proxmox-lab",
    title: "proxmox-lab",
    description:
      "Nine Proxmox VMs defined in Terraform, state in Azure Blob. Several of them were built by hand first and imported, which is the part worth reading about.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/proxmox-lab",
    tags: ["Terraform", "Proxmox", "Azure", "IaC"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "trapp-os",
    title: "trapp-os",
    description:
      "A Kairos image for the lab with k3s, a boot menu, a login banner and the node config baked in. Boot the ISO and a control plane installs itself.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/experiments/kairos",
    tags: ["Kairos", "k3s", "Immutable Linux", "Edge"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "edge-status-api",
    title: "edge-status-api",
    description:
      "A Go HTTP service running on the Talos cluster. Helm chart, liveness and readiness probes, resource limits, and a NodePort so I can curl it from the lab network.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/apps/edge-status-api",
    tags: ["Go", "Kubernetes", "Helm", "Talos", "Docker"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "labtui",
    title: "labtui",
    description:
      "A terminal dashboard in Go. Proxmox VMs and Kubernetes nodes, pods and events in one view, sorted so the broken things sit at the top.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/apps/labtui",
    tags: ["Go", "Kubernetes", "Bubble Tea", "client-go"],
    status: "In Progress",
  },
  {
    slug: "kube-aliases",
    title: "kube-aliases",
    description:
      "Shell functions that map systemctl and journalctl onto kubectl. It works, and using it is what taught me why I’d rather not.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/experiments",
    tags: ["Bash", "Kubernetes", "Developer Experience"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "budget-app",
    title: "Budget App",
    description:
      "A monthly budget planner. Income, expense categories, and an avalanche-method simulation for paying debt down in the right order.",
    repo: "https://github.com/victor-trapp",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    status: "In Progress",
  },
] as const satisfies readonly ProjectItem[];

/** Literal union of slugs, so case-study routes can be checked at compile time. */
export type ProjectSlug = (typeof PROJECT_LIST)[number]["slug"];

/**
 * Widened on export: `as const` narrows each entry to its own exact shape, which
 * makes optional fields like `featured` unreadable across the whole list.
 */
export const PROJECTS: readonly ProjectItem[] = PROJECT_LIST;

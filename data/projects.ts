export type ProjectStatus = "Live" | "In Progress" | "Experiment" | "Planned";

/** How each status reads on the site. "Live" means deployed in the lab, not production. */
export const STATUS_LABEL: Record<ProjectStatus, string> = {
  Live: "Running in my lab",
  "In Progress": "In development",
  Experiment: "Experiment",
  Planned: "Planned",
};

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
      "My home lab for exploring platform engineering: Proxmox infrastructure managed with Terraform, two Kubernetes clusters, and practical experiments with Linux and Go.",
    repo: "https://github.com/victor-trapp/antunes-lab",
    tags: ["Kubernetes", "Terraform", "Proxmox", "Go", "Linux"],
    status: "Live",
    featured: true,
  },
  {
    slug: "proxmox-lab",
    title: "proxmox-lab",
    description:
      "Nine Proxmox VMs managed with Terraform and remote state in Azure Blob Storage. This project covers provisioning new machines, importing existing infrastructure and handling resource changes safely.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/proxmox-lab",
    tags: ["Terraform", "Proxmox", "Azure", "IaC"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "trapp-os",
    title: "trapp-os",
    description:
      "A customised Kairos image for provisioning a k3s control-plane node in my lab, with unattended installation, node configuration and custom boot and login screens.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/experiments/kairos",
    tags: ["Kairos", "k3s", "Immutable Linux", "Edge"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "edge-status-api",
    title: "edge-status-api",
    description:
      "A small Go HTTP service used to practise deploying applications to Kubernetes, including container builds, Helm packaging, health probes and resource configuration.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/apps/edge-status-api",
    tags: ["Go", "Kubernetes", "Helm", "Talos", "Docker"],
    status: "Live",
    hasCaseStudy: true,
  },
  {
    slug: "labtui",
    title: "labtui",
    description:
      "A Go terminal dashboard for viewing Proxmox VMs alongside Kubernetes nodes, pods and events, with resources needing attention shown first.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/apps/labtui",
    tags: ["Go", "Kubernetes", "Bubble Tea", "client-go"],
    status: "In Progress",
  },
  {
    slug: "kube-aliases",
    title: "kube-aliases",
    description:
      "A Bash experiment that maps familiar Linux service commands to Kubernetes operations, exploring where those similarities help and where they break down.",
    repo: "https://github.com/victor-trapp/antunes-lab/tree/main/experiments",
    tags: ["Bash", "Kubernetes", "Developer Experience"],
    status: "Experiment",
    hasCaseStudy: true,
  },
  {
    slug: "budget-app",
    title: "Budget App",
    description:
      "A personal budget planner for tracking monthly income and expenses, with a debt-repayment simulation that prioritises higher-interest balances.",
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

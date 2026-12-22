export type ProjectStatus = "Live" | "In Progress" | "Experiment" | "Planned" | "Client";

/** How each status reads on the site. "Live" means deployed in the lab, not production. */
export const STATUS_LABEL: Record<ProjectStatus, string> = {
  Live: "Running in my lab",
  "In Progress": "In development",
  Experiment: "Experiment",
  Planned: "Planned",
  Client: "Client site",
};

export type ProjectItem = {
  slug: string;
  title: string;
  /** One line for the card. */
  description: string;
  /** Left out when the repo is private. */
  repo?: string;
  /** Where the project is live, for websites. */
  site?: string;
  tags: readonly string[];
  status: ProjectStatus;
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: "ktrapp",
    title: "ktrapp",
    description:
      "A terminal UI for my Proxmox and Kubernetes lab, drawn as a solar system. VMs, nodes, pods, alerts and logs on one screen, with shells, restarts and VM power controls built in.",
    repo: "https://github.com/victor-trapp/ktrapp",
    tags: ["Go", "Bubble Tea", "client-go", "Proxmox", "Kubernetes"],
    status: "Live",
  },
  {
    slug: "driving-test",
    title: "driving-test",
    description:
      "A self-hosted app for practising the UK car theory test: lessons, mock tests, hazard perception and road signs. It runs as a single container with SQLite on my k3s cluster.",
    repo: "https://github.com/victor-trapp/driving-test",
    tags: ["React", "TypeScript", "Express", "SQLite", "Docker", "k3s"],
    status: "Live",
  },
  {
    slug: "smart-trapp",
    title: "smart-trapp",
    description:
      "Pulls my electricity usage and tariff rates from the Octopus Energy API, works out what I'm actually paying and shows it on a dashboard. Next step is deploying it to Kubernetes with Argo CD.",
    repo: "https://github.com/victor-trapp/smart-trapp",
    tags: ["Go", "htmx", "SQLite", "GitHub Actions", "Argo CD"],
    status: "In Progress",
  },
  {
    slug: "decor-cortinas",
    title: "Decor Cortinas",
    description:
      "Website for a made-to-measure curtain manufacturer in Santa Catarina, Brazil, with enquiry and partner forms that go straight to WhatsApp.",
    repo: "https://github.com/victor-trapp/decor-cortinas",
    site: "https://www.decorcortinas.com",
    tags: ["Next.js", "TypeScript", "Playwright", "Vercel"],
    status: "Client",
  },
  {
    slug: "br-massage-therapy",
    title: "BR Massage Therapy",
    description:
      "Single-page site for an independent massage therapist in West London. No database or tracking, enquiries go to WhatsApp, phone or Instagram.",
    site: "https://brmassagetherapy.co.uk",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    status: "Client",
  },
  {
    slug: "mini-coxinhas",
    title: "Mini Coxinhas",
    description:
      "Menu site for a small snack shop in Santa Catarina, Brazil, with orders taken over WhatsApp from any page.",
    repo: "https://github.com/victor-trapp/mini-coxinhas",
    tags: ["React", "Vite", "TypeScript", "Tailwind"],
    status: "Client",
  },
];

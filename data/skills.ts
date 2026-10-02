import type { IconType } from "react-icons";
import {
  SiAnsible,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGo,
  SiHelm,
  SiK3S,
  SiKubernetes,
  SiLinux,
  SiNextdotjs,
  SiPostgresql,
  SiProxmox,
  SiReact,
  SiTailwindcss,
  SiTalos,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

export type Skill = {
  name: string;
  icon: IconType;
};

export type SkillGroup = {
  title: string;
  /** One line on why this group matters, not a list of the tools again. */
  blurb: string;
  skills: readonly Skill[];
};

/**
 * Ordered by what the work actually is: clusters first, then what builds them.
 * Linux sits in the OS group now, not at the top — it is the floor, not the job.
 */
export const SKILL_GROUPS = [
  {
    title: "Kubernetes",
    blurb:
      "Two clusters in the lab. Deployments, Helm charts, probes, and working out why a pod is in CrashLoopBackOff.",
    skills: [
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Helm", icon: SiHelm },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    title: "Infrastructure as code",
    blurb:
      "Terraform holds the nine Proxmox VMs, with state in Azure Blob and no storage keys anywhere in the config.",
    skills: [
      { name: "Terraform", icon: SiTerraform },
      { name: "Proxmox", icon: SiProxmox },
      { name: "Azure", icon: VscAzure },
      { name: "Ansible", icon: SiAnsible },
    ],
  },
  {
    title: "Immutable OS & edge",
    blurb:
      "Talos and Kairos nodes, built as images rather than configured over SSH. Reboot is the real test.",
    skills: [
      { name: "Talos", icon: SiTalos },
      { name: "k3s", icon: SiK3S },
      { name: "Linux", icon: SiLinux },
    ],
  },
  {
    title: "Go",
    blurb:
      "The language I actually want to be writing. A terminal dashboard and an HTTP service so far, both pointed at the real lab rather than at test data.",
    skills: [
      { name: "Go", icon: SiGo },
      { name: "Bash", icon: SiGnubash },
    ],
  },
  {
    title: "Delivery",
    blurb:
      "Every push runs format, lint, typecheck and build before anything is allowed near an image.",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    title: "Web",
    blurb: "This site, and a budget app I’m building on the side.",
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
] as const satisfies readonly SkillGroup[];

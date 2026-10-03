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
      "Running two lab clusters and working with deployments, Helm charts and health probes, alongside day-to-day troubleshooting.",
    skills: [
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Helm", icon: SiHelm },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    title: "Infrastructure as code",
    blurb:
      "Managing nine Proxmox VMs with Terraform, with remote state in Azure Blob Storage and Entra ID authentication.",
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
      "Exploring image-based Linux systems with Talos and Kairos, including installation, node configuration and behaviour after a reboot.",
    skills: [
      { name: "Talos", icon: SiTalos },
      { name: "k3s", icon: SiK3S },
      { name: "Linux", icon: SiLinux },
    ],
  },
  {
    title: "Go",
    blurb:
      "Building practical tools for my lab, including a terminal dashboard and an HTTP service deployed to Kubernetes.",
    skills: [
      { name: "Go", icon: SiGo },
      { name: "Bash", icon: SiGnubash },
    ],
  },
  {
    title: "Delivery",
    blurb:
      "Using GitHub Actions on this portfolio to run formatting, linting, type-checking and build checks on every push and pull request.",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    title: "Web",
    blurb:
      "Building this portfolio and a personal budget application with Next.js, TypeScript and PostgreSQL.",
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
] as const satisfies readonly SkillGroup[];

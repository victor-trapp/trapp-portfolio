import { readFile } from "node:fs/promises";
import path from "node:path";

import { PROJECTS, type ProjectItem } from "@/data/projects";

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

/**
 * Metadata lives in data/projects.ts so it is type-checked and shared with the
 * home page; MDX files hold only the prose. That keeps one source of truth for
 * titles, tags and status instead of duplicating them into frontmatter.
 */
export const caseStudies: readonly ProjectItem[] = PROJECTS.filter(
  (project) => project.hasCaseStudy,
);

export function getCaseStudy(slug: string): ProjectItem | undefined {
  return caseStudies.find((project) => project.slug === slug);
}

export async function readCaseStudySource(slug: string): Promise<string> {
  // slug comes from generateStaticParams, which only ever yields known slugs,
  // but resolve and check anyway so a future caller cannot escape the dir.
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (path.dirname(file) !== CONTENT_DIR) throw new Error(`Invalid slug: ${slug}`);
  return readFile(file, "utf8");
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { HiArrowLeft, HiArrowUpRight } from "react-icons/hi2";

import { mdxComponents } from "@/components/mdx/mdx-components";
import { ArticleJsonLd } from "@/components/seo/json-ld";
import { STATUS_LABEL } from "@/data/projects";
import { caseStudies, getCaseStudy, readCaseStudySource } from "@/lib/content";
import { mdxOptions, readingTime } from "@/lib/mdx";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Victor Antunes`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const source = await readCaseStudySource(slug);
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: { mdxOptions },
  });

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-16">
      <ArticleJsonLd
        title={project.title}
        description={project.description}
        slug={project.slug}
        tags={project.tags}
      />

      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-step--1 text-ink-faint transition-colors hover:text-ink"
      >
        <HiArrowLeft className="h-4 w-4" />
        All projects
      </Link>

      <header className="mt-8 border-b border-edge/60 pb-8">
        <h1 className="font-mono text-step-4 font-bold tracking-tight text-ink">{project.title}</h1>
        <p className="mt-4 text-step-1 leading-relaxed text-ink-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-step--1 text-ink-faint">
          <span>{STATUS_LABEL[project.status]}</span>
          <span>{readingTime(source)} min read</span>
          <Link
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-ion transition-colors hover:text-ink"
          >
            View source
            <HiArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-edge/70 bg-surface/60 px-2.5 py-1 font-mono text-step--1 text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="[&>*:first-child]:mt-0">{content}</div>
    </article>
  );
}

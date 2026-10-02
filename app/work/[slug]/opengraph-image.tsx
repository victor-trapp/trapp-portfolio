import { ImageResponse } from "next/og";

import { OgFrame, OG_CONTENT_TYPE, OG_SIZE } from "@/components/og/og-frame";
import { caseStudies, getCaseStudy } from "@/lib/content";

export const alt = "Project write-up";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getCaseStudy(slug);

  return new ImageResponse(
    <OgFrame
      eyebrow="Write-up"
      title={project?.title ?? "Work"}
      description={project?.description ?? ""}
      tags={project?.tags ?? []}
    />,
    size,
  );
}

import { ImageResponse } from "next/og";

import { OgFrame, OG_CONTENT_TYPE, OG_SIZE } from "@/components/og/og-frame";

export const alt = "Victor Antunes — Junior Platform Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return new ImageResponse(
    <OgFrame
      eyebrow="Junior Platform Engineer"
      title="Hi, I’m Victor. From sysadmin to platform engineering."
      description="A background in Linux support, now working hands-on with Kubernetes, Terraform and Go in my home lab."
      tags={["Kubernetes", "Terraform", "Go", "Talos"]}
    />,
    size,
  );
}

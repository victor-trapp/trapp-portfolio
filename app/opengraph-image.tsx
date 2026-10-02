import { ImageResponse } from "next/og";

import { OgFrame, OG_CONTENT_TYPE, OG_SIZE } from "@/components/og/og-frame";

export const alt = "Victor Antunes — Junior Platform Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return new ImageResponse(
    <OgFrame
      eyebrow="Junior Platform Engineer"
      title="Hi, I’m Victor. I build platforms."
      description="Kubernetes, Terraform and Go, on immutable Linux nodes I build myself. Most of it runs in a Proxmox lab at home."
      tags={["Kubernetes", "Terraform", "Go", "Talos"]}
    />,
    size,
  );
}

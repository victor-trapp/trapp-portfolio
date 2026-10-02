import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/metadata";
import { SOCIALS } from "@/data";

/**
 * Injected as a plain script tag rather than via next/script so it lands in the
 * server-rendered HTML, which is what crawlers read.
 */
const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script
    type="application/ld+json"
    // Values come from local config, never user input.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export const PersonJsonLd = () => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      jobTitle: "Junior Platform Engineer",
      email: "mailto:victorsysadm@gmail.com",
      image: `${SITE_URL}/images/branding/victor-cutout.webp`,
      sameAs: SOCIALS.map((social) => social.link),
      knowsAbout: [
        "Platform Engineering",
        "Kubernetes",
        "Terraform",
        "Infrastructure as Code",
        "Talos Linux",
        "Immutable Infrastructure",
        "Go",
        "Helm",
        "Proxmox",
        "Linux",
      ],
    }}
  />
);

export const WebSiteJsonLd = () => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-GB",
    }}
  />
);

export const ArticleJsonLd = ({
  title,
  description,
  slug,
  tags,
}: {
  title: string;
  description: string;
  slug: string;
  tags: readonly string[];
}) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${SITE_URL}/work/${slug}`,
      keywords: tags.join(", "),
      inLanguage: "en-GB",
      author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    }}
  />
);

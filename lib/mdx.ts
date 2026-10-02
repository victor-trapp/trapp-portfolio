import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { PluggableList } from "unified";

const prettyCodeOptions: PrettyCodeOptions = {
  // Blue-violet palette; sits closer to the site's nebula ramp than the
  // usual green-on-black themes do.
  theme: "poimandres",
  keepBackground: false,
  defaultLang: { block: "text", inline: "text" },
};

const remarkPlugins: PluggableList = [remarkGfm];

const rehypePlugins: PluggableList = [
  rehypeSlug,
  [rehypePrettyCode, prettyCodeOptions],
  [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
];

export const mdxOptions = { remarkPlugins, rehypePlugins };

/** ~200 wpm, rounded up. Good enough to set expectations, not a promise. */
export function readingTime(source: string): number {
  const words = source.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

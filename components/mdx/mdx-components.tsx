import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Pulled-out note. `tone` picks the accent, defaulting to a neutral aside. */
export const Callout = ({
  tone = "note",
  title,
  children,
}: {
  tone?: "note" | "warning" | "lesson";
  title?: string;
  children: ReactNode;
}) => {
  const tones = {
    note: "border-ion/35 bg-ion/[0.06]",
    warning: "border-amber-400/35 bg-amber-400/[0.06]",
    lesson: "border-nebula/40 bg-nebula/[0.07]",
  } as const;

  const labels = { note: "Note", warning: "Careful", lesson: "What it taught me" } as const;

  return (
    <aside className={cn("my-7 rounded-xl border px-5 py-4", tones[tone])}>
      <p className="font-mono text-step--1 uppercase tracking-widest text-ink-muted">
        {title ?? labels[tone]}
      </p>
      <div className="mt-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
};

const anchor = (props: ComponentPropsWithoutRef<"a">) => {
  const href = props.href ?? "";
  const isExternal = href.startsWith("http");

  // rehype-autolink-headings wraps every heading in an <a>, which MDX routes
  // through this component. Those must not look like links, or every heading
  // reads as clickable body copy.
  if (props.className?.includes("heading-anchor")) {
    return (
      <a href={href} className="text-inherit no-underline">
        {props.children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer noopener" : undefined}
      className="text-ion underline decoration-ion/35 underline-offset-4 transition-colors hover:decoration-ion"
    >
      {props.children}
    </Link>
  );
};

export const mdxComponents = {
  a: anchor,
  Callout,
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      {...props}
      className="mt-14 scroll-mt-28 text-step-2 font-semibold tracking-tight text-ink"
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 {...props} className="mt-10 scroll-mt-28 text-step-1 font-semibold text-ink" />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p {...props} className="my-5 leading-[1.75] text-ink-muted" />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul {...props} className="my-5 list-disc space-y-2 pl-6 text-ink-muted marker:text-nebula" />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      {...props}
      className="my-5 list-decimal space-y-2 pl-6 text-ink-muted marker:font-mono marker:text-nebula"
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li {...props} className="pl-1 leading-[1.7]" />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong {...props} className="font-semibold text-ink" />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className="my-6 border-l-2 border-nebula/50 pl-5 italic text-ink-muted"
    />
  ),
  hr: () => <hr className="my-12 border-edge/60" />,
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-7 overflow-x-auto rounded-xl border border-edge/60">
      <table {...props} className="w-full border-collapse text-left text-step--1" />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      {...props}
      className="border-b border-edge/60 bg-surface/60 px-4 py-3 font-mono text-step--1 uppercase tracking-wider text-ink"
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td {...props} className="border-b border-edge/30 px-4 py-3 align-top text-ink-muted" />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...props}
      className="my-6 overflow-x-auto rounded-xl border border-edge/60 bg-[#0a0616] p-4 font-mono text-step--1 leading-relaxed [&>code]:bg-transparent [&>code]:p-0"
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => {
    // rehype-pretty-code puts data-language on fenced blocks. Those are styled
    // by the <pre> wrapper, so only true inline code gets the pill.
    const isBlock = "data-language" in props;

    return (
      <code
        {...props}
        className={
          isBlock
            ? "font-mono"
            : "bg-nebula/12 rounded-[4px] px-1.5 py-0.5 font-mono text-[0.9em] text-ink before:content-none after:content-none"
        }
      />
    );
  },
};

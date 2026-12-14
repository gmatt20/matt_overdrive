import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Flow, Gap, Shot } from "@/components/CaseStudyBits";

function slugify(children: React.ReactNode) {
  return String(children)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Case-study prose, styled to match the rest of the site. */
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2
      id={slugify(children)}
      className="mt-14 scroll-mt-20 border-t border-border pt-8 text-xl font-bold tracking-tight text-foreground first:mt-0 first:border-t-0 first:pt-0 md:text-2xl"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 text-base font-semibold text-foreground">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
      {children}
    </p>
  ),
  ul: ({ children }) => <ul className="mt-4 space-y-2">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:font-mono marker:text-xs marker:text-brand/70">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground [ol_&]:list-item">
      <span aria-hidden="true" className="shrink-0 text-brand/50 [ol_&]:hidden">
        —
      </span>
      <span>{children}</span>
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-medium text-foreground">{children}</strong>
  ),
  em: ({ children }) => <em className="text-foreground/90">{children}</em>,
  a: ({ href = "", children }) => {
    const external = href.startsWith("http");
    return (
      <Link
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="inline-flex items-center gap-0.5 text-brand underline-offset-4 hover:underline"
      >
        {children}
        {external && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
      </Link>
    );
  },
  code: ({ children }) => (
    <code className="rounded border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[12.5px] text-foreground">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mt-5 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[12.5px] leading-relaxed text-foreground [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-5 border-l-2 border-brand/60 pl-4 [&_p]:mt-0 [&_p]:text-foreground/90">
      {children}
    </blockquote>
  ),
  Flow,
  Gap,
  Shot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import { AwardBadge, Stack, StatusPill } from "@/components/ProjectBits";
import { ZoomImage } from "@/components/ZoomImage";
import { caseStudies } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} case study`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) notFound();

  // "Next project" cycles through the listed case studies only; unlisted
  // pages still resolve and point back into the list.
  const listed = caseStudies.filter((p) => p.group !== "more");
  const next = listed[(listed.indexOf(project) + 1) % listed.length];

  const { default: Content } = await import(
    `@/content/projects/${project.slug}.mdx`
  );

  const links = [
    ...(project.href ? [{ label: "Live site", href: project.href }] : []),
    ...(project.links ?? []),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <header className="space-y-6 pb-10 pt-10 md:pt-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            Projects
          </Link>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
                Case study
              </p>
              {project.status && <StatusPill status={project.status} />}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {project.title}
            </h1>
            {(project.role || project.period) && (
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {[project.role, project.period].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>

          {project.award && <AwardBadge award={project.award} />}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Stack items={project.stack} />
            {links.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] tracking-wide text-brand transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {project.image && (
            <ZoomImage
              src={project.image}
              alt={`${project.title} screenshot`}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted/30"
            >
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className={
                  project.fit === "contain"
                    ? "object-contain p-4"
                    : project.position === "center"
                      ? "object-cover object-center"
                      : "object-cover object-top"
                }
              />
            </ZoomImage>
          )}
        </header>

        <article className="pb-16">
          <Content />
        </article>

        <Link
          href={`/projects/${next.slug}`}
          className="group mb-16 flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand/50"
        >
          <span className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Next project
            </span>
            <span className="block text-lg font-semibold tracking-tight text-foreground">
              {next.title}
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1"
          />
        </Link>

        <Footer />
      </div>
    </div>
  );
}

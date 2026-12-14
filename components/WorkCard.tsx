import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Project } from "@/types/Project";
import { AwardBadge, ProjectPlate, Stack, StatusPill } from "./ProjectBits";

function SourceLinks({ project }: { project: Project }) {
  const links = [
    ...(project.href ? [{ label: "Live site", href: project.href }] : []),
    ...(project.links ?? []),
  ];

  if (links.length === 0 && !project.caseStudy) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.caseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 rounded-full border border-brand/40 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-brand transition-colors hover:border-brand hover:text-foreground"
        >
          Case study
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      )}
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
  );
}

function RoleLine({ project }: { project: Project }) {
  if (!project.role && !project.period) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand/90">
      {project.role && <span>{project.role}</span>}
      {project.period && (
        <span className="text-brand/70">
          {project.role && (
            <span aria-hidden="true" className="mr-2 text-brand/40">
              ·
            </span>
          )}
          {project.period}
        </span>
      )}
    </p>
  );
}

export function FeaturedWork({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article
      id={project.slug}
      className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/40">
      {project.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted/30 md:aspect-[2.3/1]">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 1180px) 820px, 100vw"
            className="object-cover object-top"
          />
          {project.status && (
            <StatusPill
              status={project.status}
              className="absolute left-4 top-4"
            />
          )}
        </div>
      )}

      <div className="grid gap-8 p-7 md:grid-cols-[1.55fr_1fr] md:gap-10 md:p-9">
        <div className="space-y-4">
          {project.award && <AwardBadge award={project.award} />}

          <RoleLine project={project} />

          <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {project.title}
          </h3>

          <p className="max-w-prose text-[15px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:border-l md:border-border md:pl-8">
          {project.stack && project.stack.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                Stack
              </p>
              <Stack items={project.stack} />
            </div>
          )}

          <div className="mt-auto pt-1">
            <SourceLinks project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkTile({ project }: { project: Project }) {
  return (
    <article
      id={project.slug}
      className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/40">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted/20">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 100vw"
            className={
              project.fit === "contain"
                ? "object-contain p-4"
                : cn(
                    "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                    project.position === "center" ? "object-center" : "object-top",
                  )
            }
          />
        ) : (
          <ProjectPlate title={project.title} />
        )}

        {project.status && (
          <StatusPill
            status={project.status}
            className="absolute left-4 top-4"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        {project.award && <AwardBadge award={project.award} />}

        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <RoleLine project={project} />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto space-y-3 pt-2">
          <Stack items={project.stack} />
          <SourceLinks project={project} />
        </div>
      </div>
    </article>
  );
}

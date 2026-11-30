import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types/Project";
import { Stack } from "./ProjectBits";

function SourceLinks({ project }: { project: Project }) {
  const links = [
    ...(project.href ? [{ label: "Live site", href: project.href }] : []),
    ...(project.links ?? []),
  ];

  if (links.length === 0) return null;

  return (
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
    <article className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/40">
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
        </div>
      )}

      <div className="grid gap-8 p-7 md:grid-cols-[1.55fr_1fr] md:gap-10 md:p-9">
        <div className="space-y-4">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand/90">
            <span>{project.role}</span>
            {project.period && (
              <>
                <span aria-hidden="true" className="text-brand/40">
                  ·
                </span>
                <span className="text-brand/70">{project.period}</span>
              </>
            )}
          </p>

          <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {project.title}
          </h3>

          <p className="max-w-prose text-[15px] leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>

          {project.description && (
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground/75">
              {project.description}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-6 md:border-l md:border-border md:pl-8">
          {project.impact && project.impact.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                Outcome
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.impact.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background/40 px-2 py-1 font-mono text-[10.5px] text-foreground/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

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
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted/30">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent" />
        )}
      </div>

      <div className="flex flex-1 items-start justify-between gap-3 p-5">
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-foreground">
            {project.title}
          </h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand/80">
            {project.role}
          </p>
          <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-brand"
        />
      </div>
    </>
  );

  const className =
    "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/40";

  if (!project.href) {
    return <div className={className}>{body}</div>;
  }

  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {body}
    </Link>
  );
}

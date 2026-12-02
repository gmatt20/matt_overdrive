import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildingProjects } from "@/data/projects";
import { Project } from "@/types/Project";
import { ProjectPlate, Stack, StatusPill } from "./ProjectBits";
import { Section } from "./Section";

function BuildingCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/40">
      <div className="relative min-h-[200px] flex-1 overflow-hidden border-b border-border bg-muted/20">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 100vw"
            className={
              project.fit === "contain" ? "object-contain p-4" : "object-cover"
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

      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto space-y-3 pt-2">
          {project.stack && <Stack items={project.stack} />}

          {project.href && (
            <Link
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] tracking-wide text-brand transition-colors hover:text-foreground"
            >
              Open
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function Building() {
  return (
    <Section id="building" index="03" title="Building now">
      <div className="grid gap-6 sm:grid-cols-2">
        {buildingProjects.map((project) => (
          <BuildingCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}

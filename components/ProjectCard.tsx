import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Project } from "@/types/Project";
import { ProjectPlate } from "./ProjectBits";

/**
 * Image, name, and year. Award-winning projects get a gold outline and
 * their placing. Everything else lives in the case study.
 */
export function ProjectCard({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  const award = project.award;

  return (
    <Link
      id={project.slug}
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex scroll-mt-24 flex-col overflow-hidden rounded-xl border bg-card transition-colors",
        award
          ? "border-yellow-500/40 hover:border-yellow-500/70"
          : "border-border hover:border-brand/50",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b bg-muted/20",
          award ? "border-yellow-500/25" : "border-border",
        )}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 100vw"
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
              project.position === "center" ? "object-center" : "object-top",
            )}
          />
        ) : (
          <ProjectPlate title={project.title} />
        )}
      </div>

      <div className="space-y-1.5 px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <span className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-muted-foreground">
            {project.year}
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5 text-muted-foreground/40 transition-colors",
                award ? "group-hover:text-yellow-500" : "group-hover:text-brand",
              )}
            />
          </span>
        </div>

        {award && (
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-yellow-500">
            <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
            {award.label}
          </p>
        )}
      </div>
    </Link>
  );
}

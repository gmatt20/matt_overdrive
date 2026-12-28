import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { projectHref } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Project } from "@/types/Project";

/**
 * One line per project: name, award or role, and a summary, with an optional
 * screenshot thumbnail. Rows open the case study, or the live site for work
 * that has none.
 */
export function ProjectList({
  title,
  projects,
  thumbnails,
}: {
  title: string;
  projects: Project[];
  thumbnails?: boolean;
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </h3>

      <ul className="divide-y divide-border/70 border-y border-border/70">
        {projects.map((project) => {
          const external = project.caseStudy === false;

          return (
            <li key={project.slug}>
              <Link
                id={project.slug}
                href={projectHref(project)}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex scroll-mt-24 items-start gap-4 py-3.5"
              >
                {thumbnails && project.image && (
                  <span className="relative mt-0.5 aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-md border border-border bg-muted/20 sm:w-32">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </span>
                )}

                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[15px] font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand">
                      {project.title}
                    </span>
                    {project.award ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-yellow-500">
                        <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {project.award.label}
                      </span>
                    ) : (
                      project.role && (
                        <span className="font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
                          {project.role}
                        </span>
                      )
                    )}
                  </span>
                  <span className="block text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </span>
                </span>

                <ArrowUpRight
                  aria-label={external ? "Opens live site" : undefined}
                  aria-hidden={external ? undefined : true}
                  className={cn(
                    "mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-colors",
                    project.award
                      ? "group-hover:text-yellow-500"
                      : "group-hover:text-brand",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

export function SelectedWork() {
  return (
    <Section id="projects" index="02" title="Projects">
      <div className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>

        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brand transition-colors hover:text-foreground"
        >
          All {projects.length} projects
          <ArrowRight
            aria-hidden="true"
            className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </Section>
  );
}

import { clientProjects, featuredProjects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectList } from "./ProjectList";

/**
 * Featured projects first as cards, then client and community work as
 * one-line rows.
 */
export function ProjectGroups() {
  return (
    <div className="space-y-12">
      <div className="grid gap-5 sm:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
          />
        ))}
      </div>

      <ProjectList
        title="Client & community work"
        projects={clientProjects}
        thumbnails
      />
    </div>
  );
}

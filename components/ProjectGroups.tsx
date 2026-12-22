import {
  clientProjects,
  featuredProjects,
  moreProjects,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectList } from "./ProjectList";

/**
 * Featured projects first (leads full width, the rest two up), then client
 * and community work, then everything else as one-line rows.
 */
export function ProjectGroups() {
  const leads = featuredProjects.filter((project) => project.lead);
  const rest = featuredProjects.filter((project) => !project.lead);

  return (
    <div className="space-y-12">
      <div className="space-y-5">
        {leads.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index === 0}
          />
        ))}
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <ProjectList title="Client & community work" projects={clientProjects} />
      <ProjectList title="More projects" projects={moreProjects} />
    </div>
  );
}

import { projects } from "@/data/projects";
import { Section } from "./Section";
import { FeaturedWork, WorkTile } from "./WorkCard";

export function SelectedWork() {
  const [featured, ...rest] = projects;

  return (
    <Section id="projects" index="01" title="Projects">
      <div className="space-y-6">
        <FeaturedWork project={featured} priority />
        <div className="grid gap-6 sm:grid-cols-2">
          {rest.map((project) => (
            <WorkTile key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}

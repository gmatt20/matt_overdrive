import { clientProjects } from "@/data/projects";
import { Section } from "./Section";
import { FeaturedWork, WorkTile } from "./WorkCard";

export function SelectedWork() {
  const [featured, ...rest] = clientProjects;

  return (
    <Section
      id="work"
      index="02"
      title="Selected work"
      caption="Shipped for clients and community"
    >
      <div className="space-y-6">
        <FeaturedWork project={featured} priority />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <WorkTile key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Everything I've built, from award-winning hackathon projects to shipped products, each with a case study.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const years = [...new Set(projects.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <header className="space-y-5 pb-12 pt-10 md:pt-14">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            Home
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Projects
          </h1>
          <p className="max-w-prose text-[15px] leading-relaxed text-muted-foreground">
            Everything I&apos;ve built. Open any project for the problem, my
            role, how it works, and what came of it.
          </p>
        </header>

        <div className="space-y-14 pb-20">
          {years.map((year) => (
            <section key={year} className="space-y-6">
              <div className="flex items-center gap-4">
                <h2 className="font-mono text-sm tracking-[0.2em] text-brand">
                  {year}
                </h2>
                <div aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((p) => p.year === year)
                  .map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
              </div>
            </section>
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
}

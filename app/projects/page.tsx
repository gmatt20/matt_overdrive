import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import { ProjectGroups } from "@/components/ProjectGroups";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured projects with case studies, client and community work, and everything else I've built, from award-winning hackathon projects to shipped products.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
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
            The four I&apos;d show you first, then client and community work,
            then everything else. Each case study covers the problem, my role,
            how it works, and what came of it.
          </p>
        </header>

        <div className="pb-20">
          <ProjectGroups />
        </div>

        <Footer />
      </div>
    </div>
  );
}

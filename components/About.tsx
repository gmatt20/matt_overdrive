import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/experience";
import { Section } from "./Section";

function Highlight({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>;
}

export function About() {
  return (
    <Section id="about" index="04" title="About">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-10">
        <div className="max-w-prose space-y-4">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            I engineer and ship <Highlight>AI-powered products</Highlight> that
            simplify workflows and empower people.
          </p>

          <p className="text-[15px] leading-relaxed text-muted-foreground">
            I built and shipped <Highlight>Tonavo</Highlight> (formerly Bravo AI),
            a voice-first calendar assistant that turns natural conversation into
            real scheduling actions. It started as a web app, became a{" "}
            <Highlight>Chrome extension</Highlight> to sit where people actually
            work, and is now being rebuilt as a{" "}
            <Highlight>native Swift app for macOS</Highlight>.
          </p>

          <p className="text-[15px] leading-relaxed text-muted-foreground">
            I’m currently pursuing my{" "}
            <Highlight>Master’s in Software Engineering at UC Irvine</Highlight>,
            strengthening my fundamentals and collaborating with talented peers
            to build awesome software.
          </p>

          <p className="text-[15px] leading-relaxed text-muted-foreground">
            My approach to software engineering is informed by my{" "}
            <Highlight>background in psychology</Highlight>. I believe great
            software starts with understanding people, and I strive to put users
            at the center of every engineering decision.
          </p>

          <p className="rounded-lg border border-brand/20 bg-brand/[0.06] px-3 py-2.5 text-[15px] leading-relaxed text-muted-foreground">
            I’m currently seeking{" "}
            <span className="font-medium text-brand">
              Summer 2027 Software Engineering internship
            </span>{" "}
            opportunities.
          </p>

          <p className="pt-1 font-mono text-[11px] tracking-wide text-muted-foreground/60">
            Rock on 🤟
          </p>
        </div>

        <div className="space-y-3 md:border-l md:border-border md:pl-8">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <GraduationCap className="h-4 w-4 text-brand" aria-hidden="true" />
            Education
          </h3>

          {education.map((school) => (
            <div
              key={school.school}
              className="rounded-lg border border-border bg-card/60 p-4 transition-colors hover:border-brand/40"
            >
              <p className="text-sm font-semibold text-foreground">
                {school.school}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {school.degree}
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] text-muted-foreground/65">
                <span>{school.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                  {school.location}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

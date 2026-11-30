import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/experience";
import { Section } from "./Section";

const paragraphs = [
  "I build AI products end to end. That usually means the unglamorous parts — streaming audio, auth, billing, schema design — and then the interface that makes all of it feel simple.",
  "I studied psychology before software and it shows: I start from how a person actually behaves, then design the system backward from there.",
  "These days I’m at UC Irvine for an M.S. in Software Engineering, still shipping on the side.",
];

export function About() {
  return (
    <Section id="about" index="05" title="About" caption="Psychology → software">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10">
        <div className="max-w-prose space-y-4">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[15px] leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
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
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">
                  {school.school}
                </p>
                <span className="shrink-0 font-mono text-[10px] tracking-wide text-muted-foreground/60">
                  {school.period}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {school.degree}
              </p>
              <p className="mt-2 flex items-center gap-1 font-mono text-[10px] text-muted-foreground/65">
                <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                {school.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

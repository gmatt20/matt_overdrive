import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/experience";
import { Section } from "./Section";

function Highlight({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>;
}

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="space-y-9">
        {/* Same composition as my LinkedIn banner, minus the domain. */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-[#0b0b0b]">
          <div className="absolute -bottom-12 left-6 hidden h-28 w-28 overflow-hidden rounded-full md:left-10 md:block md:h-40 md:w-40 xl:h-48 xl:w-48">
            <Image
              src="/headshot.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="192px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col items-end gap-1.5 px-6 pb-6 pt-7 text-right md:gap-2 md:px-10 md:pb-10 md:pt-9">
            <p className="text-xl font-bold tracking-tight text-foreground md:text-[1.65rem] xl:text-[2.4rem]">
              Software Engineer
            </p>
            <p className="text-[1.6rem] font-extrabold leading-[1.08] tracking-tight text-brand md:text-[2.125rem] xl:text-[2.75rem]">
              Building AI-powered products
            </p>
            <p className="text-xs font-bold tracking-tight text-foreground md:text-base">
              Full-stack engineering / Voice AI / Agentic systems
            </p>
            <p className="mt-11 text-xs font-bold tracking-tight text-brand md:mt-14 md:text-base">
              MSWE @ UC Irvine
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-10">
          <div className="max-w-prose space-y-4">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              I engineer and ship <Highlight>AI-powered products</Highlight>{" "}
              that simplify workflows and empower people.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              I built and shipped <Highlight>Tonavo</Highlight> (formerly Bravo
              AI), a voice-first calendar assistant that turns natural
              conversation into real scheduling actions. After gathering user
              feedback, I’m reimagining it as a{" "}
              <Highlight>Chrome extension</Highlight> to better integrate with
              how people work.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              I’m currently pursuing my{" "}
              <Highlight>
                Master’s in Software Engineering at UC Irvine
              </Highlight>
              , strengthening my fundamentals and collaborating with talented
              peers to build awesome software.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              My approach to software engineering is informed by my{" "}
              <Highlight>background in psychology</Highlight>. I believe great
              software starts with understanding people, and I strive to put
              users at the center of every engineering decision.
            </p>

            <p className="pt-1 font-mono text-[11px] tracking-wide text-muted-foreground/60">
              Rock on 🤟
            </p>
          </div>

          <div className="space-y-3 md:border-l md:border-border md:pl-8">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <GraduationCap
                className="h-4 w-4 text-brand"
                aria-hidden="true"
              />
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
                  <span className="shrink-0 font-mono text-[10px] tracking-wide text-muted-foreground/65">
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
      </div>
    </Section>
  );
}

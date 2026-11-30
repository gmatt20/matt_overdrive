import Link from "next/link";
import { ArrowUpRight, MapPin, Trophy } from "lucide-react";
import { experience } from "@/data/experience";
import { site } from "@/lib/site";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" index="04" title="Experience">
      <div className="space-y-8">
        {experience.map((job, index) => (
          <div
            key={`${job.company}-${job.role}`}
            className={index > 0 ? "border-t border-border/70 pt-8" : undefined}
          >
            <div className="grid gap-x-10 gap-y-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)]">
              <div className="space-y-1.5">
                <h3 className="text-[15px] font-semibold leading-snug text-foreground">
                  {job.role}
                </h3>
                <p className="text-sm font-semibold text-brand">
                  {job.company}
                </p>
                <p className="flex items-center gap-1 font-mono text-[10.5px] text-muted-foreground/70">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {job.location}
                </p>
                <p className="font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
                  {job.period}
                </p>
              </div>

              <div className="space-y-3">
                <ul className="space-y-2">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-brand/50"
                      >
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {(job.award || job.links?.length) && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {job.award &&
                      (job.awardHref ? (
                        <Link
                          href={job.awardHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-2 py-0.5 text-[10px] font-medium text-yellow-500 transition-colors hover:border-yellow-500/70"
                        >
                          <Trophy className="h-2.5 w-2.5" aria-hidden="true" />
                          {job.award}
                          <ArrowUpRight
                            className="h-2.5 w-2.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-2 py-0.5 text-[10px] font-medium text-yellow-500">
                          <Trophy className="h-2.5 w-2.5" aria-hidden="true" />
                          {job.award}
                        </span>
                      ))}

                    {job.links?.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-background/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-2.5 w-2.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card/60 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand/80">
          Open source
        </p>
        <h3 className="mt-2 text-sm font-semibold text-foreground">
          {site.openSource.project}
        </h3>
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
          {site.openSource.summary}
        </p>
        {site.openSource.href && (
          <Link
            href={site.openSource.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-brand transition-colors hover:text-foreground"
          >
            View pull request
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        )}
      </div>
    </Section>
  );
}

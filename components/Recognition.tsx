import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { recognition } from "@/data/recognition";
import { Section } from "./Section";

export function Recognition() {
  return (
    <Section
      id="recognition"
      index="04"
      title="Recognition"
      caption="Hackathon awards"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {recognition.map((item) => (
          <Link
            key={item.award}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-3 rounded-xl border border-yellow-500/25 bg-card p-5 transition-colors hover:border-yellow-500/60"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-yellow-500">
                <Trophy className="h-3 w-3" aria-hidden="true" />
                {item.award}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-yellow-500"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                {item.project}
              </p>
              <p className="font-mono text-[10.5px] tracking-wide text-muted-foreground/60">
                {item.event}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
}

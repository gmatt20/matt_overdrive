import Link from "next/link";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" index="06" title="Contact">
      <div className="rounded-xl border border-brand/25 bg-brand/[0.06] p-8 md:p-10">
        <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Let’s build something.
        </h3>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
          I’m looking for a Summer 2027 software engineering internship. Happy to
          walk through any of the work above — including the private repos.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          {site.resumeUrl ? (
            <Link
              href={site.resumeUrl}
              download
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-brand text-background hover:bg-brand/90",
              )}
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              Résumé
            </Link>
          ) : null}

          {site.email ? (
            <Link
              href={`mailto:${site.email}`}
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-brand text-background hover:bg-brand/90",
              )}
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {site.email}
            </Link>
          ) : null}

          <Link
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <SiGithub aria-hidden="true" />
            GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>

          <Link
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <SiLinkedin aria-hidden="true" />
            LinkedIn
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-8 font-mono text-[10.5px] tracking-wide text-muted-foreground/65">
          {site.location} · mattships.com
        </p>
      </div>
    </Section>
  );
}

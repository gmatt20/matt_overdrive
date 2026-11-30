import Link from "next/link";
import { FileDown, Mail, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";

export default function Hero() {
  const primaryHref = site.resumeUrl ?? "#contact";
  const primaryLabel = site.resumeUrl ? "Résumé" : "Get in touch";
  const PrimaryIcon = site.resumeUrl ? FileDown : Mail;

  return (
    <aside className="flex flex-col justify-between border-b border-border pb-12 pt-12 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:py-16">
      <div className="space-y-7">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border border-border bg-muted">
            <AvatarImage src="/headshot.webp" alt={site.name} />
            <AvatarFallback>MG</AvatarFallback>
          </Avatar>
          <div className="space-y-1.5">
            <h1 className="text-[26px] font-extrabold leading-none tracking-tight text-foreground">
              Matthew Garcia
            </h1>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-brand">
              {site.role}
            </p>
          </div>
        </div>

        <p className="max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
          {site.tagline}
        </p>

        <div className="flex items-start gap-2.5 rounded-lg border border-brand/25 bg-brand/[0.07] px-3.5 py-3">
          <span
            aria-hidden="true"
            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-green-500"
          />
          <div className="space-y-0.5">
            <p className="text-[13px] font-medium leading-snug text-foreground">
              {site.availability}
            </p>
            <p className="font-mono text-[10.5px] tracking-wide text-muted-foreground/80">
              {site.availabilityDetail}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={primaryHref}
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-1.5 bg-brand text-background hover:bg-brand/90",
            )}
            {...(site.resumeUrl ? { download: true } : {})}
          >
            <PrimaryIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {primaryLabel}
          </Link>

          {site.email && (
            <Link
              href={`mailto:${site.email}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Email
            </Link>
          )}

          <Link
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={buttonVariants({ variant: "outline", size: "icon-sm" })}
          >
            <SiGithub aria-hidden="true" />
          </Link>
          <Link
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={buttonVariants({ variant: "outline", size: "icon-sm" })}
          >
            <SiLinkedin aria-hidden="true" />
          </Link>
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {site.location}
        </p>
      </div>

      <div className="mt-10 hidden space-y-6 lg:block">
        <nav aria-label="Sections" className="flex flex-col gap-2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              <span
                aria-hidden="true"
                className="h-px w-4 bg-border transition-all duration-300 group-hover:w-7 group-hover:bg-brand"
              />
              {item.label}
            </a>
          ))}
        </nav>

        <p className="max-w-[30ch] font-mono text-[10.5px] leading-relaxed text-muted-foreground/55">
          {site.now}
        </p>
      </div>
    </aside>
  );
}

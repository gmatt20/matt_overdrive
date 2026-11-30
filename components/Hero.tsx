import Link from "next/link";
import { FileDown, Mail, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { SiteNav } from "./SiteNav";

export default function Hero() {
  const primaryHref = site.resumeUrl ?? "#contact";
  const primaryLabel = site.resumeUrl ? "Résumé" : "Get in touch";
  const PrimaryIcon = site.resumeUrl ? FileDown : Mail;

  return (
    <aside className="flex flex-col justify-between border-b border-border pb-10 pt-12 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:py-16">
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

      <div className="mt-10 lg:mt-0">
        <SiteNav />
      </div>
    </aside>
  );
}

import Link from "next/link";
import { FileDown, Mail, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { IdentityBanner } from "./IdentityBanner";
import { ProofList } from "./ProofList";
import { SiteNav } from "./SiteNav";

export default function Hero() {
  // Résumé first, then email, then LinkedIn — never a dead anchor.
  const primary = site.resumeUrl
    ? {
        href: site.resumeUrl,
        label: "Résumé",
        icon: FileDown,
        external: false,
        download: true,
      }
    : site.email
      ? {
          href: `mailto:${site.email}`,
          label: "Email",
          icon: Mail,
          external: false,
          download: false,
        }
      : {
          href: site.linkedin,
          label: "Get in touch",
          icon: Mail,
          external: true,
          download: false,
        };

  const PrimaryIcon = primary.icon;

  return (
    <aside className="flex flex-col border-b border-border pb-10 pt-10 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:py-14">
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold leading-none tracking-tight text-foreground lg:text-3xl">
          Matthew Garcia
        </h1>

        <IdentityBanner />

        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/[0.07] px-3 py-1 text-xs font-medium text-green-400">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-green-500"
            />
            {site.availability}
          </p>

          <ProofList />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={primary.href}
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-1.5 bg-brand text-background hover:bg-brand/90",
            )}
            {...(primary.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            {...(primary.download ? { download: true } : {})}
          >
            <PrimaryIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {primary.label}
          </Link>

          {site.email && site.resumeUrl && (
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

          {!primary.external && (
            <Link
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={buttonVariants({ variant: "outline", size: "icon-sm" })}
            >
              <SiLinkedin aria-hidden="true" />
            </Link>
          )}
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {site.location}
        </p>
      </div>

      <div className="mt-10">
        <SiteNav />
      </div>
    </aside>
  );
}

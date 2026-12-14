import Link from "next/link";
import { FileDown, GraduationCap, Mail, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { education } from "@/data/experience";
import { site } from "@/lib/site";
import { IdentityBanner } from "./IdentityBanner";
import { ProofList } from "./ProofList";
import { SiteNav } from "./SiteNav";

export default function Hero() {
  // Résumé first, then email, then LinkedIn — never a dead anchor.
  // A hosted résumé (e.g. Google Drive) opens in a new tab; a local PDF downloads.
  const resumeIsExternal = site.resumeUrl?.startsWith("http") ?? false;
  const primary = site.resumeUrl
    ? {
        href: site.resumeUrl,
        label: "Résumé",
        icon: FileDown,
        external: resumeIsExternal,
        download: !resumeIsExternal,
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
    <aside className="flex flex-col border-b border-border pb-10 pt-10 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:py-12 lg:[scrollbar-width:none]">
      <div className="space-y-5">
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

          {primary.href !== site.linkedin && (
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

        <ul className="space-y-2">
          {education.map((school) => (
            <li key={school.school} className="flex gap-2.5">
              <GraduationCap
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand/80"
                aria-hidden="true"
              />
              <div className="text-[13px] leading-snug">
                <p>
                  <span className="font-semibold text-foreground">
                    {school.school}
                  </span>{" "}
                  <span className="text-muted-foreground">{school.degree}</span>
                </p>
                <p className="font-mono text-[10px] tracking-wide text-muted-foreground/65">
                  {school.period}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-wide text-muted-foreground/70">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {site.location}
        </p>
      </div>

      <div className="mt-8">
        <SiteNav />
      </div>
    </aside>
  );
}

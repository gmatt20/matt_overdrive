import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-[12px] tracking-wide text-brand transition-colors hover:text-foreground"
            >
              {site.email}
            </a>
          )}
          <p className="font-mono text-[10.5px] tracking-wide text-muted-foreground/65">
            © {new Date().getFullYear()} {site.name} · Anaheim, CA
          </p>
        </div>
        <p className="max-w-md text-[11px] italic leading-relaxed text-muted-foreground/55">
          “Everything around you that you call life was made up by people who
          were no smarter than you.”
        </p>
      </div>
    </footer>
  );
}

import Image from "next/image";

/**
 * My LinkedIn banner, unboxed and stacked: headshot, then the statement
 * left-aligned underneath so it can use the full width of the rail.
 */
export function IdentityBanner() {
  return (
    <div className="space-y-5 md:space-y-6 lg:space-y-5">
      <div className="relative h-20 w-20 overflow-hidden rounded-full border border-border bg-muted md:h-28 md:w-28 lg:h-24 lg:w-24 xl:h-28 xl:w-28">
        <Image
          src="/headshot.webp"
          alt="Matthew Garcia"
          fill
          sizes="112px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-col items-start gap-1.5 text-left">
        <p className="text-base font-semibold tracking-tight text-foreground">
          Software Engineer
        </p>
        <p className="text-xl font-bold leading-tight tracking-tight text-brand lg:text-2xl">
          Building AI-powered products
        </p>
        <p className="text-sm font-medium leading-snug tracking-tight text-foreground/75">
          Full-stack engineering / Voice AI / Agentic systems
        </p>
      </div>
    </div>
  );
}

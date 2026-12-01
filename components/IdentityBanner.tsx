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
        <p className="text-sm font-bold tracking-tight text-foreground md:text-xl lg:text-base xl:text-lg">
          Software Engineer
        </p>
        <p className="text-[1.35rem] font-extrabold leading-[1.08] tracking-tight text-brand md:text-[2rem] lg:text-2xl xl:text-[1.75rem]">
          Building AI-powered products
        </p>
        <p className="text-[11px] font-bold leading-snug tracking-tight text-foreground md:text-[13px] lg:text-xs xl:text-[13px]">
          Full-stack engineering / Voice AI / Agentic systems
        </p>
        <p className="mt-3 text-[11px] font-bold tracking-tight text-brand md:mt-4 md:text-[13px] lg:mt-3 lg:text-xs xl:text-[13px]">
          MSWE @ UC Irvine
        </p>
      </div>
    </div>
  );
}

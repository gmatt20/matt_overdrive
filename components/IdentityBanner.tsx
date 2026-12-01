import Image from "next/image";

/**
 * My LinkedIn banner, unboxed: headshot on the left, statement right-aligned
 * beside it. Full width below lg where the sidebar is the page header.
 */
export function IdentityBanner() {
  return (
    <div className="flex items-end gap-4 md:gap-6 lg:gap-5 xl:gap-6">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-28 xl:w-28">
        <Image
          src="/headshot.webp"
          alt="Matthew Garcia"
          fill
          sizes="112px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-end gap-1.5 text-right">
        <p className="text-[13px] font-bold tracking-tight text-foreground md:text-[15px] lg:text-[13px] xl:text-sm">
          Software Engineer
        </p>
        <p className="text-[1.15rem] font-extrabold leading-[1.1] tracking-tight text-brand md:text-[1.75rem] lg:text-[1.09rem] xl:text-[1.25rem]">
          Building AI-powered products
        </p>
        <p className="text-[10px] font-bold leading-snug tracking-tight text-foreground md:text-[11px] lg:text-[10px] xl:text-[10.5px]">
          Full-stack engineering / Voice AI / Agentic systems
        </p>
        <p className="mt-3 text-[10px] font-bold tracking-tight text-brand md:mt-4 md:text-[11px] lg:mt-3 lg:text-[10px] xl:text-[10.5px]">
          MSWE @ UC Irvine
        </p>
      </div>
    </div>
  );
}

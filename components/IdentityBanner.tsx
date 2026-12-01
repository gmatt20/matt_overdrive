import Image from "next/image";

/**
 * My LinkedIn banner, recreated: right-aligned statement with the headshot
 * sitting bottom-left, clipped by the panel edge.
 *
 * Full width below lg (where the sidebar is the page header) and scaled down
 * inside the 290px desktop rail.
 */
export function IdentityBanner() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-[#0b0b0b]">
      <div className="absolute -bottom-6 left-4 h-20 w-20 overflow-hidden rounded-full md:-bottom-10 md:left-6 md:h-32 md:w-32 lg:-bottom-6 lg:left-3.5 lg:h-[72px] lg:w-[72px]">
        <Image
          src="/headshot.webp"
          alt="Matthew Garcia"
          fill
          sizes="(min-width: 768px) 128px, 80px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-col items-end gap-1 px-4 pb-4 pt-4 text-right md:gap-1.5 md:px-6 md:pb-6 md:pt-6 lg:gap-1 lg:px-4 lg:pb-4 lg:pt-4">
        <p className="text-sm font-bold tracking-tight text-foreground md:text-2xl lg:text-[13.5px]">
          Software Engineer
        </p>
        <p className="text-[1.05rem] font-extrabold leading-[1.1] tracking-tight text-brand md:text-[2rem] lg:text-[1.09rem]">
          Building AI-powered products
        </p>
        <p className="text-[10px] font-bold leading-snug tracking-tight text-foreground md:text-sm lg:text-[10.5px]">
          Full-stack engineering / Voice AI / Agentic systems
        </p>
        <p className="mt-5 text-[10px] font-bold tracking-tight text-brand md:mt-10 md:text-sm lg:mt-5 lg:text-[10.5px]">
          MSWE @ UC Irvine
        </p>
      </div>
    </div>
  );
}

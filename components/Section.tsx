import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  index: string;
  title: string;
  caption?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({
  id,
  index,
  title,
  caption,
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 space-y-8", className)}>
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="font-mono text-[11px] tracking-[0.2em] text-brand"
        >
          {index}
        </span>
        <h2 className="whitespace-nowrap text-xl font-bold tracking-tight text-foreground md:text-2xl">
          {title}
        </h2>
        <div aria-hidden="true" className="h-px flex-1 bg-border" />
        {caption && (
          <span className="hidden font-mono text-[11px] tracking-wide text-muted-foreground/75 sm:block">
            {caption}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

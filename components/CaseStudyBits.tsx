import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowDown, ArrowUpRight, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlowStep {
  label: string;
  detail: string;
}

/**
 * A numbered pipeline diagram: stacked with arrows on small screens, a
 * wrapping grid of steps on wider ones.
 */
const columns: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol
      className={cn(
        "mt-6 flex flex-col gap-2 sm:grid sm:grid-cols-2 sm:gap-3",
        columns[steps.length] ?? "md:grid-cols-3",
      )}
    >
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          <li className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
              {String(index + 1).padStart(2, "0")} · {step.label}
            </span>
            <span className="text-[13px] leading-snug text-muted-foreground">
              {step.detail}
            </span>
          </li>
          {index < steps.length - 1 && (
            <li
              aria-hidden="true"
              className="flex items-center justify-center text-brand/50 sm:hidden"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  );
}

/**
 * A captioned screenshot inside a case study. With `href`, the photo and a
 * caption link point to where it was originally posted.
 */
export function Shot({
  src,
  alt,
  caption,
  href,
  source = "View post on LinkedIn",
}: {
  src: StaticImageData;
  alt: string;
  caption?: string;
  href?: string;
  source?: string;
}) {
  const image = (
    <Image
      src={src}
      alt={alt}
      sizes="(min-width: 768px) 720px, 100vw"
      className="mx-auto h-auto max-h-[560px] w-auto max-w-full rounded-md"
    />
  );

  return (
    <figure className="mt-6">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-border bg-muted/20 p-3 transition-colors hover:border-brand/50"
        >
          {image}
        </a>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
          {image}
        </div>
      )}
      {(caption || href) && (
        <figcaption className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground/80">
          {caption}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-0.5 text-brand underline-offset-4 hover:underline",
                caption && "ml-1.5",
              )}
            >
              {source}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * A section only Matthew can write. Visible in development as a reminder,
 * hidden in production builds so drafts never ship half-finished.
 */
export function Gap({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="mt-5 rounded-lg border border-dashed border-yellow-500/50 bg-yellow-500/[0.05] p-4">
      <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-yellow-500">
        <PenLine className="h-3 w-3" aria-hidden="true" />
        To write (dev only)
      </p>
      <div className="mt-2 text-[13px] leading-relaxed text-muted-foreground [&_li]:text-[13px] [&_p]:mt-2 [&_p]:text-[13px] [&_p:first-child]:mt-0">
        {children}
      </div>
    </div>
  );
}

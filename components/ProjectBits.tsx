import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectAward, ProjectStatus, TechItem } from "@/types/Project";

export function AwardBadge({ award }: { award: ProjectAward }) {
  const body = (
    <>
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-yellow-500">
        <Trophy className="h-3 w-3" aria-hidden="true" />
        {award.label}
        {award.href && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
      </span>
      <span className="text-[11px] text-muted-foreground">{award.event}</span>
    </>
  );

  const className =
    "flex w-fit flex-col gap-1 rounded-lg border border-yellow-500/30 bg-yellow-500/[0.06] px-3 py-2";

  return award.href ? (
    <Link
      href={award.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(className, "transition-colors hover:border-yellow-500/60")}
    >
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

const statusStyles: Record<ProjectStatus, string> = {
  LIVE: "border-green-500/40 bg-green-500/10 text-green-400",
  TESTFLIGHT: "border-brand/45 bg-brand/10 text-brand",
  "PRIVATE BETA": "border-brand/45 bg-brand/10 text-brand",
  "IN DEV": "border-border bg-background/85 text-muted-foreground",
};

export function StatusPill({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] backdrop-blur",
        statusStyles[status],
        className,
      )}
    >
      {status === "LIVE" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-green-500"
        />
      )}
      {status}
    </span>
  );
}

export function Stack({
  items,
  className,
}: {
  items?: TechItem[];
  className?: string;
}) {
  if (!items?.length) return null;

  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map(({ name, icon: Icon }) => (
        <li
          key={name}
          className="flex items-center gap-1.5 rounded border border-border bg-background/50 px-2 py-1 font-mono text-[10.5px] text-muted-foreground"
        >
          {Icon ? <Icon aria-hidden="true" className="h-3 w-3 text-brand/80" /> : null}
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Palette-matched stand-in for projects that have no screenshot yet. */
export function ProjectPlate({ title }: { title: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col justify-end bg-[radial-gradient(120%_120%_at_20%_0%,rgba(119,136,170,0.18),transparent_62%)] p-6"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <span className="relative text-4xl font-extrabold tracking-tighter text-foreground/[0.14]">
        {title}
      </span>
    </div>
  );
}

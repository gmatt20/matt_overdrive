import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand">
        404
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        This page doesn’t exist.
      </h1>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        The link you followed is dead — the projects that used to live here were
        archived.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
        Back home
      </Link>
    </main>
  );
}

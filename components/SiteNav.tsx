"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { nav } from "@/lib/site";

export function SiteNav() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const els = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.3;

      let current = els[0].id;
      for (const el of els) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = el.id;
      }

      // At the very bottom, force the last section so Contact can win.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = els[els.length - 1].id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:flex-col lg:items-stretch lg:gap-1"
    >
      {nav.map((item) => {
        const isActive = active === item.href.slice(1);

        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "group flex items-center gap-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted-foreground/60 hover:text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "hidden h-px transition-all duration-300 lg:block",
                isActive
                  ? "w-7 bg-brand"
                  : "w-4 bg-border group-hover:w-7 group-hover:bg-brand",
              )}
            />
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}

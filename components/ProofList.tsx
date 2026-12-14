"use client";

import { site } from "@/lib/site";

/** Rail proof points: jump to the item that backs each one and flash it. */
export function ProofList() {
  const jumpTo = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    history.replaceState(null, "", href);

    // Restart the animation even if the same item is clicked twice.
    target.classList.remove("proof-flash");
    void target.offsetWidth;
    target.classList.add("proof-flash");
    target.addEventListener(
      "animationend",
      () => target.classList.remove("proof-flash"),
      { once: true },
    );
  };

  return (
    <ul className="space-y-1.5">
      {site.proof.map((item) => (
        <li key={item.lead}>
          <a
            href={item.href}
            onClick={(event) => jumpTo(event, item.href)}
            className="group flex items-baseline gap-2 text-[13px] leading-snug"
          >
            <span
              aria-hidden="true"
              className="shrink-0 text-brand/60 transition-colors group-hover:text-brand"
            >
              —
            </span>
            <span>
              <span className="font-semibold text-foreground underline-offset-4 group-hover:underline">
                {item.lead}
              </span>{" "}
              <span className="text-muted-foreground">{item.detail}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

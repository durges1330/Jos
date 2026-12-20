import { Link } from "@tanstack/react-router";

import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const onDark = tone === "dark";
  return (
    <Link to="/" aria-label={`${site.firmName} — home`} className="group flex items-center gap-3">
      <span
        className={cn(
          "flex h-11 items-center px-3.5 font-display text-[1.7rem] leading-none tracking-[0.08em] sm:h-12 sm:px-4 sm:text-[1.9rem]",
          onDark ? "border border-ink-border text-ink-foreground" : "bg-ink text-ink-foreground",
        )}
      >
        {site.logo.mark}
        <span className="text-teal-bright">.</span>
      </span>
      <span className="flex flex-col gap-1">
        <span
          className={cn(
            "text-[0.68rem] font-semibold uppercase leading-none tracking-[0.22em]",
            onDark ? "text-ink-foreground" : "text-foreground",
          )}
        >
          {site.logo.line1}
        </span>
        <span
          className={cn(
            "hidden text-[0.56rem] uppercase leading-none tracking-[0.16em] min-[380px]:block",
            onDark ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {site.logo.line2}
        </span>
      </span>
    </Link>
  );
}

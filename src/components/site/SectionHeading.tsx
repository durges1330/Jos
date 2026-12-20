import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow + two-line serif heading (second line in italic teal) with an optional aside. */
export function SectionHeading({ eyebrow, title, accent, aside, tone = "light", className }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16", className)}>
      <div>
        <p className={cn("eyebrow", dark ? "text-ink-foreground" : "text-teal-deep")}>{eyebrow}</p>
        <h2
          className={cn(
            "mt-5 text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.25rem]",
            dark ? "text-ink-foreground" : "text-foreground",
          )}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <em className={cn("block italic", dark ? "text-teal-bright" : "text-teal-deep")}>{accent}</em>
            </>
          ) : null}
        </h2>
      </div>
      {aside ? (
        <p className={cn("text-[0.95rem] leading-7", dark ? "text-ink-muted" : "text-muted-foreground")}>{aside}</p>
      ) : null}
    </div>
  );
}

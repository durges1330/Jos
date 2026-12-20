import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { site, telHref } from "@/config/site";
import { track } from "@/lib/tracking";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-sm text-[0.94rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "min-h-12 bg-primary px-7 py-3 text-primary-foreground hover:bg-teal-bright hover:shadow-[0_10px_24px_-12px_var(--primary)]",
  dark: "min-h-12 border border-ink bg-ink px-6 py-3 text-ink-foreground hover:bg-foreground/85",
  outlineLight:
    "min-h-12 border border-ink-foreground/70 px-6 py-3 text-ink-foreground hover:bg-ink-foreground hover:text-ink",
  text: "border-b border-teal-deep pb-2 text-[0.82rem] text-teal-deep hover:border-foreground hover:text-foreground",
  textLight:
    "border-b border-teal-bright pb-2 text-[0.82rem] text-ink-foreground hover:border-ink-foreground",
} as const;

export type CtaVariant = keyof typeof variants;

type CtaLinkProps = {
  hash: string;
  label: string;
  location: string;
  variant?: CtaVariant;
  className?: string;
  arrow?: boolean;
};

/** A call-to-action that scrolls to a section of the home page and records the click. */
export function CtaLink({ hash, label, location, variant = "primary", className, arrow = true }: CtaLinkProps) {
  return (
    <Link
      to="/"
      hash={hash}
      onClick={() => track("cta_click", { cta_label: label, cta_location: location })}
      className={cn(base, variants[variant], className)}
    >
      {label}
      {arrow ? (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      ) : null}
    </Link>
  );
}

type PhoneLinkProps = {
  location: string;
  variant?: CtaVariant;
  className?: string;
  children?: ReactNode;
  icon?: boolean;
};

/** Click-to-call link. Shows the phone number unless other content is given. */
export function PhoneLink({ location, variant = "dark", className, children, icon = true }: PhoneLinkProps) {
  return (
    <a
      href={telHref}
      onClick={() => track("click_to_call", { cta_location: location, phone_number: site.phone.e164 })}
      className={cn(base, variants[variant], className)}
    >
      {icon ? <Phone aria-hidden className="size-4" strokeWidth={1.75} /> : null}
      {children ?? site.phone.display}
    </a>
  );
}

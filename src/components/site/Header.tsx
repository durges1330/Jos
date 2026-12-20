import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks } from "@/config/content";
import { cn } from "@/lib/utils";

import { CtaLink, PhoneLink } from "./Cta";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background/95 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-border shadow-[0_8px_24px_-18px_var(--ink)]" : "border-transparent",
      )}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to="/"
              hash={item.hash}
              className="relative py-2 text-[0.84rem] text-foreground/85 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CtaLink
            hash="consultation"
            label="Free Consultation"
            location="header"
            variant="text"
            arrow={false}
            className="hidden pb-1.5 xl:inline-flex"
          />
          <PhoneLink
            location="header"
            icon={false}
            className="hidden min-h-11 border-l-[3px] border-l-primary px-4 py-2 text-[0.95rem] sm:inline-flex"
          />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-mint lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "grid overflow-hidden border-border bg-background transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="container-site flex flex-col py-4">
            {navLinks.map((item, index) => (
              <Link
                key={item.label}
                to="/"
                hash={item.hash}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 border-b border-border py-4 font-display text-2xl text-foreground"
              >
                <span className="eyebrow w-6 font-sans text-teal-deep">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            ))}
            <div className="grid gap-3 py-5 sm:grid-cols-2">
              <span onClick={() => setOpen(false)} className="contents">
                <CtaLink hash="consultation" label="Discuss Your DUI Case" location="mobile_menu" className="w-full" />
              </span>
              <PhoneLink location="mobile_menu" className="w-full" />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

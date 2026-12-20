import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { CtaLink, PhoneLink } from "./Cta";

/** Sticky call bar for phones. Appears once the visitor scrolls past the top of the page. */
export function MobileCallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink-border bg-ink p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <PhoneLink location="mobile_sticky_bar" variant="outlineLight" className="min-h-11 px-3 text-[0.86rem]">
        Call Now
      </PhoneLink>
      <CtaLink
        hash="consultation"
        label="Free Consultation"
        location="mobile_sticky_bar"
        arrow={false}
        className="min-h-11 px-3 text-[0.86rem]"
      />
    </div>
  );
}

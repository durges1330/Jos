import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { services } from "@/config/content";
import { track } from "@/lib/tracking";

import { iconMap } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function DUIPracticeAreas() {
  return (
    <section id="dui-services" className="bg-mint">
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Focused on your DUI matter"
            title="DUI Defense Services."
            accent="The Details Deserve Attention."
            aside="Start with the charge, the notice and the evidence. Confirm the scope of representation with the firm for your particular matter."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={(index % 3) * 90} className="h-full">
                <article
                  id={service.id}
                  className="group relative flex h-full scroll-mt-28 flex-col bg-card p-7 transition-colors duration-300 hover:bg-ink hover:text-ink-foreground sm:p-8"
                >
                  <span aria-hidden className="absolute left-7 top-0 h-[3px] w-11 bg-primary sm:left-8" />
                  <div className="flex items-start justify-between">
                    <Icon
                      aria-hidden
                      className="size-6 text-teal-deep transition-colors group-hover:text-teal-bright"
                      strokeWidth={1.4}
                    />
                    <span className="font-display text-2xl leading-none text-muted-foreground transition-colors group-hover:text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 max-w-[17rem] text-[1.8rem] leading-[1.2]">{service.title}</h3>
                  <p className="mt-4 text-[0.88rem] leading-[1.75] text-muted-foreground transition-colors group-hover:text-ink-muted">
                    {service.body}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-[0.8rem] text-muted-foreground transition-colors group-hover:text-ink-foreground"
                      >
                        <Check
                          aria-hidden
                          className="mt-0.5 size-3.5 shrink-0 text-teal-deep transition-colors group-hover:text-teal-bright"
                          strokeWidth={2}
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/"
                    hash="consultation"
                    onClick={() =>
                      track("cta_click", { cta_label: "Discuss your situation", cta_location: `service_${service.id}` })
                    }
                    className="mt-auto flex items-center justify-between border-t border-border pt-5 text-[0.82rem] font-semibold text-teal-deep transition-colors group-hover:border-ink-border group-hover:text-ink-foreground"
                  >
                    <span className="mt-0">
                      Discuss your situation<span className="sr-only">: {service.title}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-7 text-[0.76rem] text-muted-foreground">
          Scope of representation is confirmed with the firm in a written agreement.
        </p>
      </div>
    </section>
  );
}

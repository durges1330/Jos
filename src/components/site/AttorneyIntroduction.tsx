import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/config/site";

import { CtaLink } from "./Cta";
import { Reveal } from "./Reveal";

export function AttorneyIntroduction() {
  const founder = site.attorneys.founder;
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-b border-border bg-background"
    >
      <div className="container-site grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14 lg:py-16">
        <Reveal className="mx-auto w-full max-w-[20rem] lg:mx-0">
          <figure className="relative">
            <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 border border-primary/50" />
            <img
              src={founder.image}
              alt={founder.imageAlt}
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full object-cover object-top shadow-card"
            />
          </figure>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <p className="eyebrow text-teal-deep">Meet {founder.name}</p>
          <h2 id="founder-heading" className="mt-4 font-display text-[1.8rem] leading-[1.15] text-foreground/80 sm:text-[2.1rem]">
            Legal Guidance <em className="block italic text-teal-deep">When You Need It Most.</em>
          </h2>
          <div className="mt-6 border-l-[3px] border-primary bg-mint p-5 sm:p-7">
            <h3 className="text-[1.9rem] leading-none sm:text-[2.2rem]">{founder.name}</h3>
            <p className="eyebrow mt-3 text-[0.62rem] text-teal-deep">{founder.title}</p>
            <p className="mt-4 text-[0.88rem] leading-[1.7] text-foreground">{founder.lead}</p>
            <div className="mt-3 space-y-2 text-[0.88rem] leading-[1.7] text-muted-foreground">
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col items-start gap-5">
              <CtaLink hash="consultation" label="Schedule Your Consultation" location="attorney_intro" />
              <Link
                to="/attorneys"
                hash={founder.slug}
                className="group inline-flex items-center gap-2 border-b border-teal-deep pb-2 text-[0.82rem] font-semibold text-teal-deep transition-colors hover:border-foreground hover:text-foreground"
              >
                Meet the Attorney — read {founder.firstName}’s full biography
                <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-5 text-[0.75rem] text-muted-foreground">{founder.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

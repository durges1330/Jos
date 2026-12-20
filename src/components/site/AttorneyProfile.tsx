import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { site } from "@/config/site";

import { Reveal } from "./Reveal";

export function AttorneyProfile() {
  const counsel = site.attorneys.counsel;
  return (
    <section id="counsel" aria-labelledby="counsel-heading" className="border-b border-border bg-background">
      <div className="container-site grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14 lg:py-16">
        <Reveal className="mx-auto w-full max-w-[20rem] lg:mx-0">
          <figure className="relative">
            <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 border border-primary/50" />
            <img
              src={counsel.image}
              alt={counsel.imageAlt}
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full object-cover object-top shadow-card"
            />
          </figure>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <p className="eyebrow text-teal-deep">Your criminal defense counsel</p>
          <p className="mt-4 font-display text-[1.8rem] leading-[1.15] text-foreground/80 sm:text-[2.1rem]">
            Experience behind <span className="sm:block">the conversation.</span>
          </p>

          <div className="mt-6 border-l-[3px] border-primary bg-mint p-5 sm:p-7">
            <h2 id="counsel-heading" className="text-[1.9rem] leading-none sm:text-[2.2rem]">
              {counsel.name}
            </h2>
            <p className="eyebrow mt-3 text-[0.62rem] text-teal-deep">{counsel.title}</p>
            <div className="mt-4 space-y-2 text-[0.88rem] leading-[1.7] text-muted-foreground">
              {counsel.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="eyebrow mt-5 font-sans text-[0.62rem] font-semibold text-foreground">
              Education &amp; experience
            </h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {counsel.credentials.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.84rem] leading-6 text-foreground/85">
                  <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-teal-deep" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/attorneys"
              hash={counsel.slug}
              className="group mt-6 inline-flex items-center gap-2 border-b border-teal-deep pb-2 text-[0.82rem] font-semibold text-teal-deep transition-colors hover:border-foreground hover:text-foreground"
            >
              Read {counsel.firstName}’s full biography
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <p className="mt-4 text-[0.74rem] text-muted-foreground">{counsel.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

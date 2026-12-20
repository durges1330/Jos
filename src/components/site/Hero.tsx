import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { heroServices } from "@/config/content";
import { site } from "@/config/site";

import { ConsultationForm } from "./ConsultationForm";
import { CtaLink, PhoneLink } from "./Cta";

export function Hero() {
  const founder = site.attorneys.founder;
  return (
    <section className="border-b-[6px] border-primary bg-ink text-ink-foreground">
      <div className="container-site grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-16 lg:py-20 xl:gap-24">
        <div className="min-w-0">
          <p className="text-[0.84rem] text-teal-bright">We’re Here to Listen. We’re Here to Help.</p>
          <h1 className="mt-5 text-[2.5rem] leading-[1.08] text-ink-foreground sm:text-[3.25rem] lg:text-[3.5rem] xl:text-[3.9rem]">
            Facing DUI Charges <span className="sm:block">in {site.location.region}?</span>{" "}
            <em className="mt-1 block italic text-teal-bright">Let’s Talk About Your Next Steps.</em>
          </h1>
          <p className="mt-7 max-w-[34rem] text-base leading-[1.75] text-ink-foreground/90 sm:text-[1.05rem]">
            A DUI arrest can leave you concerned about your driver’s license, career and future. Our legal team is here
            to listen, explain your legal options and help you understand what comes next.
          </p>

          <ul className="mt-8 grid max-w-[34rem] gap-x-8 border-t border-ink-border pt-6 sm:grid-cols-2">
            {heroServices.map((service) => (
              <li key={service.label}>
                <Link
                  to="/"
                  hash={service.hash}
                  className="group flex items-center gap-3 py-2.5 text-[0.84rem] text-ink-foreground/90 transition-colors hover:text-teal-bright"
                >
                  <Check aria-hidden className="size-3.5 shrink-0 text-teal-bright" strokeWidth={2} />
                  <span className="border-b border-transparent transition-colors group-hover:border-teal-bright">
                    {service.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3.5 sm:max-w-sm">
            <CtaLink hash="consultation" label="Discuss Your DUI Case" location="hero" className="sm:w-fit" />
            <PhoneLink location="hero" variant="outlineLight" className="sm:w-fit">
              Speak With Our Legal Team: {site.phone.display}
            </PhoneLink>
          </div>

          <div className="mt-10 border-t border-ink-border pt-7">
            <div className="flex items-center gap-6">
              <img
                src={founder.image}
                alt={founder.imageAlt}
                width={960}
                height={1200}
                decoding="async"
                className="h-32 w-[6.5rem] shrink-0 border-b-[3px] border-primary object-cover object-top sm:h-36 sm:w-28"
              />
              <div className="min-w-0">
                <p className="eyebrow text-[0.6rem] text-ink-foreground/80">The person behind the firm</p>
                <p className="mt-3 font-display text-[1.9rem] leading-none">{founder.name}</p>
                <p className="mt-2.5 text-[0.8rem] text-ink-muted">{founder.title}</p>
                <Link
                  to="/"
                  hash="founder"
                  className="group mt-4 inline-flex items-center gap-3 border-b border-teal-bright pb-1.5 text-[0.8rem] font-medium"
                >
                  Meet {founder.name}
                  <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <p className="eyebrow mt-7 text-[0.6rem] font-medium text-ink-muted">
              Your situation. A careful conversation.
            </p>
            <p className="mt-2 text-[0.78rem] text-ink-muted">
              No promises about outcomes. Clear questions about what comes next.
            </p>
          </div>
        </div>

        <div id="consultation" className="min-w-0 scroll-mt-24 lg:pt-2">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}

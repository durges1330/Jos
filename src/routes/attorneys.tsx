import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaLink } from "@/components/site/Cta";
import { SiteLayout } from "@/components/site/SiteLayout";
import { site } from "@/config/site";

const title = `Our Attorneys | ${site.firmName}`;
const description = `Meet ${site.attorneys.founder.name} and ${site.attorneys.counsel.name} of ${site.firmName}, serving ${site.location.regionWithState}.`;

export const Route = createFileRoute("/attorneys")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AttorneysPage,
});

function AttorneysPage() {
  const people = [site.attorneys.founder, site.attorneys.counsel];
  return (
    <SiteLayout>
      <section className="border-b-[5px] border-primary bg-ink text-ink-foreground">
        <div className="container-site py-14 sm:py-20">
          <p className="eyebrow text-teal-bright">The people behind the firm</p>
          <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.08] sm:text-6xl">
            Meet the Attorneys <em className="block italic text-teal-bright">at {site.firmName}.</em>
          </h1>
        </div>
      </section>
      {people.map((person, index) => (
        <section
          key={person.slug}
          id={person.slug}
          className={index % 2 === 0 ? "scroll-mt-24 bg-background" : "scroll-mt-24 bg-mint"}
        >
          <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20">
            <img
              src={person.image}
              alt={person.imageAlt}
              width={960}
              height={1200}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              className="mx-auto aspect-[4/5] w-full max-w-[24rem] border-b-[3px] border-primary object-cover object-top shadow-card lg:mx-0"
            />
            <div className="min-w-0">
              <p className="eyebrow text-teal-deep">{person.title}</p>
              <h2 className="mt-4 text-5xl leading-none sm:text-6xl">{person.name}</h2>
              <p className="mt-7 max-w-xl text-xl leading-[1.7]">{person.lead}</p>
              <div className="mt-5 max-w-2xl space-y-4 text-[0.95rem] leading-[1.85] text-muted-foreground">
                {person.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {person.credentials.length > 0 ? (
                <>
                  <h3 className="eyebrow mt-9 font-sans text-[0.66rem] font-semibold">Education &amp; experience</h3>
                  <ul className="mt-4 space-y-3">
                    {person.credentials.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.9rem] leading-6 text-foreground/85">
                        <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-teal-deep" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <p className="mt-7 text-[0.76rem] text-muted-foreground">{person.note}</p>
              <CtaLink
                hash="consultation"
                label="Schedule Your Consultation"
                location={`bio_${person.slug}`}
                className="mt-8"
              />
            </div>
          </div>
        </section>
      ))}
    </SiteLayout>
  );
}

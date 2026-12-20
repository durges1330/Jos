import { MapPin } from "lucide-react";

import { fullAddress, site } from "@/config/site";

import { CtaLink } from "./Cta";
import { Reveal } from "./Reveal";

export function LocationSection() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=14&output=embed`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  return (
    <section id="location" className="border-b border-border bg-background">
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal className="min-w-0">
            <p className="eyebrow text-teal-deep">Local to your next step</p>
            <h2 className="mt-5 text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              DUI Defense in{" "}
              <em className="block italic text-teal-deep">
                {site.location.region}, {site.location.state}.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="min-w-0 space-y-4 text-[0.95rem] leading-[1.85] text-muted-foreground">
            <p>
              {site.firmName}’s office is in {site.address.city}. The firm’s DUI practice serves {site.location.region};
              confirm representation and the relevant court or DMV process for your matter.
            </p>
            <p>
              Enquiries may concern {site.serviceAreas.slice(0, -1).join(", ")} and {site.serviceAreas.at(-1)}, along
              with surrounding {site.location.region} communities. These are communities in the county, not additional
              office locations.
            </p>
            <CtaLink hash="consultation" label="Discuss Your DUI Charges" location="location" variant="text" />
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-12 grid border border-border bg-card lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div className="flex flex-col p-7 sm:p-9">
            <p className="eyebrow text-[0.62rem] text-teal-deep">{site.location.officeLabel}</p>
            <h3 className="mt-4 text-[1.9rem] leading-tight">{site.firmName}</h3>
            <address className="mt-6 space-y-5 text-[0.92rem] not-italic leading-7 text-foreground/85">
              <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-3.5">
                <MapPin aria-hidden className="mt-1 size-4 text-teal-deep" strokeWidth={1.5} />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </p>
            </address>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-fit border-b border-teal-deep pb-1 text-[0.8rem] font-semibold text-teal-deep hover:text-foreground"
            >
              Get directions<span className="sr-only"> (opens in a new tab)</span>
            </a>

            <h4 className="eyebrow mt-9 border-t border-border pt-6 text-[0.62rem] text-foreground">
              Cities and communities served
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.serviceAreas.map((city) => (
                <li key={city} className="border border-border px-3 py-1.5 text-[0.76rem] text-foreground/85">
                  {city}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-[20rem] border-t border-border lg:min-h-[28rem] lg:border-l lg:border-t-0">
            <iframe
              title={`Map showing the ${site.firmName} office at ${fullAddress}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[20rem] w-full border-0 grayscale-[35%] lg:min-h-[28rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { site } from "@/config/site";

import { CtaLink, PhoneLink } from "./Cta";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="border-b-[6px] border-primary bg-mint">
      <Reveal className="container-site py-16 text-center sm:py-20 lg:py-24">
        <p className="eyebrow text-teal-deep">Your next step starts here</p>
        <h2 className="mx-auto mt-7 max-w-4xl text-[2.5rem] leading-[1.1] sm:text-[3.4rem] lg:text-[4.1rem]">
          Your DUI Charge Doesn’t Have to Leave You Without Answers.
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-base leading-[1.7] text-muted-foreground sm:text-[1.05rem]">
          If you’re facing DUI charges, contact our legal team to discuss your situation and understand your available
          options.
        </p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <CtaLink hash="consultation" label="Schedule Your Consultation" location="final_cta" className="sm:px-8" />
          <PhoneLink location="final_cta">Call Now: {site.phone.display}</PhoneLink>
        </div>
        <p className="mt-7 text-[0.78rem] text-muted-foreground">
          A consultation request is not a confirmed appointment or an agreement to provide representation.
        </p>
      </Reveal>
    </section>
  );
}

import { reasons } from "@/config/content";
import { site } from "@/config/site";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function WhyChooseUs() {
  return (
    <section id="why" className="bg-ink text-ink-foreground">
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow={`Why choose ${site.firmName}?`}
            title="A Considered Approach."
            accent="A Clearer Next Step."
          />
          <p className="mt-7 max-w-xl text-base leading-7 text-ink-foreground/90">
            A useful conversation starts with listening and makes room for the questions that matter to you.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal delay={index * 80} className="border-t border-ink-border pt-7">
                <span className="eyebrow text-[0.62rem] font-medium text-ink-foreground/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-[1.65rem] leading-tight">{reason.title}</h3>
                <p className="mt-4 text-[0.86rem] leading-[1.8] text-ink-muted">{reason.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

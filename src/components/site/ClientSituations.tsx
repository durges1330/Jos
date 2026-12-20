import { situations } from "@/config/content";

import { CtaLink } from "./Cta";
import { iconMap } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ClientSituations() {
  return (
    <section id="situations" className="border-b border-border bg-background">
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Start with what matters to you"
            title="Does This Sound Like"
            accent="Your Situation?"
            aside="You do not need every answer before a conversation. Start with the questions on your mind."
          />
        </Reveal>

        <Reveal delay={100}>
          <ol className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {situations.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <li
                  key={item.title}
                  className="group border-b border-r border-border p-7 transition-colors duration-300 hover:bg-card sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <Icon aria-hidden className="size-6 text-teal-deep" strokeWidth={1.4} />
                    <span className="eyebrow text-[0.62rem] font-medium text-teal-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 max-w-[15rem] text-[1.7rem] leading-[1.2]">{item.title}</h3>
                  <p className="mt-4 text-[0.88rem] leading-[1.75] text-muted-foreground">{item.body}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div className="mt-9">
          <CtaLink hash="consultation" label="Schedule Your Consultation" location="situations" />
        </div>
      </div>
    </section>
  );
}

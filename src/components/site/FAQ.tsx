import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";

import { externalSources, faqs } from "@/config/content";
import { site } from "@/config/site";
import { track } from "@/lib/tracking";

import { PhoneLink } from "./Cta";
import { Reveal } from "./Reveal";

export function FAQ() {
  return (
    <section id="faq" className="border-b border-border bg-card">
      <div className="container-site grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-24 lg:py-24">
        <Reveal className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-teal-deep">A little clarity</p>
          <h2 className="mt-5 text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.25rem]">
            Your Questions. <em className="block italic text-teal-deep">A Place to Start.</em>
          </h2>
          <p className="mt-6 max-w-xs text-[0.92rem] leading-7 text-muted-foreground">
            General information about {site.location.state} DUI matters. Your circumstances deserve individual advice.
          </p>
          <PhoneLink location="faq" className="mt-6">
            Call {site.phone.display}
          </PhoneLink>
        </Reveal>

        <Reveal delay={100} className="min-w-0">
          <Accordion.Root
            type="single"
            collapsible
            className="border-t border-border"
            onValueChange={(value) => {
              const item = value ? faqs[Number(value)] : undefined;
              if (item) track("faq_open", { question: item.q });
            }}
          >
            {faqs.map((item, index) => (
              <Accordion.Item key={item.q} value={String(index)} className="border-b border-border">
                <Accordion.Header asChild>
                  <h3 className="font-sans tracking-normal">
                    <Accordion.Trigger className="group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 text-left transition-colors hover:text-teal-deep sm:gap-5 sm:py-6">
                      <span className="eyebrow text-[0.62rem] font-medium text-teal-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.98rem] leading-6 text-foreground group-hover:text-teal-deep sm:text-[1.02rem]">
                        {item.q}
                      </span>
                      <span className="relative flex size-8 items-center justify-center rounded-full bg-mint text-foreground transition-colors group-data-[state=open]:bg-ink group-data-[state=open]:text-ink-foreground">
                        <Plus
                          aria-hidden
                          className="absolute size-3.5 transition-all duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0"
                        />
                        <Minus
                          aria-hidden
                          className="absolute size-3.5 opacity-0 transition-opacity duration-300 group-data-[state=open]:opacity-100"
                        />
                      </span>
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="max-w-2xl pb-7 pl-[2.1rem] pr-10 text-[0.92rem] leading-[1.8] text-muted-foreground sm:pl-[2.4rem]">
                    {item.a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>

          <p className="mt-7 max-w-md text-[0.82rem] leading-7 text-muted-foreground">
            Sources:{" "}
            <a
              href={externalSources.dmv}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              California DMV DUI guidance
            </a>{" "}
            and the{" "}
            <a
              href={externalSources.courts}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              California Courts criminal process overview
            </a>
            . General information, not legal advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

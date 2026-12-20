import { ArrowUpRight, FileText } from "lucide-react";

import { externalSources, processSteps } from "@/config/content";

import { CtaLink } from "./Cta";
import { Reveal } from "./Reveal";

export function DUIProcess() {
  return (
    <section id="process" className="border-b-[5px] border-primary bg-background">
      <div className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-24">
        <Reveal className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-teal-deep">After an arrest</p>
          <h2 className="mt-5 text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.25rem]">
            What Happens <em className="block italic text-teal-deep">After a DUI Arrest?</em>
          </h2>
          <p className="mt-6 max-w-md text-[0.95rem] leading-7 text-muted-foreground">
            Start with the paperwork, the dates, and the questions you need answered.
          </p>

          <aside
            aria-labelledby="dmv-note-heading"
            className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-l-[3px] border-primary bg-mint p-6"
          >
            <FileText aria-hidden className="mt-0.5 size-5 text-teal-deep" strokeWidth={1.5} />
            <div>
              <h3 id="dmv-note-heading" className="text-xl leading-snug">
                DMV and court are two separate processes
              </h3>
              <p className="mt-2 text-[0.82rem] leading-6 text-muted-foreground">
                The DMV handles your driving privileges in an administrative proceeding. The court handles the criminal
                charge. Each has its own deadlines, hearings and outcomes, and one does not decide the other. Read your
                notice promptly; do not wait for a consultation response.
              </p>
              <a
                href={externalSources.dmv}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 border-b border-teal-deep text-[0.78rem] text-teal-deep hover:text-foreground"
              >
                Read current DMV guidance
                <ArrowUpRight aria-hidden className="size-3" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </aside>

          <CtaLink
            hash="consultation"
            label="Have questions? Request a free consultation"
            location="process"
            variant="text"
            className="mt-8"
          />
        </Reveal>

        <ol className="min-w-0">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 70} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 pb-10 sm:gap-7">
                {index < processSteps.length - 1 ? (
                  <span aria-hidden className="absolute bottom-0 left-6 top-12 w-px bg-primary/35" />
                ) : null}
                <span className="flex size-12 items-center justify-center rounded-full border border-primary bg-background text-[0.72rem] font-semibold tracking-[0.12em] text-teal-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-[1.7rem] leading-tight">{step.title}</h3>
                  <p className="mt-3 text-[0.9rem] leading-[1.75] text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

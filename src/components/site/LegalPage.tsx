import type { ReactNode } from "react";

import { SiteLayout } from "./SiteLayout";

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <SiteLayout>
      <section className="border-b-[5px] border-primary bg-ink text-ink-foreground">
        <div className="container-site py-14 sm:py-20">
          <p className="eyebrow text-teal-bright">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.08] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted">{intro}</p>
        </div>
      </section>
      <div className="container-site py-14 sm:py-20">
        <div className="max-w-3xl space-y-12 [&_a]:text-teal-deep [&_a]:underline [&_a]:underline-offset-4 [&_h2]:scroll-mt-28 [&_h2]:text-[1.9rem] [&_h2]:leading-tight [&_li]:pl-1 [&_p]:mt-4 [&_p]:text-[0.95rem] [&_p]:leading-[1.85] [&_p]:text-muted-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-[0.95rem] [&_ul]:leading-[1.8] [&_ul]:text-muted-foreground">
          {children}
        </div>
      </div>
    </SiteLayout>
  );
}

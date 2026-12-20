import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { site, telHref } from "@/config/site";

const title = `Terms & Conditions | ${site.firmName}`;
const description = `Terms for using the ${site.firmName} website, including the attorney advertising disclaimer and text-message terms.`;

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      intro={`These terms apply to your use of the ${site.firmName} website. They are a general template and should be reviewed by the firm before publication.`}
    >
      <section>
        <h2>General information only</h2>
        <p>
          This website provides general information, not legal advice. Laws and procedures change, and your
          circumstances deserve individual advice from an attorney.
        </p>
      </section>
      <section>
        <h2>No attorney-client relationship</h2>
        <p>
          Viewing this site, submitting a form or contacting {site.firmName} does not create an attorney-client
          relationship or guarantee representation. Representation begins only after the firm agrees in writing. A
          consultation request does not protect any legal deadline, including a DMV hearing deadline.
        </p>
      </section>
      <section>
        <h2 id="attorney-advertising">Attorney advertising</h2>
        <p>
          This website is attorney advertising. No outcome is guaranteed, and past experience does not predict the
          result of any future matter.
        </p>
      </section>
      <section>
        <h2>Text-message terms</h2>
        <p>
          If you opt in, {site.firmName} may send customer-care text messages about your request. Message frequency may
          vary. Message and data rates may apply. Reply STOP to opt out or HELP for help, or call{" "}
          <a href={telHref}>{site.phone.display}</a>. Consent is optional and not a condition of any service.
        </p>
      </section>
      <section>
        <h2>Use of this site</h2>
        <p>
          Do not misuse the site, attempt to disrupt it, or submit false or automated requests. Content on this site
          belongs to {site.firmName} and may not be reused without permission.
        </p>
      </section>
    </LegalPage>
  );
}

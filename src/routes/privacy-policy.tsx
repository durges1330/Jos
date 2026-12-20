import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { fullAddress, site, telHref } from "@/config/site";

const title = `Privacy Policy | ${site.firmName}`;
const description = `How ${site.firmName} collects, uses and protects information sent through this website, including text-message consent and your privacy choices.`;

export const Route = createFileRoute("/privacy-policy")({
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
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`This page explains how ${site.firmName} handles information you send through this website. It is a general template and should be reviewed by the firm before publication.`}
    >
      <section>
        <h2>Information we collect</h2>
        <p>When you submit the consultation form we collect the details you provide:</p>
        <ul>
          <li>First and last name, phone number, email address and city.</li>
          <li>The type of DUI matter you select and any short message you choose to add.</li>
          <li>Whether you opted in to text messages, and when.</li>
        </ul>
        <p>Please do not send confidential or sensitive case details through the form.</p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          We use your information to respond to your request, schedule a consultation and communicate about the matter
          you raised. Sending a request does not create an attorney-client relationship.
        </p>
      </section>
      <section>
        <h2>Text messages</h2>
        <p>
          Text messages are optional. If you check the consent box, {site.firmName} may send customer-care messages such
          as follow-up on your request, scheduling, confirmations and reminders. Message frequency may vary. Message and
          data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any service.
          Mobile information and text-message consent are not sold or shared with third parties for promotional or
          marketing purposes.
        </p>
      </section>
      <section>
        <h2>Sharing</h2>
        <p>
          We do not sell your personal information. We share it only with service providers that help us operate this
          website and respond to you, or where the law requires it.
        </p>
      </section>
      <section>
        <h2 id="privacy-choices">Privacy choices</h2>
        <p>
          You may ask to see, correct or delete the information you sent us, or withdraw text-message consent at any
          time. Call <a href={telHref}>{site.phone.display}</a> or write to {site.firmName}, {fullAddress}.
        </p>
        <p>
          If analytics or advertising tags are enabled on this site, you can limit them through your browser settings
          and any cookie controls shown on the page.
        </p>
      </section>
    </LegalPage>
  );
}

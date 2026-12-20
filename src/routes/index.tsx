import { createFileRoute } from "@tanstack/react-router";

import { AttorneyIntroduction } from "@/components/site/AttorneyIntroduction";
import { AttorneyProfile } from "@/components/site/AttorneyProfile";
import { ClientSituations } from "@/components/site/ClientSituations";
import { DUIPracticeAreas } from "@/components/site/DUIPracticeAreas";
import { DUIProcess } from "@/components/site/DUIProcess";
import { FAQ } from "@/components/site/FAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Hero } from "@/components/site/Hero";
import { LocationSection } from "@/components/site/LocationSection";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { faqs, services } from "@/config/content";
import { site } from "@/config/site";

const title = `DUI Defense Attorney in ${site.location.regionWithState} | ${site.firmName}`;
const description = `Facing DUI charges in ${site.location.region}? Talk with ${site.firmName} about first-time, repeat and felony DUI, DMV hearings and license suspension. Request a consultation.`;

const legalService = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.firmName,
  description,
  telephone: site.phone.e164,
  areaServed: [site.location.regionWithState, ...site.serviceAreas],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "DUI Defense Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.body },
    })),
  },
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(legalService) },
      { type: "application/ld+json", children: JSON.stringify(faqPage) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <AttorneyIntroduction />
      <ClientSituations />
      <DUIPracticeAreas />
      <DUIProcess />
      <WhyChooseUs />
      <AttorneyProfile />
      <FAQ />
      <LocationSection />
      <FinalCTA />
    </SiteLayout>
  );
}

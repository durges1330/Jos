/**
 * Single source of truth for branding, contact details and attorney information.
 * Edit the values here to rebrand the site; no component needs to change.
 */
export const site = {
  firmName: "JOS Criminal Law",
  logo: { mark: "JOS", line1: "Criminal Law", line2: "Orange County, California" },
  location: {
    region: "Orange County",
    state: "California",
    regionWithState: "Orange County, California",
    officeLabel: "Orange County Office",
  },
  phone: { display: "(949) 989-5771", e164: "+19499895771" },
  address: {
    street: "1918 West Chapman Ave, Suite 201",
    city: "Orange",
    state: "CA",
    zip: "92868",
  },
  serviceAreas: [
    "Irvine",
    "Santa Ana",
    "Anaheim",
    "Orange",
    "Costa Mesa",
    "Newport Beach",
    "Huntington Beach",
    "Fullerton",
  ],
  /** Tag IDs are read from the environment so no code change is needed to switch them on. */
  tracking: {
    gtmId: (import.meta.env["VITE_GTM_ID"] as string | undefined) ?? "GTM-KRJHV9XH",
  },
  attorneys: {
    founder: {
      slug: "binoye-jos",
      name: "Binoye Jos",
      firstName: "Binoye",
      title: "Founder & Attorney",
      image: "/binoye-jos.png",
      imageAlt: "Portrait of Binoye Jos, founder and attorney at JOS Criminal Law",
      lead: "The legal system feels different when it becomes personal.",
      bio: [
        "Binoye founded JOS Criminal Law after his own experience with the legal system. His published story describes a desire to help people find experienced counsel when the stakes are real.",
        "That is the starting point here: your circumstances, your questions, and a thoughtful conversation with the firm about what comes next.",
      ],
      credentials: [] as string[],
      note: "Title and background as published by JOS Criminal Law.",
    },
    counsel: {
      slug: "saif-h-rahman",
      name: "Saif H. Rahman",
      firstName: "Saif",
      title: "Lead Criminal Defense Attorney",
      image: "/saif-h-rahman.png",
      imageAlt: "Portrait of Saif H. Rahman, lead criminal defense attorney",
      lead: "Experience behind the conversation.",
      bio: [
        "According to the firm’s published biography, Saif has spent more than 20 years defending people across Southern California, including nearly a decade as an Orange County Deputy Public Defender.",
        "He graduated from USC Gould School of Law and has handled DUI matters through complex felonies.",
      ],
      credentials: [
        "USC Gould School of Law graduate",
        "Nearly a decade as an Orange County Deputy Public Defender",
        "More than 20 years defending people across Southern California",
        "DUI matters through complex felonies",
      ],
      note: "Experience does not guarantee an outcome.",
    },
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
export const telHref = `tel:${site.phone.e164}`;

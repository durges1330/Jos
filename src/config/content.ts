import { site } from "./site";

export const navLinks = [
  { label: "Criminal Law / Location", hash: "location" },
  { label: "DUI Services", hash: "dui-services" },
  { label: "Meet the Attorney", hash: "founder" },
  { label: "Questions", hash: "faq" },
] as const;

export const heroServices = [
  { label: "First-Time DUI Defense", hash: "first-time-dui" },
  { label: "Repeat DUI Defense", hash: "repeat-dui" },
  { label: "Felony DUI Defense", hash: "felony-dui" },
  { label: "DMV Hearings", hash: "dmv-hearings" },
  { label: "DUI Accident Allegations", hash: "dui-accident" },
  { label: "License Suspension Matters", hash: "dmv-hearings" },
] as const;

export type IconKey = "scale" | "pin" | "file" | "shield";

export const situations: { title: string; body: string; icon: IconKey }[] = [
  {
    title: "First DUI Arrest",
    body: "Never been arrested for DUI before? Understand the charges, court process, and possible defense options.",
    icon: "scale",
  },
  {
    title: "Worried About Losing Your License?",
    body: "A DUI arrest may affect your driving privileges. Learn about possible DMV deadlines and available options.",
    icon: "pin",
  },
  {
    title: "Failed or Refused a Breath Test?",
    body: "Breath and blood testing circumstances may raise important legal questions. An attorney can review the evidence and applicable procedures.",
    icon: "file",
  },
  {
    title: "Facing a Second or Repeat DUI?",
    body: "Prior DUI convictions can affect the potential consequences of a new charge. Get advice specific to your record and circumstances.",
    icon: "shield",
  },
  {
    title: "DUI Accident or Injury Allegations?",
    body: "When a DUI involves an accident or alleged injury, the legal issues may become more serious. Get guidance on the charges and evidence.",
    icon: "shield",
  },
  {
    title: "Arrested After a Traffic Stop?",
    body: "Questions about the stop, investigation, field sobriety tests, and arrest procedures may be relevant to your defense.",
    icon: "file",
  },
];

export const services: {
  id: string;
  title: string;
  body: string;
  details: [string, string, string];
  icon: IconKey;
}[] = [
  {
    id: "first-time-dui",
    title: "First-Time DUI Defense",
    body: "A first arrest brings unfamiliar paperwork and decisions. Discuss the allegation, your record and the options that may be available.",
    details: ["Understand the filed charges", "Review the arrest and evidence", "Prepare for the court process"],
    icon: "scale",
  },
  {
    id: "repeat-dui",
    title: "Second & Repeat DUI Defense",
    body: "Earlier convictions and existing orders can affect a new case. Review the prior record alongside the current allegations.",
    details: ["Prior-case and probation records", "The circumstances of the new charge", "Court and driving concerns"],
    icon: "file",
  },
  {
    id: "felony-dui",
    title: "Felony DUI Defense",
    body: "The filed complaint matters. Injury allegations and qualifying prior history may affect how a DUI is charged and defended.",
    details: ["The exact counts and allegations", "The record behind the filing", "Options to discuss with counsel"],
    icon: "shield",
  },
  {
    id: "dmv-hearings",
    title: "DMV Hearings & License Suspension",
    body: "Driving privileges involve a separate administrative process. Review your notice promptly and confirm the hearing deadline that applies.",
    details: ["Your DMV or APS notice", "Hearing-request requirements", "License and work-related questions"],
    icon: "pin",
  },
  {
    id: "dui-accident",
    title: "DUI With Accident or Injury",
    body: "An accident or alleged injury can change the issues in a DUI case. Counsel can review what the documents allege and which facts need closer examination.",
    details: ["The charging documents", "Accident chronology and records", "The alleged connection to injury"],
    icon: "shield",
  },
  {
    id: "chemical-tests",
    title: "Breathalyzer & Blood Test Challenges",
    body: "A test result is part of the evidence. Ask about the testing circumstances, available records and issues relevant to reviewing that evidence.",
    details: ["What test was administered", "The sequence of events", "Records to discuss with counsel"],
    icon: "file",
  },
];

export const processSteps = [
  {
    title: "Arrest and Release",
    body: "Keep the release documents and charging papers together. Identify the allegations, court date and immediate obligations.",
  },
  {
    title: "Driver’s License and DMV Issues",
    body: "DMV proceedings are separate from the criminal case. The hearing-request period is generally 10 days from receipt of the suspension or revocation order; confirm your notice promptly.",
  },
  {
    title: "Court Proceedings",
    body: "Understand arraignment, any later hearings and the opportunity to review evidence and discuss legal options.",
  },
  {
    title: "Defense Strategy",
    body: "Counsel reviews the facts, available records and potential defenses in the context of your specific case.",
  },
  {
    title: "Case Resolution",
    body: "Discuss possible legal paths, what each involves and any next steps. No particular outcome can be promised.",
  },
];

export const reasons = [
  {
    title: "Criminal Defense Experience",
    body: `${site.attorneys.counsel.name}’s published biography includes criminal defense and ${site.location.region} public defender experience. Meet our counsel below.`,
  },
  {
    title: "DUI and DMV Knowledge",
    body: "The firm’s practice addresses DUI defense and the separate DMV/APS process that affects your driving privileges.",
  },
  {
    title: "Your Case, Discussed",
    body: "Bring the details that matter to you. Ask about the charge, evidence, record and scope of representation.",
  },
  {
    title: "Clear Communication",
    body: "Discuss how the consultation works, fees, communication and the next steps before deciding on representation.",
  },
];

export const faqs = [
  {
    q: `What should I do after a DUI arrest in ${site.location.region}?`,
    a: "Keep your release papers, identify any court date and read your DMV notice promptly. Ask counsel to review the allegations and deadlines. A consultation request does not protect a legal deadline.",
  },
  {
    q: "Will I lose my driver’s license after a DUI?",
    a: "A DUI arrest can lead to DMV action separate from the criminal case. Review your notice with counsel; license consequences depend on your circumstances.",
  },
  {
    q: `How long do I have to request a ${site.location.state} DMV hearing?`,
    a: "DMV states that a hearing may be requested within 10 days of receiving the suspension or revocation order. Check your notice and confirm your deadline promptly.",
  },
  {
    q: "Can a first DUI charge be dismissed?",
    a: "A dismissal cannot be promised. The filed charges, evidence and applicable law determine which legal options may be available. Counsel can evaluate the case and explain the possible paths forward.",
  },
  {
    q: "What happens if I refuse a breath or blood test?",
    a: "An alleged chemical-test refusal can have separate license consequences. The test requested, timing and circumstances matter. Have counsel review the notice and arrest records.",
  },
  {
    q: "Can I challenge the results of a DUI chemical test?",
    a: "Ask counsel to review the testing circumstances and available records. A challenge depends on the evidence and applicable procedures; an unfavorable result alone does not settle the legal issues.",
  },
  {
    q: "What is the difference between misdemeanor and felony DUI?",
    a: "The filed complaint controls how a case is charged. Injury allegations and qualifying prior history may be relevant. Counsel should review the actual counts and record before advising you.",
  },
  {
    q: "Can I drive to work after a DUI arrest?",
    a: "Do not assume you remain eligible to drive. Temporary or restricted driving privileges depend on your notice, license status and applicable requirements. Confirm your options with counsel and DMV.",
  },
  {
    q: "Do I need an attorney for my first DUI?",
    a: "A first DUI can involve court, evidence and license questions. An attorney can explain the process and discuss the options relevant to your circumstances. Representation requires a separate agreement.",
  },
  {
    q: "How much does a DUI defense attorney cost?",
    a: "Fees depend on the allegations, complexity and scope of representation. Ask the firm to explain consultation arrangements, fees and any payment terms before you agree to representation. No fee estimate is stated here.",
  },
];

export const externalSources = {
  dmv: "https://www.dmv.ca.gov/portal/driver-education-and-safety/dmv-safety-guidelines-actions/driving-under-the-influence/",
  courts: "https://selfhelp.courts.ca.gov/criminal-court/overview",
};

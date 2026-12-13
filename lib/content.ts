import { Briefcase, Building2, House, PenLine, Scale, type LucideIcon } from "lucide-react";

export type Area = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  intro: string;
  handles: string[];
  docs: string[];
  steps: { t: string; d: string }[];
  bring: string[];
};

export const areas: Area[] = [
  {
    slug: "property-litigation",
    icon: House,
    title: "Property litigation",
    short: "Disputes over land and buildings, argued in civil courts up to the High Court.",
    intro: "When a property dispute cannot be settled, it goes to court. We prepare and argue the case, from the first filing to appeals before the High Court.",
    handles: ["Title, possession and partition suits", "Boundary and encroachment disputes", "Injunctions and interim applications", "Appeals and revisions"],
    docs: ["Plaints and written statements", "Interim applications", "Evidence affidavits", "Appeal memoranda"],
    steps: [
      { t: "Review", d: "We read your documents and explain the options and the likely path." },
      { t: "File", d: "We file the case and send you the case number once the court registers it." },
      { t: "Appear", d: "We appear at each hearing and record the next date with you." },
    ],
    bring: ["Title deeds and sale deeds", "Revenue and tax records", "Any notices or court papers", "A government ID"],
  },
  {
    slug: "non-litigation",
    icon: Briefcase,
    title: "Non-litigation matters",
    short: "Resolving a dispute without a court case.",
    intro: "Many disputes can be settled before they reach a court. We write the notice, speak with the other side and put any settlement on paper.",
    handles: ["Legal notices and replies", "Negotiation and settlement", "Mediation support", "Settlement agreements"],
    docs: ["Legal notices", "Replies to notices", "Settlement deeds", "Undertakings"],
    steps: [
      { t: "Understand", d: "We listen to the problem and set out what you want from the outcome." },
      { t: "Approach", d: "We send the notice or open talks with the other side." },
      { t: "Record", d: "Any agreement is written down and signed by both sides." },
    ],
    bring: ["Correspondence with the other side", "Agreements or receipts", "Any notice you received", "A government ID"],
  },
  {
    slug: "legal-opinion",
    icon: Scale,
    title: "Legal opinion",
    short: "A written opinion you can rely on before you buy, sell or lend.",
    intro: "Before a large purchase or loan, an advocate reads the papers and tells you in writing what they show. The opinion is addressed to you.",
    handles: ["Property title opinions", "Opinions on a transaction", "Review of existing documents", "Due-diligence notes"],
    docs: ["Title opinion", "Due-diligence note", "Document review note"],
    steps: [
      { t: "Collect", d: "You share the documents. We list anything that is missing." },
      { t: "Examine", d: "An advocate examines the chain of documents and the records." },
      { t: "Deliver", d: "A partner reviews the opinion before it is sent to you." },
    ],
    bring: ["Sale deeds and the chain of earlier deeds", "Encumbrance and tax records", "Draft agreement, if any", "A government ID"],
  },
  {
    slug: "legal-drafting",
    icon: PenLine,
    title: "Legal drafting",
    short: "Documents drafted and reviewed by an advocate.",
    intro: "A clear document prevents a later dispute. We draft the document, explain each clause and revise it with you before signing.",
    handles: ["Sale deeds and agreements", "Wills and gift deeds", "Power of attorney", "Lease and rental agreements"],
    docs: ["Deeds and agreements", "Wills", "Gift deeds", "Powers of attorney"],
    steps: [
      { t: "Brief", d: "You tell us what the document must do and who is involved." },
      { t: "Draft", d: "We prepare the first draft and explain the key terms." },
      { t: "Finalise", d: "We revise with you and prepare the final copy for signing." },
    ],
    bring: ["Identity documents of all parties", "Property or asset details", "Any earlier deed or agreement", "Names of witnesses, if known"],
  },
  {
    slug: "corporate-drafting",
    icon: Building2,
    title: "Corporate drafting",
    short: "Documents a company needs to start, operate and contract.",
    intro: "Businesses run on contracts. We draft the agreements and policies a company needs, and review those that others send you.",
    handles: ["Founders and shareholder agreements", "Commercial and service contracts", "Employment and company policies", "Contract review"],
    docs: ["Shareholder agreements", "Service and vendor contracts", "Employment agreements", "Company policies"],
    steps: [
      { t: "Scope", d: "We agree what the contract must cover and who signs it." },
      { t: "Draft", d: "We draft the agreement and mark the points that need a decision." },
      { t: "Review", d: "A partner reviews the final version before it goes to the other side." },
    ],
    bring: ["Company details and registration papers", "Term sheet or notes of the deal", "Any draft from the other side", "Names of the signatories"],
  },
];

export const levels = [
  { t: "Lower courts", d: "Civil suits and first-level proceedings." },
  { t: "District and Sessions courts", d: "Appeals and larger civil and criminal matters." },
  { t: "Karnataka High Court", d: "Appeals, revisions and writ petitions in Bangalore." },
];

export const reminders = [
  { t: "The day the date is set", d: "A message tells you the next hearing date and the court." },
  { t: "The next day", d: "A second message confirms the date, so nothing is missed." },
  { t: "48 hours before", d: "A final message goes to you and your advocate." },
];

export const journey = [
  { t: "Consultation", d: "You meet an advocate and explain the problem. We tell you the options." },
  { t: "Engagement", d: "The matter is created and one advocate is assigned to it." },
  { t: "Filing or drafting", d: "We file the case in court, or prepare the opinion or document." },
  { t: "Hearings and updates", d: "After each hearing we record the next date and remind you." },
  { t: "Closure", d: "The final status is recorded and documents are archived." },
];

export const commitments = [
  { t: "One advocate per matter", d: "You always know who is responsible for your file." },
  { t: "No surprises on dates", d: "Three reminders go out for every hearing date." },
  { t: "Plain language", d: "We explain each step and each document before you sign." },
  { t: "Your file stays private", d: "Only the advocates on your matter can open it." },
];

// Sample figures and reviews for the demo. Replace with confirmed details before launch.
export const stats = [
  { end: 18, suffix: "+", t: "Years of practice" },
  { end: 1200, suffix: "+", t: "Matters handled" },
  { end: 3, suffix: "", t: "Court levels" },
];

export const testimonials = [
  { q: "They explained every step of the partition suit in plain words and told me each hearing date well in advance.", n: "R. Srinivas", r: "Property matter, Bangalore" },
  { q: "The title opinion was clear and arrived on the day promised. We bought the flat with confidence.", n: "Lakshmi P.", r: "Legal opinion, Bangalore" },
  { q: "Our shareholder agreement was drafted quickly, and each clause was walked through with both founders.", n: "Arjun M.", r: "Corporate drafting, Bangalore" },
];

export const faq = [
  { q: "What do I need to bring to the first meeting?", a: "Bring the documents about your dispute, such as deeds, notices and any court papers, and a government ID." },
  { q: "How will I know my case number?", a: "After the court registers your case, we send you the case number." },
  { q: "Do you handle matters outside court?", a: "Yes. We prepare legal opinions, notices and agreements without a court case." },
  { q: "Which courts do you appear in?", a: "We appear from the lower courts to the High Court. Ask the team about a specific court when you book." },
  { q: "How will I hear about my hearing dates?", a: "After each hearing we record the next date and send you three reminders: the day it is set, the next day and 48 hours before." },
  { q: "Is the website assistant a lawyer?", a: "No. It answers general questions about the firm and helps you request an appointment. It does not give legal advice." },
];

export const assistant: { q: string; a: string }[] = [
  { q: "What do you handle?", a: "We handle property litigation, non-litigation matters, legal opinions, legal drafting and corporate drafting." },
  { q: "How do I book?", a: "Use the appointment form. Our team will call you to confirm a time." },
  { q: "Will I get hearing reminders?", a: "Yes. Once a hearing date is recorded, you get a reminder that day, the next day and 48 hours before the hearing." },
  { q: "Which courts do you appear in?", a: "We appear from the lower courts to the High Court." },
  { q: "Can you advise me here?", a: "No. This assistant cannot give legal advice. Please request an appointment to speak with an advocate." },
];

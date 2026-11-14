export const SITE = {
  name: "Jay-Cee Law Chamber",
  short: "JAY-CEE LAW",
  phones: ["0300-9775877", "0300-8441498"],
  // TODO(client): confirm the real email address — taken from the reference site.
  email: "counsel@jayceelawchamber.com",
  addressLines: ["Plaza 112, 4th Floor, CCA1,", "Phase 6, DHA, Lahore,", "Pakistan"],
  addressOneLine: "Plaza 112, 4th Floor, CCA1, Phase 6, DHA, Lahore",
  hours: "Monday – Saturday",
  hoursTime: "9:00 AM – 8:00 PM",
  mapsQuery: "Plaza 112, CCA1, Phase 6, DHA, Lahore, Pakistan",
} as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Litigation Services", sub: "Courtroom advocacy & corporate counsel", href: "/services/litigation" },
      { label: "ADR Services", sub: "Negotiation, mediation & arbitration", href: "/services/adr" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  library:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80",
  court:
    "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=1600&q=80",
  adr: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1600&q=80",
  folios:
    "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
  scales:
    "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=1600&q=80",
  gavel: u("1589994965851-a8f479c573a9"),
  towers: u("1486406146926-c627a92ad1ab"),
  family: u("1511895426328-dc8714191300"),
  contract: u("1450101499163-c8848c66ca85"),
  banking: u("1554224155-6726b3ff858f"),
  handshake: u("1521791136064-7986c2920216"),
  meeting: u("1556761175-5973dc0f32e7"),
  bust: u("1507842217343-583bb7270b66"),
  agreement: u("1600880292203-757bb62b4baf"),
  darkGavel: u("1575505586569-646b2ca898fc"),
} as const;

export const STATS = [
  { value: "35", suffix: "+", label: "Years of Combined Advocacy" },
  { value: "1,200", suffix: "+", label: "High-Stakes Disputes Resolved" },
  { value: "60", suffix: "+", label: "Corporate Retainers" },
  { value: "400", suffix: "+", label: "Confidential ADR Settlements" },
] as const;

export const PILLARS = [
  {
    id: "civil-commercial",
    numeral: "I",
    title: "Civil and Commercial Litigation",
    forum: "High Court & Supreme Court",
    icon: "ri-scales-3-line",
    summary:
      "Decisive representation in high-value civil and commercial disputes, from first instance through final appellate review.",
    metrics: [
      { label: "Jurisdiction", value: "Appellate" },
      { label: "Track Record", value: "98% Decree" },
    ],
    scope: [
      "Recovery, declaration and specific-performance suits",
      "Injunctions and urgent interim relief",
      "Property, tenancy and contractual disputes",
      "Constitutional and writ petitions",
      "Appeals, revisions and review before the High Court and Supreme Court",
    ],
  },
  {
    id: "criminal",
    numeral: "II",
    title: "Criminal Litigation",
    forum: "Sessions & Accountability",
    icon: "ri-auction-line",
    summary:
      "Rigorous criminal defence and trial advocacy, with particular strength in white-collar and regulatory investigations.",
    metrics: [
      { label: "Trial Posture", value: "Defense & Bail" },
      { label: "Specialty", value: "White-Collar" },
    ],
    scope: [
      "Pre-arrest and post-arrest bail applications",
      "Trial defence before Sessions and Magistrate courts",
      "White-collar, fraud and regulatory investigations",
      "Quashment petitions and criminal appeals",
      "Complaint filing and private prosecution",
    ],
  },
  {
    id: "corporate",
    numeral: "III",
    title: "Corporate Law",
    forum: "SECP & Company Bench",
    icon: "ri-building-4-line",
    summary:
      "End-to-end corporate counsel for companies, from incorporation and governance through complex transactions.",
    metrics: [
      { label: "Governance", value: "SECP & M&A" },
      { label: "Advisory", value: "Standing" },
    ],
    scope: [
      "Company incorporation and regulatory compliance",
      "Corporate governance and board advisory",
      "Mergers, acquisitions and restructuring",
      "Shareholder agreements and disputes",
      "Retainer-based general counsel support",
    ],
  },
  {
    id: "family",
    numeral: "IV",
    title: "Family Law",
    forum: "Family & Guardian Courts",
    icon: "ri-parent-line",
    summary:
      "Discreet, dignified handling of sensitive family matters for domestic and overseas clients alike.",
    metrics: [
      { label: "Privilege", value: "Confidential" },
      { label: "Reach", value: "Cross-Border" },
    ],
    scope: [
      "Divorce, khula and dissolution of marriage",
      "Custody, guardianship and visitation",
      "Maintenance, dower and dowry claims",
      "Inheritance and succession matters",
      "Matters involving overseas clients",
    ],
  },
  {
    id: "commercial",
    numeral: "V",
    title: "Commercial Law",
    forum: "Commercial Courts & IPO",
    icon: "ri-file-paper-2-line",
    summary:
      "Transactional and advisory counsel that protects commercial position before a dispute ever arises.",
    metrics: [
      { label: "Execution", value: "Bilateral" },
      { label: "Strategy", value: "Pre-Dispute" },
    ],
    scope: [
      "Drafting and review of commercial contracts",
      "Agency, distribution and franchise agreements",
      "Trademark and intellectual property protection",
      "Legal notices and demand strategy",
      "Commercial risk assessment before disputes arise",
    ],
  },
  {
    id: "banking",
    numeral: "VI",
    title: "Banking Law",
    forum: "Banking Courts & SBP",
    icon: "ri-bank-line",
    summary:
      "Specialist banking practice acting for financial institutions and borrowers in recovery and restructuring.",
    metrics: [
      { label: "Enforcement", value: "Recovery" },
      { label: "Forum", value: "Banking Bench" },
    ],
    scope: [
      "Loan recovery suits before Banking Courts",
      "Debt restructuring and settlement for borrowers",
      "Security documentation and mortgage enforcement",
      "Regulatory and SBP compliance advice",
      "Representation of banks and financial institutions",
    ],
  },
] as const;

export const ADR_STAGES = [
  {
    id: "negotiation",
    num: "01",
    title: "Negotiation",
    stage: "Stage 01 · Bilateral",
    headline: "85% Pre-Suit Resolution",
    tagline: "Leverage before litigation",
    icon: "ri-discuss-line",
    summary:
      "Strategic bilateral and multilateral deal-making that resolves exposure before a claim is ever filed.",
    bestFor: "Live commercial exposure where both parties still hold leverage.",
    binding: "Non-binding until executed",
    horizon: "Days to weeks",
    points: [
      "Pre-litigation leverage assessment",
      "Bilateral and multilateral settlement rounds",
      "Commercial deal structuring",
      "Legal notices and demand strategy",
      "Settlement agreement drafting",
    ],
  },
  {
    id: "mediation",
    num: "02",
    title: "Mediation",
    stage: "Stage 02 · Facilitated",
    headline: "100% Confidential Record",
    tagline: "Neutral facilitation, absolute confidentiality",
    icon: "ri-team-line",
    summary:
      "Neutral third-party facilitation to unlock deadlocked commercial, corporate and family disputes in private.",
    bestFor: "Deadlocked disputes where the relationship still has value.",
    binding: "Binding once settlement is signed",
    horizon: "Two to six weeks",
    points: [
      "Accredited neutral mediator appointment",
      "Joint and private caucus sessions",
      "Confidential without-prejudice process",
      "Commercial and family deadlock breaking",
      "Enforceable mediated settlement deeds",
    ],
  },
  {
    id: "arbitration",
    num: "03",
    title: "Arbitration",
    stage: "Stage 03 · Adjudicative",
    headline: "Binding Enforceable Award",
    tagline: "Private adjudication, enforceable award",
    icon: "ri-hammer-line",
    summary:
      "Binding private adjudication under domestic and international frameworks, producing an enforceable award.",
    bestFor: "High-value contractual disputes requiring a final, binding ruling.",
    binding: "Final and binding award",
    horizon: "Three to twelve months",
    points: [
      "Domestic arbitration under the Arbitration Act 1940",
      "International commercial arbitration",
      "Arbitration clause drafting and review",
      "Arbitrator appointment and challenge",
      "Award enforcement and set-aside proceedings",
    ],
  },
  {
    id: "reconciliation",
    num: "04",
    title: "Reconciliation",
    stage: "Stage 04 · Restorative",
    headline: "Relationship Preservation",
    tagline: "Restoration over rupture",
    icon: "ri-hand-heart-line",
    summary:
      "Restorative dispute resolution that preserves long-term business partnerships and family harmony.",
    bestFor: "Continuing relationships worth more than the dispute itself.",
    binding: "Consensual and relationship-led",
    horizon: "Weeks to months",
    points: [
      "Family and matrimonial reconciliation",
      "Partnership and shareholder restoration",
      "Succession and inheritance harmonisation",
      "Community and tribal dispute settlement",
      "Post-settlement relationship frameworks",
    ],
  },
] as const;

export const DISCLAIMER =
  "Legal Disclaimer & Notice: The content of this website is published for general institutional information only and does not constitute formal legal advice. Viewing or transmitting information through this portal does not create an advocate–client or arbitral relationship. Formal representation is instituted solely upon execution of a signed retainer with Jay-Cee Law Chamber.";

/** Photography for each litigation pillar and ADR stage (keyed by id). */
export const PILLAR_MEDIA: Record<string, { src: string; alt: string }> = {
  "civil-commercial": { src: IMAGES.library, alt: "Statue of Lady Justice holding scales — civil and commercial litigation" },
  criminal: { src: IMAGES.darkGavel, alt: "Judge's gavel — criminal litigation and trial advocacy" },
  corporate: { src: IMAGES.towers, alt: "Corporate skyscrapers — corporate law and governance" },
  family: { src: IMAGES.family, alt: "Family standing together at sunset — family law" },
  commercial: { src: IMAGES.contract, alt: "Signing a commercial contract — commercial law" },
  banking: { src: IMAGES.banking, alt: "Calculator and financial documents — banking law and recovery" },
};

export const ADR_MEDIA: Record<string, { src: string; alt: string }> = {
  negotiation: { src: IMAGES.handshake, alt: "Handshake after a negotiated settlement" },
  mediation: { src: IMAGES.meeting, alt: "Parties meeting around a table for mediation" },
  arbitration: { src: IMAGES.bust, alt: "Bust among law books — private arbitration tribunal" },
  reconciliation: { src: IMAGES.agreement, alt: "Two people celebrating an agreement — reconciliation" },
};

export const HOME_FAQS = [
  { q: "What areas of law does Jay-Cee Law Chamber practise?", a: "The chamber has two wings. Litigation covers civil and commercial litigation, criminal litigation, corporate law, family law, commercial law and banking law. The ADR wing covers negotiation, mediation, arbitration and reconciliation." },
  { q: "Where is your law chamber located in Lahore?", a: "Our chambers are at Plaza 112, 4th Floor, CCA1, Phase 6, DHA, Lahore, in the DHA Phase 6 commercial district, open Monday to Saturday, 9:00 AM to 8:00 PM." },
  { q: "What is ADR and when should I choose it over court?", a: "Alternative Dispute Resolution (negotiation, mediation, arbitration and reconciliation) resolves disputes privately without a public trial. It is well suited to commercial, corporate and family disputes where confidentiality, speed or preserving a relationship matters." },
  { q: "Do you appear before the High Courts and the Supreme Court?", a: "Yes. The litigation wing provides courtroom advocacy from the civil bench to the High Courts and the Supreme Court of Pakistan, alongside corporate counsel." },
  { q: "How do I book a consultation?", a: "Call 0300-9775877 or 0300-8441498, message us on WhatsApp, or use the contact form. A member of the chamber will respond promptly and every enquiry is held in strict confidence." },
] as const;

/**
 * Parent group. TODO(client): drop the real JUST & CONST logo into
 * public/images/logo/ and point GROUP.logo at it to replace the CSS monogram.
 */
export const GROUP = {
  name: "JUST & CONST",
  url: "https://justandconst.com/",
  instagram: "https://www.instagram.com/just_and_const",
  instagramHandle: "@just_and_const",
  tagline: "Legal | Construction | Petroleum",
  blurb:
    "Jay-Cee Law Chamber is the legal arm of a group that brings legal and building expertise together — so every project stands on sound ground and sound paperwork.",
  divisions: [
    { word: "Just", label: "Legal" },
    { word: "Const", label: "Construction" },
  ],
} as const;

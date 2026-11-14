import { IMAGES } from "./site";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "note"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  /** <title> tag (kept ≤ ~60 chars where possible) */
  metaTitle: string;
  /** meta description, ~150–160 chars */
  description: string;
  excerpt: string;
  category: string;
  datePublished: string; // ISO
  dateModified: string; // ISO
  readMins: number;
  cover: string;
  coverAlt: string;
  keywords: string[];
  takeaways: string[];
  content: Block[];
  faqs: { q: string; a: string }[];
  service: { label: string; href: string };
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const crop = (url: string) => url.replace(/w=\d+/, "w=1200") + "&h=630";

export const POSTS: Post[] = [
  /* ───────────────────────────── 1 · Bail ───────────────────────────── */
  {
    slug: "bail-in-pakistan-pre-arrest-post-arrest-bail-explained",
    title: "Bail in Pakistan: Pre-Arrest vs Post-Arrest Bail Explained",
    metaTitle: "Bail in Pakistan: Pre-Arrest vs Post-Arrest Bail Explained",
    description:
      "How pre-arrest and post-arrest bail work in Pakistan under the Code of Criminal Procedure: what courts consider, which court to approach, and what to do first.",
    excerpt:
      "Facing an FIR or an arrest? Here is how bail works in Pakistan, the difference between pre-arrest and post-arrest bail, and the first steps that protect your position.",
    category: "Criminal Law",
    datePublished: "2026-09-08",
    dateModified: "2026-11-10",
    readMins: 7,
    cover: crop(IMAGES.gavel),
    coverAlt: "Judge's gavel representing criminal courts and bail hearings in Pakistan",
    keywords: ["bail in Pakistan", "pre-arrest bail", "post-arrest bail", "criminal lawyer Lahore", "section 497 CrPC", "section 498 CrPC"],
    takeaways: [
      "Bail is the court's permission to remain free while a criminal case is pending; it is not a finding of innocence.",
      "Post-arrest bail applies once you have been arrested. Pre-arrest bail is an extraordinary protection sought before arrest.",
      "In bailable offences bail is a matter of right; in non-bailable offences it is a matter of the court's discretion.",
      "The first days after an FIR matter most: obtain the FIR, avoid unaccompanied statements, and instruct a criminal lawyer immediately.",
    ],
    content: [
      { t: "p", text: "A criminal case often begins with an FIR, a phone call from the police, or an arrest — and the first question every family asks is the same: can bail be obtained, and how quickly? In Pakistan, bail is governed mainly by the Code of Criminal Procedure, 1898 (CrPC), and the practical outcome depends heavily on the offence alleged, the evidence on record and how the application is presented." },
      { t: "p", text: "This guide explains, in plain language, how post-arrest bail and pre-arrest bail work, what courts look at, and the steps worth taking in the first hours. It is general information, not advice on a specific case." },
      { t: "h2", text: "What bail actually means" },
      { t: "p", text: "Bail is a court order allowing an accused person to stay at liberty during investigation or trial, usually against a surety bond and sometimes with conditions such as attending every hearing. Granting bail is not a verdict on guilt. The underlying principle is that liberty is the rule and detention before conviction is the exception." },
      { t: "h2", text: "Bailable and non-bailable offences" },
      { t: "p", text: "The CrPC classifies offences as bailable or non-bailable. In a bailable offence, the accused is entitled to be released on bail as of right, provided they furnish the required bond. In a non-bailable offence, release is not automatic: the court exercises discretion after looking at the material before it." },
      { t: "h2", text: "Post-arrest bail" },
      { t: "p", text: "Post-arrest bail is sought after a person has been arrested. For non-bailable offences, the relevant framework is Section 497 CrPC. Courts commonly weigh:" },
      { t: "ul", items: [
        "Whether there appear to be reasonable grounds for believing the accused is guilty of the offence alleged, or whether the case calls for \"further inquiry\" into guilt — a ground that often favours bail.",
        "The seriousness and nature of the accusation, including whether the offence falls within the so-called prohibitory clause (offences carrying the gravest punishments), where the bar to bail is higher.",
        "Delay in registering the FIR or in completing the investigation or trial.",
        "The risk that the accused may abscond, tamper with evidence or influence witnesses.",
        "The accused's previous record, age, health, and whether they are a woman, a minor or infirm, for whom the law is more lenient.",
      ] },
      { t: "p", text: "A person arrested must be produced before a magistrate within 24 hours, excluding travel time — a safeguard under the Constitution and the CrPC. Bail applications are then made first to the Court of Session and, if refused, to the High Court." },
      { t: "h2", text: "Pre-arrest bail" },
      { t: "p", text: "Pre-arrest bail (often called anticipatory bail) is sought when a person fears arrest in a case — typically because an FIR has been registered, or is about to be, and the allegations appear to be false, exaggerated or driven by ulterior motives. It is granted under the extraordinary powers in Section 498 CrPC, which are exercised by the Court of Session and the High Court." },
      { t: "p", text: "Because it restrains the police from arresting, courts treat pre-arrest bail as an exceptional remedy. It is not meant to help a person evade genuine accountability, and it is usually refused where the applicant does not show mala fide or malice behind the case. Courts commonly grant interim pre-arrest bail first, then decide whether to confirm it after hearing the prosecution; a confirmed bail can be recalled if conditions are breached or the accused misuses the liberty." },
      { t: "h2", text: "Pre-arrest vs post-arrest bail at a glance" },
      { t: "ul", items: [
        "Timing — pre-arrest: before arrest; post-arrest: after arrest.",
        "Nature — pre-arrest: extraordinary, discretionary relief; post-arrest: the ordinary route to release.",
        "Main question — pre-arrest: is the case mala fide or without foundation; post-arrest: do reasonable grounds exist, or is there a case of further inquiry.",
        "Where filed — pre-arrest: Court of Session or High Court; post-arrest: usually Court of Session, then the High Court.",
        "Attendance — pre-arrest: the applicant must personally appear and follow the court's directions; failure can lead to cancellation.",
      ] },
      { t: "h2", text: "What to do in the first 24 to 72 hours" },
      { t: "ol", items: [
        "Obtain a certified copy of the FIR and note the sections invoked — they decide whether the offence is bailable and which forum to approach.",
        "Do not give detailed statements to investigators without counsel, and do not leave the city or go into hiding; flight undermines any bail application.",
        "Gather documents that support your version: contracts, bank records, messages, medical records, identity and address proof.",
        "Instruct a criminal lawyer early, so that the application, grounds and supporting documents are filed together and the case is argued on the first date.",
        "Arrange reliable sureties and original CNICs in advance, so release is not delayed once bail is granted.",
      ] },
      { t: "note", title: "Common mistakes", text: "Waiting until arrest to look for a lawyer, filing a weak application that has to be withdrawn, ignoring court dates after interim bail, and discussing the case on social media can all damage a client's position." },
      { t: "h2", text: "How a lawyer helps with bail" },
      { t: "p", text: "A well-prepared bail application identifies the legal ground that fits the facts — further inquiry, delay, absence of evidence, mala fide, or the weakness of the prosecution's case — and supports it with documents. Counsel also manages the practical side: the right forum, urgent listing where liberty is at stake, and compliance with bail conditions afterwards." },
      { t: "p", text: "If you or a family member is facing an FIR or arrest in Lahore, speak to the chamber as early as possible. Early advice usually widens the available options." },
    ],
    faqs: [
      { q: "What is the difference between pre-arrest bail and post-arrest bail?", a: "Pre-arrest bail is sought before arrest to protect a person from being arrested in a case that appears false or malicious, while post-arrest bail is sought after arrest to secure release during investigation or trial. Pre-arrest bail is an extraordinary remedy; post-arrest bail is the ordinary route." },
      { q: "Is bail a right in Pakistan?", a: "In bailable offences, bail is a matter of right on furnishing a bond. In non-bailable offences it is a matter of the court's discretion, exercised on the facts and evidence of each case." },
      { q: "Which court hears bail applications?", a: "Bail applications are generally made to the Court of Session first, and then to the High Court if refused. Pre-arrest bail is heard by the Court of Session or the High Court." },
      { q: "Can bail be cancelled?", a: "Yes. A court can cancel bail if the accused misuses their liberty, tampers with evidence, influences witnesses or fails to appear or comply with conditions." },
    ],
    service: { label: "Criminal litigation services", href: "/services/litigation#criminal" },
  },

  /* ───────────────────────────── 2 · ADR ───────────────────────────── */
  {
    slug: "mediation-vs-arbitration-vs-litigation-pakistan",
    title: "Mediation vs Arbitration vs Litigation in Pakistan: Which Fits Your Dispute?",
    metaTitle: "Mediation vs Arbitration vs Litigation in Pakistan",
    description:
      "Compare mediation, arbitration and court litigation in Pakistan: cost, speed, confidentiality, enforceability and how to choose the right path for your dispute.",
    excerpt:
      "Not every dispute belongs in court. A practical comparison of negotiation, mediation, arbitration and litigation in Pakistan — and how to choose between them.",
    category: "ADR",
    datePublished: "2026-09-22",
    dateModified: "2026-11-10",
    readMins: 8,
    cover: crop(IMAGES.meeting),
    coverAlt: "Parties meeting around a table for mediation and arbitration",
    keywords: ["mediation vs arbitration", "ADR in Pakistan", "arbitration in Pakistan", "mediation lawyer Lahore", "Arbitration Act 1940", "alternative dispute resolution"],
    takeaways: [
      "Litigation is public, formal and appealable; arbitration is private and final; mediation is private and only binds if you sign a settlement.",
      "Domestic arbitration in Pakistan is governed by the Arbitration Act, 1940; foreign awards are dealt with under the 2011 Act implementing the New York Convention.",
      "Courts themselves can encourage ADR in civil suits through Section 89-A of the Code of Civil Procedure.",
      "A well-drafted arbitration clause in the contract is the cheapest dispute insurance a business can buy.",
    ],
    content: [
      { t: "p", text: "When a business or family dispute breaks out, the instinct is often to \"go to court\". But litigation is only one of several ways to resolve a dispute, and not always the quickest, cheapest or most relationship-friendly. Alternative Dispute Resolution (ADR) — negotiation, mediation, arbitration and reconciliation — offers private, flexible routes that can protect capital, reputation and relationships." },
      { t: "h2", text: "The four ADR stages and litigation, in brief" },
      { t: "ul", items: [
        "Negotiation — direct or lawyer-led bargaining between the parties, usually before any claim is filed. Fast and fully private.",
        "Mediation — a neutral mediator facilitates discussion and helps the parties reach their own settlement. Non-binding until a settlement is signed.",
        "Arbitration — a private tribunal hears both sides and issues a binding award. Closest to a court process, but confidential and more flexible.",
        "Reconciliation — a restorative process, particularly valuable for family, partnership and community disputes where the relationship matters.",
        "Litigation — a public, formal court process ending in an enforceable decree, with rights of appeal.",
      ] },
      { t: "h2", text: "Mediation: control, speed and confidentiality" },
      { t: "p", text: "In mediation, the mediator does not decide the dispute. Their job is to help the parties understand each other's real interests and craft a settlement. Sessions are confidential and conducted on a without-prejudice basis, so offers made in mediation cannot ordinarily be used against a party later. Mediation suits deadlocked disputes where the relationship still has value — for example partners in a business, family members, landlord and tenant, or supplier and customer." },
      { t: "p", text: "Once the parties sign a written settlement, it operates as a binding agreement, and where a case is already pending a settlement can be placed before the court so that it is recorded as a decree. In civil suits, Section 89-A of the Code of Civil Procedure also empowers courts to encourage the use of ADR." },
      { t: "h2", text: "Arbitration: private adjudication with an enforceable award" },
      { t: "p", text: "Arbitration begins with an arbitration agreement — usually a clause in the contract — under which the parties agree that disputes will be decided by one or more arbitrators instead of a court. Domestic arbitration in Pakistan is principally governed by the Arbitration Act, 1940. An award generally becomes enforceable once it is filed in court and made a rule of the court, after which it is executed like a decree." },
      { t: "p", text: "For cross-border disputes, foreign arbitral awards are recognised and enforced under the Recognition and Enforcement (Arbitration Agreements and Foreign Arbitral Awards) Act, 2011, which gives effect to the New York Convention. Arbitration is often chosen for high-value commercial contracts because the parties can select arbitrators with industry expertise and keep the whole matter out of the public record." },
      { t: "h2", text: "Litigation: when the court is the right forum" },
      { t: "p", text: "Litigation is the right choice where a party needs urgent interim relief such as an injunction, where the issue is one of public law or criminal liability, where one side will not engage in good faith, or where a binding precedent or a public finding matters. Court proceedings are open to the public and can take time, but they carry rights of appeal and the full coercive power of the state." },
      { t: "h2", text: "How the options compare" },
      { t: "ul", items: [
        "Speed — negotiation: days to weeks; mediation: typically weeks; arbitration: often months; litigation: frequently years across appeals.",
        "Confidentiality — negotiation, mediation and arbitration are private; litigation is generally public.",
        "Control — highest in negotiation and mediation, because the parties craft the outcome; lowest in litigation.",
        "Finality — arbitration awards are final with limited grounds of challenge; court decrees can be appealed.",
        "Relationships — mediation and reconciliation are the most likely to preserve them.",
      ] },
      { t: "h2", text: "How to choose" },
      { t: "ol", items: [
        "Is the relationship worth preserving? If yes, begin with negotiation, mediation or reconciliation.",
        "Is there a contract with an arbitration clause? If so, that clause usually decides the forum.",
        "Is urgent interim relief needed? A court application may be necessary even if the main dispute goes to arbitration.",
        "Is confidentiality essential? Prefer mediation or arbitration over open court.",
        "Is the other side negotiating in good faith? If not, a binding process may be the only realistic option.",
      ] },
      { t: "note", title: "Practical tip for businesses", text: "Put a clear dispute-resolution clause in every significant contract: a tiered process (negotiation, then mediation, then arbitration), the seat and rules of arbitration, the number of arbitrators and the language. Poorly drafted clauses are a common source of expensive preliminary disputes." },
      { t: "p", text: "The best path depends on the facts. A short consultation with counsel before any notice is sent will usually save time and cost, and keeps every option open." },
    ],
    faqs: [
      { q: "Is mediation legally binding in Pakistan?", a: "Mediation itself is non-binding, but once the parties sign a settlement agreement it operates as a binding contract, and in pending cases it can be recorded by the court as a decree." },
      { q: "Is an arbitration award enforceable in Pakistan?", a: "Yes. A domestic award is generally enforced once it is filed in court and made a rule of the court, after which it is executed like a decree. Foreign awards are enforced under the 2011 Act implementing the New York Convention." },
      { q: "Which is cheaper: arbitration or litigation?", a: "It depends on the dispute. Arbitration can be quicker and avoids lengthy appeals, but arbitrator fees and hearing costs are borne by the parties. Mediation is usually the least expensive route." },
      { q: "Can I still go to court after a failed mediation?", a: "Generally yes. Because mediation is without prejudice and non-binding unless a settlement is signed, the parties keep the right to litigate if it fails, subject to any contractual arbitration clause and limitation periods." },
    ],
    service: { label: "ADR services", href: "/services/adr" },
  },

  /* ───────────────────────────── 3 · Banking ───────────────────────────── */
  {
    slug: "loan-recovery-banking-courts-pakistan-guide",
    title: "Loan Recovery in Pakistan: How Banking Courts Work for Banks and Borrowers",
    metaTitle: "Loan Recovery in Pakistan: How Banking Courts Work",
    description:
      "A guide to loan recovery in Pakistan under the Financial Institutions (Recovery of Finances) Ordinance 2001: banking court procedure, leave to defend, execution and options for borrowers.",
    excerpt:
      "Default on a bank facility does not end the conversation. Here is how banking courts handle recovery suits, what borrowers can do, and what banks need to get right.",
    category: "Banking Law",
    datePublished: "2026-10-06",
    dateModified: "2026-11-10",
    readMins: 7,
    cover: crop(IMAGES.banking),
    coverAlt: "Calculator and financial documents for banking loan recovery",
    keywords: ["loan recovery Pakistan", "banking court", "banking lawyer Lahore", "Financial Institutions Recovery of Finances Ordinance 2001", "leave to defend", "debt restructuring"],
    takeaways: [
      "Recovery suits by financial institutions are filed in Banking Courts under the Financial Institutions (Recovery of Finances) Ordinance, 2001.",
      "A defendant generally must apply for leave to defend within 30 days of service of summons; missing this deadline can lead to a decree without a full trial.",
      "Early restructuring or settlement negotiations often produce better outcomes for both bank and borrower than a contested suit.",
      "Documentation and security perfection are decisive for banks; accurate accounts and defences on the facts are decisive for borrowers.",
    ],
    content: [
      { t: "p", text: "When a borrower defaults on a loan, running finance or other facility, banks and financial institutions in Pakistan do not need to rely on the ordinary civil courts. A specialised statute — the Financial Institutions (Recovery of Finances) Ordinance, 2001 (FIO 2001) — provides Banking Courts and a faster procedure designed for recovery of finance. Understanding that procedure matters whether you are the lender or the borrower." },
      { t: "h2", text: "Which court hears the case" },
      { t: "p", text: "Suits by a financial institution for recovery of a finance in default are filed in the Banking Court having jurisdiction. These courts operate under the FIO 2001, with their own timelines and rules, and appeals generally lie to the High Court. Because the Ordinance has been amended over time, the monetary thresholds and jurisdictional details should always be checked against the current text." },
      { t: "h2", text: "How a banking recovery suit proceeds" },
      { t: "ol", items: [
        "Default and demand — the bank classifies the account, issues demand or legal notices and attempts settlement or restructuring.",
        "Plaint and documents — the bank files a suit with a statement of account, the finance agreement, security documents and related records.",
        "Summons — the Banking Court issues summons to the defendant, who is the borrower and any guarantors or mortgagors.",
        "Leave to defend — the defendant must file an application for leave to defend, with a supporting affidavit, within 30 days of service of summons.",
        "Decree or trial — if leave is not sought in time, or is refused, the court can pass a decree. If leave is granted, the case proceeds to a trial on the issues in dispute.",
        "Execution — after a decree, the court can attach and sell mortgaged, pledged or hypothecated property and other assets to satisfy the amount due.",
        "Appeal — a party aggrieved by a decree can appeal to the High Court within the prescribed period.",
      ] },
      { t: "h2", text: "For borrowers: protecting your position" },
      { t: "p", text: "The single most important step is to respond within the time allowed. A borrower who ignores a summons can lose the right to contest the claim. A properly prepared application for leave to defend identifies the substantial questions of fact or law that justify a trial. Common grounds include:" },
      { t: "ul", items: [
        "Errors in the statement of account, including wrongly calculated markup, charges or penalties.",
        "Payments made that have not been credited.",
        "Defects in the finance agreement or security documentation.",
        "Absence of a valid demand, or a breach of the bank's own obligations.",
        "Questions about the validity or enforceability of a guarantee or mortgage.",
      ] },
      { t: "p", text: "Equally important is the commercial option. Many borrowers can negotiate restructuring, rescheduling or a one-time settlement, particularly if they approach the bank early, put forward a credible repayment plan and can support their proposal with documents." },
      { t: "h2", text: "For banks and financial institutions: getting the file right" },
      { t: "ul", items: [
        "Maintain complete, consistent finance and security documents; gaps are the most common source of avoidable delay.",
        "Perfect security promptly — registration of mortgages and charges, valuations and insurance.",
        "Issue clear demand notices and keep a clean audit trail of the account.",
        "Present the statement of account in a form that the court can readily verify.",
        "Consider ADR or structured settlement where recovery prospects through sale are uncertain or slow.",
      ] },
      { t: "h2", text: "Settlement and ADR in banking disputes" },
      { t: "p", text: "Litigation is not the only route. Negotiation and mediation can result in restructured repayment schedules, partial waivers of markup, or the voluntary sale of assets at better value than a forced sale. Settlements reached during a pending suit can be recorded by the court so that they have the force of a decree, which gives both sides certainty." },
      { t: "note", title: "Act early", text: "Whether you are a bank or a borrower, the first 30 days after a recovery suit is served are the most critical. Seek legal advice immediately and keep all account records, correspondence and payment proofs ready." },
    ],
    faqs: [
      { q: "What is a Banking Court in Pakistan?", a: "A Banking Court is a specialised court established under the Financial Institutions (Recovery of Finances) Ordinance, 2001, to hear suits by financial institutions for recovery of finances that are in default, using a faster procedure than ordinary civil courts." },
      { q: "How long do I have to respond to a recovery suit?", a: "Under the Ordinance, a defendant generally must apply for leave to defend within 30 days of service of summons. Missing the deadline can result in a decree without a full trial, so urgent legal advice is essential." },
      { q: "Can a loan default be settled without going to trial?", a: "Yes. Restructuring, rescheduling or a negotiated settlement is common, and settlements reached during a suit can be recorded by the court as a decree." },
      { q: "Can mortgaged property be sold after a decree?", a: "Yes. After a decree, the Banking Court can order attachment and sale of mortgaged, pledged or hypothecated property to recover the decretal amount, following the prescribed procedure." },
    ],
    service: { label: "Banking law services", href: "/services/litigation#banking" },
  },

  /* ───────────────────────────── 4 · Family ───────────────────────────── */
  {
    slug: "khula-divorce-child-custody-pakistan-family-court-guide",
    title: "Khula, Divorce & Child Custody in Pakistan: A Family Court Guide",
    metaTitle: "Khula, Divorce & Child Custody in Pakistan: Family Court Guide",
    description:
      "How khula, divorce (talaq) and child custody work in Pakistan's Family Courts: procedure, key laws, the welfare principle and practical steps for families, including overseas clients.",
    excerpt:
      "Family disputes are personal and urgent. A clear guide to khula, talaq and custody of children in Pakistan's Family Courts — and what to prepare before you file.",
    category: "Family Law",
    datePublished: "2026-10-20",
    dateModified: "2026-11-10",
    readMins: 8,
    cover: crop(IMAGES.family),
    coverAlt: "Family standing together at sunset representing family law",
    keywords: ["khula in Pakistan", "divorce lawyer Lahore", "child custody Pakistan", "family court Pakistan", "talaq procedure", "Guardians and Wards Act"],
    takeaways: [
      "Family Courts have jurisdiction over dissolution of marriage, maintenance, dower, dowry articles, custody and guardianship.",
      "A husband's talaq must be notified in writing to the Union Council chairman and the wife; the process involves a 90-day period.",
      "A wife can seek dissolution by khula through the Family Court; the court first attempts reconciliation, and dower or other benefits may be affected.",
      "In custody matters, the welfare of the child is the paramount consideration, not the preference of either parent.",
    ],
    content: [
      { t: "p", text: "Family disputes are among the most sensitive matters a lawyer handles. Beyond the legal questions, they involve children, finances and reputation — often for clients living abroad. In Pakistan, family law is shaped by statute, Islamic law principles and a developed body of case law, and the Family Courts are the main forum." },
      { t: "h2", text: "The role of the Family Courts" },
      { t: "p", text: "Under the West Pakistan Family Courts Act, 1964, Family Courts have exclusive jurisdiction over matters such as dissolution of marriage, restitution of conjugal rights, dower, maintenance, custody of children and guardianship, and recovery of dowry articles. These courts are designed to be quicker and less formal than ordinary civil courts, and they are required to attempt reconciliation between the parties at the pre-trial and post-evidence stages." },
      { t: "h2", text: "Divorce (talaq) by the husband" },
      { t: "p", text: "Under the Muslim Family Laws Ordinance, 1961, a husband who pronounces talaq must give written notice to the Chairman of the Union Council and send a copy to the wife. An Arbitration Council is constituted to attempt reconciliation, and talaq generally takes effect after 90 days from the notice unless it is revoked earlier, or the wife is pregnant, in which case it takes effect after the pregnancy ends. Failing to give notice can expose a husband to penalties and creates uncertainty about the validity of the divorce." },
      { t: "h2", text: "Khula: when the wife seeks dissolution" },
      { t: "p", text: "Khula is dissolution of the marriage at the wife's instance. In practice, she files a suit for dissolution of marriage in the Family Court. The court first attempts reconciliation; if that fails, it can pass a decree of dissolution, even without the husband's consent, as the superior courts of Pakistan have recognised. The court may require the wife to forgo some or all of her dower or return benefits received on marriage as consideration." },
      { t: "p", text: "A wife may also seek dissolution on the specific grounds listed in the Dissolution of Muslim Marriages Act, 1939 — for example cruelty, failure to maintain, long absence or imprisonment of the husband. Choosing between khula and a ground-based suit depends on the facts and the financial claims involved." },
      { t: "h2", text: "Maintenance, dower and dowry articles" },
      { t: "ul", items: [
        "Dower (haq mehr) — the sum or property agreed in the nikahnama, recoverable through the Family Court.",
        "Maintenance — for the wife during marriage and, where applicable, the iddat period, and for children until the age the law provides.",
        "Dowry articles and gifts — recoverable through suit where wrongfully retained.",
      ] },
      { t: "h2", text: "Child custody and guardianship" },
      { t: "p", text: "Custody and guardianship are decided largely under the Guardians and Wards Act, 1890, together with personal law. The central principle is the welfare of the minor. Courts look at the child's age, sex, education, health, emotional ties and the ability of each parent to provide a stable environment. It is common for young children to remain with the mother, but this is not absolute — the father is the natural guardian, and either parent can be preferred where the child's welfare demands." },
      { t: "p", text: "Visitation arrangements, interim custody and the child's schooling are often decided at an early stage, so preparation before filing is valuable." },
      { t: "h2", text: "Documents to prepare" },
      { t: "ul", items: [
        "Nikahnama and CNICs of both spouses.",
        "Birth certificates or B-Forms of the children.",
        "Evidence of dower, maintenance, dowry articles and any prior payments.",
        "Any correspondence, notices or medical or school records relevant to the dispute.",
        "For overseas clients: valid passports, residence documents and a properly attested power of attorney, so the case can be conducted through counsel in Pakistan.",
      ] },
      { t: "note", title: "Reconciliation first", text: "Courts and the law encourage reconciliation. A structured, confidential reconciliation or mediation process can sometimes resolve maintenance, custody and property arrangements more humanely and quickly than a contested trial." },
      { t: "p", text: "Every family situation is different. Early, discreet advice helps you choose between reconciliation, settlement and a contested suit, and protects your claims and your children's interests." },
    ],
    faqs: [
      { q: "How long does a divorce take in Pakistan?", a: "For talaq by the husband, the statutory process runs for 90 days from the notice to the Union Council, unless revoked. A khula or dissolution suit in the Family Court takes longer, depending on the stage of reconciliation, evidence and the court's workload." },
      { q: "Can a wife get khula without her husband's consent?", a: "Yes. Pakistani superior courts have recognised that a Family Court can dissolve the marriage by khula if reconciliation fails, even without the husband's consent, though financial consequences such as dower may follow." },
      { q: "Who gets custody of children after divorce in Pakistan?", a: "The welfare of the child is the paramount consideration. Young children often remain with the mother, but the court assesses each parent's circumstances and the child's best interests before deciding." },
      { q: "Can overseas Pakistanis file or defend family cases from abroad?", a: "Yes. Through an attested power of attorney in favour of counsel in Pakistan, overseas clients can instruct a lawyer to file, defend and appear on their behalf, subject to the court requiring personal appearance in certain stages." },
    ],
    service: { label: "Family law services", href: "/services/litigation#family" },
  },

  /* ───────────────────────────── 5 · Corporate ───────────────────────────── */
  {
    slug: "company-registration-secp-pakistan-legal-checklist",
    title: "Starting a Company in Pakistan: SECP Registration & Legal Compliance Checklist",
    metaTitle: "Company Registration in Pakistan: SECP & Legal Checklist",
    description:
      "A practical checklist for company registration in Pakistan with the SECP under the Companies Act 2017: choosing a structure, incorporation steps and ongoing compliance.",
    excerpt:
      "Choosing the wrong structure or skipping governance basics is costly later. A founder's checklist for SECP company registration and compliance in Pakistan.",
    category: "Corporate Law",
    datePublished: "2026-11-03",
    dateModified: "2026-11-10",
    readMins: 7,
    cover: crop(IMAGES.towers),
    coverAlt: "Corporate skyscrapers representing company registration and compliance",
    keywords: ["company registration Pakistan", "SECP registration", "corporate lawyer Lahore", "Companies Act 2017", "private limited company Pakistan", "corporate compliance"],
    takeaways: [
      "Companies in Pakistan are incorporated and regulated by the SECP under the Companies Act, 2017.",
      "The right structure — sole proprietorship, partnership, LLP, private limited or single-member company — depends on liability, tax and funding plans.",
      "Incorporation is only the start: annual filings, statutory registers and beneficial-ownership disclosure are continuing obligations.",
      "A shareholders' agreement drafted early prevents most founder disputes later.",
    ],
    content: [
      { t: "p", text: "Starting a business in Pakistan involves more than choosing a name. The structure you select affects personal liability, taxation, fundraising and how easily you can bring in partners or investors. Companies are regulated by the Securities and Exchange Commission of Pakistan (SECP) under the Companies Act, 2017, and getting the legal foundations right from day one saves cost and conflict later." },
      { t: "h2", text: "Step 1: Choose the right business structure" },
      { t: "ul", items: [
        "Sole proprietorship — simplest and unincorporated; the owner is personally liable for all debts.",
        "Partnership / AOP — governed by the Partnership Act, 1932 or as an association of persons; partners are generally personally liable, so a written partnership deed is essential.",
        "Limited Liability Partnership (LLP) — a hybrid structure under the Limited Liability Partnership Act, 2017, offering limited liability with partnership-style flexibility.",
        "Private limited company — a separate legal entity with limited liability; the usual choice for growing businesses and those seeking investment.",
        "Single-member company — a private company with one shareholder, for individuals who want limited liability.",
        "Public company — for businesses planning to raise capital from the public and list shares.",
      ] },
      { t: "p", text: "Minimum numbers of members and directors, share capital rules and other requirements depend on the type of company and are set by the Act and SECP regulations. These should be confirmed against the current rules before filing." },
      { t: "h2", text: "Step 2: Prepare incorporation documents" },
      { t: "ol", items: [
        "Name availability — propose a unique name that does not conflict with an existing company or trademark.",
        "Memorandum and Articles of Association — setting out the company's objects, share structure, management rules and shareholder rights.",
        "Details of subscribers and directors — identity documents, addresses and consent to act.",
        "Registered office address in Pakistan.",
        "Declarations and statutory forms as required by the SECP.",
      ] },
      { t: "h2", text: "Step 3: Incorporate with the SECP" },
      { t: "p", text: "Incorporation is completed through the SECP's online registration system. After review, the SECP issues a certificate of incorporation, and the company comes into existence as a separate legal person." },
      { t: "h2", text: "Step 4: Post-incorporation registrations" },
      { t: "p", text: "After incorporation, businesses typically complete tax registration with the FBR (including NTN and, where required, sales tax), open a corporate bank account and make any provincial or sector-specific registrations — for example labour and social-security registrations if you hire staff. Which registrations apply depends on the business activity." },
      { t: "h2", text: "Step 5: Ongoing compliance" },
      { t: "ul", items: [
        "Maintain statutory registers and minutes of board and general meetings.",
        "File annual returns and audited financial statements within the statutory deadlines.",
        "Notify the SECP of changes in directors, share capital, registered office or beneficial ownership.",
        "Comply with beneficial-ownership disclosure requirements.",
        "Hold annual general meetings where required and respect directors' statutory duties.",
      ] },
      { t: "note", title: "Late filings add up", text: "Missed filing deadlines can attract additional fees and penalties and, in serious cases, affect directors personally. A compliance calendar maintained by counsel or a company secretary is inexpensive protection." },
      { t: "h2", text: "Protect the business: agreements that matter" },
      { t: "ul", items: [
        "Shareholders' agreement — decision rights, share transfers, exits, deadlock and dispute resolution.",
        "Director and employment contracts, including confidentiality and intellectual-property terms.",
        "Commercial contracts with clear payment, liability and arbitration clauses.",
        "Trademark registration for the brand name and logo.",
      ] },
      { t: "p", text: "A company that is structured properly from the start finds it easier to raise investment, win contracts and resolve disagreements without litigation. If you are planning to incorporate, or already operate and want a compliance review, our corporate counsel can help." },
    ],
    faqs: [
      { q: "Who regulates company registration in Pakistan?", a: "The Securities and Exchange Commission of Pakistan (SECP) regulates the incorporation and oversight of companies under the Companies Act, 2017." },
      { q: "What is the difference between a private limited company and a sole proprietorship?", a: "A private limited company is a separate legal entity with limited liability for its shareholders, while a sole proprietor is personally liable for the business's debts." },
      { q: "Do I need a lawyer to register a company?", a: "It is not legally required, but a lawyer helps choose the right structure, prepare the memorandum and articles, protect founders through a shareholders' agreement and avoid compliance errors." },
      { q: "What happens if a company does not file its annual returns?", a: "Late or missed filings can attract penalties and additional fees and can have consequences for the company and its directors, so a compliance calendar is advisable." },
    ],
    service: { label: "Corporate law services", href: "/services/litigation#corporate" },
  },

  /* ───────────────────────────── 6 · Money recovery ───────────────────────────── */
  {
    slug: "recover-money-pakistan-civil-suit-summary-suit-cheque-bounce",
    title: "How to Recover Money in Pakistan: Civil Suit, Summary Suit & Cheque Dishonour",
    metaTitle: "How to Recover Money in Pakistan: Suit, Summary Suit & Cheque",
    description:
      "Options for recovering unpaid money in Pakistan: legal notice, civil recovery suit, summary suit under Order XXXVII, and cheque dishonour under Section 489-F PPC.",
    excerpt:
      "Owed money and no payment? A practical guide to legal notices, recovery suits, summary suits and cheque dishonour cases in Pakistan — and which route fits.",
    category: "Civil & Commercial",
    datePublished: "2026-11-10",
    dateModified: "2026-11-10",
    readMins: 8,
    cover: crop(IMAGES.contract),
    coverAlt: "Signing a contract in a money recovery dispute",
    keywords: ["recover money Pakistan", "civil suit for recovery", "summary suit Pakistan", "cheque bounce case Pakistan", "section 489-F PPC", "civil lawyer Lahore"],
    takeaways: [
      "Start with evidence and a legal notice; many claims settle at this stage without a suit.",
      "Limitation periods are strict — for many contractual money claims the general period is three years, but the exact period depends on the claim.",
      "A summary suit under Order XXXVII of the CPC can speed up claims based on negotiable instruments such as cheques and promissory notes.",
      "Section 489-F of the Pakistan Penal Code addresses dishonestly issued cheques, but courts expect dishonest intent to be shown.",
    ],
    content: [
      { t: "p", text: "Unpaid invoices, bounced cheques and unreturned loans are among the most common disputes in Pakistan. The good news is that the law offers several routes to recover money; the challenge is choosing the one that fits your documents, timeline and the debtor's behaviour. This guide summarises the main options." },
      { t: "h2", text: "Step 1: Gather evidence and check limitation" },
      { t: "p", text: "Before any notice or suit, collect the paper trail: written agreements, invoices, delivery proof, bank statements, cheques and return memos, and messages or emails acknowledging the debt. Check the limitation period too. Under the Limitation Act, 1908, many contractual money claims must be filed within three years, and an acknowledgement of the debt in writing can extend the period — but waiting too long can bar the claim entirely." },
      { t: "h2", text: "Step 2: Send a legal notice" },
      { t: "p", text: "A legal notice formally demands payment within a fixed period and records the debtor's response or silence. It is often the cheapest way to prompt payment and to prepare the ground for a suit. A properly drafted notice states the facts, the amount, the basis of liability and the consequences of non-payment." },
      { t: "h2", text: "Step 3: Consider negotiation or ADR" },
      { t: "p", text: "If the debtor accepts the debt but cannot pay in full, a structured settlement with an instalment plan, security and default consequences may recover more, faster, than a contested trial. Mediation can be effective where the parties want to preserve a commercial relationship." },
      { t: "h2", text: "Step 4: Choose the right legal remedy" },
      { t: "h3", text: "Ordinary civil suit for recovery" },
      { t: "p", text: "A suit for recovery of money is filed in the civil court with jurisdiction, supported by a plaint and documents. It is suitable where the claim is contested, involves several issues or lacks a negotiable instrument. It follows the full trial process under the Code of Civil Procedure, 1908." },
      { t: "h3", text: "Summary suit under Order XXXVII CPC" },
      { t: "p", text: "Order XXXVII provides a faster procedure for claims based on negotiable instruments such as bills of exchange, hundis, promissory notes and cheques, and for certain written contracts. The defendant cannot simply file a written statement: they must first obtain leave to defend by showing a substantial defence. Where leave is refused, the court can pass a decree without a full trial." },
      { t: "h3", text: "Cheque dishonour: civil and criminal remedies" },
      { t: "p", text: "When a cheque is dishonoured, you may sue on the cheque as a negotiable instrument, for instance through a summary suit. Separately, Section 489-F of the Pakistan Penal Code makes it an offence to dishonestly issue a cheque towards repayment of a loan or fulfilment of an obligation that is then dishonoured. The punishment can include imprisonment, a fine or both." },
      { t: "p", text: "Courts expect the complainant to establish dishonest intent, and criminal proceedings are not a substitute for a civil recovery claim. Using both routes together requires careful planning." },
      { t: "h2", text: "Interim relief: protecting the money while the case runs" },
      { t: "ul", items: [
        "Temporary injunction (Order XXXIX CPC) — to stop a defendant from selling or encumbering a disputed asset; the applicant must show a prima facie case, balance of convenience and likelihood of irreparable loss.",
        "Attachment before judgment (Order XXXVIII CPC) — in appropriate cases, where the defendant is about to dispose of property to defeat a decree.",
        "Execution (Order XXI CPC) — after decree, attachment and sale of the judgment-debtor's assets to satisfy the decree.",
      ] },
      { t: "h2", text: "Which route is right for you?" },
      { t: "ul", items: [
        "You hold a dishonoured cheque or promissory note — consider a summary suit and, where the facts justify it, a Section 489-F complaint.",
        "The debt is contested or documents are limited — an ordinary recovery suit, supported by a legal notice and evidence.",
        "The debtor is a bank customer or the claimant is a bank — the Banking Court regime may apply instead.",
        "The relationship matters — negotiation or mediation first, with litigation as the fallback.",
      ] },
      { t: "note", title: "Speak to counsel before you file", text: "The choice of forum, the wording of the notice and the evidence you hold can determine whether recovery takes months or years. A short consultation before any step is taken is usually the best investment." },
    ],
    faqs: [
      { q: "How long do I have to file a suit to recover money in Pakistan?", a: "It depends on the nature of the claim, but for many contractual money claims the general limitation period under the Limitation Act, 1908 is three years. Because exceptions and extensions exist, you should take advice promptly." },
      { q: "What is a summary suit?", a: "A summary suit under Order XXXVII of the Code of Civil Procedure is a fast-track suit for claims based on negotiable instruments such as cheques and promissory notes. The defendant must obtain leave to defend, and if leave is refused the court can decree the claim without a full trial." },
      { q: "Can I file a criminal case for a bounced cheque?", a: "Section 489-F of the Pakistan Penal Code deals with dishonestly issued cheques. A complaint can be pursued where the elements of the offence are met, but dishonest intent must be shown, and it is separate from the civil right to recover the amount." },
      { q: "Do I need to send a legal notice before filing a suit?", a: "A legal notice is not always legally mandatory, but it is strongly recommended. It gives the debtor a final chance to pay, creates a record of your demand and often leads to settlement." },
    ],
    service: { label: "Civil & commercial litigation", href: "/services/litigation#civil-commercial" },
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const relatedPosts = (slug: string, n = 3) =>
  POSTS.filter((p) => p.slug !== slug)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, n);

import AdrExplorer from "@/components/AdrExplorer";
import JsonLd from "@/components/JsonLd";
import { Container, CtaBand, FaqList, PageHero, SectionHeading } from "@/components/ui";
import { ADR_STAGES, SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema, speakableSchema } from "@/lib/seo";
import { waLink } from "@/lib/utils";

const PATH = "/services/adr";

export const metadata = pageMetadata({
  title: "ADR Services Lahore: Mediation, Arbitration & Negotiation",
  absolute: true,
  description:
    "Private ADR in Lahore: negotiation, mediation, arbitration and reconciliation with enforceable outcomes and strict confidentiality. Jay-Cee Law Chamber, DHA Phase 6.",
  path: PATH,
  keywords: ["ADR services Lahore", "mediation lawyer Lahore", "arbitration lawyer Pakistan", "negotiation and settlement", "reconciliation services", "alternative dispute resolution Pakistan"],
});

const FAQS = [
  { q: "What is the difference between mediation and arbitration?", a: "In mediation a neutral facilitates and the parties reach their own settlement, which binds only once signed. In arbitration a private tribunal decides the dispute and issues a final, binding, enforceable award." },
  { q: "Are ADR proceedings confidential?", a: "Yes. Negotiation, mediation and arbitration are conducted in private, and mediation is run on a confidential, without-prejudice basis, keeping the dispute off the public docket." },
  { q: "How long does ADR take compared with court?", a: "Negotiation typically takes days to weeks, mediation two to six weeks and arbitration three to twelve months, which is usually faster than contested litigation across several appeals." },
  { q: "Can an ADR settlement be enforced?", a: "A signed mediated settlement operates as a binding agreement and can be recorded by a court as a decree in pending cases, while an arbitral award is enforced by filing it in court and making it a rule of the court." },
] as const;

export default function AdrPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Alternative Dispute Resolution (ADR) Services",
            description: "Negotiation, mediation, arbitration and reconciliation — private, enforceable dispute resolution in Lahore, Pakistan.",
            path: PATH,
            offers: ADR_STAGES.map((s) => s.title),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "ADR Services", path: PATH },
          ]),
          faqSchema(FAQS),
          speakableSchema(["#faq"]),
        ]}
      />
      <PageHero
        eyebrow="Wing Two · ADR Suite"
        title="Alternative dispute resolution in Lahore."
        intro="When a matter must simply be resolved, we settle it. A dedicated ADR practice — negotiation, mediation, arbitration and reconciliation — delivering private, enforceable outcomes without the public docket."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "ADR" }]}
      />

      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Consensual Resolution Architecture"
            title="The four-stage ADR *continuum.*"
            intro="A sequential ladder of dispute resolution designed to preserve equity, capital and relationships before recourse to binding adjudication."
          />
          <AdrExplorer showBrief={false} />
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="ADR FAQ" title="Common questions about ADR." intro="How private dispute resolution works in Pakistan." />
          <FaqList id="faq" faqs={FAQS} />
        </Container>
      </section>

      <CtaBand
        eyebrow="Confidential · Private · Enforceable"
        title="Prefer a private resolution to a public docket?"
        body="Speak with the chamber about which stage of the ADR continuum suits your dispute. Every conversation is held in strict confidence."
        whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I am interested in ADR services.")}
      />
    </>
  );
}

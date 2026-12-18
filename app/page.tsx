import Link from "next/link";
import AdrExplorer from "@/components/AdrExplorer";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Pillars from "@/components/Pillars";
import Parallax from "@/components/Parallax";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/motion";
import { Container, CtaBand, Eyebrow, FaqList, Photo, SectionHeading } from "@/components/ui";
import CountUp from "@/components/CountUp";
import { POSTS } from "@/lib/blog";
import { HOME_FAQS, IMAGES, SITE, STATS } from "@/lib/site";
import { faqSchema, pageMetadata, speakableSchema, websiteSchema } from "@/lib/seo";
import { toDialable, waLink } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Jay-Cee Law Chamber | Lawyers in DHA Phase 6, Lahore",
  absolute: true,
  description:
    "Law chamber in DHA Phase 6, Lahore: litigation (civil, criminal, corporate, family, banking) and private ADR — mediation, arbitration & negotiation. Book a consultation.",
  path: "/",
  keywords: [
    "law firm Lahore",
    "lawyers in Lahore",
    "law chamber DHA Phase 6",
    "litigation lawyers Lahore",
    "ADR services Lahore",
    "mediation and arbitration Pakistan",
    "criminal lawyer Lahore",
    "corporate lawyer Lahore",
  ],
});

export default function HomePage() {
  const latest = [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, 3);

  return (
    <>
      <JsonLd data={[websiteSchema(), faqSchema(HOME_FAQS), speakableSchema(["#faq"])]} />
      <Hero />

      {/* Position statement */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <Eyebrow>The Chamber&apos;s Position</Eyebrow>
            <p className="mt-8 font-serif text-2xl leading-snug text-neutral-900 sm:text-3xl lg:text-[2.5rem] lg:leading-[1.25]">
              A dispute is never only a legal question. It is capital at risk, reputation in the balance, and
              relationships worth preserving.{" "}
              <em className="text-maroon">We are retained to resolve all three.</em>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Two wings */}
      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Bifurcated Practice Architecture"
            title="Two wings. One *mandate.*"
            intro="The chamber is deliberately structured in halves — adversarial and consensual — so that strategy drives the forum, never the reverse."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Wing
                href="/services/litigation"
                image={IMAGES.library}
                alt="Statue of Lady Justice holding scales — litigation wing"
                tag="Wing One · Courtroom"
                title="Litigation & Corporate"
                meta="High Courts · Lahore"
                text="When a matter must be won, we try it. Decisive courtroom advocacy from the civil bench to the Supreme Court of Pakistan, underpinned by full corporate counsel."
                chips={["Civil & Commercial", "Criminal Litigation", "Corporate Law", "Family Law", "Commercial Law", "Banking Law"]}
                cta="Enter Wing One"
              />
            </Reveal>
            <Reveal delay={120}>
              <Wing
                href="/services/adr"
                image={IMAGES.handshake}
                alt="Handshake after a negotiated settlement — ADR wing"
                tag="Wing Two · ADR Suite"
                title="Alternative Dispute Resolution"
                meta="Private · Confidential"
                text="When a matter must simply be resolved, we settle it. A dedicated ADR practice delivering private, enforceable outcomes without the public docket."
                chips={["Negotiation", "Mediation", "Arbitration", "Reconciliation"]}
                cta="Enter Wing Two"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-maroon py-14 text-white sm:py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="px-2 text-center lg:border-l lg:border-white/15 lg:first:border-l-0">
                <dt className="sr-only">
                  {s.value}
                  {s.suffix} {s.label}
                </dt>
                <dd className="font-serif text-4xl font-medium sm:text-5xl">
                  <CountUp value={s.value} delay={i * 90} />
                  <span className="text-bronze">{s.suffix}</span>
                </dd>
                <p aria-hidden className="mt-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-white/65 uppercase">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Six pillars */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div aria-hidden className="bg-architect-grid pointer-events-none absolute inset-0 opacity-40" />
        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Litigation & Corporate Counsel"
              title="The six pillars of courtroom practice."
              intro="Each pillar is staffed as a discrete discipline, with dedicated counsel, forum experience and a defined theory of advocacy."
            />
            <Link href="/services/litigation" className="btn-glass self-start lg:self-auto">
              All Litigation Services <i aria-hidden className="ri-arrow-right-line" />
            </Link>
          </div>
          <Pillars />
        </Container>
      </section>

      {/* ADR continuum */}
      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Consensual Resolution Architecture"
            title="The four-stage ADR *continuum.*"
            intro="A sequential ladder of dispute resolution designed to preserve equity, capital and relationships before recourse to binding adjudication."
          />
          <AdrExplorer />
        </Container>
      </section>

      {/* Chambers / location */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our Chambers</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-[1.1] font-medium text-neutral-900 sm:text-4xl lg:text-5xl">
              Instructed from CCA1, DHA Phase 6 — Lahore&apos;s commercial corridor.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              Our chambers sit within the DHA Phase 6 commercial district, minutes from the banking sector and principal
              registries — an address chosen for the convenience of corporate clients, financial institutions and overseas
              litigants alike.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-neutral-700">
              <li className="flex gap-3">
                <i aria-hidden className="ri-map-pin-2-line mt-0.5 text-lg text-maroon" />
                {SITE.addressOneLine}
              </li>
              <li className="flex gap-3">
                <i aria-hidden className="ri-time-line mt-0.5 text-lg text-maroon" />
                {SITE.hours} · {SITE.hoursTime}
              </li>
              <li className="flex gap-3">
                <i aria-hidden className="ri-phone-line mt-0.5 text-lg text-maroon" />
                <span className="flex flex-wrap gap-x-4">
                  {SITE.phones.map((p) => (
                    <a key={p} href={`tel:${toDialable(p)}`} className="font-semibold hover:text-maroon">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
            <Link href="/contact" className="btn-maroon mt-8">
              Book Consultation <i aria-hidden className="ri-arrow-right-up-line" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Parallax strength={28}>
              <Photo
                src={IMAGES.court}
                alt="Neoclassical courthouse columns — law chambers near the principal registries in Lahore"
                className="aspect-[4/3] rounded-[32px] sm:rounded-[44px]"
              />
            </Parallax>
          </Reveal>
        </Container>
      </section>

      {/* Latest insights */}
      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Legal Insights"
              title="Guides from the chamber."
              intro="Practical, plain-language articles on bail, ADR, banking recovery, family law and company compliance in Pakistan."
            />
            <Link href="/blog" className="btn-glass self-start lg:self-auto">
              All Articles <i aria-hidden className="ri-arrow-right-line" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Before you instruct counsel."
            intro="Straight answers to what clients ask us most often."
          />
          <Reveal>
            <FaqList id="faq" faqs={HOME_FAQS} />
          </Reveal>
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I would like a case evaluation.")} />
    </>
  );
}

function Wing({
  href,
  image,
  alt,
  tag,
  title,
  meta,
  text,
  chips,
  cta,
}: {
  href: string;
  image: string;
  alt: string;
  tag: string;
  title: string;
  meta: string;
  text: string;
  chips: string[];
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(84,22,26,0.35)] sm:rounded-[40px]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={image} alt={alt} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-black/40 px-3.5 py-1 text-[0.625rem] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md">
          {tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="text-xs font-semibold tracking-wider text-maroon uppercase">{meta}</p>
        <h3 className="mt-2 font-serif text-3xl font-medium text-neutral-900">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {chips.map((c) => (
            <li key={c} className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs text-neutral-700">
              {c}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-bold tracking-wider text-neutral-900 uppercase">
          {cta} <i aria-hidden className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

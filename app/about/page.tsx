import Link from "next/link";
import CountUp from "@/components/CountUp";
import Parallax from "@/components/Parallax";
import { Reveal } from "@/components/motion";
import { Container, CtaBand, Eyebrow, PageHero, Photo, SectionHeading } from "@/components/ui";
import { IMAGES, SITE, STATS } from "@/lib/site";
import { waLink } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, speakableSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Jay-Cee Law Chamber | Advocates & ADR Specialists, Lahore",
  absolute: true,
  description:
    "About Jay-Cee Law Chamber: advocates, corporate counsel and ADR specialists in DHA Phase 6, Lahore. Two wings — courtroom advocacy and discreet dispute resolution.",
  path: "/about",
  keywords: ["about Jay-Cee Law Chamber","advocates in Lahore","law chamber Lahore","corporate counsel and ADR specialists"],
});

const VALUES = [
  { icon: "ri-scales-3-line", title: "Strategy before forum", text: "We choose the forum after we understand the dispute — court when it must be won, ADR when it must simply be resolved." },
  { icon: "ri-shield-check-line", title: "Strict confidentiality", text: "Client matters, negotiations and settlements are handled with absolute discretion, from first call to final deed." },
  { icon: "ri-auction-line", title: "Decisive advocacy", text: "Prepared, forum-experienced counsel who represent clients from first instance to final appellate review." },
  { icon: "ri-hand-heart-line", title: "Relationships preserved", text: "Where a relationship is worth more than the dispute, we structure outcomes that protect it." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{"name":"Home","path":"/"},{"name":"About Us","path":"/about"}]), speakableSchema(["#page-intro"])]} />
      <PageHero
        eyebrow="About the Chamber"
        title="Advocates, corporate counsel & ADR specialists."
        intro="Jay-Cee Law Chamber pairs decisive courtroom advocacy with discreet consensual dispute resolution — serving corporations, institutions and private families across Pakistan."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-[1.1] font-medium text-neutral-900 sm:text-4xl lg:text-5xl">
              A dispute is never only a legal question.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-600">
              <p>
                It is capital at risk, reputation in the balance, and relationships worth preserving. The chamber is
                retained to resolve all three — and is deliberately structured in halves, adversarial and consensual, so
                that strategy drives the forum, never the reverse.
              </p>
              <p>
                From our chambers in DHA Phase 6, Lahore, our advocates appear before the High Courts and the Supreme Court
                of Pakistan, advise companies and financial institutions, and run a dedicated private ADR practice for
                matters better settled out of the public docket.
              </p>
            </div>
            <Link href="/services" className="btn-maroon mt-8">
              Our Practice Disciplines <i aria-hidden className="ri-arrow-right-line" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Parallax strength={28}>
              <Photo src={IMAGES.library} alt="Statue of Lady Justice — Jay-Cee Law Chamber" className="aspect-[4/3] rounded-[32px] sm:rounded-[44px]" />
            </Parallax>
          </Reveal>
        </Container>
      </section>

      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How we practise" title="Four principles behind every matter." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="rounded-[28px] border border-neutral-200 bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon/8 text-2xl text-maroon">
                  <i aria-hidden className={v.icon} />
                </span>
                <h3 className="mt-6 font-serif text-xl font-semibold text-neutral-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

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
                <p aria-hidden className="mt-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-white/65 uppercase">{s.label}</p>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[32px] border border-neutral-200 p-8 sm:p-10">
            <p className="text-xs font-bold tracking-[0.18em] text-maroon uppercase">Wing One · Courtroom</p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-neutral-900">Litigation &amp; Corporate</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              Civil and commercial litigation, criminal, corporate, family, commercial and banking law.
            </p>
            <Link href="/services/litigation" className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-900 uppercase hover:text-maroon">
              Litigation Services <i aria-hidden className="ri-arrow-right-line" />
            </Link>
          </Reveal>
          <Reveal delay={100} className="rounded-[32px] border border-neutral-200 p-8 sm:p-10">
            <p className="text-xs font-bold tracking-[0.18em] text-maroon uppercase">Wing Two · ADR Suite</p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-neutral-900">Alternative Dispute Resolution</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              Negotiation, mediation, arbitration and reconciliation — private, enforceable outcomes.
            </p>
            <Link href="/services/adr" className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-900 uppercase hover:text-maroon">
              ADR Services <i aria-hidden className="ri-arrow-right-line" />
            </Link>
          </Reveal>
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I would like to speak with counsel.")} />
    </>
  );
}

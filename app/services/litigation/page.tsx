import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Reveal } from "@/components/motion";
import { Container, CtaBand, FaqList, PageHero, Photo, SectionHeading } from "@/components/ui";
import { PILLAR_MEDIA, PILLARS, SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema, speakableSchema } from "@/lib/seo";
import { waLink } from "@/lib/utils";

const PATH = "/services/litigation";

export const metadata = pageMetadata({
  title: "Litigation Lawyers in Lahore | Civil, Criminal & Corporate Law",
  absolute: true,
  description:
    "Litigation lawyers in Lahore: civil & commercial, criminal, corporate, family, commercial and banking law. High Court and Supreme Court advocacy from DHA Phase 6.",
  path: PATH,
  keywords: ["litigation lawyers Lahore", "civil lawyer Lahore", "criminal lawyer Lahore", "corporate lawyer Lahore", "family lawyer Lahore", "banking lawyer Lahore", "High Court lawyers Lahore"],
});

const FAQS = [
  { q: "Which courts do you appear before?", a: "The litigation wing represents clients before civil and sessions courts, the High Courts and the Supreme Court of Pakistan, as well as specialised forums such as banking, family and commercial courts." },
  { q: "Do you handle both individuals and companies?", a: "Yes. The chamber acts for private individuals and families, corporations, financial institutions and overseas clients." },
  { q: "Should I send a legal notice before filing a case?", a: "A legal notice is often advisable: it records your demand, gives the other side a final chance to comply and can lead to settlement. Counsel can advise whether it is appropriate for your matter." },
  { q: "Can my case be settled out of court?", a: "Often, yes. The chamber's ADR wing offers negotiation, mediation and arbitration, and many disputes are resolved before or during litigation." },
] as const;

export default function LitigationPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Litigation & Corporate Counsel",
            description: "Civil and commercial, criminal, corporate, family, commercial and banking law litigation in Lahore, Pakistan.",
            path: PATH,
            offers: PILLARS.map((p) => p.title),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Litigation Services", path: PATH },
          ]),
          faqSchema(FAQS),
          speakableSchema(["#faq"]),
        ]}
      />
      <PageHero
        eyebrow="Wing One · Courtroom"
        title="Litigation lawyers in Lahore."
        intro="When a matter must be won, we try it. Decisive courtroom advocacy from the civil bench to the Supreme Court of Pakistan, underpinned by full corporate counsel."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Litigation" }]}
      />

      <section className="bg-neutral-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Six pillars"
            title="Each pillar is a discrete *discipline.*"
            intro="Dedicated counsel, forum experience and a defined theory of advocacy for every area of practice."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {PILLARS.map((p, i) => {
              const media = PILLAR_MEDIA[p.id];
              return (
                <Reveal as="article" key={p.id} delay={(i % 2) * 100}>
                  <div
                    id={p.id}
                    className="flex h-full scroll-mt-28 flex-col rounded-[32px] border border-neutral-200 bg-white p-3 sm:p-4"
                  >
                    <div className="relative aspect-[16/8] overflow-hidden rounded-[24px]">
                      <Photo src={media.src} alt={media.alt} sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.5625rem] font-bold tracking-[0.16em] text-neutral-900 uppercase backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
                        Pillar {p.numeral}
                      </span>
                      <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-lg text-white">
                        <i aria-hidden className={p.icon} />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-3 pt-6 pb-3 sm:px-5">
                      <h2 className="font-serif text-2xl font-semibold text-neutral-900 sm:text-3xl">{p.title}</h2>
                      <p className="mt-1.5 text-xs font-bold tracking-wider text-maroon uppercase">{p.forum}</p>
                      <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">{p.summary}</p>

                      <dl className="mt-5 grid grid-cols-2 gap-3">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="rounded-2xl border border-neutral-200 bg-neutral-50/70 px-3 py-3 text-center">
                            <dt className="text-[0.5rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">{m.label}</dt>
                            <dd className="mt-1 font-serif text-sm font-semibold text-neutral-800">{m.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-6 text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">What we handle</p>
                      <ul className="mt-3 space-y-2.5 text-sm text-neutral-700">
                        {p.scope.map((s) => (
                          <li key={s} className="flex items-start gap-2.5">
                            <i aria-hidden className="ri-check-line mt-0.5 text-maroon" />
                            {s}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-7">
                        <Link
                          href="/contact"
                          className="flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-[0.6875rem] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-maroon"
                        >
                          Discuss this matter <i aria-hidden className="ri-arrow-right-up-line" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Litigation FAQ" title="Questions about litigation." intro="What clients commonly ask before instructing the chamber." />
          <FaqList id="faq" faqs={FAQS} />
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I need litigation counsel.")} />
    </>
  );
}

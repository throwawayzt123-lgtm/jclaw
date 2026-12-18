import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Container, CtaBand, PageHero, Photo } from "@/components/ui";
import { ADR_STAGES, IMAGES, PILLARS, SITE } from "@/lib/site";
import { waLink } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, speakableSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Legal Services in Lahore | Litigation & ADR — Jay-Cee Law",
  absolute: true,
  description:
    "Two practice wings in Lahore: litigation (civil, criminal, corporate, family, commercial, banking) and private ADR (negotiation, mediation, arbitration, reconciliation).",
  path: "/services",
  keywords: ["legal services Lahore","law firm services Lahore","litigation and ADR Pakistan"],
});

export default function ServicesPage() {
  const cards = [
    {
      href: "/services/litigation",
      image: IMAGES.library,
      alt: "Statue of Lady Justice holding scales",
      tag: "Wing One · Courtroom",
      title: "Litigation Services",
      sub: "Courtroom advocacy & corporate counsel",
      text: "Civil and commercial litigation across the High Courts and the Supreme Court of Pakistan, with specialist practice in criminal, corporate, family, commercial and banking law.",
      items: PILLARS.map((p) => p.title),
      cta: "View Litigation Services",
    },
    {
      href: "/services/adr",
      image: IMAGES.adr,
      alt: "Executive confidential ADR negotiation suite",
      tag: "Wing Two · ADR Suite",
      title: "ADR Services",
      sub: "Negotiation, mediation & arbitration",
      text: "A private practice for matters that must simply be resolved — delivering confidential, enforceable outcomes without the public docket.",
      items: ADR_STAGES.map((s) => s.title),
      cta: "View ADR Services",
    },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema([{"name":"Home","path":"/"},{"name":"Services","path":"/services"}]), speakableSchema(["#page-intro"])]} />
      <PageHero
        eyebrow="Practice Disciplines"
        title="Two wings. One mandate."
        intro="Choose the path that fits the dispute — adversarial representation when a matter must be won, or consensual resolution when it must simply be settled."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-8 lg:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={i * 120}>
              <Link
                href={c.href}
                className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(84,22,26,0.35)] sm:rounded-[40px]"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Photo src={c.image} alt={c.alt} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-black/40 px-3.5 py-1 text-[0.625rem] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md">
                    {c.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-10">
                  <p className="text-xs font-semibold tracking-wider text-maroon uppercase">{c.sub}</p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-neutral-900 sm:text-4xl">{c.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600">{c.text}</p>
                  <p className="mt-6 text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">Includes</p>
                  <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-neutral-800 sm:grid-cols-2">
                    {c.items.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <i aria-hidden className="ri-check-line mt-0.5 text-maroon" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <span className="btn-maroon">
                      {c.cta} <i aria-hidden className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I would like to discuss my matter.")} />
    </>
  );
}

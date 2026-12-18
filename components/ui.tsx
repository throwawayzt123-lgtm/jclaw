import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-12 ${className}`}>{children}</div>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[0.625rem] font-bold tracking-[0.18em] uppercase ${
        dark ? "border-white/20 bg-white/10 text-bronze" : "border-neutral-200 bg-neutral-50 text-maroon"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 font-serif text-3xl leading-[1.1] font-medium sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-neutral-900"
        }`}
      >
        {title.split("*").map((part, i) =>
          i % 2 ? (
            <em key={i} className={dark ? "text-bronze" : "text-maroon"}>
              {part}
            </em>
          ) : (
            part
          ),
        )}
      </h2>
      {intro ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-neutral-600"}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Dark banner at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-maroon-deep pt-[calc(var(--nav-h)+4rem)] pb-16 text-white sm:pb-24">
      <div aria-hidden className="bg-architect-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-bronze/10 blur-3xl" />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wider text-white/60 uppercase">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {c.href ? (
                <Link href={c.href} className="transition-colors hover:text-bronze">
                  {c.label}
                </Link>
              ) : (
                <span className="text-bronze">{c.label}</span>
              )}
              {i < crumbs.length - 1 ? <i aria-hidden className="ri-arrow-right-s-line" /> : null}
            </span>
          ))}
        </nav>
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-6xl">{title}</h1>
        <p id="page-intro" className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
      </Container>
    </section>
  );
}

/** Closing call-to-action band. */
export function CtaBand({
  eyebrow = "Chambers of Jay-Cee Law · DHA Phase 6",
  title = "Facing high-stakes litigation or require discreet ADR resolution?",
  body = "Whether initiating urgent High Court injunctive relief or structuring confidential commercial arbitration, our senior advocates provide sovereign legal strategy from our DHA Phase 6 suites.",
  whatsappHref,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  whatsappHref: string;
}) {
  return (
    <section className="px-3 pb-20 sm:px-6 lg:px-8 lg:pb-28 xl:px-12">
      <Reveal className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-maroon px-6 py-14 text-white sm:rounded-[44px] sm:px-12 lg:px-20 lg:py-20">
        <div aria-hidden className="bg-architect-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-[1.1] font-medium sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">{body}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bronze">
              {["Supreme Court & High Courts", "Private ADR Suites", "Strict Confidentiality"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <i aria-hidden className="ri-shield-check-line" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact" className="btn-light justify-center">
              Request Case Evaluation
              <i aria-hidden className="ri-arrow-right-up-line" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-colors hover:bg-white/10"
            >
              <i aria-hidden className="ri-whatsapp-line text-base" />
              Direct WhatsApp Counsel
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  // Only add `relative` when the caller hasn't set its own positioning (e.g. `absolute inset-0`);
  // otherwise both classes cancel out and the box collapses to zero height.
  const hasPosition = className.split(" ").some((c) => ["absolute", "relative", "fixed", "sticky"].includes(c));
  return (
    <div className={`${hasPosition ? "" : "relative"} overflow-hidden bg-neutral-900 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/** Accessible FAQ list (native <details>, no JS). Pair with faqSchema() for structured data. */
export function FaqList({ faqs, id }: { faqs: readonly { q: string; a: string }[]; id?: string }) {
  return (
    <div id={id} className="divide-y divide-neutral-200 rounded-[28px] border border-neutral-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-6 py-5 sm:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-lg font-medium text-neutral-900 marker:hidden [&::-webkit-details-marker]:hidden">
            {f.q}
            <i aria-hidden className="ri-add-line shrink-0 text-xl text-maroon transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

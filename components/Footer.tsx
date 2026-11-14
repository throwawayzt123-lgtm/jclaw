import Link from "next/link";
import { DISCLAIMER, GROUP, SITE } from "@/lib/site";
import { toDialable } from "@/lib/utils";
import { Container } from "./ui";
import { Logo } from "./Header";

const WING1 = ["Civil & Commercial", "Criminal", "Corporate", "Family", "Commercial", "Banking"];
const WING2 = ["Negotiation", "Mediation", "Arbitration", "Reconciliation"];

export default function Footer() {
  return (
    <footer className="relative overflow-x-hidden bg-neutral-950 pt-16 text-white sm:pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Advocates, Corporate Counsel &amp; ADR Specialists. Decisive courtroom advocacy across the High Courts and
              the Supreme Court of Pakistan — civil and commercial, criminal, corporate, family, commercial and banking
              law — paired with discreet consensual dispute resolution through negotiation, mediation, arbitration and
              reconciliation. Serving corporations, financial institutions, private families and overseas clients from
              our chambers in DHA Phase 6, Lahore.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Chambers Active · Mon–Sat 9AM–8PM
            </p>
            <div className="mt-6">
              <p className="text-[0.625rem] font-bold tracking-[0.18em] text-white/40 uppercase">Chamber Hotlines</p>
              <ul className="mt-3 space-y-1.5">
                {SITE.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${toDialable(p)}`} className="text-lg font-semibold transition-colors hover:text-bronze">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="text-[0.625rem] font-bold tracking-[0.18em] text-bronze uppercase">Wing 01 · Court Advocacy</p>
              <ul className="mt-4 space-y-2 text-sm text-white/65">
                {WING1.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link href="/services/litigation" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:text-bronze">
                Explore Courtroom Practice <i aria-hidden className="ri-arrow-right-line" />
              </Link>
            </div>
            <div>
              <p className="text-[0.625rem] font-bold tracking-[0.18em] text-bronze uppercase">Wing 02 · Discreet ADR</p>
              <ul className="mt-4 space-y-2 text-sm text-white/65">
                {WING2.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link href="/services/adr" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:text-bronze">
                Explore ADR Practice <i aria-hidden className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.625rem] font-bold tracking-[0.18em] text-bronze uppercase">Primary Office</p>
            <address className="mt-4 text-sm leading-relaxed text-white/65 not-italic">
              {SITE.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-white/65">
              {SITE.hours}
              <br />
              {SITE.hoursTime}
            </p>
            <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm break-all text-white/80 transition-colors hover:text-bronze">
              {SITE.email}
            </a>
            <ul className="mt-6 space-y-2 text-sm text-white/65">
              <li><Link href="/about" className="hover:text-white">About Chambers</Link></li>
              <li><Link href="/services" className="hover:text-white">All Practice Disciplines</Link></li>
              <li><Link href="/blog" className="hover:text-white">Legal Insights Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact &amp; Location</Link></li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/40">{DISCLAIMER}</p>

        <div className="flex flex-col gap-2 py-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Jay-Cee Law Chamber · A product of{" "}
            <a href={GROUP.url} target="_blank" rel="noreferrer noopener" className="text-white/70 transition-colors hover:text-bronze">
              {GROUP.name}
            </a>
            . All rights reserved.
          </p>
          <p>Advocates &amp; Legal Consultants · Lahore High Court Bar</p>
        </div>
      </Container>
      <p aria-hidden className="wordmark px-4 text-center select-none">
        <span className="wordmark-text">JAY-CEE LAW CHAMBER</span>
      </p>
    </footer>
  );
}

import Image from "next/image";
import { GROUP } from "@/lib/site";
import { Container } from "./ui";

/** Slim parent-group band that sits directly above the footer. */
export default function ParentGroup() {
  return (
    <section
      aria-labelledby="parent-group-heading"
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0705]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-bronze/10 blur-[100px]"
      />

      <Container className="relative py-14 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
          {/* JUST & CONST group mark */}
          <div className="flex justify-center lg:justify-start">
            <a
              href={GROUP.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${GROUP.name} — visit the parent group's website`}
              className="group relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full border border-bronze/40 bg-gradient-to-b from-[#1a1310] to-[#0a0705] shadow-[0_0_40px_-10px_rgba(211,191,166,0.35)] transition-shadow duration-300 hover:shadow-[0_0_52px_-8px_rgba(211,191,166,0.5)] sm:h-36 sm:w-36"
            >
              <Image
                src="/jclogo-parentcompany.png"
                alt={`${GROUP.name} — Legal, Construction & Petroleum group`}
                width={500}
                height={500}
                sizes="104px"
                className="h-[72%] w-[72%] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </a>
          </div>

          {/* Copy */}
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-3 text-[0.625rem] font-bold tracking-[0.22em] text-bronze uppercase">
              <span aria-hidden className="h-px w-8 bg-bronze/60" />
              Our Parent Group
            </p>
            <h2
              id="parent-group-heading"
              className="mt-4 font-serif text-3xl leading-tight font-medium text-white sm:text-4xl"
            >
              Part of the <span className="text-bronze">{GROUP.name}</span> group.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base lg:mx-0">
              {GROUP.blurb}
            </p>
          </div>

          {/* Divisions + links */}
          <div className="mx-auto w-full max-w-sm lg:mx-0 lg:w-72">
            <dl>
              {GROUP.divisions.map((d) => (
                <div
                  key={d.word}
                  className="flex items-baseline gap-6 border-t border-white/10 py-4 last:border-b"
                >
                  <dt className="w-20 font-serif text-xl text-bronze">{d.word}</dt>
                  <dd className="text-[0.6875rem] font-semibold tracking-[0.18em] text-white/70 uppercase">
                    {d.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={GROUP.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white/[0.07] py-1.5 pr-1.5 pl-5 text-[0.625rem] font-bold tracking-[0.16em] whitespace-nowrap text-white uppercase transition-colors hover:bg-white/15"
              >
                Visit the Group
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bronze text-base text-[#0a0705] transition-transform duration-300 group-hover:translate-x-0.5">
                  <i aria-hidden className="ri-arrow-right-line" />
                </span>
              </a>
              <a
                href={GROUP.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${GROUP.name} on Instagram — ${GROUP.instagramHandle}`}
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/15 py-1.5 pr-4 pl-1.5 text-[0.625rem] font-semibold tracking-[0.14em] whitespace-nowrap text-white/70 uppercase transition-colors hover:border-bronze/50 hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-base transition-colors group-hover:bg-bronze group-hover:text-[#0a0705]">
                  <i aria-hidden className="ri-instagram-line" />
                </span>
                {GROUP.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

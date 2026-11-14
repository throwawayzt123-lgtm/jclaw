"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ADR_MEDIA, ADR_STAGES } from "@/lib/site";
import { Photo } from "./ui";
import { Reveal } from "./motion";

/** Tabbed list of the four ADR stages: image card + meta boxes + scope chips. */
export default function AdrExplorer({ showBrief = true }: { showBrief?: boolean }) {
  const [active, setActive] = useState<string>(ADR_STAGES[0].id);

  // Highlight the tab/card nearest the middle of the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    ADR_STAGES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <nav aria-label="ADR stages" className="mt-10 overflow-x-auto pb-1">
        <ol className="mx-auto flex w-max items-center gap-1 rounded-full border border-neutral-200 bg-white p-1.5 shadow-sm">
          {ADR_STAGES.map((s) => {
            const on = s.id === active;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.6875rem] font-bold tracking-[0.12em] uppercase transition-colors ${
                    on ? "bg-maroon text-white" : "text-neutral-600 hover:bg-neutral-100"
                  }`}
                >
                  <span className={`rounded-full px-1.5 py-0.5 text-[0.5625rem] ${on ? "bg-white/20" : "bg-neutral-100 text-neutral-500"}`}>
                    {s.num}
                  </span>
                  {s.title}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-8 space-y-6">
        {ADR_STAGES.map((s) => {
          const media = ADR_MEDIA[s.id];
          const on = s.id === active;
          return (
            <Reveal as="article" key={s.id}>
              <div
                id={s.id}
                className={`scroll-mt-28 rounded-[32px] border bg-white p-3 transition-all duration-500 sm:p-4 ${
                  on
                    ? "border-neutral-300 shadow-[0_30px_60px_-30px_rgba(84,22,26,0.35)]"
                    : "border-neutral-200 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.12)]"
                }`}
              >
                <div className="grid gap-5 lg:grid-cols-[17rem_1fr] lg:gap-8">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] lg:aspect-auto lg:min-h-[21rem]">
                    <Photo
                      src={media.src}
                      alt={media.alt}
                      sizes="(min-width: 1024px) 272px, 100vw"
                      className="absolute inset-0"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                    <span className="absolute top-3 left-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.5625rem] font-bold tracking-[0.14em] text-neutral-900 uppercase backdrop-blur">
                      {s.stage}
                    </span>
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-lg text-white">
                      <i aria-hidden className={s.icon} />
                    </span>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-black/55 px-3 py-1.5 text-[0.625rem] font-bold text-white backdrop-blur">
                      <i aria-hidden className="ri-shield-check-line text-bronze" />
                      {s.headline}
                    </span>
                  </div>

                  <div className="flex flex-col px-1 pb-2 sm:px-2 lg:py-3 lg:pr-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl leading-tight font-medium text-neutral-900 sm:text-[1.75rem]">
                        {s.title} <span className="text-neutral-300">·</span>{" "}
                        <em className="text-maroon/70">{s.tagline}</em>
                      </h3>
                      <span className="shrink-0 pt-1.5 font-serif text-sm text-neutral-300">
                        {s.num} / 04
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">{s.summary}</p>

                    <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                      {[
                        ["Best suited to", s.bestFor],
                        ["Binding effect", s.binding],
                        ["Typical horizon", s.horizon],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-2xl border border-neutral-200 bg-neutral-50/70 px-3 py-3 text-center">
                          <dt className="text-[0.5rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">{k}</dt>
                          <dd className="mt-1.5 text-xs leading-snug font-semibold text-neutral-800">{v}</dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[0.6875rem] text-neutral-600">
                          {p}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-col gap-4 border-t border-neutral-200 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-6">
                      {showBrief ? (
                        <Link
                          href={`/services/adr#${s.id}`}
                          className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold tracking-[0.12em] text-neutral-900 uppercase hover:text-maroon"
                        >
                          Read Full Discipline Brief <i aria-hidden className="ri-arrow-right-line" />
                        </Link>
                      ) : (
                        <span />
                      )}
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3.5 text-[0.6875rem] font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-maroon"
                      >
                        Initiate Stage {s.num} Protocol <i aria-hidden className="ri-arrow-right-up-line" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

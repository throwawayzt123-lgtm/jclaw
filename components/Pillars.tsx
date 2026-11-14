import Link from "next/link";
import { Reveal } from "./motion";
import { Photo } from "./ui";
import { PILLAR_MEDIA, PILLARS } from "@/lib/site";

/** Six-pillar grid: image-topped cards, middle column staggered down (desktop). */
export default function Pillars() {
  return (
    <div className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
      {PILLARS.map((p, i) => {
        const media = PILLAR_MEDIA[p.id];
        return (
          <Reveal
            key={p.id}
            delay={(i % 3) * 90}
            className={i % 3 === 1 ? "lg:mt-14" : ""}
          >
            <Link
              href={`/services/litigation#${p.id}`}
              aria-label={`${p.title} — explore pillar`}
              className="group block rounded-[32px] border border-neutral-200/90 bg-white p-3 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-20px_rgba(84,22,26,0.3)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                <Photo
                  src={media.src}
                  alt={media.alt}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.5625rem] font-bold tracking-[0.16em] text-neutral-900 uppercase backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
                  Pillar {p.numeral}
                </span>
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-black/35 text-base text-white backdrop-blur">
                  <i aria-hidden className={p.icon} />
                </span>
              </div>

              <div className="px-3 pt-5 pb-2">
                <h3 className="font-serif text-xl leading-snug font-semibold text-neutral-900">{p.title}</h3>
                <p className="mt-1.5 text-[0.6875rem] font-bold tracking-[0.12em] text-maroon uppercase">{p.forum}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">{p.summary}</p>

                <dl className="mt-4 grid grid-cols-2 gap-2.5">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-neutral-200 bg-neutral-50/70 px-3 py-2.5 text-center shadow-sm">
                      <dt className="text-[0.5rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">{m.label}</dt>
                      <dd className="mt-1 font-serif text-sm font-semibold text-neutral-800">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                <span className="mt-5 flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-[0.6875rem] font-bold tracking-[0.14em] text-white uppercase transition-colors group-hover:bg-maroon">
                  Explore Pillar <i aria-hidden className="ri-arrow-right-up-line" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/motion";
import { Container, CtaBand, PageHero, Photo } from "@/components/ui";
import { POSTS, formatDate } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { BRAND, abs, breadcrumbSchema, pageMetadata, speakableSchema } from "@/lib/seo";
import { waLink } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Legal Insights & Guides — Pakistan Law Blog",
  absolute: true,
  description:
    "Plain-language legal guides from Jay-Cee Law Chamber, Lahore: bail, ADR, banking recovery, family law, company registration and money recovery in Pakistan.",
  path: "/blog",
  keywords: ["Pakistan law blog", "legal guides Pakistan", "Lahore lawyers blog", "law firm insights Lahore"],
});

export default function BlogIndex() {
  const [featured, ...rest] = [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const categories = Array.from(new Set(POSTS.map((p) => p.category)));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: `${BRAND} — Legal Insights`,
            url: abs("/blog"),
            blogPost: POSTS.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: abs(`/blog/${p.slug}`),
              datePublished: p.datePublished,
            })),
          },
          speakableSchema(["#page-intro"]),
        ]}
      />
      <PageHero
        eyebrow="Legal Insights"
        title="Plain-language guides to Pakistani law."
        intro="Practical articles from the chamber on litigation, ADR, banking, family and corporate law — written for clients, founders and families who want to understand their options."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <ul className="flex flex-wrap gap-2" aria-label="Topics">
            {categories.map((c) => (
              <li key={c} className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-neutral-700 uppercase">
                {c}
              </li>
            ))}
          </ul>

          <Reveal className="mt-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[32px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(84,22,26,0.35)] lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
                <Photo
                  src={featured.cover}
                  alt={featured.coverAlt}
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="w-fit rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[0.625rem] font-bold tracking-[0.16em] text-maroon uppercase">
                  Latest · {featured.category}
                </span>
                <h2 className="mt-4 font-serif text-2xl leading-tight font-semibold text-neutral-900 sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 text-neutral-600">{featured.excerpt}</p>
                <p className="mt-5 text-xs text-neutral-500">
                  <time dateTime={featured.datePublished}>{formatDate(featured.datePublished)}</time> · {featured.readMins} min read
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-900 uppercase">
                  Read article <i aria-hidden className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I read your blog and have a question.")} />
    </>
  );
}

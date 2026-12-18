import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import { Container, CtaBand, Eyebrow, FaqList, Photo } from "@/components/ui";
import { POSTS, formatDate, getPost, relatedPosts, slugify } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { articleSchema, breadcrumbSchema, faqSchema, howToFromPost, pageMetadata, speakableSchema } from "@/lib/seo";
import { toDialable, waLink } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
    keywords: post.keywords,
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const toc = post.content.filter((b) => b.t === "h2").map((b) => ({ id: slugify(b.text), text: b.text }));
  const related = relatedPosts(post.slug);
  const howTo = howToFromPost(post);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.description,
            path,
            image: post.cover,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            keywords: post.keywords,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ]),
          faqSchema(post.faqs),
          speakableSchema(["#post-excerpt", "#key-takeaways"]),
          ...(howTo ? [howTo] : []),
        ]}
      />

      <header className="relative overflow-hidden bg-maroon-deep pt-[calc(var(--nav-h)+3.5rem)] pb-12 text-white sm:pb-16">
        <div aria-hidden className="bg-architect-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wider text-white/60 uppercase">
            <Link href="/" className="hover:text-bronze">Home</Link>
            <i aria-hidden className="ri-arrow-right-s-line" />
            <Link href="/blog" className="hover:text-bronze">Blog</Link>
            <i aria-hidden className="ri-arrow-right-s-line" />
            <span className="text-bronze">{post.category}</span>
          </nav>
          <Eyebrow dark>{post.category}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-serif text-3xl leading-[1.1] font-medium sm:text-5xl">{post.title}</h1>
          <p id="post-excerpt" className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{post.excerpt}</p>
          <p className="mt-6 text-sm text-white/60">
            By {SITE.name} · Published <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
            {post.dateModified !== post.datePublished ? (
              <> · Updated <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time></>
            ) : null}{" "}
            · {post.readMins} min read
          </p>
        </Container>
      </header>

      <Container className="-mt-6 sm:-mt-10">
        <Photo src={post.cover} alt={post.coverAlt} priority sizes="(min-width: 1400px) 1300px, 100vw" className="relative aspect-[21/9] rounded-[28px] border-4 border-white shadow-xl sm:rounded-[36px]" />
      </Container>

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_16rem]">
        <article className="min-w-0 max-w-3xl">
          <aside id="key-takeaways" className="rounded-3xl border border-maroon/15 bg-maroon/[0.04] p-6 sm:p-7">
            <p className="text-[0.625rem] font-bold tracking-[0.18em] text-maroon uppercase">Key takeaways</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-800 sm:text-base">
              {post.takeaways.map((t) => (
                <li key={t} className="flex gap-3">
                  <i aria-hidden className="ri-check-line mt-1 text-maroon" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="mt-10 space-y-5 text-base leading-[1.8] text-neutral-700 sm:text-[1.0625rem]">
            {post.content.map((b, i) => {
              switch (b.t) {
                case "h2":
                  return (
                    <h2 key={i} id={slugify(b.text)} className="scroll-mt-28 pt-6 font-serif text-2xl leading-tight font-semibold text-neutral-900 sm:text-3xl">
                      {b.text}
                    </h2>
                  );
                case "h3":
                  return (
                    <h3 key={i} className="pt-2 font-serif text-xl font-semibold text-neutral-900">
                      {b.text}
                    </h3>
                  );
                case "p":
                  return <p key={i}>{b.text}</p>;
                case "ul":
                  return (
                    <ul key={i} className="space-y-2.5 pl-1">
                      {b.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case "ol":
                  return (
                    <ol key={i} className="space-y-3">
                      {b.items.map((it, n) => (
                        <li key={it} className="flex gap-4">
                          <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-maroon text-xs font-bold text-white">
                            {n + 1}
                          </span>
                          <span className="pt-0.5">{it}</span>
                        </li>
                      ))}
                    </ol>
                  );
                case "note":
                  return (
                    <div key={i} className="rounded-3xl border-l-4 border-maroon bg-neutral-50 p-6">
                      <p className="font-serif text-lg font-semibold text-neutral-900">{b.title}</p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed">{b.text}</p>
                    </div>
                  );
                default:
                  return <Fragment key={i} />;
              }
            })}
          </div>

          <section aria-labelledby="faq-heading" className="mt-14">
            <h2 id="faq-heading" className="font-serif text-2xl font-semibold text-neutral-900 sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <FaqList faqs={post.faqs} />
            </div>
          </section>

          <div className="mt-12 rounded-3xl bg-maroon p-7 text-white sm:p-9">
            <p className="font-serif text-2xl font-medium">Need advice on your matter?</p>
            <p className="mt-2 text-white/75">
              Speak to the chamber about {post.service.label.toLowerCase()} in Lahore. Every conversation is confidential.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-light">Book Consultation</Link>
              <Link href={post.service.href} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-semibold tracking-wider uppercase hover:bg-white/10">
                {post.service.label} <i aria-hidden className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>

          <p className="mt-10 text-xs leading-relaxed text-neutral-500">
            This article is published for general information only and is not legal advice. Laws, amendments and court
            practice change; please consult a qualified advocate about your specific situation before acting.
          </p>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <nav aria-label="Table of contents" className="rounded-3xl border border-neutral-200 p-6">
              <p className="text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">On this page</p>
              <ol className="mt-4 space-y-3 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-neutral-600 transition-colors hover:text-maroon">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="rounded-3xl bg-neutral-950 p-6 text-white">
              <p className="font-serif text-lg">Speak to counsel</p>
              <a href={`tel:${toDialable(SITE.phones[0])}`} className="mt-3 block text-xl font-semibold text-bronze">
                {SITE.phones[0]}
              </a>
              <a
                href={waLink(SITE.phones[0], `Hello Jay-Cee Law Chamber, I read "${post.title}" and have a question.`)}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
              >
                <i aria-hidden className="ri-whatsapp-line" /> WhatsApp us
              </a>
            </div>
          </div>
        </aside>
      </Container>

      <section className="bg-neutral-50 py-16 sm:py-20">
        <Container>
          <h2 className="font-serif text-2xl font-semibold text-neutral-900 sm:text-3xl">Keep reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand whatsappHref={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I would like a case evaluation.")} />
    </>
  );
}

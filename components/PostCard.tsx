import Link from "next/link";
import { formatDate, type Post } from "@/lib/blog";
import { Photo } from "./ui";

export default function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <article className="group h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-[28px] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(84,22,26,0.35)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Photo
            src={post.cover}
            alt={post.coverAlt}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            priority={priority}
          />
          <span className="absolute top-3 left-3 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[0.5625rem] font-bold tracking-[0.16em] text-maroon uppercase backdrop-blur">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs text-neutral-500">
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time> · {post.readMins} min read
          </p>
          <h3 className="mt-3 font-serif text-xl leading-snug font-semibold text-neutral-900 group-hover:text-maroon">{post.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[0.6875rem] font-bold tracking-[0.12em] text-neutral-900 uppercase">
            Read article <i aria-hidden className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}

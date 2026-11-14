import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { abs } from "@/lib/seo";

const LAST_REVIEWED = new Date("2026-11-14");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/litigation", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/adr", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  ];

  return [
    ...pages.map((p) => ({
      url: abs(p.path),
      lastModified: LAST_REVIEWED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...POSTS.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: new Date(p.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

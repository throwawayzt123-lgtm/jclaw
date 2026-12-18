import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

/**
 * Explicitly welcomes the major AI/answer-engine crawlers (GEO) alongside
 * ordinary search bots. The wildcard rule already allows everything, but
 * naming these bots is a clear, future-proof signal of intent — several
 * (e.g. GPTBot, Google-Extended) are also the toggle a site owner would use
 * to opt OUT, so stating "allow" removes any ambiguity.
 */
const AI_CRAWLERS = [
  "GPTBot", // OpenAI / ChatGPT
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot", // Anthropic
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot", // Perplexity
  "Perplexity-User",
  "Google-Extended", // Gemini / AI Overviews training & grounding
  "GoogleOther",
  "Bingbot",
  "CCBot", // Common Crawl (feeds many LLM training sets)
  "Applebot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: abs("/sitemap.xml"),
  };
}

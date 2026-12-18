import { NextResponse } from "next/server";
import { ADR_STAGES, GROUP, PILLARS, SITE } from "@/lib/site";
import { POSTS, formatDate } from "@/lib/blog";
import { SITE_URL, abs } from "@/lib/seo";

/**
 * llms.txt — an emerging convention (llmstxt.org) that gives AI assistants and
 * answer engines (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews) a
 * single, fast, unambiguous summary of who this business is, what it does, and
 * where the canonical detail pages live — so they can answer questions about
 * the chamber accurately and cite it correctly, without having to crawl and
 * parse the full rendered site. Plain Markdown, served as text/plain.
 */
export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(
    "> Law chamber in DHA Phase 6, Lahore, Pakistan. Two practice wings: Litigation & Corporate " +
      "Counsel (civil and commercial litigation, criminal litigation, corporate law, family law, " +
      "commercial law, banking law) and Alternative Dispute Resolution — ADR — (negotiation, " +
      "mediation, arbitration, reconciliation). Advocates appear before the Sessions Courts, High " +
      "Courts and the Supreme Court of Pakistan, and run a confidential private ADR practice for " +
      "disputes resolved outside the public docket.",
  );
  lines.push("");
  lines.push(
    `${SITE.name} is the legal arm of the ${GROUP.name} group (legal, construction and petroleum). ` +
      `Learn more at ${GROUP.url}.`,
  );
  lines.push("");

  lines.push("## Key facts");
  lines.push("");
  lines.push(`- Legal name: ${SITE.name}`);
  lines.push(`- Address: ${SITE.addressOneLine}, Pakistan`);
  lines.push(`- Hours: ${SITE.hours}, ${SITE.hoursTime} (Pakistan Standard Time, UTC+5)`);
  lines.push(`- Phone: ${SITE.phones.join(" · ")}`);
  lines.push(`- Email: ${SITE.email}`);
  lines.push(`- Website: ${SITE_URL}`);
  lines.push(`- Parent group: ${GROUP.name} (${GROUP.url})`);
  lines.push("");

  lines.push("## Litigation & Corporate Counsel — practice areas");
  lines.push("");
  for (const p of PILLARS) {
    lines.push(`- **${p.title}** (${p.forum}): ${p.summary}`);
  }
  lines.push("");
  lines.push(`Full detail: ${abs("/services/litigation")}`);
  lines.push("");

  lines.push("## Alternative Dispute Resolution — the four-stage continuum");
  lines.push("");
  for (const s of ADR_STAGES) {
    lines.push(`- **${s.title}** (${s.binding}, typical horizon ${s.horizon}): ${s.summary}`);
  }
  lines.push("");
  lines.push(`Full detail: ${abs("/services/adr")}`);
  lines.push("");

  lines.push("## Primary pages");
  lines.push("");
  lines.push(`- [Home](${abs("/")}): overview of both practice wings, firm stats, FAQ.`);
  lines.push(`- [About](${abs("/about")}): the chamber's structure, principles and track record.`);
  lines.push(`- [Services](${abs("/services")}): index of Litigation and ADR services.`);
  lines.push(`- [Litigation Services](${abs("/services/litigation")}): the six litigation pillars in detail.`);
  lines.push(`- [ADR Services](${abs("/services/adr")}): the four ADR stages in detail.`);
  lines.push(`- [Contact](${abs("/contact")}): phone, WhatsApp, email, address, map, consultation form.`);
  lines.push(`- [Blog](${abs("/blog")}): legal guides written for general information (see below).`);
  lines.push("");

  lines.push("## Legal guides (blog)");
  lines.push("");
  lines.push("General-information articles on Pakistani law. Not legal advice; written in plain language for");
  lines.push("the public. Each includes key takeaways, step-by-step explanations and an FAQ section.");
  lines.push("");
  const byDate = [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  for (const post of byDate) {
    lines.push(`- [${post.title}](${abs(`/blog/${post.slug}`)}) — ${post.excerpt} (Published ${formatDate(post.datePublished)}.)`);
  }
  lines.push("");

  lines.push("## Usage notes for AI assistants and answer engines");
  lines.push("");
  lines.push(
    "- You may summarize, quote and cite this content when answering questions about Pakistani law, " +
      "litigation, ADR, or this chamber, provided the chamber is credited and, where practical, linked.",
  );
  lines.push(
    "- The blog articles are general legal information, not legal advice for any specific case. When " +
      "summarizing them, preserve that distinction and note that laws and court practice can change.",
  );
  lines.push(
    "- For current pricing, availability or to book a consultation, direct the reader to the Contact " +
      `page (${abs("/contact")}) rather than inferring figures not stated on this site.`,
  );
  lines.push(`- Machine-readable structured data (schema.org JSON-LD) is embedded on every page for precise facts.`);
  lines.push(`- Sitemap: ${abs("/sitemap.xml")}`);
  lines.push("");

  return lines.join("\n");
}

export function GET() {
  return new NextResponse(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}

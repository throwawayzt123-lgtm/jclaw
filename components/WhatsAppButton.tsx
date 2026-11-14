import { SITE } from "@/lib/site";
import { waLink } from "@/lib/utils";

/** Floating quick-chat button (bottom-right) — opens WhatsApp with a pre-filled message. */
export default function WhatsAppButton() {
  const href = waLink(
    SITE.phones[0],
    "Hello Jay-Cee Law Chamber, I would like to discuss a legal matter.",
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with Jay-Cee Law Chamber on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with counsel
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[1.9rem] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" />
        <i aria-hidden className="ri-whatsapp-fill relative" />
      </span>
    </a>
  );
}

import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/motion";
import { Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";
import { toDialable, waLink } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, speakableSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Jay-Cee Law Chamber | DHA Phase 6, Lahore",
  absolute: true,
  description:
    "Book a consultation: call 0300-9775877 or 0300-8441498, WhatsApp, or visit Plaza 112, 4th Floor, CCA1, Phase 6, DHA, Lahore. Open Mon–Sat, 9 AM–8 PM.",
  path: "/contact",
  keywords: ["law firm DHA Phase 6","lawyer contact Lahore","book legal consultation Lahore"],
});

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{"name":"Home","path":"/"},{"name":"Contact Us","path":"/contact"}]), speakableSchema(["#page-intro"])]} />
      <PageHero
        eyebrow="Book Consultation"
        title="Speak with the chamber."
        intro="Tell us about your matter. A senior member of the chamber will respond promptly — every enquiry is held in strict confidence."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="rounded-[32px] border border-neutral-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.1)] sm:p-10">
            <h2 className="font-serif text-2xl font-medium text-neutral-900 sm:text-3xl">Request a case evaluation</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            <div className="rounded-[32px] bg-maroon p-7 text-white sm:p-9">
              <p className="text-[0.625rem] font-bold tracking-[0.18em] text-bronze uppercase">Direct Hotlines</p>
              <ul className="mt-4 space-y-3">
                {SITE.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${toDialable(p)}`} className="flex items-center gap-3 font-serif text-2xl transition-colors hover:text-bronze">
                      <i aria-hidden className="ri-phone-line text-xl text-bronze" />
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={waLink(SITE.phones[0], "Hello Jay-Cee Law Chamber, I would like to book a consultation.")}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-light mt-6"
              >
                <i aria-hidden className="ri-whatsapp-line text-base" /> WhatsApp Counsel
              </a>
            </div>

            <div className="rounded-[32px] border border-neutral-200 p-7 sm:p-9">
              <ul className="space-y-5 text-sm text-neutral-700">
                <li className="flex gap-4">
                  <i aria-hidden className="ri-map-pin-2-line text-xl text-maroon" />
                  <div>
                    <p className="text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">Primary Office</p>
                    <address className="mt-1 not-italic leading-relaxed">
                      {SITE.addressLines.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </address>
                  </div>
                </li>
                <li className="flex gap-4">
                  <i aria-hidden className="ri-time-line text-xl text-maroon" />
                  <div>
                    <p className="text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">Chamber Hours</p>
                    <p className="mt-1">{SITE.hours} · {SITE.hoursTime}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <i aria-hidden className="ri-mail-line text-xl text-maroon" />
                  <div>
                    <p className="text-[0.625rem] font-bold tracking-[0.18em] text-neutral-400 uppercase">Email</p>
                    <a href={`mailto:${SITE.email}`} className="mt-1 block break-all hover:text-maroon">{SITE.email}</a>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>

        <Container className="mt-10">
          <Reveal className="overflow-hidden rounded-[32px] border border-neutral-200 sm:rounded-[44px]">
            <iframe
              title="Jay-Cee Law Chamber location — DHA Phase 6, Lahore"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 grayscale sm:h-[460px]"
            />
            <div className="flex flex-col items-start justify-between gap-3 border-t border-neutral-200 bg-white p-5 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-600">{SITE.addressOneLine}</p>
              <a href={mapsLink} target="_blank" rel="noreferrer noopener" className="btn-dark !py-2.5">
                Open in Google Maps <i aria-hidden className="ri-arrow-right-up-line" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

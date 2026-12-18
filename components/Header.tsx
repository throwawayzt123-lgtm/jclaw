"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Jay-Cee Law Chamber — home" className="flex shrink-0 items-center">
      <Image
        src={light ? "/images/logo/jclaw-logo-white.png" : "/images/logo/jclaw-logo-black.png"}
        alt="Jay-Cee Law — Litigation & ADR Services"
        width={583}
        height={509}
        priority={!light}
        sizes={light ? "128px" : "80px"}
        className={light ? "h-28 w-auto" : "h-[3.75rem] w-auto"}
      />
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || open ? "border-neutral-200 bg-white/90" : "border-transparent bg-white/60"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            "children" in item ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:text-maroon ${
                    isActive(item.href) ? "text-maroon" : "text-neutral-700"
                  }`}
                >
                  {item.label}
                  <i aria-hidden className="ri-arrow-down-s-line text-sm transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.15)]">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-xl px-4 py-3 transition-colors hover:bg-neutral-50">
                        <span className="block text-sm font-bold text-neutral-900">{c.label}</span>
                        <span className="mt-0.5 block text-xs text-neutral-500">{c.sub}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:text-maroon ${
                  isActive(item.href) ? "text-maroon" : "text-neutral-700"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-dark hidden !px-5 !py-2.5 sm:inline-flex">
            Book Consultation
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl text-neutral-900 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i aria-hidden className={open ? "ri-close-line" : "ri-menu-line"} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] overflow-y-auto border-t border-neutral-200 bg-white px-4 py-6 transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map((item) => (
            <div key={item.href} className="border-b border-neutral-100 py-3">
              <Link href={item.href} className={`block font-serif text-2xl ${isActive(item.href) ? "text-maroon" : "text-neutral-900"}`}>
                {item.label}
              </Link>
              {"children" in item ? (
                <div className="mt-2 flex flex-col gap-1 pl-3">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="py-1.5 text-sm text-neutral-600">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <Link href="/contact" className="btn-dark mt-8 w-full">
          Book Consultation
        </Link>
      </div>
    </header>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/lib/site";
import { toDialable } from "@/lib/utils";

/**
 * The bento clip-paths below are authored only for the desktop layout, where
 * main-media and bottom-card are absolutely positioned (`lg:absolute lg:inset-0`)
 * to form one continuous diagonal-cut canvas. Below `lg` those two blocks stack
 * normally in flow, so applying the same clip-path there slices each one into a
 * thin diagonal sliver. Gate the clip-path to desktop only; mobile/tablet fall
 * back to the element's own rounded corners.
 */
function useIsDesktop(breakpoint = "(min-width: 1024px)") {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(breakpoint);
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [breakpoint]);
  return isDesktop;
}

/**
 * Editorial photography fetched from Unsplash representing the Chamber,
 * Supreme / High Court advocacy, and discreet ADR negotiation suites.
 */
const SCENES = [
  {
    id: "chambers",
    label: "Chamber Library",
    location: "DHA Phase 6, Lahore",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=85",
    alt: "Statue of Lady Justice holding the scales of justice in the Jay-Cee Law Chamber",
    badge: "Executive Chambers",
  },
  {
    id: "court",
    label: "High Court Advocacy",
    location: "Lahore High Court",
    image:
      "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=2000&q=85",
    alt: "Imposing neoclassical courthouse columns representing judicial authority",
    badge: "Courtroom Litigation",
  },
  {
    id: "adr",
    label: "Discreet ADR Suite",
    location: "Confidential Tribunal",
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=85",
    alt: "Discreet confidential ADR negotiation and arbitration room",
    badge: "Sovereign Resolution",
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const isDesktop = useIsDesktop();

  // Close modal on escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  /**
   * Interactive mouse hover parallax movement on the hero image.
   * Glides the photography and floating layers smoothly in response to cursor position.
   */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

    gsap.to("[data-hero='parallax-layer']", {
      x: x * 36,
      y: y * 28,
      rotationZ: x * 0.7,
      duration: 0.8,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to("[data-hero='play-btn-wrap']", {
      x: -x * 22,
      y: -y * 18,
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to("[data-hero='br-parallax']", {
      x: -x * 18,
      y: -y * 14,
      duration: 0.9,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    gsap.to("[data-hero='parallax-layer']", {
      x: 0,
      y: 0,
      rotationZ: 0,
      duration: 1.2,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to("[data-hero='play-btn-wrap']", {
      x: 0,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to("[data-hero='br-parallax']", {
      x: 0,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero='frame']", {
        opacity: 0,
        y: 24,
        scale: 0.99,
        duration: 1,
      })
        .from(
          "[data-hero='command-bay']",
          { opacity: 0, x: -24, duration: 0.85 },
          "-=0.5",
        )
        .from(
          "[data-hero='pill-card']",
          { opacity: 0, y: 20, duration: 0.75 },
          "-=0.4",
        )
        .from(
          "[data-hero='main-media']",
          { opacity: 0, scale: 0.98, duration: 0.9 },
          "-=0.6",
        )
        .from(
          "[data-hero='bottom-card']",
          { opacity: 0, x: 24, y: 24, duration: 0.8 },
          "-=0.5",
        )
        .from(
          "[data-hero='play-btn']",
          { opacity: 0, scale: 0.8, duration: 0.7 },
          "-=0.3",
        );

      // Ambient breathing pulse on play button
      gsap.to("[data-hero='pulse-ring']", {
        scale: 1.45,
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        ease: "power2.out",
      });
    },
    { scope: containerRef },
  );

  return (
    <>
      {/* SVG Clip Path Definitions with Generous Gap & Precision Geometry */}
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute h-0 w-0"
      >
        <defs>
          {/* Main Media Clip Path (Ample White Breathing Room Under Mini Card & 45° Angle Cut) */}
          <clipPath id="hero-main-clip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.516 0
                L 0.964 0
                Q 1 0 1 0.0514
                L 1 0.6
                Q 1 0.6286 0.9859 0.6488
                L 0.7541 0.9798
                Q 0.74 1 0.72 1
                L 0.036 1
                Q 0 1 0 0.9486
                L 0 0.6371
                Q 0 0.5857 0.036 0.5857
                L 0.444 0.5857
                Q 0.48 0.5857 0.48 0.5343
                L 0.48 0.0514
                Q 0.48 0 0.516 0
                Z
              "
            />
          </clipPath>

          {/* Bottom-Right Separate Card Clip Path (Parallel 45° Angle Cut) */}
          <clipPath id="hero-br-clip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 1 0.6943
                L 1 0.9486
                Q 1 1 0.964 1
                L 0.786 1
                Q 0.766 1 0.7801 0.9798
                L 0.9859 0.6859
                Q 1 0.6657 1 0.6943
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      <section
        ref={containerRef}
        className="relative w-full overflow-hidden bg-white px-3 pt-[calc(var(--nav-h)+1.5rem)] pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pb-36 xl:px-12"
      >
        {/* Subtle architectural grid pattern */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-architect-grid opacity-50"
        />

        {/* Master Showcase Frame (Pure White Luxury Theme with Interactive Hover Movement) */}
        <div
          data-hero="frame"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mx-auto flex flex-col rounded-[32px] border border-neutral-200/90 bg-white p-4 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.06)] sm:rounded-[40px] sm:p-6 lg:rounded-[44px] lg:p-8 xl:max-w-[1400px]"
        >
          {/* Main Showcase Canvas */}
          <div className="relative w-full lg:min-h-[680px] xl:min-h-[740px]">
            {/* ------------------------------------------------------------ */}
            {/* 1. TOP-LEFT COMMAND BAY (100% PURE WHITE WITH AMPLE GAP)     */}
            {/* ------------------------------------------------------------ */}
            <div
              data-hero="command-bay"
              className="relative z-20 flex flex-col pt-1 pb-8 lg:absolute lg:top-0 lg:left-0 lg:w-[46%] xl:w-[45%] lg:pb-0"
            >
              <div>
                {/* Eyebrow Pill Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 text-[0.625rem] font-bold tracking-[0.18em] uppercase text-[#54161A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D3BFA6] animate-pulse" />
                  <span>THE DUAL MANDATE • LAHORE</span>
                </div>

                {/* Display Headline */}
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h1 className="font-sans text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.5rem] leading-none">
                    JAY-CEE LAW
                    <span className="sr-only"> — Law Chamber in Lahore: Litigation &amp; ADR Lawyers, DHA Phase 6</span>
                  </h1>
                  {/* Secondary Bronze Accent Tag */}
                  <div className="inline-flex items-center rounded-lg border border-[#D3BFA6] bg-[#D3BFA6]/20 px-2 py-0.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-[#54161A]">
                    ADR | 02
                  </div>
                </div>

                <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.25rem] text-[#54161A] mt-1.5 leading-tight font-medium">
                  Sovereign Resolution.
                </p>
              </div>

              {/* Floating Mini Card with Generous Gap from Main Media */}
              <div
                data-hero="pill-card"
                className="mt-6 flex flex-col gap-3.5 rounded-[24px] border border-neutral-200/90 bg-white p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-5 max-w-[420px]"
              >
                <div className="flex items-start gap-3.5">
                  {/* Thumbnail of Legal Briefs */}
                  <div className="relative h-15 w-15 shrink-0 overflow-hidden rounded-2xl border border-neutral-100 shadow-2xs">
                    <Image
                      src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=400&q=80"
                      alt="Law books on the chamber's shelves"
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </div>

                  {/* Value Proposition Description */}
                  <div className="flex flex-col justify-center">
                    <span className="font-serif text-sm font-bold text-neutral-900">
                      Strategic Litigation &amp; ADR
                    </span>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600">
                      Decisive courtroom advocacy across Pakistan High Courts paired with discreet dispute resolution.
                    </p>
                  </div>
                </div>

                {/* Capsule Buttons */}
                <div className="flex items-center gap-2 pt-1 border-t border-neutral-100">
                  <Link
                    href="/services"
                    className="flex-1 rounded-full border border-neutral-300 bg-white px-3.5 py-2 text-center font-sans text-[0.6875rem] font-semibold tracking-wider uppercase text-neutral-800 transition-all hover:border-neutral-900 hover:text-neutral-950"
                  >
                    EXPLORE PRACTICE
                  </Link>
                  <Link
                    href="/contact"
                    className="flex-1 rounded-full bg-neutral-950 px-3.5 py-2 text-center font-sans text-[0.6875rem] font-semibold tracking-wider uppercase text-white shadow-xs transition-all hover:bg-neutral-800 flex items-center justify-center gap-1.5"
                  >
                    <span>EVALUATION</span>
                    <i aria-hidden className="ri-arrow-right-up-line text-xs" />
                  </Link>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 2. MAIN CINEMATIC MEDIA WRAPPER (SVG BENTO CLIP-PATH)        */}
            {/* ------------------------------------------------------------ */}
            <div
              data-hero="main-media"
              className="relative z-10 w-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-neutral-900 min-h-[380px] sm:min-h-[460px] lg:min-h-full lg:absolute lg:inset-0 lg:rounded-none"
              style={isDesktop ? { clipPath: "url(#hero-main-clip)" } : undefined}
            >
              {/* Background Scenes with Smooth Mouse Parallax Movement */}
              <div
                data-hero="parallax-layer"
                className="absolute -inset-8 will-change-transform pointer-events-none"
              >
                {SCENES.map((scene, idx) => (
                  <div
                    key={scene.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      idx === activeScene
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                    style={{ transitionProperty: "opacity, transform" }}
                  >
                    <Image
                      src={scene.image}
                      alt={scene.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1440px) 100vw, 1440px"
                      className="object-cover object-center scale-105"
                    />
                  </div>
                ))}
              </div>

              {/* Contrast Gradient Overlay */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 pointer-events-none"
              />

              {/* Desktop Scene Switcher Tabs (Top-Right on Media) */}
              <div className="absolute top-4 right-4 z-20 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/40 p-1 backdrop-blur-md md:flex">
                {SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveScene(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-sans text-[0.625rem] font-medium tracking-[0.14em] uppercase transition-all duration-300 ${
                      idx === activeScene
                        ? "bg-white text-neutral-950 font-bold shadow-sm"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    0{idx + 1} {scene.label}
                  </button>
                ))}
              </div>

              {/* Center Interactive Glass Play Button with Floating Parallax */}
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center lg:translate-x-[22%]">
                <div
                  data-hero="play-btn-wrap"
                  className="pointer-events-auto flex flex-col items-center gap-3 will-change-transform"
                >
                  <div className="relative">
                    {/* Breathing Pulse Ring */}
                    <span
                      data-hero="pulse-ring"
                      className="absolute -inset-3 rounded-full border-2 border-[#D3BFA6] opacity-80"
                    />
                    <button
                      type="button"
                      data-hero="play-btn"
                      onClick={() => setModalOpen(true)}
                      aria-label="Play Chamber Tour Film"
                      className="group relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-black/60 text-white backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:border-white hover:bg-white hover:text-neutral-950 hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] sm:h-20 sm:w-20"
                    >
                      <i
                        aria-hidden
                        className="ri-play-fill text-2xl transition-transform duration-300 group-hover:scale-110 sm:text-3xl ml-1"
                      />
                    </button>
                  </div>

                  {/* Ambient Perspective Pill */}
                  <div className="flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-1.5 text-[0.625rem] font-semibold tracking-wider uppercase text-white/90 backdrop-blur-md shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Chamber Film • 360° Inspection</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMuted(!isMuted);
                      }}
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                      className="ml-1 text-white/90 transition-transform hover:scale-110"
                    >
                      <i
                        aria-hidden
                        className={isMuted ? "ri-volume-mute-line" : "ri-volume-up-line"}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 3. SEPARATE BOTTOM-RIGHT CARD (Parallel 45° Angle Cut)       */}
            {/* ------------------------------------------------------------ */}
            {/* Desktop-only accent card: part of the bento canvas's diagonal cut,
                it has no standalone layout below `lg`, so it is hidden on mobile/tablet
                rather than shown as an empty block. */}
            <div
              data-hero="bottom-card"
              className="relative z-20 hidden w-full overflow-hidden bg-neutral-900 shadow-xl lg:absolute lg:inset-0 lg:block lg:min-h-0 lg:rounded-none"
              style={isDesktop ? { clipPath: "url(#hero-br-clip)" } : undefined}
            >
              <div
                data-hero="br-parallax"
                className="pointer-events-auto relative h-full w-full -inset-4 scale-105 will-change-transform"
              >
                <Image
                  src="https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=800&q=80"
                  alt="Antique bronze scales of justice"
                  fill
                  sizes="380px"
                  className="object-cover object-center brightness-90 transition-transform duration-700 hover:scale-105"
                />

                {/* Dark gradient overlay for text legibility */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                />

                {/* Watermark Graphic */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 bottom-14 select-none font-serif text-6xl font-black italic tracking-tighter text-white/10"
                >
                  JC LAW
                </span>

                {/* Content inside Bottom-Right Card */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xs font-bold uppercase tracking-wider text-white">
                      SOVEREIGN ADR
                    </span>
                    <span className="rounded-full bg-[#54161A] border border-[#D3BFA6]/40 px-2.5 py-0.5 font-sans text-[0.5625rem] font-bold text-[#D3BFA6] uppercase tracking-wider shadow-xs">
                      98% RESOLUTION
                    </span>
                  </div>

                  <p className="mt-1 font-sans text-[0.6875rem] leading-snug text-neutral-300">
                    Supreme Court, High Court &amp; Private Arbitration Chambers.
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-sans text-[0.625rem] font-semibold text-emerald-400">
                        Chambers Active
                      </span>
                    </div>

                    <a
                      href={`tel:${toDialable(SITE.phones[0])}`}
                      className="inline-flex items-center gap-1 font-sans text-[0.6875rem] font-bold text-white transition-colors hover:text-[#D3BFA6]"
                    >
                      <i aria-hidden className="ri-phone-fill text-xs" />
                      <span>{SITE.phones[0]}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* INTERACTIVE CHAMBER FILM / TOUR MODAL                            */}
      {/* ================================================================ */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-fade fixed inset-0 z-[300] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-neutral-200 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close dialog"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-950"
            >
              <i aria-hidden className="ri-close-line text-xl" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3.5">
                <Image
                  src="/images/logo/jay-cee-law-chamber-logo.png"
                  alt="Jay-Cee Law Chamber logo"
                  width={876}
                  height={883}
                  sizes="44px"
                  className="h-11 w-auto"
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900">
                    Jay-Cee Law Chamber Tour &amp; Brief
                  </h3>
                  <p className="font-sans text-xs text-neutral-500 font-medium">
                    Plaza 112, 4th Floor, CCA1, Phase 6, DHA, Lahore
                  </p>
                </div>
              </div>

              {/* Visual Preview Banner */}
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-200 shadow-inner">
                <Image
                  src={SCENES[activeScene].image}
                  alt={SCENES[activeScene].alt}
                  fill
                  sizes="768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/90 px-3 py-1 font-sans text-xs font-bold text-neutral-950 backdrop-blur-md">
                    {SCENES[activeScene].badge}
                  </span>
                  <span className="font-sans text-xs text-white font-medium">
                    Location: {SCENES[activeScene].location}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="font-sans text-xs sm:text-sm leading-relaxed text-neutral-600">
                Jay-Cee Law Chamber provides sovereign legal counsel from our DHA Phase 6 suites.
                Complex civil, criminal, commercial, and banking disputes are vigorously prosecuted before
                the High Courts, while corporate and family conflicts are discreetly resolved through
                structured negotiation, mediation, and arbitration.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                <div className="flex items-center gap-2">
                  <i aria-hidden className="ri-map-pin-line text-sm text-[#54161A]" />
                  <span className="font-sans text-xs text-neutral-600 font-medium">
                    DHA Phase 6 Commercial Hub
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${toDialable(SITE.phones[0])}`}
                    className="btn-glass !py-2.5 !px-5 text-xs font-semibold"
                  >
                    <i aria-hidden className="ri-phone-line" />
                    Direct Dial
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setModalOpen(false)}
                    className="btn-dark !py-2.5 !px-6 text-xs font-semibold"
                  >
                    Book Counsel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

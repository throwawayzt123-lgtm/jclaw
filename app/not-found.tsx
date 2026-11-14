import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-neutral-50 pt-[var(--nav-h)]">
      <Container className="py-20 text-center">
        <p className="font-serif text-7xl text-maroon/30">404</p>
        <h1 className="mt-4 font-serif text-3xl font-medium text-neutral-900 sm:text-4xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-neutral-600">
          The page you are looking for may have moved. Try one of our main sections below or contact the chamber directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-maroon">Home</Link>
          <Link href="/services" className="btn-glass">Services</Link>
          <Link href="/blog" className="btn-glass">Blog</Link>
          <Link href="/contact" className="btn-glass">Contact</Link>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { RuledBackground } from "@/components/RuledBackground";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page is not on the site.",
  robots: { index: false },
  alternates: { canonical: null },
  openGraph: { url: null },
};

const link = "underline decoration-rule-strong underline-offset-4 hover:decoration-ink";

/** A register page with one name marked absent. */
export default function NotFound() {
  return (
    <section aria-labelledby="page-title" className="py-16 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-sm border border-rule bg-card">
          <span aria-hidden="true" className="absolute inset-y-0 left-12 w-px bg-rule lg:left-24" />
          <div className="relative border-b border-ink pt-8 pr-6 pb-6 pl-16 lg:pt-12 lg:pl-32">
            <h1 id="page-title" className="font-head text-hero font-semibold font-stretch-head">
              {/* Two lines on phones whichever font has loaded (this page gets no font preload). */}
              Marked <br className="sm:hidden" />
              absent.
            </h1>
          </div>
          <div className="relative">
            <RuledBackground id="ruled-404" />
            <p className="relative max-w-3xl pr-6 pb-32 pl-16 text-17 leading-8 md:text-20 lg:pl-32">
              This page isn&apos;t here today. Try{" "}
              <Link href="/" className={link}>
                the homepage
              </Link>{" "}
              or{" "}
              <Link href="/book-a-visit/" className={link}>
                book a visit
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { FounderCard } from "@/components/FounderCard";
import { Heading } from "@/components/Heading";
import { MarigoldUnderline } from "@/components/MarigoldUnderline";
import { Section } from "@/components/Section";
import { site } from "@/config/site";
import { BRAND, b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "Why we built {BRAND}: school software for mid-sized schools in Kanpur and Lucknow, set up in person by two brothers who answer your calls.",
  path: "/about/",
});

const howWeWork = [
  "We come to your school.",
  "We answer the phone.",
  "We tell you what the software can't do yet.",
  "We build what schools ask for, not what looks good in a demo.",
];

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
        <Container className="grid gap-8 lg:grid-cols-12">
          <h1 id="page-title" className="font-head text-44 font-semibold font-stretch-head md:text-60 lg:col-span-5">
            Why we built <MarigoldUnderline>{BRAND}.</MarigoldUnderline>
          </h1>
          <div className="measure grid gap-6 text-17 md:text-20 lg:col-span-7">
            <p>
              Friends who run schools kept telling us the same things. The office spends the month chasing fees. Parents call to ask whether their child is in class. Marks sit in registers nobody can search.
            </p>
            <p>
              {b(
                "The software they had tried was either built for large chains or left them alone after the sale. So we built {BRAND} for the schools we know: mid-sized, busy, careful with every rupee.",
              )}
            </p>
            <p>We started with schools we can visit in person. Kanpur first, then Lucknow.</p>
            {!site.proof.liveSchools && <p className="text-ink-2">We are new, and we grow a few schools at a time so each one gets proper attention.</p>}
          </div>
        </Container>
      </section>

      <Section id="founders" labelledBy="founders-title" tone="paper-2">
        <Container>
          <Heading id="founders-title">The two of us</Heading>
          <div className="mt-8 grid gap-12 md:grid-cols-2 lg:gap-16">
            {site.founders.map((f) => (
              <FounderCard key={f.name} founder={f} large />
            ))}
          </div>
        </Container>
      </Section>

      <Section id="how-we-work" labelledBy="how-we-work-title">
        <Container className="grid gap-8 lg:grid-cols-12">
          <Heading id="how-we-work-title" className="lg:col-span-4">
            How we work
          </Heading>
          <ul className="border-t border-ink lg:col-span-8">
            {howWeWork.map((h) => (
              <li key={h} className="border-b border-rule py-4 font-head text-24 font-semibold font-stretch-head">
                {h}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand id="about-cta" title="See it set up with your own classes and fee heads." text="Twenty minutes, at your school, at a time that suits you." contacts />
    </>
  );
}

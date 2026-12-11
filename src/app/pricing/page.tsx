import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { ComingTag } from "@/components/ComingTag";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { Heading } from "@/components/Heading";
import { JsonLd } from "@/components/JsonLd";
import { RedPenCircle } from "@/components/RedPenCircle";
import { Section } from "@/components/Section";
import { SectionNumber } from "@/components/SectionNumber";
import { ComparisonTable } from "@/components/pricing/ComparisonTable";
import { PricingCalculatorAndPlans } from "@/components/pricing/PlanCards";
import { site } from "@/config/site";
import { faq } from "@/content/faq";
import { isComing } from "@/content/features";
import { addOns, SETUP_FEE } from "@/content/plans";
import { inr } from "@/lib/format";
import { b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description:
    "School fee management app pricing for Kanpur and Lucknow: from ₹79 per child per year, GST included, paid in two instalments. Three plans, a calculator and the terms in plain words.",
  path: "/pricing/",
});

const alwaysIncluded = [
  "Hindi and English",
  "Free app for parents and students",
  "Excel export any time",
  "Fees paid straight into your school's account",
];

const terms = [
  "Two instalments, April and October. No extra charge for paying in parts.",
  "We count students on your roll on 31 July. If numbers grow by more than 5%, we adjust once a year. We never change your bill mid-year.",
  "Your price is locked for two years. After that, any increase is capped at 5% a year.",
  `60-day refund guarantee. Leave within 60 days and we refund the unused fee. If your setup was free, we deduct its ${inr(SETUP_FEE)} value.`,
  "Absence alerts always go out on WhatsApp, even past your monthly allowance. Fee reminders and notices move to app notifications once it is used up, and we tell you at 80%.",
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqLd} />
      <section aria-labelledby="pricing-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
        <Container>
          <h1 id="pricing-title" className="max-w-4xl font-head text-44 font-semibold font-stretch-head md:text-60 lg:text-76">
            Simple pricing. <RedPenCircle>GST included.</RedPenCircle>
          </h1>
          <p className="measure mt-6 text-17 text-ink-2 md:text-20">
            Priced per child per year. Paid in two instalments. No surprise charges later.
          </p>
          <div className="mt-12">
            <PricingCalculatorAndPlans />
          </div>
        </Container>
      </section>

      <Section id="compare" labelledBy="compare-title" tone="card" rule>
        <Container>
          <Heading id="compare-title">Compare plans, feature by feature</Heading>
          <div className="mt-8">
            <ComparisonTable />
          </div>
        </Container>
      </Section>

      <Section id="add-ons" labelledBy="add-ons-title" rule>
        <Container className="grid gap-8 lg:grid-cols-12">
          <Heading id="add-ons-title" className="lg:col-span-4">
            Add-ons
          </Heading>
          <ul className="border-t border-ink lg:col-span-8">
            {addOns.map((a) => (
              <li key={a.id} className="flex flex-col gap-2 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium">
                  {a.name}
                  {a.featureId && isComing(a.featureId) && <ComingTag />}
                </span>
                <span className="text-ink-2 sm:max-w-md sm:text-right">{a.text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="always" labelledBy="always-title" tone="paper-2">
        <Container>
          <Heading id="always-title">Always included</Heading>
          <ul className="mt-8 grid border-t border-ink lg:grid-cols-5">
            {alwaysIncluded.map((d, i) => (
              <li key={d} className="flex gap-4 border-b border-rule py-4 lg:flex-col lg:gap-2 lg:border-b-0 lg:border-l lg:px-4 lg:py-6 lg:first:border-l-0 lg:first:pl-0">
                <SectionNumber n={i + 1} />
                <span className="text-17 font-medium">{d}</span>
              </li>
            ))}
            <li className="flex gap-4 border-b border-rule py-4 lg:flex-col lg:gap-2 lg:border-b-0 lg:border-l lg:px-4 lg:py-6">
              <SectionNumber n={5} />
              <span className="text-16">{b(site.contact.supportReply)}</span>
            </li>
          </ul>
        </Container>
      </Section>

      <Section id="terms" labelledBy="terms-title">
        <Container>
          <Heading id="terms-title">The terms, in plain words</Heading>
          <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
            {terms.map((t, i) => (
              <li key={t} className="flex gap-4 border-t border-rule py-4">
                <SectionNumber n={i + 1} className="pt-1" />
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="faq" labelledBy="faq-title" tone="paper-2">
        <Container className="grid gap-8 lg:grid-cols-12">
          <Heading id="faq-title" className="lg:col-span-4">
            Questions principals ask
          </Heading>
          <div className="border-t border-ink lg:col-span-8">
            {faq.map((f) => (
              <details key={f.q} className="faq group border-b border-rule">
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-4 text-17 font-medium">
                  {f.q}
                  <Plus aria-hidden="true" strokeWidth={1.5} className="faq-icon size-5 shrink-0" />
                </summary>
                <p className="measure pb-4 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand id="pricing-cta" title="Not sure which plan fits? We'll tell you honestly during the visit." />
    </>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { SectionNumber } from "@/components/SectionNumber";
import { ReferralForm } from "@/components/forms/ReferralForm";
import { b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Refer a school",
  description: "Know a principal who'd find {BRAND} useful? When their school joins, both schools get ₹7,500 off.",
  path: "/refer/",
});

const steps = ["Tell us about them.", b("We visit and show them {BRAND}."), "When they pay their first instalment, ₹7,500 comes off your next instalment and theirs."];

const rules = [
  "It counts once the new school has paid and stayed 60 days.",
  "It must be a school we haven't already shown a demo to. If two schools refer the same one, the first referral counts.",
  "Schools of the same trust or society don't count.",
  "The credit goes to the school as a discount, never as cash to a person.",
  "You can earn up to 25% of your yearly fee this way. Unused credit carries forward for 12 months.",
];

export default function ReferPage() {
  return (
    <>
      <PageHeader title="Know a principal who'd find this useful?" sub="When they join, both schools get ₹7,500 off." />
      <Section id="how" labelledBy="how-title" tone="paper-2">
        <Container>
          <Heading id="how-title">How it works</Heading>
          <ol className="mt-8 grid border-t border-ink md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-rule py-6 md:flex-col md:gap-3 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                <SectionNumber n={i + 1} />
                <span className="font-head text-24 font-semibold font-stretch-head">{s}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <Section id="rules" labelledBy="rules-title">
        <Container>
          <Heading id="rules-title">The rules</Heading>
          <ul className="mt-8 grid border-t border-ink md:grid-cols-2 md:gap-x-8">
            {rules.map((r) => (
              <li key={r} className="border-b border-rule py-4 text-17">
                {r}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section id="refer-form" labelledBy="refer-form-title" tone="paper-2">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading id="refer-form-title">Tell us about them</Heading>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ReferralForm />
          </div>
        </Container>
      </Section>
    </>
  );
}

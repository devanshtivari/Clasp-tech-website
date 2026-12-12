import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { MarigoldUnderline } from "@/components/MarigoldUnderline";
import { SectionNumber } from "@/components/SectionNumber";
import { TextLink } from "@/components/TextLink";
import { RoleAccessTable } from "@/components/trust/RoleAccessTable";
import { TrustDiagram } from "@/components/trust/TrustDiagram";
import { site } from "@/config/site";
import { b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Data and trust",
  description:
    "Where your school's data lives and who can see it: stored in India on AWS Mumbai, encrypted, parent consent under the DPDP Act 2023, Excel export any time.",
  path: "/trust/",
});

const sections: { id: string; title: string; body: string[] }[] = [
  {
    id: "stored-in-india",
    title: "Stored in India",
    body: ["Your school's data is stored on Amazon Web Services in Mumbai. Backups are taken every day and kept in a second location in India."],
  },
  {
    id: "encrypted",
    title: "Encrypted in transit and in storage",
    body: ["Data is encrypted while it travels and while it is stored. Documents like TCs and birth certificates get an extra layer. Passwords are never stored in readable form."],
  },
  {
    id: "access",
    title: "Everyone sees only what they should",
    body: ["A teacher sees their own classes. A parent sees their own child. Every view and change of sensitive records is logged."],
  },
  {
    id: "consent",
    title: "Parent consent, built in",
    body: [
      b(
        "India's Digital Personal Data Protection Act, 2023 asks schools to get a parent's consent before handling a child's data. {BRAND} helps you collect and record that consent. Your school decides how data is used; we process it only on your instructions, under a signed data processing agreement.",
      ),
    ],
  },
  {
    id: "ai",
    title: "AI, used carefully",
    body: [
      "AI tools send only what each task needs to our AI provider, which may process it outside India and is barred by contract from keeping it or training on it. Student photos are never used in social media posts without consent. Your data is never used for advertising. AI suggests; your staff decide.",
    ],
  },
  {
    id: "exit",
    title: "Your exit, guaranteed",
    body: ["Export to Excel any time. A full export within 30 days if you leave. Deletion on request."],
  },
  {
    id: "if-we-close",
    title: "If we ever close",
    body: ["Six months' notice, a refund for the unused period, and all your data."],
  },
  {
    id: "support",
    title: "When you need us",
    body: [b(site.contact.supportReply), "A real person, in Hindi or English."],
  },
];

export default function TrustPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="pt-12 pb-12 lg:pt-16 lg:pb-16">
        <Container>
          <h1 id="page-title" className="max-w-4xl font-head text-44 font-semibold font-stretch-head md:text-60">
            Where your data lives, and <MarigoldUnderline>who can see it.</MarigoldUnderline>
          </h1>
          <p className="measure mt-6 text-17 text-ink-2 md:text-20">Straight answers to what principals ask us.</p>
        </Container>
      </section>

      <section aria-label="How your data moves and who can see it" className="border-y border-rule bg-paper-2 py-16 lg:py-24">
        <Container className="grid gap-12 xl:grid-cols-12 xl:gap-8">
          <TrustDiagram className="max-w-3xl xl:col-span-7 xl:self-center" />
          <RoleAccessTable id="who-sees-what" className="max-w-2xl xl:col-span-5" />
        </Container>
      </section>

      <section aria-label="Straight answers" className="py-16 lg:py-24">
        <Container>
          <div className="border-t border-ink">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid gap-4 border-b border-rule py-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
                <div className="lg:col-span-5">
                  <SectionNumber n={i + 1} />
                  <h2 id={`${s.id}-title`} className="mt-2 font-head text-24 font-semibold font-stretch-head md:text-32">
                    {s.title}
                  </h2>
                </div>
                <div className="measure grid gap-4 text-17 lg:col-span-7">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.id === "access" && (
                    <p>
                      <TextLink href="#who-sees-what">See who sees what, by role</TextLink>
                    </p>
                  )}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand id="trust-cta" title="Have a question your trustees will ask? Ask us first." />
    </>
  );
}

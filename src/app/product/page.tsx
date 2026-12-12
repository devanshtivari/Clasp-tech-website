import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ComingTag } from "@/components/ComingTag";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { MarigoldUnderline } from "@/components/MarigoldUnderline";
import { Section } from "@/components/Section";
import { StickySwap } from "@/components/StickySwap";
import { ModuleFeatures, ModuleHead, ProductShots } from "@/components/product/ModuleParts";
import { AiDrafts, FeeCollection, LeaveSubstitute, NoticeComposer, PrincipalDashboard, ReportCard, StudentFile, TeacherAttendance } from "@/components/mockups/screens";
import { comingFeatures } from "@/content/features";
import { productModules, type ProductModule } from "@/content/modules";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Product: fees, attendance, report cards and more",
  description:
    "School management software for Kanpur and Lucknow schools: fee management with WhatsApp reminders, attendance, CBSE and UP Board report cards, notices, staff, records and the principal's view.",
  path: "/product/",
});

const mockups: Record<ProductModule["mockup"], ReactNode> = {
  fees: <FeeCollection />,
  attendance: <TeacherAttendance className="mx-auto max-w-72" />,
  report: <ReportCard />,
  notice: <NoticeComposer />,
  staff: <LeaveSubstitute />,
  records: <StudentFile />,
  dashboard: <PrincipalDashboard />,
  ai: <AiDrafts />,
};

const byId = (id: string) => productModules.find((m) => m.id === id)!;
const numberOf = (m: ProductModule) => productModules.indexOf(m) + 1;

const subnav = [
  ...productModules.map((m) => ({ id: m.id, label: m.title === "The principal's view" ? "Principal" : m.title.replace(" and report cards", "").replace(" and payroll", "").replace(" and records", "") })),
  { id: "coming-next", label: "Coming next" },
];

function Mockup({ m }: { m: ProductModule }) {
  return (
    <div className="grid gap-6">
      {mockups[m.mockup]}
      <ProductShots m={m} />
    </div>
  );
}

export default function ProductPage() {
  const swapModules = ["fees", "attendance", "exams", "communication"].map(byId);
  const staff = byId("staff");
  const office = byId("office");
  const principal = byId("principal");
  const ai = byId("ai");

  return (
    <div className="has-subnav">
      <section aria-labelledby="page-title" className="pt-12 pb-12 lg:pt-16 lg:pb-16">
        <Container>
          <h1 id="page-title" className="max-w-4xl font-head text-44 font-semibold font-stretch-head md:text-60">
            Everything your school runs on, in <MarigoldUnderline>one place.</MarigoldUnderline>
          </h1>
          <p className="measure mt-6 text-17 text-ink-2 md:text-20">Grouped by the work your staff already do.</p>
        </Container>
      </section>

      <nav aria-label="Modules" data-spy className="sticky-under-header z-30 border-y border-rule bg-paper">
        <Container>
          <ul data-spy-scroller className="no-scrollbar -mx-2 flex overflow-x-auto">
            {subnav.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-12 items-center border-b-2 border-transparent px-2 text-14 whitespace-nowrap text-ink-2 transition-colors hover:text-ink aria-[current=true]:border-ink aria-[current=true]:text-ink md:px-3 md:text-16"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section aria-label="Fees, attendance, exams and communication" className="py-16 lg:py-24">
        <Container>
          <StickySwap
            steps={swapModules.map((m) => ({
              key: m.id,
              id: m.id,
              content: (
                <section aria-labelledby={`${m.id}-title`} className="max-w-2xl">
                  <ModuleHead m={m} n={numberOf(m)} />
                  <ModuleFeatures m={m} className="mt-8" />
                </section>
              ),
              mockup: <Mockup m={m} />,
            }))}
          />
        </Container>
      </section>

      <Section id="staff-office" label="Staff and office" tone="paper-2">
        <Container className="grid gap-16 md:grid-cols-2 md:gap-8 lg:gap-16">
          {[staff, office].map((m) => (
            <section key={m.id} id={m.id} aria-labelledby={`${m.id}-title`} className="grid scroll-mt-32 content-start gap-8">
              <ModuleHead m={m} n={numberOf(m)} />
              <Mockup m={m} />
              <ModuleFeatures m={m} />
            </section>
          ))}
        </Container>
      </Section>

      <Section id={principal.id} labelledBy={`${principal.id}-title`} className="scroll-mt-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ModuleHead m={principal} n={numberOf(principal)} />
          </div>
          <ModuleFeatures m={principal} className="lg:col-span-6 lg:col-start-7 lg:mt-12" />
          <div className="lg:col-span-10">
            <Mockup m={principal} />
          </div>
        </Container>
      </Section>

      <Section id={ai.id} labelledBy={`${ai.id}-title`} tone="paper-2" className="scroll-mt-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
            <ModuleHead m={ai} n={numberOf(ai)} />
            <ModuleFeatures m={ai} className="mt-8" />
            {ai.closing && <p className="mt-8 font-head text-24 font-semibold font-stretch-head md:text-32">{ai.closing}</p>}
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <Mockup m={ai} />
          </div>
        </Container>
      </Section>

      <Section id="coming-next" labelledBy="coming-next-title" className="scroll-mt-32">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-num tabular text-13 text-ink-2">{String(productModules.length + 1).padStart(2, "0")}</span>
            <h2 id="coming-next-title" className="mt-3 font-head text-32 font-semibold font-stretch-head md:text-44">
              Coming next
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="border-t border-ink">
              {comingFeatures.map((f) => (
                <li key={f.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-rule py-4 text-17">
                  <span>{f.label}</span>
                  <ComingTag />
                </li>
              ))}
            </ul>
            <p className="measure mt-8 text-17 md:text-20">Tell us what your school needs. What several schools ask for gets built first.</p>
          </div>
        </Container>
      </Section>

      <CtaBand id="product-cta" title="Want to see your own fee structure in it?" />
    </div>
  );
}

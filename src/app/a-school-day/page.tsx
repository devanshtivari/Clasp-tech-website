import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { DayFilter } from "@/components/day/DayFilter";
import { MiniAbsence, MiniAttendance, MiniReceipt, MiniReminder, MiniSummary } from "@/components/mockups/mini";
import { Chip } from "@/components/mockups/parts";
import { schoolDay, type DayMoment } from "@/content/school-day";
import { BRAND } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "A school day",
  description: "One example day at a 900-student school with {BRAND}: attendance at 7:50 am, fees paid online at 11 am, the principal's summary at 6:30 pm.",
  path: "/a-school-day/",
});

const minis: Record<NonNullable<DayMoment["mockup"]>, ReactNode> = {
  attendance: <MiniAttendance />,
  absence: <MiniAbsence />,
  receipt: <MiniReceipt />,
  reminder: <MiniReminder />,
  summary: <MiniSummary />,
};

export default function SchoolDayPage() {
  return (
    <>
      <PageHeader title={`One school day, with ${BRAND}.`} label="An example day at a 900-student school." sub="The same day, with fewer phone calls." />
      <section aria-label="The day, hour by hour" className="pb-16 lg:pb-24">
        <Container>
          <DayFilter>
            <ol className="border-t border-ink">
              {schoolDay.map((m) => (
                <li key={m.id} data-role={m.filter} className="grid grid-cols-[auto_1fr] md:grid-cols-[7rem_auto_1fr] lg:grid-cols-[9rem_auto_1fr]">
                  {/* Phones: the time sits above the heading; from 768px it has its own column. */}
                  <div className="day-text hidden pt-8 md:block lg:pt-12">
                    <time className="font-num tabular text-16 text-ink">{m.time}</time>
                  </div>
                  <div aria-hidden="true" className="relative w-px bg-rule">
                    <span data-marker className="absolute top-10 left-1/2 size-2 -translate-x-1/2 bg-ink lg:top-14" />
                  </div>
                  <div className="grid gap-6 pt-8 pb-12 pl-6 md:pl-8 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-12">
                    <div className="day-text lg:col-span-7">
                      <time className="block font-num tabular text-14 text-ink md:hidden">{m.time}</time>
                      <h2 className="font-head text-24 font-semibold font-stretch-head max-md:mt-1">{m.role}</h2>
                      <p className="mt-2 text-17 text-ink">{m.text}</p>
                      {!m.mockup && (
                        <p className="mt-4">
                          <Chip square tone={m.chipTone}>{m.chip}</Chip>
                        </p>
                      )}
                    </div>
                    {m.mockup && <div className="day-visual max-w-sm lg:col-span-5 lg:max-w-none">{minis[m.mockup]}</div>}
                  </div>
                </li>
              ))}
            </ol>
          </DayFilter>
        </Container>
      </section>
      <CtaBand id="day-cta" title="Want to see your school's day like this?" />
    </>
  );
}

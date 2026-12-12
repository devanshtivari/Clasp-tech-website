import Link from "next/link";
import { buttonClass } from "@/components/Button";
import { Container } from "@/components/Container";
import { FounderCard } from "@/components/FounderCard";
import { Heading } from "@/components/Heading";
import { RedPenStrike } from "@/components/RedPenStrike";
import { RuledBackground } from "@/components/RuledBackground";
import { Section } from "@/components/Section";
import { SectionNumber } from "@/components/SectionNumber";
import { StickySwap } from "@/components/StickySwap";
import { TextLink } from "@/components/TextLink";
import { Chip } from "@/components/mockups/parts";
import { AbsenceAlert, PrincipalPhone, ReminderAndReceipt, ReportCard } from "@/components/mockups/screens";
import { site } from "@/config/site";
import { plan, SETUP_FEE } from "@/content/plans";
import { schoolDay } from "@/content/school-day";
import { b } from "@/lib/brand";
import { inr, num } from "@/lib/format";
import { quote } from "@/lib/pricing";

/* 2. Does this happen in your school? ------------------------------ */
const problems = [
  "Your accountant spends the first week of every month chasing fees.",
  "Parents call the office to ask whether their child reached school.",
  "Marks live in three registers and an Excel sheet nobody trusts.",
  "An important notice gets lost in forty WhatsApp groups.",
];

export function Problems() {
  return (
    <Section id="problems" labelledBy="problems-title" className="pb-0 lg:pb-0">
      <Container>
        <Heading id="problems-title">Does this happen in your school?</Heading>
      </Container>
      {/* The ruled register page: every line of text sits on a rule (32px grid). */}
      <div className="relative mt-8 border-t border-rule pt-8 pb-16 lg:pt-16 lg:pb-24">
        <RuledBackground id="problems-rule" />
        <Container className="relative">
          <ul data-animate className="grid gap-8">
            {problems.map((p, i) => (
              <li key={p} className="font-head text-24 font-semibold leading-8 text-ink font-stretch-head lg:text-32">
                <RedPenStrike variant={((i % 4) + 1) as 1 | 2 | 3 | 4} delay={250 + i * 350}>
                  {p}
                </RedPenStrike>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-20 font-medium leading-8 text-green lg:text-24">
            One shared register fixes most of this. You don&apos;t need more staff.
          </p>
        </Container>
      </div>
    </Section>
  );
}

/* 3. What changes in the first month -------------------------------- */
const changes = [
  { n: 1, title: "Fee reminders go out on their own.", body: "Parents get a WhatsApp reminder before the due date and pay online, straight into your school's account. Receipts are made for you. You see who has paid at a glance.", mockup: <ReminderAndReceipt /> },
  { n: 2, title: "Fewer parents call to ask.", body: "Attendance, marks, homework and notices reach parents' phones the same day, in Hindi or English.", mockup: <AbsenceAlert className="mx-auto max-w-72" /> },
  { n: 3, title: "Report cards are ready when marks are.", body: "Teachers enter marks once. CBSE and UP Board report cards print in one go.", mockup: <ReportCard /> },
  { n: 4, title: "The whole school on your phone.", body: "Today's attendance, fees still due, leave waiting for you. One screen, every morning.", mockup: <PrincipalPhone className="mx-auto max-w-72" /> },
];

export function FirstMonth() {
  return (
    <Section id="first-month" labelledBy="first-month-title" tone="paper-2">
      <Container>
        <Heading id="first-month-title">What changes in the first month</Heading>
        <StickySwap
          className="mt-12"
          steps={changes.map((c) => ({
            key: String(c.n),
            content: (
              <div className="max-w-xl">
                <SectionNumber n={c.n} />
                <h3 className="mt-3 font-head text-32 font-semibold font-stretch-head">{c.title}</h3>
                <p className="measure mt-4 text-17 text-ink-2">{c.body}</p>
              </div>
            ),
            mockup: c.mockup,
          }))}
        />
      </Container>
    </Section>
  );
}

/* 4. A school day, in three moments -------------------------------- */
export function DayRegister() {
  const moments = schoolDay.filter((m) => m.onHome);
  return (
    <Section id="day" labelledBy="day-title">
      <Container className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading id="day-title">What a day looks like</Heading>
          <TextLink href="/a-school-day/" className="mt-4">
            See the whole day, hour by hour →
          </TextLink>
        </div>
        <div className="lg:col-span-8">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Three moments from an example school day</caption>
            <thead>
              <tr className="border-b border-ink text-13 text-ink-2 max-md:sr-only">
                <th scope="col" className="py-2 pr-4 font-normal">Time</th>
                <th scope="col" className="py-2 pr-4 font-normal">Who</th>
                <th scope="col" className="py-2 pr-4 font-normal">What happens</th>
                <th scope="col" className="py-2 font-normal">
                  <span className="sr-only">Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {moments.map((m) => (
                <tr key={m.id} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-rule py-4 md:table-row md:py-0">
                  <td className="font-num tabular text-14 text-ink md:w-28 md:py-6 md:pr-4 md:align-top">{m.time}</td>
                  <td className="text-16 font-semibold md:w-28 md:py-6 md:pr-4 md:align-top">{m.role}</td>
                  <td className="col-span-2 mt-2 text-16 md:mt-0 md:py-6 md:pr-4 md:align-top">{m.text}</td>
                  <td className="col-span-2 mt-3 md:mt-0 md:py-6 md:text-right md:align-top">
                    <Chip square tone={m.chipTone}>{m.chip}</Chip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}

/* 5. How we get you live -------------------------------------------- */
const liveSteps = [
  { title: "We visit.", body: "We spend a morning with your office team to see how you handle fees, exams and attendance today." },
  { title: "We move your data.", body: "Student lists, fee structures, staff records. From Excel or from your registers. Nobody types it twice." },
  { title: "We train your staff.", body: "At your school, in Hindi or English. About two hours for the office, one hour for teachers." },
  { title: "You go live.", body: `Usually within ${site.onboardingWeeks} weeks. Our number stays on your phone after that.` },
];

export function GoLive() {
  return (
    <Section id="go-live" labelledBy="go-live-title" rule>
      <Container>
        <Heading id="go-live-title">How we get you live</Heading>
        <ol className="relative mt-12 grid gap-12 border-l border-ink pl-8 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
          {liveSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1 size-2 bg-ink lg:-top-[37px] lg:left-0"
              />
              <SectionNumber n={i + 1} />
              <h3 className="mt-2 font-head text-24 font-semibold font-stretch-head">{s.title}</h3>
              <p className="mt-2 text-16 text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* 6. Pricing teaser ------------------------------------------------- */
export function PricingTeaser() {
  const pragati = plan("pragati");
  const shuruaat = plan("shuruaat");
  const for900 = quote(pragati, 900);
  return (
    <Section id="pricing-teaser" labelledBy="pricing-teaser-title" tone="paper-2">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 id="pricing-teaser-title" className="font-head font-semibold font-stretch-head lg:col-span-5">
          <span className="block text-60 leading-none md:text-76">{inr(pragati.perChild)}</span>
          <span className="mt-2 block text-32 md:text-44">per child per year. GST included.</span>
        </h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-20">
            For {num(900)} students, that is {inr(for900.yearly)} a year, paid in two instalments.
          </p>
          <p className="mt-3 text-14 text-ink-2">
            Minimum {inr(pragati.minimum)}. Setup {inr(SETUP_FEE)} once. Under 600 students? From {inr(shuruaat.perChild)} per child.
          </p>
          <Link href="/pricing/" className={buttonClass("secondary", "md", "mt-6")}>
            Compare the three plans →
          </Link>
        </div>
      </Container>
    </Section>
  );
}

/* 7. Your data stays yours ------------------------------------------ */
const dataPoints = [
  "Stored in India",
  "Encrypted in transit and in storage",
  "Parent consent built in, as India's data law requires",
  "Export everything to Excel, any time",
  "60-day refund guarantee",
];

export function DataStays() {
  return (
    <Section id="data" labelledBy="data-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading id="data-title">Your data stays yours</Heading>
          <TextLink href="/trust/">How we protect your data →</TextLink>
        </div>
        <ul className="mt-8 grid border-t border-ink md:grid-cols-5">
          {dataPoints.map((d, i) => (
            <li key={d} className="flex gap-4 border-b border-rule py-4 md:flex-col md:gap-2 md:border-b-0 md:border-l md:px-4 md:py-6 md:first:border-l-0 md:first:pl-0">
              <SectionNumber n={i + 1} />
              <span className="text-17 font-medium">{d}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* 8. The people you'll deal with ------------------------------------ */
export function People() {
  return (
    <Section id="people" labelledBy="people-title" tone="paper-2">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading id="people-title">Two brothers. One phone number.</Heading>
          <p className="mt-4 text-17 text-ink-2">
            You won&apos;t be passed between departments. One of us builds the software. The other visits your school. Both of us answer your calls.
          </p>
          <TextLink href="/about/" className="mt-4">
            {b("Why we built {BRAND} →")}
          </TextLink>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
          {site.founders.map((f) => (
            <FounderCard key={f.name} founder={f} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* 9. Reference school (only with permission) ------------------------- */
export function ReferenceSchool() {
  const ref = site.proof.referenceSchools.find((r) => r.permission && r.quote);
  if (!ref) return null;
  return (
    <Section id="reference" labelledBy="reference-title">
      <Container>
        <h2 id="reference-title" className="sr-only">
          A school that uses {site.brand.name}
        </h2>
        <figure className="max-w-4xl">
          <blockquote className="font-head text-32 font-semibold font-stretch-head md:text-44">{ref.quote}</blockquote>
          <figcaption className="mt-6 text-16 text-ink-2">
            {[ref.person, ref.role, ref.name, ref.city].filter(Boolean).join(", ")}
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}

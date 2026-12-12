import Link from "next/link";
import { buttonClass } from "@/components/Button";
import { ComingTag } from "@/components/ComingTag";
import { CalculatorInputs, CalculatorProvider, MinimumNote, PlanFrame, QuoteValue } from "@/components/pricing/Calculator";
import { Tick } from "@/components/mockups/parts";
import { feature, type FeatureId } from "@/content/features";
import { GST_RATE, RECOMMEND_PRAGATI_FROM, calculator, plans, type Highlight, type Plan } from "@/content/plans";
import { inr, num } from "@/lib/format";
import { quote } from "@/lib/pricing";

function highlightLine(h: Highlight) {
  if (typeof h === "string") {
    const f = feature(h);
    return { label: f.short ?? f.label, coming: f.status === "coming" };
  }
  return { label: h.label, coming: h.ids.length > 0 && h.ids.every((id: FeatureId) => feature(id).status === "coming") };
}

function Card({ p }: { p: Plan }) {
  const fig = "font-num tabular text-14 text-ink";
  return (
    <PlanFrame plan={p.id} label="Our pick for your school">
      <div className="flex flex-1 flex-col px-6 pb-6">
        <h2 className="mt-1 flex items-baseline gap-2 font-head text-32 font-semibold font-stretch-head">
          {p.name}
          <span lang="hi" className="font-deva text-20 font-normal text-ink-2">
            {p.hindi}
          </span>
        </h2>
        {/* Two lines reserved from 1024 to 1279px, where one description wraps, so the figures line up across cards. */}
        <p className="mt-1 text-16 text-ink-2 lg:min-h-[3.2em] xl:min-h-0">{p.line}</p>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="font-head text-60 font-semibold leading-none font-stretch-head">{inr(p.perChild)}</span>
          <span className="text-16 text-ink-2">per child per year</span>
        </p>
        <p className="mt-2 text-14 text-ink-2">
          Minimum {inr(p.minimum)} a year · {p.bestFor}
        </p>

        <dl className="mt-6 border-t border-ink text-16">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule py-2">
            <dt className="text-ink-2">Your year</dt>
            <dd className="font-head text-24 font-semibold font-stretch-head">
              <QuoteValue perChild={p.perChild} minimum={p.minimum} field="yearly" />
            </dd>
          </div>
          {/* Always two lines, so the card keeps its height at any student count. */}
          <div className="grid gap-1 border-b border-rule py-2">
            <dt className="text-ink-2">Two instalments</dt>
            <dd className={`${fig} text-right whitespace-nowrap`}>
              <QuoteValue perChild={p.perChild} minimum={p.minimum} field="instalments" />
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-rule py-2">
            <dt className="text-ink-2">Per child a month</dt>
            <dd className={fig}>
              <QuoteValue perChild={p.perChild} minimum={p.minimum} field="perChildPerMonth" />
            </dd>
          </div>
        </dl>
        <p className="py-2 text-14 text-ink-2 lg:min-h-[calc(3em+16px)] xl:min-h-0">
          includes <QuoteValue perChild={p.perChild} minimum={p.minimum} field="gstPart" /> GST
          <MinimumNote perChild={p.perChild} minimum={p.minimum}>
            {" "}· the minimum applies
          </MinimumNote>
        </p>

        <dl className="mt-4 grid gap-2 text-14">
          <div>
            <dt className="text-ink-2">WhatsApp alerts</dt>
            <dd>{p.whatsappPerChildMonth} per child a month</dd>
          </div>
          <div>
            <dt className="text-ink-2">Setup</dt>
            <dd>{p.setup}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-rule pt-4">
          {p.builds && <p className="text-14 font-medium">{p.builds}</p>}
          <ul className="mt-2 grid gap-2 text-16">
            {p.highlights.map((h) => {
              const l = highlightLine(h);
              return (
                <li key={l.label} className="flex items-start gap-2">
                  <Tick className="mt-1 size-4 shrink-0" />
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {l.label}
                    {l.coming && <ComingTag />}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {p.id === "pragati" && (
          <p className="mt-6 border-t border-rule pt-4 text-14 text-ink-2">
            For a 900-student school charging ₹2,000 a month, Pragati costs about what four students pay in a year.
          </p>
        )}

        <div className="mt-auto pt-6">
          <Link href={p.cta.href} className={buttonClass(p.id === "shikhar" ? "secondary" : "primary", "md", "w-full")}>
            {p.cta.label}
            <span className="sr-only"> about {p.name}</span>
          </Link>
        </div>
      </div>
    </PlanFrame>
  );
}

/** Calculator, then the three plan cards that it fills in. */
export function PricingCalculatorAndPlans() {
  const for1000 = plans.map((p) => inr(quote(p, 1000).yearly)).join(" · ");
  return (
    <CalculatorProvider config={{ ...calculator, pragatiFrom: RECOMMEND_PRAGATI_FROM, gstRate: GST_RATE }}>
      <div className="rounded-sm border border-rule bg-card p-6 md:p-8">
        <CalculatorInputs />
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
      <div className="mt-8 grid gap-2 text-16">
        <p>For {num(1000)} students: {for1000} a year, GST included.</p>
        <p className="text-ink-2">Features marked Coming in 2027 join your plan at no extra cost.</p>
      </div>
    </CalculatorProvider>
  );
}

"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { track } from "@/lib/analytics";
import { clamp, quoteNumbers, recommendPlan, type PlanKey, type QuoteNumbers } from "@/lib/pricing-core";

type Config = {
  defaultStudents: number;
  sliderMin: number;
  sliderMax: number;
  step: number;
  typedMin: number;
  typedMax: number;
  pragatiFrom: number;
  gstRate: number;
};

type State = { students: number; branches: boolean; recommended: PlanKey; config: Config };

const Ctx = createContext<(State & { setStudents: (n: number) => void; setBranches: (b: boolean) => void }) | null>(null);

function useCalc() {
  const c = useContext(Ctx);
  if (!c) throw new Error("Calculator context missing");
  return c;
}

const inrFmt = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const inr = (n: number) => `₹${inrFmt.format(Math.round(n))}`;
const inr2 = (n: number) => `₹${n.toFixed(2)}`;

/** Holds the student count and branch box; everything on the page reads from it. */
export function CalculatorProvider({ config, children }: { config: Config; children: ReactNode }) {
  const [students, setStudents] = useState(config.defaultStudents);
  const [branches, setBranches] = useState(false);
  const recommended = recommendPlan(students, branches, config.pragatiFrom);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => track("pricing_calc_change", { students, branches, recommended }), 800);
    return () => window.clearTimeout(t);
  }, [students, branches, recommended]);

  return <Ctx.Provider value={{ students, branches, recommended, config, setStudents, setBranches }}>{children}</Ctx.Provider>;
}

/** Number input with − / +, a slider and the branch checkbox. */
export function CalculatorInputs() {
  const { students, branches, setStudents, setBranches, config, recommended } = useCalc();
  const [draft, setDraft] = useState(String(config.defaultStudents));
  const id = useId();

  // Typed values clamp to 50–5,000; an empty or non-numeric field goes back to the current number.
  const commit = (value: number) => {
    const n = clamp(value, config.typedMin, config.typedMax, students);
    setStudents(n);
    setDraft(String(n));
  };

  const stepBtn = "flex size-12 shrink-0 items-center justify-center rounded-sm border border-rule-strong bg-card text-ink transition-colors hover:bg-paper-2";
  const names: Record<PlanKey, string> = { shuruaat: "Shuruaat", pragati: "Pragati", shikhar: "Shikhar" };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div className="min-w-0 lg:col-span-5">
        <label htmlFor={`${id}-n`} className="block font-head text-24 font-semibold font-stretch-head md:text-32">
          How many students are on your roll?
        </label>
        <div className="mt-4 flex items-center gap-2">
          <button type="button" className={stepBtn} aria-label="10 fewer students" onClick={() => commit(students - config.step)}>
            <Minus aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <input
            id={`${id}-n`}
            type="number"
            inputMode="numeric"
            min={config.typedMin}
            max={config.typedMax}
            step={1}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const n = Number(e.target.value);
              if (e.target.value !== "" && Number.isFinite(n) && n >= config.typedMin && n <= config.typedMax) setStudents(Math.round(n));
            }}
            onBlur={() => commit(draft.trim() === "" ? NaN : Number(draft))}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit(draft.trim() === "" ? NaN : Number(draft));
            }}
            className="h-12 w-24 min-w-0 rounded-sm border border-rule-strong bg-card px-2 text-center font-num text-20 tabular text-ink xs:w-32"
          />
          <button type="button" className={stepBtn} aria-label="10 more students" onClick={() => commit(students + config.step)}>
            <Plus aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </button>
          <span aria-hidden="true" className="ml-2 hidden text-16 text-ink-2 sm:inline">students</span>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-4">
        <label htmlFor={`${id}-r`} className="sr-only">
          Students, on a slider from {config.sliderMin} to {inrFmt.format(config.sliderMax)}
        </label>
        <input
          id={`${id}-r`}
          type="range"
          min={config.sliderMin}
          max={config.sliderMax}
          step={config.step}
          value={Math.min(config.sliderMax, Math.max(config.sliderMin, students))}
          onChange={(e) => commit(Number(e.target.value))}
          className="range w-full"
        />
        <div aria-hidden="true" className="mt-1 flex justify-between font-num text-13 text-ink-2">
          <span>{config.sliderMin}</span>
          <span>{inrFmt.format(config.sliderMax)}</span>
        </div>
      </div>
      <label className="flex min-h-12 cursor-pointer items-center gap-3 text-17 lg:col-span-3 lg:mb-6">
        <input type="checkbox" checked={branches} onChange={(e) => setBranches(e.target.checked)} className="check" />
        We have more than one branch
      </label>
      <p className="sr-only" aria-live="polite">
        {names[recommended]} is our pick for {inrFmt.format(students)} students.
      </p>
    </div>
  );
}

export type QuoteField = keyof Omit<QuoteNumbers, "atMinimum"> | "instalments";

/** One live figure from the quote for a plan. */
export function QuoteValue({ perChild, minimum, field }: { perChild: number; minimum: number; field: QuoteField }) {
  const { students, config } = useCalc();
  const q = quoteNumbers(perChild, minimum, students, config.gstRate);
  switch (field) {
    case "instalments":
      return <>{`${inr(q.instalment1)} + ${inr(q.instalment2)}`}</>;
    case "perChildPerMonth":
      return <>{inr2(q.perChildPerMonth)}</>;
    default:
      return <>{inr(q[field])}</>;
  }
}

/** "Minimum applies" note, shown only when the plan's minimum sets the price. */
export function MinimumNote({ perChild, minimum, children }: { perChild: number; minimum: number; children: ReactNode }) {
  const { students } = useCalc();
  if (perChild * students >= minimum) return null;
  return <>{children}</>;
}

export function StudentCount() {
  const { students } = useCalc();
  return <>{inrFmt.format(students)}</>;
}

/** Wraps a plan card: the recommended one gets a marigold top rule and a label. */
export function PlanFrame({ plan, children, label }: { plan: PlanKey; children: ReactNode; label: string }) {
  const { recommended } = useCalc();
  const on = recommended === plan;
  return (
    <article
      data-plan={plan}
      data-recommended={on || undefined}
      className={`relative flex flex-col rounded-sm border bg-card transition-colors ${on ? "border-ink" : "border-rule"}`}
    >
      <div aria-hidden="true" className={`h-1 rounded-t-sm ${on ? "bg-marigold" : "bg-transparent"}`} />
      <p className={`px-6 pt-4 text-14 font-medium ${on ? "text-ink" : "invisible"}`} aria-hidden={!on}>
        {label}
      </p>
      {children}
    </article>
  );
}

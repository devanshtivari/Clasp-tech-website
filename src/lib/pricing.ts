import type { PlanId } from "@/content/features";
import { GST_RATE, RECOMMEND_PRAGATI_FROM, calculator, plans, type Plan } from "@/content/plans";
import { clamp, quoteNumbers, recommendPlan, type QuoteNumbers } from "@/lib/pricing-core";

export type Quote = QuoteNumbers & { plan: Plan; students: number };

/** The pricing formula from the brief (section 5.4). */
export function quote(plan: Plan, students: number): Quote {
  return { plan, students, ...quoteNumbers(plan.perChild, plan.minimum, students, GST_RATE) };
}

export function recommend(students: number, branches: boolean): PlanId {
  return recommendPlan(students, branches, RECOMMEND_PRAGATI_FROM);
}

export function quotes(students: number): Quote[] {
  return plans.map((p) => quote(p, students));
}

/** Typed values clamp to 50–5,000. */
export function clampStudents(value: number): number {
  return clamp(value, calculator.typedMin, calculator.typedMax, calculator.defaultStudents);
}

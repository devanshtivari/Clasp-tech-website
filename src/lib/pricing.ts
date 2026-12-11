import type { PlanId } from "@/content/features";
import { GST_RATE, RECOMMEND_PRAGATI_FROM, calculator, plans, type Plan } from "@/content/plans";

export type Quote = {
  plan: Plan;
  students: number;
  yearly: number;
  instalment1: number;
  instalment2: number;
  /** Rounded to 2 decimals. */
  perChildPerMonth: number;
  gstPart: number;
  atMinimum: boolean;
};

/** The pricing formula from the brief (section 5.4). */
export function quote(plan: Plan, students: number): Quote {
  const yearly = Math.max(plan.perChild * students, plan.minimum);
  const instalment1 = Math.ceil(yearly / 2);
  const instalment2 = yearly - instalment1;
  const perChildPerMonth = Math.round((yearly / students / 12) * 100) / 100;
  const gstPart = Math.round(yearly - yearly / (1 + GST_RATE));
  return { plan, students, yearly, instalment1, instalment2, perChildPerMonth, gstPart, atMinimum: yearly === plan.minimum && plan.perChild * students < plan.minimum };
}

export function recommend(students: number, branches: boolean): PlanId {
  if (branches) return "shikhar";
  return students < RECOMMEND_PRAGATI_FROM ? "shuruaat" : "pragati";
}

export function quotes(students: number): Quote[] {
  return plans.map((p) => quote(p, students));
}

/** Typed values clamp to 50–5,000. */
export function clampStudents(value: number): number {
  if (!Number.isFinite(value)) return calculator.defaultStudents;
  return Math.min(calculator.typedMax, Math.max(calculator.typedMin, Math.round(value)));
}

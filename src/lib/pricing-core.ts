/**
 * Pure pricing maths with no content imports, so client components stay small.
 * The numbers themselves live in src/content/plans.ts.
 */
export type PlanKey = "shuruaat" | "pragati" | "shikhar";

export type QuoteNumbers = {
  yearly: number;
  instalment1: number;
  instalment2: number;
  perChildPerMonth: number;
  gstPart: number;
  atMinimum: boolean;
};

export function quoteNumbers(perChild: number, minimum: number, students: number, gstRate = 0.18): QuoteNumbers {
  const raw = perChild * students;
  const yearly = Math.max(raw, minimum);
  const instalment1 = Math.ceil(yearly / 2);
  const instalment2 = yearly - instalment1;
  const perChildPerMonth = Math.round((yearly / students / 12) * 100) / 100;
  const gstPart = Math.round(yearly - yearly / (1 + gstRate));
  return { yearly, instalment1, instalment2, perChildPerMonth, gstPart, atMinimum: raw < minimum };
}

export function recommendPlan(students: number, branches: boolean, pragatiFrom: number): PlanKey {
  if (branches) return "shikhar";
  return students < pragatiFrom ? "shuruaat" : "pragati";
}

export function clamp(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

"use client";

import { useState, type ReactNode } from "react";
import { dayFilters, schoolDay, type DayRole } from "@/content/school-day";

/**
 * Filter chips that dim the entries of other roles (no entries are removed,
 * so nothing shifts). Without JavaScript the chips are hidden and every entry
 * shows at full strength.
 */
export function DayFilter({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<DayRole | "all">("all");
  const count = active === "all" ? schoolDay.length : schoolDay.filter((m) => m.filter === active).length;
  const label = dayFilters.find((f) => f.id === active)?.label ?? "All";
  return (
    <div className="day-timeline" data-filter={active}>
      <div role="group" aria-label="Show the day for" className="needs-js mb-12 flex flex-wrap gap-2">
        {dayFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className="inline-flex min-h-11 items-center rounded-sm border border-rule-strong bg-card px-4 text-16 text-ink transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {f.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {active === "all" ? "Showing every moment of the day." : `Highlighting ${count} of ${schoolDay.length} moments for ${label}.`}
      </p>
      {children}
    </div>
  );
}

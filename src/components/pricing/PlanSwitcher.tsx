"use client";

import { useState } from "react";

/** Below 768px, shows one plan column of the comparison table at a time. */
export function PlanSwitcher({ targetId, plans, initial }: { targetId: string; plans: { id: string; name: string }[]; initial: string }) {
  const [current, setCurrent] = useState(initial);
  return (
    <div role="group" aria-label="Show plan" className="needs-js flex gap-1 rounded-sm border border-rule-strong bg-card p-1 md:hidden">
      {plans.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={current === p.id}
          aria-controls={targetId}
          onClick={() => {
            setCurrent(p.id);
            document.getElementById(targetId)?.setAttribute("data-show", p.id);
          }}
          className={`min-h-11 flex-1 rounded-sm px-2 text-16 font-medium transition-colors ${current === p.id ? "bg-ink text-paper" : "text-ink hover:bg-paper-2"}`}
        >
          {p.name}
        </button>
      ))}
    </div>
  );
}

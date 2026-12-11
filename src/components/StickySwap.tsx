import type { ReactNode } from "react";

export type SwapStep = { key: string; content: ReactNode; mockup: ReactNode; /** Anchor id for in-page links. */ id?: string };

/**
 * Sticky mockup (5 columns) beside scrolling text (7 columns).
 * Static HTML and screens under 1024px: every text block shows its own mockup
 * below it. With JS at 1024px and up, the enhancer shows one sticky stage and
 * swaps its panel as each text block reaches the middle of the screen.
 */
export function StickySwap({ steps, className = "" }: { steps: SwapStep[]; className?: string }) {
  return (
    <div data-swap className={`grid gap-y-16 lg:grid-cols-12 lg:gap-x-8 ${className}`}>
      <div className="swap-stage lg:col-span-5">
        <div className="swap-sticky grid">
          {steps.map((s, i) => (
            <div key={s.key} data-swap-panel data-current={i === 0 ? "" : undefined} className="swap-panel col-start-1 row-start-1 self-center">
              {s.mockup}
            </div>
          ))}
        </div>
      </div>
      <ol className="swap-steps grid gap-16 lg:gap-0">
        {steps.map((s) => (
          <li key={s.key} id={s.id} data-swap-step className={`swap-step ${s.id ? "scroll-mt-32" : ""}`}>
            {s.content}
            <div className="swap-inline mt-8">{s.mockup}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

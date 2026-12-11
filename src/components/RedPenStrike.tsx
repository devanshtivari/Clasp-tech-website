import type { ReactNode } from "react";

/**
 * A slightly uneven hand-drawn red-pen strike-through. The SVG stroke is a
 * background on an inline box with box-decoration-break: clone, so every
 * wrapped line gets its own strike. Draws once (left to right) when in view.
 */
export function RedPenStrike({ children, variant = 1, delay = 0 }: { children: ReactNode; variant?: 1 | 2 | 3 | 4; delay?: number }) {
  return (
    <span
      className={`red-strike red-strike-${variant}`}
      style={{ ["--delay" as string]: `${delay}ms` }}
    >
      {children}
    </span>
  );
}

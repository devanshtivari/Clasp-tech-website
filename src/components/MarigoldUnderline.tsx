import type { ReactNode } from "react";

/** One hand-drawn marigold underline under one key word per page, maximum. Draws once. */
export function MarigoldUnderline({ children }: { children: ReactNode }) {
  return (
    <span data-animate className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.26em] w-full overflow-visible"
      >
        <path
          className="draw-path"
          pathLength={1}
          d="M3 9.5C38 6.2 74 5.4 112 6.3c29 .7 56 2 85 3.6"
          fill="none"
          stroke="var(--marigold)"
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ ["--delay" as string]: "350ms" }}
        />
      </svg>
    </span>
  );
}

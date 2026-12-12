import type { ReactNode } from "react";

/** The one red-pen circle on the site (around "GST included" on /pricing). Draws once. */
export function RedPenCircle({ children }: { children: ReactNode }) {
  return (
    <span data-animate className="relative ml-[0.15em] inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[0.28em] -inset-y-[0.22em] h-[calc(100%+0.44em)] w-[calc(100%+0.56em)] overflow-visible"
      >
        <path
          className="draw-path"
          pathLength={1}
          d="M168 6C96 2 18 12 9 46c-8 31 52 48 141 48 86 0 146-14 143-46C290 18 224 5 138 8 92 10 52 19 44 27"
          fill="none"
          stroke="var(--red-pen)"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ ["--delay" as string]: "400ms" }}
        />
      </svg>
    </span>
  );
}

import type { ReactNode } from "react";
import { SampleLabel } from "@/components/SampleLabel";

/** A register-style tick mark. */
export function Tick({ className = "size-4", tone = "ok", style }: { className?: string; tone?: "ok" | "ink"; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={className} style={style}>
      <path d="M2.5 8.6 6.2 12.2 13.6 3.6" fill="none" stroke={tone === "ok" ? "var(--ok)" : "var(--ink)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A status chip. Pill-shaped inside mockups only; `square` for chips on the page itself. */
export function Chip({ children, tone = "ink", square = false, className = "" }: { children: ReactNode; tone?: "ok" | "warn" | "ink"; square?: boolean; className?: string }) {
  const toneCls = tone === "ok" ? "border-ok text-ok" : tone === "warn" ? "border-warn text-warn" : "border-rule-strong text-ink-2";
  return (
    <span className={`inline-flex items-center whitespace-nowrap border bg-card px-2 py-1 text-13 leading-none ${square ? "rounded-sm" : "rounded-chip"} ${toneCls} ${className}`}>
      {children}
    </span>
  );
}

/** A thin progress bar. */
export function Bar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`block h-1 w-full overflow-hidden rounded-chip bg-paper-2 ${className}`}>
      <span className="block h-full rounded-chip bg-green" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </span>
  );
}

/**
 * A mockup surface (a screen from the web dashboard). `summary` is the one line
 * a screen reader hears instead of every number.
 */
export function MockSurface({
  summary,
  title,
  meta,
  children,
  className = "",
}: {
  summary: string;
  title?: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure role="img" aria-label={`Sample screen: ${summary}`} className={`m-0 overflow-hidden rounded-frame border border-rule bg-card shadow-device ${className}`}>
      {(title || meta) && (
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3">
          <span className="font-text text-14 font-semibold text-ink">{title}</span>
          <span className="text-13 text-ink-2">{meta}</span>
        </div>
      )}
      <div className="p-4">{children}</div>
      <div className="flex justify-end border-t border-rule px-4 py-2">
        <SampleLabel />
      </div>
    </figure>
  );
}

/** A phone frame: one 14px-radius frame, ink bezel, white screen. */
export function MockPhone({
  summary,
  children,
  className = "",
  time = "9:41",
  label = true,
  interactive = false,
}: {
  summary: string;
  children: ReactNode;
  className?: string;
  time?: string;
  label?: boolean;
  /** Interactive phones hold controls, so they cannot be role="img". */
  interactive?: boolean;
}) {
  const a11y = interactive ? { role: "group", "aria-label": `Sample phone screen: ${summary}` } : { role: "img", "aria-label": `Sample phone screen: ${summary}` };
  return (
    <div {...a11y} className={`m-0 w-full ${className}`}>
      <div className="overflow-hidden rounded-frame border-[6px] border-ink bg-card shadow-device">
        <div aria-hidden="true" className="flex h-6 items-center justify-between bg-card px-4 font-num text-13 leading-none text-ink">
          <span>{time}</span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-sm bg-ink" />
          </span>
        </div>
        {children}
      </div>
      {label && (
        <div aria-hidden="true" className="mt-2 text-right">
          <SampleLabel />
        </div>
      )}
    </div>
  );
}

/** The app bar at the top of a phone screen. */
export function PhoneBar({ title, sub, right }: { title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-rule px-4 py-2">
      <div className="min-w-0">
        <div className="truncate font-text text-14 font-semibold text-ink">{title}</div>
        {sub && <div className="truncate text-13 text-ink-2">{sub}</div>}
      </div>
      {right}
    </div>
  );
}

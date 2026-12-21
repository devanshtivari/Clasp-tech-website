import { BRAND, showMark } from "@/lib/brand";

/** The takhti mark (drawn only when the brand is "Takhti"): a writing slate with a handle notch, crossed by one marigold rule. */
export function LogoMark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" focusable="false" className={className}>
      <path
        fill={onDark ? "var(--paper)" : "var(--green)"}
        fillRule="evenodd"
        d="M9.2 1.2h5.6c.9 0 1.6.6 1.8 1.5l1.1 5.5H21a3 3 0 0 1 3 3V29a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V11.2a3 3 0 0 1 3-3h3.3l1.1-5.5c.2-.9.9-1.5 1.8-1.5ZM12 3.4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z"
      />
      <rect x="0" y="18.6" width="24" height="2.6" fill="var(--marigold)" />
    </svg>
  );
}

export function Logo({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {showMark && <LogoMark onDark={onDark} className="h-7 w-auto" />}
      <span className={`font-head text-24 font-semibold leading-none font-stretch-head ${onDark ? "text-paper" : "text-ink"}`}>{BRAND}</span>
    </span>
  );
}

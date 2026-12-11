/** "01 / Fees" in Martian Mono. */
export function SectionNumber({ n, label, className = "" }: { n: number | string; label?: string; className?: string }) {
  const nn = typeof n === "number" ? String(n).padStart(2, "0") : n;
  return (
    <span className={`font-num tabular text-13 text-ink-2 ${className}`}>
      {nn}
      {label ? ` / ${label}` : ""}
    </span>
  );
}

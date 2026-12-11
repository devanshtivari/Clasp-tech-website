/** Small "Sample data" label on every product mockup. */
export function SampleLabel({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span aria-hidden="true" className={`text-13 leading-none ${onDark ? "text-paper-muted" : "text-ink-2"} ${className}`}>
      Sample data
    </span>
  );
}

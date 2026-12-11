/**
 * Register ruling drawn with an inline SVG <pattern> (never CSS background images).
 * Hairlines every 32px; optional vertical margin rule.
 */
export function RuledBackground({
  id,
  margin = false,
  marginLg,
  offsetY = 0,
}: {
  id: string;
  margin?: boolean | number;
  /** A different margin position from 1024px up. */
  marginLg?: number;
  offsetY?: number;
}) {
  const marginX = typeof margin === "number" ? margin : 56;
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse" y={offsetY}>
          <line x1="0" y1="31.5" x2="32" y2="31.5" stroke="var(--rule)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      {margin !== false && (
        <line className={marginLg ? "lg:hidden" : undefined} x1={marginX} y1="0" x2={marginX} y2="100%" stroke="var(--rule)" strokeWidth="1" />
      )}
      {margin !== false && marginLg && (
        <line className="hidden lg:block" x1={marginLg} y1="0" x2={marginLg} y2="100%" stroke="var(--rule)" strokeWidth="1" />
      )}
    </svg>
  );
}

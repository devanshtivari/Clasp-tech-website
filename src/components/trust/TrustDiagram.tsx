/**
 * School devices → encrypted connection → servers in Mumbai (AWS) → daily
 * backup in a second location in India. Code-built SVG: horizontal from
 * 1024px, vertical below. Colours come from CSS variables.
 */
const summary =
  "Diagram: school devices connect over an encrypted connection to servers in Mumbai on Amazon Web Services. A backup is taken every day to a second location in India.";

const box = { fill: "var(--card)", stroke: "var(--rule-strong)", strokeWidth: 1 } as const;
const title = "font-head text-17 font-semibold font-stretch-head";
const sub = "font-text text-14";

type Node = { t: string; s: string[] };
const nodes: Node[] = [
  { t: "School devices", s: ["Office computers and", "phones of staff", "and parents"] },
  { t: "Servers in Mumbai", s: ["Amazon Web Services,", "encrypted storage"] },
  { t: "Daily backup", s: ["A second location", "in India"] },
];
const links = [["Encrypted", "connection"], ["Every", "day"]];

function Arrow({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M0 0 10 5 0 10z" fill="var(--ink)" />
    </marker>
  );
}

function NodeText({ n, x, y }: { n: Node; x: number; y: number }) {
  return (
    <>
      <text x={x} y={y} className={title} fill="var(--ink)">
        {n.t}
      </text>
      {n.s.map((line, i) => (
        <text key={line} x={x} y={y + 25 + i * 19} className={sub} fill="var(--ink-2)">
          {line}
        </text>
      ))}
    </>
  );
}

export function TrustDiagram({ className = "" }: { className?: string }) {
  // 3 boxes of 168 + 2 gaps of 88 = 680, so 14px labels stay 13px or more
  // at the narrowest column the diagram gets (7 of 12 at 1280px).
  const W = 168;
  const H = 128;
  const xs = [0, 256, 512];
  return (
    <div className={className}>
      {/* Horizontal, 1024px and up */}
      <svg viewBox="0 0 681 232" role="img" aria-label={summary} className="hidden h-auto w-full lg:block">
        <defs>
          <Arrow id="trust-arrow-h" />
        </defs>
        {nodes.map((n, i) => (
          <g key={n.t}>
            <rect x={xs[i] + 0.5} y={0.5} width={W} height={H} rx={4} {...box} />
            <NodeText n={n} x={xs[i] + 14} y={32} />
          </g>
        ))}
        {links.map((l, i) => {
          const x1 = xs[i] + W + 6;
          const x2 = xs[i + 1] - 6;
          const cx = (x1 + x2) / 2;
          return (
            <g key={l.join(" ")}>
              <text x={cx} y={52} textAnchor="middle" className={sub} fill="var(--ink)">
                {l[0]}
              </text>
              <line x1={x1} y1={62} x2={x2} y2={62} stroke="var(--ink)" strokeWidth={1.5} markerEnd="url(#trust-arrow-h)" />
              <text x={cx} y={82} textAnchor="middle" className={sub} fill="var(--ink)">
                {l[1]}
              </text>
            </g>
          );
        })}
        <path d={`M${xs[1] + 0.5} 154 v12 H${xs[2] + W + 0.5} v-12`} fill="none" stroke="var(--ink)" strokeWidth={1} />
        <text x={(xs[1] + xs[2] + W) / 2} y={200} textAnchor="middle" className={title} fill="var(--ink)">
          Stored in India
        </text>
      </svg>

      {/* Vertical, below 1024px */}
      <svg viewBox="0 0 340 518" role="img" aria-label={summary} className="h-auto w-full max-w-md lg:hidden">
        <defs>
          <Arrow id="trust-arrow-v" />
        </defs>
        {nodes.map((n, i) => (
          <g key={n.t}>
            <rect x={0.5} y={i * 204 + 0.5} width={339} height={112} rx={4} {...box} />
            <NodeText n={n} x={16} y={i * 204 + 32} />
          </g>
        ))}
        {links.map((l, i) => {
          const y1 = i * 204 + 120;
          const y2 = (i + 1) * 204 - 8;
          return (
            <g key={l.join(" ")}>
              <line x1={40} y1={y1} x2={40} y2={y2} stroke="var(--ink)" strokeWidth={1.5} markerEnd="url(#trust-arrow-v)" />
              <text x={60} y={(y1 + y2) / 2 + 5} className={sub} fill="var(--ink)">
                {l.join(" ")}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

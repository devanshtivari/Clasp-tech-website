/** A rubber-stamp label inside mockups only ("PAID", "PRESENT"). */
export function Stamp({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      className={`inline-block -rotate-6 rounded-sm border-2 border-ok px-2 py-1 font-head text-14 font-semibold uppercase leading-none tracking-[0.08em] text-ok font-stretch-head ${className}`}
    >
      {children}
    </span>
  );
}

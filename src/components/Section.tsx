import type { ReactNode } from "react";
import { RuledBackground } from "@/components/RuledBackground";

type Tone = "paper" | "paper-2" | "card" | "green-deep";

const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  "paper-2": "bg-paper-2 text-ink",
  card: "bg-card text-ink",
  "green-deep": "bg-green-deep text-paper on-green",
};

/** 96px vertical padding on desktop, 64px on mobile. */
export function Section({
  id,
  labelledBy,
  label,
  tone = "paper",
  ruled = false,
  rule = false,
  className = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  /** aria-label, when the section has no visible heading of its own. */
  label?: string;
  tone?: Tone;
  ruled?: boolean;
  /** Hairline at the top, for two neighbouring sections on the same background. */
  rule?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={`relative py-16 lg:py-24 ${toneClass[tone]} ${rule ? "border-t border-rule" : ""} ${className}`}
    >
      {ruled && <RuledBackground id={`ruled-${id ?? "section"}`} />}
      <div className="relative">{children}</div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

/** Underlined text link. Arrows are part of the copy ("See pricing →"). */
export function TextLink({ href, children, className = "", onDark = false }: { href: string; children: ReactNode; className?: string; onDark?: boolean }) {
  const cls = `inline-flex min-h-11 items-center font-medium underline decoration-1 underline-offset-4 transition-colors hover:decoration-2 ${onDark ? "text-paper decoration-paper-muted" : "text-ink decoration-rule-strong hover:decoration-ink"} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls} prefetch={false}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

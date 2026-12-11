import type { ReactNode } from "react";
import { Container } from "@/components/Container";

/** Page H1 and sub, left-aligned. */
export function PageHeader({ title, sub, label, children }: { title: ReactNode; sub?: ReactNode; label?: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="pt-12 pb-12 lg:pt-16 lg:pb-16">
      <Container>
        <div className="max-w-4xl">
          <h1 id="page-title" className="font-head text-44 font-semibold font-stretch-head md:text-60">
            {title}
          </h1>
          {label && <p className="mt-3 text-14 text-ink-2">{label}</p>}
          {sub && <p className="measure mt-6 text-17 text-ink-2 md:text-20">{sub}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}

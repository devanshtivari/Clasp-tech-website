import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { TextLink } from "@/components/TextLink";
import { site } from "@/config/site";

export type LegalSection = { id: string; title: string; body: ReactNode[] };

/** Plain-English legal page: H1, last-updated line, numbered sections, next step. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <article aria-labelledby="page-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <h1 id="page-title" className="font-head text-44 font-semibold font-stretch-head md:text-60">
            {title}
          </h1>
          <p className="mt-4 font-num tabular text-13 text-ink-2">Last updated: {site.legal.lastUpdated}</p>
        </header>
        <div className="lg:col-span-8">
          <p className="measure text-17 md:text-20">{intro}</p>
          <ol className="mt-12 border-t border-ink">
            {sections.map((s, i) => (
              <li key={s.id} id={s.id} className="grid gap-3 border-b border-rule py-8 md:grid-cols-[3rem_1fr] md:gap-x-4">
                <span className="font-num tabular text-13 text-ink-2 md:pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div className="measure">
                  <h2 className="font-head text-24 font-semibold font-stretch-head">{s.title}</h2>
                  <div className="mt-3 grid gap-3 text-16 md:text-17">{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-17">
            Questions about this page? We are happy to explain it in person.{" "}
            <TextLink href="/book-a-visit/">Book a visit →</TextLink>
          </p>
        </div>
      </Container>
    </article>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-6 marker:text-ink-2">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

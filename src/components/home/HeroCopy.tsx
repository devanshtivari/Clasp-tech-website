import Link from "next/link";
import { buttonClass } from "@/components/Button";
import { MarigoldUnderline } from "@/components/MarigoldUnderline";
import { TextLink } from "@/components/TextLink";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site } from "@/config/site";
import { b } from "@/lib/brand";
import { BOOK_HREF, whatsappHref, whatsappSet } from "@/lib/contact";

/** Proof line under the hero buttons: real proof only when configured. */
export function proofLine(): string {
  const n = site.proof.liveSchools;
  if (n) {
    const ref = site.proof.referenceSchools.find((s) => s.permission);
    return `Running in ${n} schools.${ref ? ` Including ${ref.name}, ${ref.city}.` : ""}`;
  }
  return "Data stored in India · Hindi and English · 60-day refund guarantee";
}

export function HeroCopy() {
  return (
    <div>
      <h1 id="hero-title" className="font-head text-hero font-semibold font-stretch-head">
        Fees <MarigoldUnderline>on time.</MarigoldUnderline> Fewer calls from parents.
      </h1>
      <p className="measure mt-6 text-17 text-ink-2 md:text-20">
        {b("{BRAND} puts attendance, marks, fees and notices in one app for parents and one dashboard for you. We set it up at your school, move your data and train your staff. Built for Kanpur and Lucknow schools.")}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={BOOK_HREF} className={buttonClass("primary", "lg")}>
          Book a 20-minute visit
        </Link>
        <TextLink href="/pricing/">See pricing →</TextLink>
      </div>
      {whatsappSet && (
        <a href={whatsappHref()} className="mt-3 inline-flex min-h-11 items-center gap-2 text-16 text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
          <WhatsAppIcon className="size-5" />
          Or message us on WhatsApp
        </a>
      )}
      <p className="mt-6 border-t border-rule pt-4 text-14 text-ink-2">{proofLine()}</p>
    </div>
  );
}

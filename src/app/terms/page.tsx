// DRAFT: have a lawyer review before launch.
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/config/site";
import { FREE_SETUP_MIN_STUDENTS, SETUP_FEE } from "@/content/plans";
import { b } from "@/lib/brand";
import { inr, num } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms of service",
  description: "The terms for schools using {BRAND}, in plain words: prices with GST included, two instalments, student count, price lock, renewal and your data.",
  path: "/terms/",
});

const sections: LegalSection[] = [
  {
    id: "parties",
    title: "Who these terms are between",
    body: [<p key="1">{site.legal.companyName} (&ldquo;we&rdquo;) and the school that signs up (&ldquo;you&rdquo;).</p>],
  },
  {
    id: "service",
    title: "What you get",
    body: [
      <p key="1">{b("Use of {BRAND} for your school, as set out in your plan. The app for parents and students is free for them.")}</p>,
      <p key="2">
        Setup and data migration cost {inr(SETUP_FEE)} once. They are free with a two-year term for schools of {num(FREE_SETUP_MIN_STUDENTS)}+ students, and for schools referred by another school.
      </p>,
    ],
  },
  {
    id: "prices",
    title: "Prices and GST",
    body: [
      <p key="1">Prices are per child per year, with GST included. Each plan has a yearly minimum. Your invoice shows the GST part separately.</p>,
    ],
  },
  {
    id: "paying",
    title: "Paying",
    body: [
      <p key="1">Two instalments, April and October. No extra charge for paying in parts.</p>,
      <p key="2">If you start mid-session, your first instalment is billed from the month you go live.</p>,
    ],
  },
  {
    id: "students",
    title: "Counting students",
    body: [<p key="1">We count students on your roll on 31 July. If numbers grow by more than 5%, we adjust once a year. We never change your bill mid-year.</p>],
  },
  {
    id: "price-lock",
    title: "Price lock",
    body: [<p key="1">Your price is locked for two years. After that, any increase is capped at 5% a year.</p>],
  },
  {
    id: "renewal",
    title: "Contract length and renewal",
    body: [<p key="1">Contracts run for one or two years. We remind you 60 days before renewal, and nothing renews without your go-ahead.</p>],
  },
  {
    id: "refunds",
    title: "Refunds",
    body: [<p key="1">
        You have a 60-day refund guarantee. The{" "}
        <Link href="/refund-policy/" prefetch={false} className="underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
          refund policy
        </Link>{" "}
        explains how it works.
      </p>],
  },
  {
    id: "fee-money",
    title: "Fee money",
    body: [
      <p key="1">Parents pay fees straight into your school&apos;s own payment gateway account. We never hold your money.</p>,
      <p key="2">Your gateway&apos;s standard charges apply, and we add nothing on top. You decide whether the school or the parent pays them.</p>,
    ],
  },
  {
    id: "messages",
    title: "WhatsApp messages",
    body: [
      <p key="1">
        Absence alerts always go out on WhatsApp, even past your monthly allowance. Fee reminders and notices move to app notifications once it is used up, and we tell you at 80%.
      </p>,
    ],
  },
  {
    id: "data",
    title: "Your data",
    body: [
      <p key="1">Your school&apos;s data belongs to your school. We process it only on your instructions, under a signed data processing agreement.</p>,
      <p key="2">Export to Excel any time. A full export within 30 days if you leave. Deletion on request.</p>,
    ],
  },
  {
    id: "use",
    title: "Using it properly",
    body: [<p key="1">{b("Use {BRAND} only to run your school. Keep logins private. Tell us at once if you think a login has been misused.")}</p>],
  },
  {
    id: "support",
    title: "Support",
    body: [<p key="1">{b(site.contact.supportReply)}</p>],
  },
  {
    id: "coming",
    title: "Features marked Coming in 2027",
    body: [<p key="1">They join your plan at no extra cost when they are released.</p>],
  },
  {
    id: "closing",
    title: "If we ever close",
    body: [<p key="1">Six months&apos; notice, a refund for the unused period, and all your data.</p>],
  },
  {
    id: "liability",
    title: "Limits",
    body: [<p key="1">We take care to keep the service running and your data safe. Our total liability in any year is limited to the fees you paid us for that year.</p>],
  },
  {
    id: "law",
    title: "Law",
    body: [<p key="1">These terms follow Indian law. Courts in Kanpur, Uttar Pradesh, decide any dispute.</p>],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service" intro={b("These are the terms for schools that use {BRAND}, written to be read. Your contract sets out your plan and price.")} sections={sections} />;
}

// DRAFT: have a lawyer review before launch.
import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { SETUP_FEE } from "@/content/plans";
import { inr } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Refund policy",
  description: "The {BRAND} 60-day refund guarantee: leave within 60 days and we refund the unused fee within 15 working days.",
  path: "/refund-policy/",
});

const sections: LegalSection[] = [
  {
    id: "guarantee",
    title: "60-day refund guarantee",
    body: [<p key="1">Leave within the first 60 days of your contract and we refund the unused fee.</p>],
  },
  {
    id: "setup",
    title: "Setup",
    body: [<p key="1">If your setup was free, we deduct its {inr(SETUP_FEE)} value from the refund. A setup fee you paid is not refunded, because the setup work is already done.</p>],
  },
  {
    id: "how",
    title: "How you get the money",
    body: [<p key="1">Within 15 working days, to the account or card you paid from. The refund includes the GST you paid on that amount.</p>],
  },
  {
    id: "after",
    title: "After the first 60 days",
    body: [
      <p key="1">The current year&apos;s fee is not refundable. You can choose not to renew.</p>,
      <p key="2">We remind you 60 days before renewal, and nothing renews without your go-ahead.</p>,
    ],
  },
  {
    id: "closing",
    title: "If we ever close",
    body: [<p key="1">Six months&apos; notice, a refund for the unused period, and all your data.</p>],
  },
  {
    id: "asking",
    title: "How to ask",
    body: [<p key="1">Call or write to us with your school&apos;s name and the date you want to leave. We confirm the amount in writing.</p>],
  },
];

export default function RefundPage() {
  return <LegalPage title="Refund policy" intro="When you can get your money back, and how quickly." sections={sections} />;
}

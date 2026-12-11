// DRAFT: have a lawyer review before launch.
import type { Metadata } from "next";
import { Bullets, LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/config/site";
import { b } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How {BRAND} handles school data: stored in India, the school as data fiduciary and {BRAND} as processor, parent consent, export and deletion.",
  path: "/privacy/",
});

const c = site.contact;

const sections: LegalSection[] = [
  {
    id: "roles",
    title: "Who decides, and who processes",
    body: [
      <p key="1">Each school is the data fiduciary for its students, parents and staff. The school decides what data is collected and why.</p>,
      <p key="2">{b("{BRAND} is the school's data processor. We handle that data only on the school's instructions, under a signed data processing agreement.")}</p>,
    ],
  },
  {
    id: "what",
    title: b("What schools keep in {BRAND}"),
    body: [
      <Bullets
        key="1"
        items={[
          "Student and parent details: names, classes, phone numbers and addresses.",
          "Attendance, marks, homework and report cards.",
          "Fee records and receipts.",
          "Staff records, leave and salary details.",
          "Documents such as transfer certificates, birth certificates and photos.",
        ]}
      />,
    ],
  },
  {
    id: "consent",
    title: "Parent consent",
    body: [
      <p key="1">{b("India's Digital Personal Data Protection Act, 2023 asks schools to get a parent's consent before handling a child's data. {BRAND} helps the school collect and record that consent.")}</p>,
      <p key="2">A parent can ask the school to see, correct or delete their child&apos;s data. We help the school do this quickly.</p>,
    ],
  },
  {
    id: "where",
    title: "Where data is stored",
    body: [<p key="1">On Amazon Web Services in Mumbai. Backups are taken every day and kept in a second location in India.</p>],
  },
  {
    id: "security",
    title: "How we protect it",
    body: [
      <p key="1">Data is encrypted while it travels and while it is stored. Documents get an extra layer. Passwords are never stored in readable form.</p>,
      <p key="2">A teacher sees their own classes. A parent sees their own child. Every view and change of sensitive records is logged.</p>,
    ],
  },
  {
    id: "ai",
    title: "AI tools",
    body: [
      <p key="1">
        AI tools send only what each task needs to our AI provider, which may process it outside India and is barred by contract from keeping it or training on it.
      </p>,
      <p key="2">Student photos are never used in social media posts without consent. AI suggests; school staff decide.</p>,
    ],
  },
  {
    id: "payments",
    title: "Payments",
    body: [<p key="1">Parents pay fees into the school&apos;s own payment gateway account. The gateway handles card and bank details. We never hold the school&apos;s money.</p>],
  },
  {
    id: "never",
    title: "What we never do",
    body: [<p key="1">We never sell personal data. We never use it for advertising.</p>],
  },
  {
    id: "website",
    title: "This website",
    body: [
      <p key="1">{b("When you book a visit or refer a school, we keep what you type in the form: names, school, phone number and any note. We use it only to contact you about {BRAND}.")}</p>,
      <p key="2">If analytics are switched on, we use Google Analytics to count visits and button presses. It does not tell us who you are.</p>,
    ],
  },
  {
    id: "keeping",
    title: "How long we keep data",
    body: [
      <p key="1">School data stays while the school uses us. If a school leaves, we hand over a full export within 30 days and delete the data on request.</p>,
      <p key="2">Website enquiries are kept only as long as we need them to follow up.</p>,
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      <p key="1">Parents, students and staff should ask their school first. The school decides, and we carry it out.</p>,
      <p key="2">If you sent us an enquiry, you can ask us to show you what we kept or to delete it.</p>,
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      <p key="1">
        {site.legal.companyName}, {c.address}. Email: {c.email}. Phone: {c.phoneDisplay}.
      </p>,
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" intro={b("This page explains how {BRAND} handles personal data: the data schools keep in {BRAND}, and what you type on this website.")} sections={sections} />;
}

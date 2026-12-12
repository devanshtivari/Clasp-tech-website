/**
 * All prices, minimums and allowances. The calculator, plan cards, comparison
 * table, home pricing teaser and JSON-LD read only from this file.
 * Every price includes GST.
 */
import type { FeatureId, PlanId } from "@/content/features";
import { inr } from "@/lib/format";

export const GST_RATE = 0.18;
export const SETUP_FEE = 14999;
/** Pragati setup is free with a two-year term at or above this many students. */
export const FREE_SETUP_MIN_STUDENTS = 900;
/** Under this many students we recommend Shuruaat; at or above it, Pragati. */
export const RECOMMEND_PRAGATI_FROM = 600;

export const calculator = {
  sliderMin: 100,
  sliderMax: 3000,
  step: 10,
  defaultStudents: 800,
  typedMin: 50,
  typedMax: 5000,
} as const;

/** A line in a plan card: one feature, or a group of features under one label. */
export type Highlight = FeatureId | { label: string; ids: FeatureId[] };

export type Plan = {
  id: PlanId;
  name: string;
  hindi: string;
  perChild: number;
  minimum: number;
  bestFor: string;
  line: string;
  whatsappPerChildMonth: number;
  setup: string;
  cta: { label: string; href: string };
  /** "Everything in X plus:" */
  builds?: string;
  highlights: Highlight[];
};

export const plans: Plan[] = [
  {
    id: "shuruaat",
    name: "Shuruaat",
    hindi: "शुरुआत",
    perChild: 79,
    minimum: 34999,
    bestFor: "Schools under 600 students",
    line: "The essentials, done properly.",
    whatsappPerChildMonth: 2,
    setup: `${inr(SETUP_FEE)}, with one on-site training day`,
    cta: { label: "Book a visit", href: "/book-a-visit/" },
    highlights: [
      { label: "student records, enrolment and encrypted documents", ids: ["enrolment", "logins", "documents", "change-history"] },
      { label: "attendance (works offline), homework, notices", ids: ["one-tap-attendance", "offline-attendance", "homework", "notices"] },
      { label: "online fees, receipts and dues", ids: ["fee-structures", "online-payment", "receipts", "defaulter-list"] },
      { label: "exams, report cards and marks graphs", ids: ["marks-entry", "report-card-formats", "marks-graphs"] },
      { label: "parent, student and teacher apps in Hindi and English", ids: ["apps", "bilingual"] },
    ],
  },
  {
    id: "pragati",
    name: "Pragati",
    hindi: "प्रगति",
    perChild: 99,
    minimum: 59999,
    bestFor: "Schools of 600+ students",
    line: "Everything a busy school needs.",
    whatsappPerChildMonth: 4,
    setup: `Free with a two-year term for schools of 900+ students, otherwise ${inr(SETUP_FEE)}; on-site training`,
    cta: { label: "Book a visit", href: "/book-a-visit/" },
    builds: "Everything in Shuruaat plus:",
    highlights: [
      "fee-reminders",
      "families-to-call",
      { label: "principal dashboard and weekly summary", ids: ["principal-fees", "principal-attendance", "approvals", "weekly-summary"] },
      { label: "staff attendance, leave approval and substitutes", ids: ["staff-attendance", "leave-apply", "leave-approve", "substitutes"] },
      { label: "curriculum planning, payroll and salary slips", ids: ["curriculum", "payroll"] },
      "admission-enquiries",
      "complaints-desk",
      "transport-routes",
    ],
  },
  {
    id: "shikhar",
    name: "Shikhar",
    hindi: "शिखर",
    perChild: 169,
    minimum: 149999,
    bestFor: "School groups and branches",
    line: "For groups that want more hands-on help.",
    whatsappPerChildMonth: 6,
    setup: "Included; two on-site visits a year",
    cta: { label: "Talk to us", href: "/book-a-visit/" },
    builds: "Everything in Pragati plus:",
    highlights: [
      "social-posts",
      "slip-flag",
      "report-remarks",
      "turnover",
      "multi-branch",
      "branded-app",
      "account-manager",
    ],
  },
];

export function plan(id: PlanId): Plan {
  const p = plans.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown plan: ${id}`);
  return p;
}

export type AddOn = { id: string; name: string; text: string; featureId?: FeatureId };

export const addOns: AddOn[] = [
  { id: "setup", name: "Setup and data migration", text: `${inr(SETUP_FEE)} once. Free with a two-year term for schools of 900+ students, and for schools referred by another school.` },
  { id: "whatsapp", name: "Extra WhatsApp messages", text: "₹1,999 for 6,000 more." },
  { id: "brand-pack", name: "Brand Pack (Pragati)", text: "₹29,999 a year. Your school's own app on the Play Store, plus social media posts.", featureId: "branded-app" },
  { id: "onsite-day", name: "Extra on-site day", text: "₹7,999. Training or go-live help." },
  { id: "gps", name: "GPS bus tracking", text: "Per bus, through our partner. Ask us.", featureId: "gps-tracking" },
];

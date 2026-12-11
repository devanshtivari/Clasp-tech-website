/** Product modules for /product, grouped by the work staff already do. */
import type { FeatureId } from "@/content/features";

export type ProductModule = {
  id: string;
  title: string;
  hindi?: string;
  promise: string;
  /** A feature id, or an id with the exact wording this module uses for it. */
  features: (FeatureId | { id: FeatureId; label: string })[];
  closing?: string;
  mockup: "fees" | "attendance" | "report" | "notice" | "staff" | "records" | "dashboard" | "ai";
};

export const productModules: ProductModule[] = [
  { id: "fees", title: "Fees", hindi: "फ़ीस", promise: "Fee collection that doesn't depend on you chasing it.", mockup: "fees",
    features: ["fee-structures", "concessions", "online-payment", "fee-reminders", "defaulter-list", "receipts"] },
  { id: "attendance", title: "Attendance", hindi: "हाज़िरी", promise: "Attendance in under a minute.", mockup: "attendance",
    features: ["one-tap-attendance", "offline-attendance", "absence-alerts", "attendance-percentage", "staff-attendance"] },
  { id: "exams", title: "Exams and report cards", hindi: "परीक्षा", promise: "Enter marks once. Everything else follows.", mockup: "report",
    features: ["marks-entry", "report-card-formats", "marks-graphs", "bulk-print"] },
  { id: "communication", title: "Communication", hindi: "सूचना", promise: "Notices that reach every parent.", mockup: "notice",
    features: [{ id: "notices", label: "Whole school, a class or a section" }, "notice-channels", "read-status", "class-groups", "bilingual"] },
  { id: "staff", title: "Staff and payroll", hindi: "स्टाफ़", promise: "Leave, substitutes and salaries without the paperwork.", mockup: "staff",
    features: ["leave-apply", "leave-approve", "substitutes", "curriculum", "payroll"] },
  { id: "office", title: "Office and records", hindi: "दफ़्तर", promise: "Every student's file, found in seconds.", mockup: "records",
    features: ["enrolment", "logins", "documents", "change-history", "admission-enquiries"] },
  { id: "principal", title: "The principal's view", hindi: "प्रधानाचार्य", promise: "The whole school on one screen.", mockup: "dashboard",
    features: ["principal-fees", "principal-attendance", "approvals", "turnover", "weekly-summary"] },
  { id: "ai", title: "AI help", promise: "AI that does the paperwork, not the thinking.", mockup: "ai",
    features: ["social-posts", "families-to-call", { id: "weekly-summary", label: "A weekly summary for the principal" }, "report-remarks", "slip-flag"],
    closing: "AI never decides anything about a child. Your teachers stay in charge." },
];

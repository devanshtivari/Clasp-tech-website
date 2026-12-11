/**
 * Every feature the site mentions. Plan cards, the comparison table, product
 * modules and add-ons all render from these ids, so a "Coming in 2027" tag
 * appears automatically wherever a `coming` feature is shown.
 *
 * To launch a feature, change its status to "live". Nothing else needs touching.
 */

export type PlanId = "shuruaat" | "pragati" | "shikhar";

export type ModuleId =
  | "fees"
  | "attendance"
  | "exams"
  | "communication"
  | "staff"
  | "office"
  | "principal"
  | "ai"
  | "apps"
  | "transport"
  | "service";

export type Feature = {
  id: string;
  /** Full label, used on /product and in the comparison table. */
  label: string;
  /** Short label for plan cards (lower case, reads inside a list). */
  short?: string;
  module: ModuleId;
  /** Plans that include it. */
  plans: PlanId[];
  /** Plans that can add it for a fee (shown as "Add-on" in the comparison table). */
  addonFor?: PlanId[];
  status: "live" | "coming";
};

const ALL: PlanId[] = ["shuruaat", "pragati", "shikhar"];
const PRAGATI_UP: PlanId[] = ["pragati", "shikhar"];
const SHIKHAR: PlanId[] = ["shikhar"];

export const features = [
  // Fees
  { id: "fee-structures", label: "Fee heads and structures per class", module: "fees", plans: ALL, status: "live" },
  { id: "concessions", label: "Concessions and sibling discounts", module: "fees", plans: ALL, status: "live" },
  { id: "online-payment", label: "Online payment straight into your school's own gateway account", module: "fees", plans: ALL, status: "live" },
  { id: "fee-reminders", label: "Automatic WhatsApp reminders before due dates", short: "automatic fee reminders", module: "fees", plans: PRAGATI_UP, status: "live" },
  { id: "defaulter-list", label: "Defaulter list and daily collection report", module: "fees", plans: ALL, status: "live" },
  { id: "receipts", label: "Receipts printed or sent to the parent's phone", module: "fees", plans: ALL, status: "live" },
  { id: "late-payment-prediction", label: "Late-payment prediction", short: "late-payment prediction", module: "fees", plans: SHIKHAR, status: "coming" },

  // Attendance
  { id: "one-tap-attendance", label: "Mark the whole class present in one tap, then change the absentees", module: "attendance", plans: ALL, status: "live" },
  { id: "offline-attendance", label: "Works without internet, syncs later", module: "attendance", plans: ALL, status: "live" },
  { id: "absence-alerts", label: "Parents alerted when a child is absent", module: "attendance", plans: ALL, status: "live" },
  { id: "attendance-percentage", label: "Monthly percentage and a warning below your limit", module: "attendance", plans: ALL, status: "live" },
  { id: "staff-attendance", label: "Staff attendance", module: "attendance", plans: PRAGATI_UP, status: "live" },

  // Exams and report cards
  { id: "marks-entry", label: "Marks by exam, subject and section", module: "exams", plans: ALL, status: "live" },
  { id: "report-card-formats", label: "CBSE and UP Board report card formats", module: "exams", plans: ALL, status: "live" },
  { id: "marks-graphs", label: "Graphs against the class average for parents", module: "exams", plans: ALL, status: "live" },
  { id: "bulk-print", label: "Print a whole class at once", module: "exams", plans: ALL, status: "live" },

  // Communication
  { id: "notices", label: "Notices to the whole school, a class or a section", module: "communication", plans: ALL, status: "live" },
  { id: "notice-channels", label: "App notification and WhatsApp", module: "communication", plans: ALL, status: "live" },
  { id: "read-status", label: "See who has read it", module: "communication", plans: ALL, status: "live" },
  { id: "class-groups", label: "Class WhatsApp group links in one place", module: "communication", plans: ALL, status: "live" },
  { id: "homework", label: "Homework, with PDFs and photos", module: "communication", plans: ALL, status: "live" },
  { id: "bilingual", label: "Hindi and English", module: "communication", plans: ALL, status: "live" },
  { id: "complaints-desk", label: "Parent complaints desk", short: "parent complaints desk", module: "communication", plans: PRAGATI_UP, status: "coming" },

  // Staff and payroll
  { id: "leave-apply", label: "Teachers apply for leave on their phone", module: "staff", plans: PRAGATI_UP, status: "live" },
  { id: "leave-approve", label: "Admin approves or declines with a note", module: "staff", plans: PRAGATI_UP, status: "live" },
  { id: "substitutes", label: "A free teacher of the same subject suggested as substitute", module: "staff", plans: PRAGATI_UP, status: "live" },
  { id: "curriculum", label: "Curriculum plan and syllabus progress by class", module: "staff", plans: PRAGATI_UP, status: "live" },
  { id: "payroll", label: "Salary structures and monthly salary slips", module: "staff", plans: PRAGATI_UP, status: "live" },

  // Office and records
  { id: "enrolment", label: "Enrolment with automatic admission numbers", module: "office", plans: ALL, status: "live" },
  { id: "logins", label: "Parent and student logins created for you", module: "office", plans: ALL, status: "live" },
  { id: "documents", label: "Documents stored encrypted (TC, birth certificate, photos)", module: "office", plans: ALL, status: "live" },
  { id: "change-history", label: "A history of every change", module: "office", plans: ALL, status: "live" },
  { id: "admission-enquiries", label: "Admission enquiry tracker", short: "admission enquiry tracker", module: "office", plans: PRAGATI_UP, status: "coming" },

  // The principal's view
  { id: "principal-fees", label: "Fees collected and fees still due", module: "principal", plans: PRAGATI_UP, status: "live" },
  { id: "principal-attendance", label: "Today's attendance across classes", module: "principal", plans: PRAGATI_UP, status: "live" },
  { id: "approvals", label: "Approvals waiting", module: "principal", plans: PRAGATI_UP, status: "live" },
  { id: "turnover", label: "Turnover and expenses", short: "turnover and expense view", module: "principal", plans: SHIKHAR, status: "live" },
  { id: "weekly-summary", label: "A weekly summary on WhatsApp", module: "principal", plans: PRAGATI_UP, status: "live" },
  { id: "multi-branch", label: "Multi-branch dashboard", short: "multi-branch dashboard", module: "principal", plans: SHIKHAR, status: "live" },

  // AI help
  { id: "social-posts", label: "Social media posts for school events, written from a few facts and your photos", short: "social media posts with your school's look", module: "ai", plans: SHIKHAR, addonFor: ["pragati"], status: "live" },
  { id: "families-to-call", label: "Families to call before the due date", short: "families to call before the due date", module: "ai", plans: PRAGATI_UP, status: "live" },
  { id: "report-remarks", label: "Draft report-card remarks that teachers edit", short: "draft report-card remarks", module: "ai", plans: SHIKHAR, status: "live" },
  { id: "slip-flag", label: "A flag when a student's marks or attendance slip", short: "a flag when a student's marks or attendance slip", module: "ai", plans: SHIKHAR, status: "live" },

  // Apps
  { id: "apps", label: "Parent, student and teacher apps in Hindi and English", module: "apps", plans: ALL, status: "live" },
  { id: "role-switch", label: "One login per person, with a role switch for a teacher who is also a parent", module: "apps", plans: ALL, status: "live" },
  { id: "branded-app", label: "School-branded app", short: "school-branded app", module: "apps", plans: SHIKHAR, addonFor: ["pragati"], status: "coming" },

  // Transport
  { id: "transport-routes", label: "Transport routes and van fees", short: "transport routes and van fees", module: "transport", plans: PRAGATI_UP, status: "coming" },
  { id: "gps-tracking", label: "GPS bus tracking", module: "transport", plans: [], addonFor: ALL, status: "coming" },

  // Service
  { id: "account-manager", label: "A founder as your account manager", short: "a founder as your account manager", module: "service", plans: SHIKHAR, status: "live" },
] as const satisfies readonly Feature[];

export type FeatureId = (typeof features)[number]["id"];

const byId = new Map<string, Feature>(features.map((f) => [f.id, f as Feature]));

export function feature(id: FeatureId): Feature {
  const f = byId.get(id);
  if (!f) throw new Error(`Unknown feature id: ${id}`);
  return f;
}

export function isComing(id: FeatureId): boolean {
  return feature(id).status === "coming";
}

export const comingFeatures: Feature[] = (features as readonly Feature[]).filter((f) => f.status === "coming");

/** The year shown on every "coming" tag. */
export const COMING_LABEL = "Coming in 2027";

/** One example day at a 900-student school, used on /a-school-day and the home page. */
export type DayRole = "principal" | "office" | "teachers" | "parents";

export type DayMoment = {
  id: string;
  time: string;
  role: string;
  filter: DayRole;
  text: string;
  /** A small chip in the register table and timeline. */
  chip: string;
  chipTone: "ok" | "warn" | "ink";
  /** Which small mockup sits beside the entry on /a-school-day. */
  mockup?: "attendance" | "absence" | "receipt" | "summary" | "reminder";
  onHome?: boolean;
};

export const schoolDay: DayMoment[] = [
  { id: "0750", time: "7:50 am", role: "Teacher", filter: "teachers", text: "Class 5-A attendance marked in 40 seconds, on a phone with no signal. It syncs when the staffroom Wi-Fi catches up.", chip: "Offline, synced", chipTone: "ok", mockup: "attendance", onHome: true },
  { id: "0810", time: "8:10 am", role: "Parent", filter: "parents", text: "Ishita's mother gets a message that Ishita is absent today. She replies that Ishita has fever. The class teacher sees it.", chip: "Absence alert", chipTone: "warn", mockup: "absence" },
  { id: "0930", time: "9:30 am", role: "Admin", filter: "office", text: "Mr Verma is on leave. Two free Science teachers are suggested for his periods. Admin picks one and the class is told.", chip: "Substitute set", chipTone: "ink" },
  { id: "1100", time: "11:00 am", role: "Office", filter: "office", text: "A parent pays ₹6,200 online. The receipt reaches her phone. Nobody writes anything by hand.", chip: "Paid", chipTone: "ok", mockup: "receipt", onHome: true },
  { id: "1330", time: "1:30 pm", role: "Teacher", filter: "teachers", text: "Winter break homework goes out to Class 8, with a PDF.", chip: "Homework sent", chipTone: "ink" },
  { id: "1600", time: "4:00 pm", role: "Parents", filter: "parents", text: "Fee reminders go to 46 families whose instalment is due on the 10th.", chip: "46 reminders", chipTone: "warn", mockup: "reminder" },
  { id: "1830", time: "6:30 pm", role: "Principal", filter: "principal", text: "The day's summary: 94% attendance, ₹1.8 lakh collected, two leave requests waiting. Read on the way home.", chip: "Daily summary", chipTone: "ink", mockup: "summary", onHome: true },
];

export const dayFilters: { id: DayRole | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "principal", label: "Principal" },
  { id: "office", label: "Office" },
  { id: "teachers", label: "Teachers" },
  { id: "parents", label: "Parents" },
];

import { FileText, Lock } from "lucide-react";
import { Stamp } from "@/components/Stamp";
import { SampleLabel } from "@/components/SampleLabel";
import { Bar, Chip, MockPhone, MockSurface, PhoneBar, Tick } from "@/components/mockups/parts";
import { BRAND } from "@/lib/brand";

const icon = "size-4 shrink-0 text-ink";

/* ------------------------------------------------------------------ */
/* Fees                                                                */
/* ------------------------------------------------------------------ */

/** A WhatsApp fee reminder above the receipt it turns into. */
export function ReminderAndReceipt() {
  return (
    <figure
      role="img"
      aria-label="Sample screens: a WhatsApp reminder that Aarav Mishra's fee of ₹4,500 is due on 10 Jan, and the receipt stamped PAID after his parent paid online."
      className="m-0 grid gap-4"
    >
      <div className="overflow-hidden rounded-frame border border-rule bg-paper-2 shadow-device">
        <div className="flex items-center justify-between border-b border-rule bg-card px-4 py-3">
          <span className="text-14 font-semibold text-ink">{BRAND} fee reminders</span>
          <span className="text-13 text-ink-2">WhatsApp</span>
        </div>
        <div className="p-4">
          <div className="max-w-sm rounded-sm border border-rule bg-card p-3 text-14 text-ink">
            <p>Namaste. Aarav Mishra&apos;s fee of ₹4,500 (Class 7-B) is due on 10 Jan.</p>
            <p className="mt-2">Pay online. The money goes straight to the school&apos;s account.</p>
            <span className="mt-3 flex h-8 items-center justify-center rounded-sm border border-green text-14 font-medium text-green">Pay ₹4,500</span>
            <span className="mt-2 block text-right font-num text-13 text-ink-2">8 Jan, 9:00 am</span>
          </div>
        </div>
      </div>
      <div className="relative ml-auto w-11/12 overflow-hidden rounded-frame border border-rule bg-card p-4 shadow-device">
        <div className="flex items-baseline justify-between border-b border-rule pb-2">
          <span className="font-head text-20 font-semibold font-stretch-head">Fee receipt</span>
          <span className="font-num text-13 text-ink-2">No. 1184</span>
        </div>
        <div className="mt-2 text-14">
          {[
            ["Student", "Aarav Mishra, 7-B"],
            ["Fee", "Tuition, Jan to Mar"],
            ["Paid online", "8 Jan, 9:14 am"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-1">
              <span className="text-ink-2">{k}</span>
              <span className={k === "Paid online" ? "font-num text-13" : ""}>{v}</span>
            </div>
          ))}
          <div className="mt-1 flex justify-between gap-4 border-t border-rule py-2 font-semibold">
            <span>Amount</span>
            <span className="font-num text-13">₹4,500</span>
          </div>
        </div>
        <div className="mt-2 flex items-end justify-between">
          <Stamp className="ml-2">Paid</Stamp>
          <SampleLabel />
        </div>
      </div>
    </figure>
  );
}

const feeRows = [
  { name: "Aarav Mishra", due: "₹4,500", status: "Paid", tone: "ok" as const },
  { name: "Kabir Srivastava", due: "₹4,500", status: "Due 10 Jan", tone: "warn" as const },
  { name: "Meera Saxena", due: "₹4,050", status: "Paid", tone: "ok" as const, note: "Sibling discount" },
  { name: "Rohan Bajpai", due: "₹4,500", status: "Reminder sent", tone: "ink" as const },
];

/** Class fee list with dues and the day's collection. */
export function FeeCollection() {
  return (
    <MockSurface
      summary="Class 7-B fees for January: ₹3.1 lakh collected of ₹3.5 lakh, with each family's status and a button to send reminders."
      title="Fees · Class 7-B · January"
      meta="Today ₹41,200"
    >
      <div className="flex items-baseline justify-between text-14">
        <span className="text-ink-2">Collected</span>
        <span className="font-num tabular text-13">₹3.1 lakh of ₹3.5 lakh</span>
      </div>
      <Bar value={88} className="mt-2" />
      <table className="mt-4 w-full text-14">
        <tbody>
          {feeRows.map((r) => (
            <tr key={r.name} className="border-t border-rule">
              <td className="py-2 pr-2">
                {r.name}
                {r.note && <span className="block text-13 text-ink-2">{r.note}</span>}
              </td>
              <td className="py-2 pr-2 text-right font-num tabular text-13">{r.due}</td>
              <td className="py-2 text-right">
                <Chip tone={r.tone}>{r.status}</Chip>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <span className="mt-3 flex h-8 items-center justify-center rounded-sm bg-green text-14 font-medium text-paper">Send reminders to 6 families</span>
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* Attendance                                                          */
/* ------------------------------------------------------------------ */

const roll = [
  { name: "Ananya Tripathi", present: true },
  { name: "Arjun Dixit", present: true },
  { name: "Ishita Verma", present: false },
  { name: "Riya Awasthi", present: true },
  { name: "Vivaan Gupta", present: true },
];

/** The teacher's attendance screen, offline. */
export function TeacherAttendance({ className = "" }: { className?: string }) {
  return (
    <MockPhone
      className={className}
      summary="a teacher's attendance screen for Class 5-A, marked offline: 39 present, Ishita Verma absent, saved to sync later."
      time="7:50"
    >
      <PhoneBar title="Class 5-A · Attendance" sub="40 students" right={<Chip tone="warn">Offline</Chip>} />
      <div className="grid gap-2 p-3">
        <div className="flex h-8 items-center justify-center gap-2 rounded-sm border border-ok text-14 font-medium text-ok">
          <Tick className="size-4" /> All present
        </div>
        <ul className="text-14">
          {roll.map((r) => (
            <li key={r.name} className="flex h-8 items-center justify-between border-b border-rule">
              <span>{r.name}</span>
              {r.present ? (
                <span className="font-num text-13 text-ok">P</span>
              ) : (
                <span className="rounded-sm border border-warn px-2 font-num text-13 text-warn">A</span>
              )}
            </li>
          ))}
        </ul>
        <span className="flex h-8 items-center justify-center rounded-sm bg-green text-14 font-medium text-paper">Save · 39 present</span>
        <p className="text-center text-13 text-ink-2">Syncs when you are back online</p>
      </div>
    </MockPhone>
  );
}

/** The absence alert a parent gets, with her reply. */
export function AbsenceAlert({ className = "" }: { className?: string }) {
  return (
    <MockPhone
      className={className}
      summary="a parent's phone: an alert that Ishita Verma of Class 5-A was marked absent at 8:10 am, and her mother's reply that Ishita has fever."
      time="8:10"
    >
      <PhoneBar title={BRAND} sub="Parent" />
      <div className="grid gap-3 p-3 text-14">
        <div className="rounded-sm border border-rule p-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Ishita Verma · 5-A</span>
            <Chip tone="warn">Absent</Chip>
          </div>
          <p className="mt-2 text-ink-2">Marked absent today at 8:10 am. Reply to tell her class teacher why.</p>
        </div>
        <div className="ml-6 rounded-sm bg-paper-2 p-3">
          <p>Ishita has fever. She will come tomorrow.</p>
          <span className="mt-1 flex items-center justify-end gap-1 text-13 text-ink-2">
            Seen by class teacher <Tick className="size-4" />
          </span>
        </div>
        <div className="rounded-sm border border-rule p-3">
          <span className="text-ink-2">Homework · Maths</span>
          <p>Exercise 4.2, questions 1 to 6</p>
        </div>
      </div>
    </MockPhone>
  );
}

/* ------------------------------------------------------------------ */
/* Exams                                                               */
/* ------------------------------------------------------------------ */

const marks = [
  { subject: "English", marks: 84, avg: 72, grade: "A2" },
  { subject: "Hindi", marks: 88, avg: 76, grade: "A2" },
  { subject: "Maths", marks: 91, avg: 68, grade: "A1" },
  { subject: "Science", marks: 79, avg: 70, grade: "B1" },
  { subject: "Social Science", marks: 82, avg: 74, grade: "A2" },
];

/** A CBSE half-yearly report card, with marks against the class average. */
export function ReportCard({ graphs = true }: { graphs?: boolean }) {
  return (
    <MockSurface
      summary="a CBSE half-yearly report card for Kabir Srivastava of Class 7-B: 424 out of 500, with each subject against the class average."
      title="Report card · Half-yearly"
      meta="CBSE · 2025–26"
    >
      <div className="flex items-baseline justify-between text-14">
        <span className="font-semibold">Kabir Srivastava</span>
        <span className="font-num text-13 text-ink-2">7-B · Roll 14</span>
      </div>
      <table className="mt-3 w-full text-14">
        <thead>
          <tr className="text-13 text-ink-2">
            <th className="py-1 text-left font-normal">Subject</th>
            <th className="py-1 text-right font-normal">Marks</th>
            <th className="py-1 pl-3 text-right font-normal">Grade</th>
          </tr>
        </thead>
        <tbody>
          {marks.map((m) => (
            <tr key={m.subject} className="border-t border-rule">
              <td className="py-2 pr-2">
                {m.subject}
                {graphs && (
                  <span className="mt-1 grid gap-1">
                    <span className="block h-1 rounded-chip bg-green" style={{ width: `${m.marks}%` }} />
                    <span className="block h-1 rounded-chip bg-rule" style={{ width: `${m.avg}%` }} />
                  </span>
                )}
              </td>
              <td className="py-2 text-right font-num tabular text-13">{m.marks}</td>
              <td className="py-2 pl-3 text-right font-num text-13">{m.grade}</td>
            </tr>
          ))}
          <tr className="border-t border-ink">
            <td className="py-2 font-semibold">Total</td>
            <td className="py-2 text-right font-num tabular text-13 font-semibold">424/500</td>
            <td className="py-2 pl-3 text-right font-num text-13">84.8%</td>
          </tr>
        </tbody>
      </table>
      {graphs && (
        <p className="mt-2 flex items-center gap-4 text-13 text-ink-2">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-1 w-4 rounded-chip bg-green" /> Kabir
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-1 w-4 rounded-chip bg-rule" /> Class average
          </span>
        </p>
      )}
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* Communication                                                       */
/* ------------------------------------------------------------------ */

export function NoticeComposer() {
  return (
    <MockSurface
      summary="a notice about winter break homework sent to Class 8 by app and WhatsApp, read by 312 of 340 parents."
      title="Notice · Class 8, all sections"
      meta="Sent 1:30 pm"
    >
      <p className="font-semibold">Winter break homework</p>
      <p className="mt-1 text-14 text-ink-2">Homework for all subjects is attached. Please check it with your child before 2 Jan.</p>
      <span className="mt-3 flex items-center gap-2 rounded-sm border border-rule px-3 py-2 text-14">
        <FileText aria-hidden="true" strokeWidth={1.5} className={icon} />
        class-8-winter-homework.pdf
      </span>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip tone="ok">App notification</Chip>
        <Chip tone="ok">WhatsApp</Chip>
        <Chip>English</Chip>
        <Chip className="font-deva">हिंदी</Chip>
      </div>
      <div className="mt-4 flex items-baseline justify-between text-14">
        <span className="text-ink-2">Read</span>
        <span className="font-num tabular text-13">312 of 340 parents</span>
      </div>
      <Bar value={92} className="mt-2" />
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* Staff                                                               */
/* ------------------------------------------------------------------ */

export function LeaveSubstitute() {
  return (
    <MockSurface
      summary="Mr Verma's leave approved, with free Science teachers suggested as substitutes for his two periods."
      title="Leave · Mr Verma, Science"
      meta="Tue, 9 Dec"
    >
      <div className="flex items-center justify-between text-14">
        <span>Fever, one day</span>
        <Chip tone="ok">Approved</Chip>
      </div>
      <p className="mt-1 text-13 text-ink-2">Note from admin: Get well soon. Periods covered.</p>
      <p className="mt-4 text-13 text-ink-2">Substitutes for his periods</p>
      <ul className="mt-1 text-14">
        <li className="flex items-center justify-between border-t border-rule py-2">
          <span>
            <span className="font-num text-13">P2</span> · 8-A
          </span>
          <span className="flex items-center gap-2">
            Ms Rastogi <Tick />
          </span>
        </li>
        <li className="flex items-center justify-between border-t border-rule py-2">
          <span>
            <span className="font-num text-13">P4</span> · 9-C
          </span>
          <span className="flex items-center gap-2">
            Mr Pandey <Tick />
          </span>
        </li>
      </ul>
      <span className="mt-2 flex h-8 items-center justify-center rounded-sm border border-ink text-14 font-medium">Tell both classes</span>
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* Office and records                                                  */
/* ------------------------------------------------------------------ */

export function StudentFile() {
  return (
    <MockSurface
      summary="Ananya Tripathi's student file: admission number given automatically, encrypted documents, and a history of every change."
      title="Student file"
      meta="Adm. no. 2025/0412"
    >
      <div className="flex items-baseline justify-between text-14">
        <span className="font-semibold">Ananya Tripathi</span>
        <span className="font-num text-13 text-ink-2">5-A</span>
      </div>
      <p className="mt-3 text-13 text-ink-2">Documents</p>
      <ul className="mt-1 text-14">
        {["Transfer certificate", "Birth certificate", "Photo"].map((d) => (
          <li key={d} className="flex items-center justify-between border-t border-rule py-2">
            <span>{d}</span>
            <span className="flex items-center gap-1 text-13 text-ink-2">
              <Lock aria-hidden="true" strokeWidth={1.5} className={icon} /> Encrypted
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-13 text-ink-2">History</p>
      <ul className="mt-1 text-14">
        <li className="border-t border-rule py-2">
          Address changed by Office <span className="block font-num text-13 text-ink-2">4 Dec, 11:20 am</span>
        </li>
        <li className="border-t border-rule py-2">
          Parent login created <span className="block font-num text-13 text-ink-2">2 Apr, 10:05 am</span>
        </li>
      </ul>
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* The principal                                                       */
/* ------------------------------------------------------------------ */

/** The principal's morning screen on a phone. */
export function PrincipalPhone({ className = "" }: { className?: string }) {
  return (
    <MockPhone
      className={className}
      summary="the principal's phone: 94% present today, fees this month ₹18.4 lakh of ₹21.0 lakh, ₹2.6 lakh still due, 3 leave requests waiting."
      time="7:30"
    >
      <PhoneBar title="Good morning" sub="Principal" />
      <div className="grid gap-2 p-3 text-14">
        <div className="flex items-center justify-between rounded-sm border border-rule px-3 py-2">
          <span className="text-ink-2">Today</span>
          <span className="font-semibold">94% present</span>
        </div>
        <div className="rounded-sm border border-rule px-3 py-2">
          <div className="flex items-baseline justify-between">
            <span className="text-ink-2">Fees this month</span>
          </div>
          <span className="font-num tabular text-13">₹18.4 lakh of ₹21.0 lakh</span>
          <Bar value={87.6} className="mt-2" />
          <span className="mt-2 block text-13 text-warn">₹2.6 lakh still due · 46 families</span>
        </div>
        <div className="flex items-center justify-between rounded-sm border border-rule px-3 py-2">
          <span>Leave waiting</span>
          <span className="flex size-7 items-center justify-center rounded-sm bg-ink font-num text-13 text-paper">3</span>
        </div>
        <div className="flex items-center justify-between rounded-sm border border-rule px-3 py-2">
          <span>Weekly summary</span>
          <span className="text-13 text-ink-2">Sat, on WhatsApp</span>
        </div>
      </div>
    </MockPhone>
  );
}

const classAttendance = [
  { c: "Nursery to 2", p: "96%" },
  { c: "3 to 5", p: "95%" },
  { c: "6 to 8", p: "93%" },
  { c: "9 to 12", p: "92%" },
];

/** The principal's dashboard on the web. */
export function PrincipalDashboard() {
  return (
    <MockSurface
      summary="the principal's dashboard: fees collected and still due, attendance across classes, approvals waiting, and turnover against expenses."
      title="Principal's dashboard"
      meta="Tue, 9 Dec"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-13 text-ink-2">Fees this month</p>
          <p className="font-num tabular text-13">₹18.4 lakh of ₹21.0 lakh</p>
          <Bar value={87.6} className="mt-2" />
          <p className="mt-2 text-13 text-warn">₹2.6 lakh still due</p>
        </div>
        <div>
          <p className="text-13 text-ink-2">Attendance today</p>
          <ul className="text-14">
            {classAttendance.map((r) => (
              <li key={r.c} className="flex justify-between border-b border-rule py-1">
                <span>{r.c}</span>
                <span className="font-num tabular text-13">{r.p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-13 text-ink-2">Approvals waiting</p>
          <ul className="text-14">
            <li className="border-b border-rule py-1">Leave · Mr Verma</li>
            <li className="border-b border-rule py-1">Concession · 6-B</li>
            <li className="border-b border-rule py-1">Leave · Ms Rastogi</li>
          </ul>
        </div>
        <div>
          <p className="text-13 text-ink-2">This year so far</p>
          <div className="flex justify-between py-1 text-14">
            <span>Turnover</span>
            <span className="font-num tabular text-13">₹1.62 crore</span>
          </div>
          <div className="flex justify-between py-1 text-14">
            <span>Expenses</span>
            <span className="font-num tabular text-13">₹1.21 crore</span>
          </div>
        </div>
      </div>
    </MockSurface>
  );
}

/* ------------------------------------------------------------------ */
/* AI help                                                             */
/* ------------------------------------------------------------------ */

export function AiDrafts() {
  return (
    <MockSurface
      summary="an AI draft of a report-card remark waiting for the teacher to edit, and a flag that one student's Science marks have slipped."
      title="Drafts for Class 7-B"
      meta="For teacher review"
    >
      <p className="text-13 text-ink-2">Draft remark · Kabir Srivastava</p>
      <p className="mt-1 rounded-sm border border-dashed border-rule-strong p-3 text-14">
        Kabir has improved steadily in Maths this term. Reading more in Hindi will build his confidence.
      </p>
      <div className="mt-2 flex gap-2">
        <span className="flex h-8 flex-1 items-center justify-center rounded-sm border border-ink text-14 font-medium">Edit</span>
        <span className="flex h-8 flex-1 items-center justify-center rounded-sm bg-green text-14 font-medium text-paper">Use this</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-rule pt-3 text-14">
        <span>
          Rohan Bajpai · Science <span className="font-num text-13">72 → 58</span>
        </span>
        <Chip tone="warn">Slipping</Chip>
      </div>
      <p className="mt-2 text-13 text-ink-2">Families to call before 10 Jan: 6</p>
    </MockSurface>
  );
}

import { Stamp } from "@/components/Stamp";
import { Bar, MockSurface, Tick } from "@/components/mockups/parts";

/** Small mockups for the /a-school-day timeline. */

export function MiniAttendance() {
  const rows = ["Aarav Mishra", "Ishita Verma", "Kabir Srivastava"];
  return (
    <MockSurface summary="Class 5-A attendance, 38 of 40 present, marked offline and synced." title="Class 5-A · हाज़िरी" meta="Synced 7:58 am">
      <ul className="grid gap-2 text-14">
        {rows.map((r) => (
          <li key={r} className="flex items-center justify-between border-b border-rule pb-2">
            <span>{r}</span>
            <Tick />
          </li>
        ))}
      </ul>
      <p className="mt-3 flex justify-between text-14 font-semibold">
        <span>Present</span>
        <span className="font-num text-13">38 / 40</span>
      </p>
    </MockSurface>
  );
}

export function MiniAbsence() {
  return (
    <MockSurface summary="A WhatsApp message telling Ishita Verma's mother that Ishita is absent, and her reply that Ishita has fever." title="WhatsApp" meta="8:10 am">
      <p className="max-w-64 rounded-sm border border-rule bg-paper-2 p-3 text-14">Ishita Verma is absent today. Please reply if you know why.</p>
      <p className="mt-2 ml-auto max-w-56 rounded-sm border border-rule bg-card p-3 text-14">She has fever. She will come tomorrow.</p>
    </MockSurface>
  );
}

export function MiniReceipt() {
  return (
    <MockSurface summary="A fee receipt for ₹6,200 paid online at 11:00 am, stamped PAID." title="Fee receipt" meta={<span className="font-num">No. 1185</span>}>
      <div className="flex items-end justify-between gap-4">
        <div className="text-14">
          <p className="text-ink-2">Paid online, 11:00 am</p>
          <p className="mt-1 font-head text-32 font-semibold font-stretch-head">₹6,200</p>
        </div>
        <Stamp>Paid</Stamp>
      </div>
    </MockSurface>
  );
}

export function MiniReminder() {
  return (
    <MockSurface summary="Fee reminders sent to 46 families whose instalment is due on the 10th." title="Fee reminders" meta="4:00 pm">
      <p className="text-14">Instalment due 10 Jan</p>
      <p className="mt-1 flex items-baseline justify-between">
        <span className="font-head text-32 font-semibold font-stretch-head">46</span>
        <span className="text-14 text-ink-2">families reminded</span>
      </p>
      <Bar value={100} className="mt-3" />
    </MockSurface>
  );
}

export function MiniSummary() {
  return (
    <MockSurface summary="The principal's daily summary: 94% attendance, ₹1.8 lakh collected, two leave requests waiting." title="Today at school" meta="6:30 pm">
      <dl className="grid gap-2 text-14">
        <div className="flex justify-between border-b border-rule pb-2">
          <dt className="text-ink-2">Attendance</dt>
          <dd className="font-num text-13">94%</dd>
        </div>
        <div className="flex justify-between border-b border-rule pb-2">
          <dt className="text-ink-2">Collected</dt>
          <dd>₹1.8 lakh</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-2">Leave requests</dt>
          <dd className="font-num text-13">2 waiting</dd>
        </div>
      </dl>
    </MockSurface>
  );
}

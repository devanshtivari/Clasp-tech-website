import { RuledBackground } from "@/components/RuledBackground";
import { SampleLabel } from "@/components/SampleLabel";
import { Bar, Tick } from "@/components/mockups/parts";

const classes = [
  { name: "5-A", present: 38, strength: 40 },
  { name: "6-B", present: 41, strength: 43 },
  { name: "7-B", present: 36, strength: 39 },
  { name: "8-A", present: 40, strength: 42 },
  { name: "9-C", present: 37, strength: 40 },
];

/**
 * The principal's dashboard on a ruled register page. Every row is 32px, so
 * text sits on the ruling. Below 1024px the page ends in blank ruled rows for
 * the parent phone to rest on; from 1024px the phone sits in a wide left margin.
 *
 * With JS (and motion allowed) ticks fill in class by class, then the total gets
 * an ink tick on a marigold square while 94% counts up once. The static HTML
 * shows the final state.
 */
export function LiveRegister({ className = "" }: { className?: string }) {
  const tickStart = 350;
  const tickStep = 200;
  const totalDelay = tickStart + classes.length * tickStep + 150;
  return (
    <figure
      data-animate
      role="img"
      aria-label="Sample principal's dashboard: fees this month ₹18.4 lakh of ₹21.0 lakh, today 94% present, 3 leave requests waiting."
      className={`relative m-0 overflow-hidden rounded-frame border border-rule bg-card shadow-device ${className}`}
    >
      <RuledBackground id="hero-register-rule" margin={40} marginLg={132} />
      <div aria-hidden="true" className="relative pl-14 pr-4 xs:pr-6 lg:pl-36">
        <div className="flex h-16 items-end justify-between gap-3 pb-1">
          <span className="font-head text-20 font-semibold leading-8 font-stretch-head">Principal&apos;s dashboard</span>
          <SampleLabel className="pb-2 lg:hidden" />
        </div>

        <div className="flex h-8 items-center justify-between gap-3 text-14 text-ink-2">
          <span>Fees this month</span>
          <span className="font-num tabular text-13 text-ink-2">88%</span>
        </div>
        <div className="flex h-8 items-center whitespace-nowrap font-num tabular text-13 text-ink">₹18.4 lakh of ₹21.0 lakh</div>
        <div className="flex h-8 items-start pt-1">
          <Bar value={87.6} />
        </div>

        <div className="flex h-8 items-end justify-between pb-1 text-13 text-ink-2">
          <span>Class</span>
          <span>Present</span>
        </div>
        {classes.map((c, i) => (
          <div key={c.name} className="flex h-8 items-center justify-between">
            <span className="font-num text-13 text-ink">{c.name}</span>
            <span className="flex items-center gap-3">
              <span className="font-num tabular text-13 text-ink">
                {c.present}/{c.strength}
              </span>
              <span className="register-tick inline-flex" style={{ ["--delay" as string]: `${tickStart + i * tickStep}ms` }}>
                <Tick />
              </span>
            </span>
          </div>
        ))}

        <div className="flex h-16 items-center justify-between gap-3 border-t border-ink">
          <span className="whitespace-nowrap font-head text-20 font-semibold font-stretch-head">
            Today: <span className="register-count tabular" style={{ ["--delay" as string]: `${totalDelay - 800}ms` }} /> present
          </span>
          <span
            className="register-total-mark inline-flex size-8 shrink-0 items-center justify-center rounded-sm bg-marigold"
            style={{ ["--delay" as string]: `${totalDelay}ms` }}
          >
            <Tick tone="ink" className="size-5" />
          </span>
        </div>

        <div className="flex h-8 items-center text-14 text-ink">3 leave requests waiting</div>

        {/* Blank ruled rows: the phone rests here below 1024px. */}
        <div className="h-32 lg:hidden" />
        <div className="hidden h-8 items-center justify-end lg:flex">
          <SampleLabel />
        </div>
      </div>
    </figure>
  );
}

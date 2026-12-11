import { Fragment } from "react";
import { ComingTag } from "@/components/ComingTag";
import { PlanSwitcher } from "@/components/pricing/PlanSwitcher";
import { Tick } from "@/components/mockups/parts";
import { features, type Feature, type ModuleId } from "@/content/features";
import { plans } from "@/content/plans";
import { inr } from "@/lib/format";

const moduleNames: Record<ModuleId, string> = {
  fees: "Fees",
  attendance: "Attendance",
  exams: "Exams and report cards",
  communication: "Communication",
  staff: "Staff and payroll",
  office: "Office and records",
  principal: "The principal's view",
  ai: "AI help",
  apps: "Apps",
  transport: "Transport",
  service: "Service",
};

function Cell({ f, planId }: { f: Feature; planId: Feature["plans"][number] }) {
  if (f.plans.includes(planId)) {
    return (
      <span role="img" aria-label="Included" className="inline-flex">
        <Tick className="size-5" />
      </span>
    );
  }
  if (f.addonFor?.includes(planId)) return <span className="text-14 text-ink-2">Add-on</span>;
  return (
    <span role="img" aria-label="Not included" className="text-ink-2">
      –
    </span>
  );
}

/** Every feature as a row, plans as columns. Sticky header; one plan at a time on mobile. */
export function ComparisonTable() {
  const groups = Object.keys(moduleNames)
    .map((m) => ({ id: m as ModuleId, items: (features as readonly Feature[]).filter((f) => f.module === m) }))
    .filter((g) => g.items.length);
  const id = "compare-table";
  const col = "border-b border-rule px-2 py-3 text-center align-top md:px-4";
  const rowHead = "border-b border-rule py-3 pr-4 font-normal";
  return (
    <div>
      <div className="sticky-under-header z-10 -mx-4 bg-card px-4 py-3 md:hidden">
        <PlanSwitcher targetId={id} initial="pragati" plans={plans.map((p) => ({ id: p.id, name: p.name }))} />
      </div>
      <div id={id} data-show="pragati">
        <table className="w-full border-separate border-spacing-0 text-left text-16">
          <caption className="sr-only">Features in each plan</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky-under-header z-[5] border-b border-ink bg-card py-3 pr-4 text-14 font-medium text-ink-2">
                Feature
              </th>
              {plans.map((p) => (
                <th key={p.id} data-col={p.id} scope="col" className="sticky-under-header z-[5] w-1/5 border-b border-ink bg-card px-2 py-3 text-center align-bottom font-head text-20 font-semibold font-stretch-head md:px-4">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={rowHead}>Price per child per year</th>
              {plans.map((p) => (
                <td key={p.id} data-col={p.id} className={`${col} font-num text-14 tabular`}>{inr(p.perChild)}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={rowHead}>Minimum a year</th>
              {plans.map((p) => (
                <td key={p.id} data-col={p.id} className={`${col} font-num text-14 tabular`}>{inr(p.minimum)}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={rowHead}>WhatsApp alerts per child a month</th>
              {plans.map((p) => (
                <td key={p.id} data-col={p.id} className={`${col} font-num text-14 tabular`}>{p.whatsappPerChildMonth}</td>
              ))}
            </tr>
            {groups.map((g) => (
              <Fragment key={g.id}>
                <tr>
                  <th scope="colgroup" colSpan={4} className="border-b border-rule pt-8 pb-2 font-head text-20 font-semibold font-stretch-head">
                    {moduleNames[g.id]}
                  </th>
                </tr>
                {g.items.map((f) => (
                  <tr key={f.id} className="border-b border-rule">
                    <th scope="row" className={rowHead}>
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {f.label}
                        {f.status === "coming" && <ComingTag />}
                      </span>
                    </th>
                    {plans.map((p) => (
                      <td key={p.id} data-col={p.id} className={col}>
                        <Cell f={f} planId={p.id} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

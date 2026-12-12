import { Tick } from "@/components/mockups/parts";

type Cell = true | false | string;
const columns = ["Fees", "Marks and attendance", "Documents", "Salaries"];
const rows: { role: string; cells: Cell[] }[] = [
  { role: "Principal", cells: [true, true, true, true] },
  { role: "Admin", cells: ["View only", true, true, false] },
  { role: "Reception", cells: [true, false, true, false] },
  { role: "Teacher", cells: [false, "Own classes", false, false] },
  { role: "Parent", cells: ["Own child", "Own child", false, false] },
  { role: "Student", cells: [false, "Own only", false, false] },
];

function CellValue({ v }: { v: Cell }) {
  if (v === true)
    return (
      <span role="img" aria-label="Yes" className="inline-flex">
        <Tick tone="ink" className="size-4" />
      </span>
    );
  if (v === false)
    return (
      <span role="img" aria-label="No access" className="text-ink-2">
        –
      </span>
    );
  return <span>{v}</span>;
}

/** Who can see what, by role. */
export function RoleAccessTable({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table id={id} className="w-full border-collapse text-left text-14">
        <caption className="mb-3 text-left font-head text-20 font-semibold font-stretch-head">Who sees what</caption>
        <thead>
          <tr className="border-b border-ink align-bottom">
            <th scope="col" className="py-2 pr-2 font-normal text-ink-2">
              Role
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-1 py-2 font-medium sm:px-2">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.role} className="border-b border-rule align-top">
              <th scope="row" className="py-3 pr-2 font-medium">
                {r.role}
              </th>
              {r.cells.map((v, i) => (
                <td key={columns[i]} className="px-1 py-3 sm:px-2">
                  <CellValue v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

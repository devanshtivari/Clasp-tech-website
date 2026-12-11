import { existsSync } from "node:fs";
import path from "node:path";
import { b, isPlaceholder } from "@/lib/brand";

type Founder = { name: string; role: string; line: string; photo: string };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

/** True if the founder photo file exists in /public (checked at build time). */
export function hasPhoto(photo: string) {
  return existsSync(path.join(process.cwd(), "public", photo));
}

/**
 * Photo (square, 1px rule-strong border, 4px radius) if the file exists;
 * otherwise a compact 72×72 initials tile beside the name. No tile for names
 * still in square brackets.
 */
export function FounderCard({ founder, large = false }: { founder: Founder; large?: boolean }) {
  const photo = hasPhoto(founder.photo);
  const placeholder = isPlaceholder(founder.name);
  return (
    <article className={`grid gap-4 ${photo && large ? "" : "grid-cols-[auto_1fr] items-start"}`}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={founder.photo}
          alt={`${founder.name}, ${founder.role}`}
          width={large ? 320 : 72}
          height={large ? 320 : 72}
          loading="lazy"
          className={`aspect-square rounded-sm border border-rule-strong object-cover ${large ? "w-full max-w-80" : "size-18"}`}
        />
      ) : placeholder ? null : (
        <span aria-hidden="true" className="flex size-18 items-center justify-center rounded-sm border border-rule-strong bg-card font-head text-24 font-semibold text-green font-stretch-head">
          {initials(founder.name)}
        </span>
      )}
      <div className={placeholder && !photo ? "col-span-2" : ""}>
        <h3 className="font-head text-24 font-semibold font-stretch-head">{founder.name}</h3>
        <p className="text-14 text-ink-2">{founder.role}</p>
        <p className="mt-2 text-16">{b(founder.line)}</p>
      </div>
    </article>
  );
}

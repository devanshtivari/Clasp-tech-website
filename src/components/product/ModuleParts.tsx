import { readdirSync } from "node:fs";
import path from "node:path";
import { ComingTag } from "@/components/ComingTag";
import { SectionNumber } from "@/components/SectionNumber";
import { feature, type FeatureId } from "@/content/features";
import type { ProductModule } from "@/content/modules";
import { BRAND } from "@/lib/brand";

/** One module's number, title with its Hindi word, and promise. */
export function ModuleHead({ m, n, className = "" }: { m: ProductModule; n: number; className?: string }) {
  return (
    <div className={className}>
      <SectionNumber n={n} />
      <h2 id={`${m.id}-title`} className="mt-3 font-head text-32 font-semibold font-stretch-head md:text-44">
        {m.title}
        {m.hindi && (
          <>
            <span className="sr-only"> </span>
            <span lang="hi" className="ml-3 font-deva text-24 font-normal text-ink-2 md:text-32">
              {m.hindi}
            </span>
          </>
        )}
      </h2>
      <p className="mt-4 text-17 text-ink-2 md:text-20">{m.promise}</p>
    </div>
  );
}

/** The module's features as a hairline list; coming features carry their tag. */
export function ModuleFeatures({ m, className = "" }: { m: ProductModule; className?: string }) {
  return (
    <ul className={`border-t border-ink ${className}`}>
      {m.features.map((f) => {
        const id = (typeof f === "string" ? f : f.id) as FeatureId;
        const label = typeof f === "string" ? feature(id).label : f.label;
        const coming = feature(id).status === "coming";
        return (
          <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-rule py-3 text-16">
            <span>{label}</span>
            {coming && <ComingTag />}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Real product screenshots: PNG files in /public/product/ whose names start
 * with the module id (fees.png, fees-2.png, attendance.png …), read at build time.
 */
export function productShots(moduleId: string): string[] {
  try {
    return readdirSync(path.join(process.cwd(), "public", "product"))
      .filter((f) => f.toLowerCase().endsWith(".png") && f.toLowerCase().startsWith(moduleId))
      .sort()
      .map((f) => `/product/${f}`);
  } catch {
    return [];
  }
}

export function ProductShots({ m, className = "" }: { m: ProductModule; className?: string }) {
  const shots = productShots(m.id);
  if (!shots.length) return null;
  return (
    <div className={`grid gap-4 ${className}`}>
      {shots.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${m.title} in ${BRAND}, screen ${i + 1}`}
          loading="lazy"
          className="w-full rounded-frame border border-rule bg-card shadow-device"
        />
      ))}
    </div>
  );
}

import { site } from "@/config/site";

export const BRAND = site.brand.name;

/** Replace every {BRAND} in a copy string with the configured brand name. */
export function b(text: string): string {
  return text.replaceAll("{BRAND}", BRAND);
}

/** True while a name or value is still a square-bracket placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.includes("[") || value.includes("XXXX");
}

/** The takhti mark is drawn only for the default brand name. */
export const showMark = (BRAND as string) === "Takhti";

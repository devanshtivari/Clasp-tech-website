const inrFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const inrFormat2 = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** ₹1,49,999 (rounded to whole rupees, Indian grouping). */
export function inr(value: number): string {
  return `₹${inrFormat.format(Math.round(value))}`;
}

/** ₹8.25 (two decimals). */
export function inr2(value: number): string {
  return `₹${inrFormat2.format(value)}`;
}

/** 1,000 (Indian grouping, no symbol). */
export function num(value: number): string {
  return inrFormat.format(value);
}

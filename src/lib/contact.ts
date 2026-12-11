import { site } from "@/config/site";
import { b, isPlaceholder } from "@/lib/brand";

const c = site.contact;

export const phoneSet = !isPlaceholder(c.phoneHref) && c.phoneHref.length > 4;
export const whatsappSet = !isPlaceholder(c.whatsappNumber) && /^\d{10,15}$/.test(c.whatsappNumber);
export const emailSet = !isPlaceholder(c.email) && c.email.includes("@");

export const BOOK_HREF = "/book-a-visit/";

export const defaultWhatsappMessage = b("Hello {BRAND}, I'm from [school]. I'd like to book a visit.");

/** wa.me link with a prefilled message. Falls back to the booking page while the number is a placeholder. */
export function whatsappHref(message: string = defaultWhatsappMessage): string {
  if (!whatsappSet) return BOOK_HREF;
  return `https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const phoneHref = c.phoneHref;
export const phoneDisplay = c.phoneDisplay;
export const emailHref = `mailto:${c.email}`;

/** Placeholder contact values that suppress links, for the build report. */
export function unfilledContacts(): string[] {
  const out: string[] = [];
  if (!phoneSet) out.push(`contact.phoneHref (${c.phoneHref})`);
  if (!whatsappSet) out.push(`contact.whatsappNumber (${c.whatsappNumber})`);
  if (!emailSet) out.push(`contact.email (${c.email})`);
  return out;
}

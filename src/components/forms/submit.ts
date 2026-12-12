import { site } from "@/config/site";
import { isPlaceholder } from "@/lib/brand";
import { emailSet, phoneSet, whatsappSet } from "@/lib/contact";

/** 10 digits starting 6–9, after removing spaces, dashes and a +91 / 0 prefix. */
export function normalisePhone(raw: string): string {
  let d = raw.replace(/[\s()-]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  else if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return d;
}

export function phoneError(raw: string): string | undefined {
  if (!raw.trim()) return "Enter a mobile number.";
  if (!/^[6-9]\d{9}$/.test(normalisePhone(raw))) return "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";
  return undefined;
}

const endpoint = site.forms.endpoint;
const wa = site.contact.whatsappNumber;
const waReady = !isPlaceholder(wa) && /^\d{10,15}$/.test(wa);

export type SubmitResult = "sent" | "whatsapp" | "error" | "unconfigured";

/**
 * Endpoint set: POST JSON. Otherwise hand off to WhatsApp. window.open runs
 * synchronously in the submit handler (before any await), or browsers block it.
 */
export function submitLead(payload: Record<string, unknown>, whatsappText: string): SubmitResult | Promise<SubmitResult> {
  if (endpoint) {
    return fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then((r) => (r.ok ? "sent" : "error") as SubmitResult)
      .catch(() => "error" as SubmitResult);
  }
  if (!waReady) return "unconfigured";
  window.open(leadWhatsappUrl(whatsappText), "_blank", "noopener");
  return "whatsapp";
}

/** The prefilled WhatsApp link, also offered as a link in case a popup blocker stopped the window. */
export function leadWhatsappUrl(text: string): string {
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}

// Fallback lines name only the ways to reach us that are filled in site.ts.
const ways = [phoneSet && "call", whatsappSet && "WhatsApp", emailSet && "email"].filter((w): w is string => !!w);
const orList = (w: string[]) => (w.length < 2 ? w.join("") : `${w.slice(0, -1).join(", ")} or ${w[w.length - 1]}`);
const instead = ways.length ? ` Please ${orList(ways)} us instead.` : "";

export const ERROR_TEXT = ways.length ? `We couldn't send this. Please try again, or ${orList(ways)} us.` : "We couldn't send this. Please try again.";
export const unconfiguredText = (lead: string) => `${lead}${instead}`;
export const NOSCRIPT_TEXT = `This form needs JavaScript to send.${instead}`;

export const HANDOFF_TEXT = "One last step: press Send in WhatsApp. We'll call you within one working day.";

import { site } from "@/config/site";
import { isPlaceholder } from "@/lib/brand";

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
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(whatsappText)}`, "_blank", "noopener");
  return "whatsapp";
}

export const HANDOFF_TEXT = "One last step: press Send in WhatsApp. We'll call you within one working day.";

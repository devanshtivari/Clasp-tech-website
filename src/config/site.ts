/**
 * Single source of truth for names, contact details, proof and legal values.
 *
 * Placeholders in square brackets render visibly as typed, so they are easy to
 * spot before launch. Call, WhatsApp and email links whose value still contains
 * "[" or "XXXX" are not rendered (see src/lib/contact.ts).
 */
export const site = {
  brand: { name: "Takhti", tagline: "School software, set up in person." },
  // If the owners choose another name (e.g. "Clasp"), only this value changes.
  url: "https://example.com",
  contact: {
    phoneDisplay: "+91 [phone number]", phoneHref: "tel:+91XXXXXXXXXX",
    whatsappNumber: "91XXXXXXXXXX", // digits only, for wa.me links
    email: "[hello@yourdomain.com]",
    address: "[Office address], Kanpur, Uttar Pradesh",
    hours: "Mon–Sat, 9 am to 6 pm",
    enquiryReply: "We reply to new enquiries within one working day.",
    supportReply: "Schools using {BRAND} get a reply within 4 working hours, and within 2 hours from the 1st to the 10th of each month, when fees fall due.",
  },
  founders: [
    { name: "Devansh", role: "Co-founder, product and technology",
      line: "Six years building payment and finance software. He builds and runs {BRAND}.", photo: "/founders/devansh.jpg" },
    { name: "[Brother's name]", role: "Co-founder, schools and partnerships",
      line: "MBA from IIM Jammu, now a PhD scholar at IIM Lucknow, close to Kanpur. He visits your school and stays your contact.", photo: "/founders/brother.jpg" },
  ],
  proof: {
    liveSchools: null as number | null, // show "Running in N schools" only if set
    referenceSchools: [] as { name: string; city: string; quote?: string; person?: string; role?: string; permission: boolean }[],
  },
  onboardingWeeks: 2,
  forms: { endpoint: "" }, // empty → forms hand off to WhatsApp
  analytics: { ga4Id: "" },
  legal: { companyName: "[Company name] Private Limited", gstin: "", lastUpdated: "[date]" },
  social: { instagram: "", linkedin: "", youtube: "" },
} as const;

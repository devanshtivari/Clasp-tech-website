"use client";

import { useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/Button";
import { CheckboxGroup, Field, Honeypot, Select, TextArea } from "@/components/forms/fields";
import { SentPanel } from "@/components/forms/FormStatus";
import { ERROR_TEXT, HANDOFF_TEXT, NOSCRIPT_TEXT, leadWhatsappUrl, normalisePhone, phoneError, submitLead, unconfiguredText, type SubmitResult } from "@/components/forms/submit";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

const ROLES = ["Principal", "Owner or trustee", "Admin", "Other"];
const SIZES = ["Under 300", "300–600", "600–900", "900–1,500", "Over 1,500"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MAX_NOTE = 300;

type Values = { name: string; role: string; school: string; area: string; students: string; phone: string; days: string[]; note: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.role) e.role = "Choose your role.";
  if (!v.school.trim()) e.school = "Enter your school's name.";
  if (!v.area.trim()) e.area = "Enter the area and city.";
  const p = phoneError(v.phone);
  if (p) e.phone = p;
  if (v.note.length > MAX_NOTE) e.note = `Keep this to ${MAX_NOTE} characters.`;
  return e;
}

export function BookingForm() {
  const [v, setV] = useState<Values>({ name: "", role: "", school: "", area: "Kanpur", students: "", phone: "", days: [], note: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<SubmitResult | "idle" | "sending">("idle");
  const [sentName, setSentName] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Values>(k: K, value: Values[K]) => {
    const next = { ...v, [k]: value };
    setV(next);
    if (touched) setErrors(validate(next));
  };

  const done = (r: SubmitResult) => {
    setStatus(r);
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(true);
    const errs = validate(v);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSentName(v.name.trim());
    if (trap) return done("sent");
    const phone = normalisePhone(v.phone);
    const text = [
      `Hello ${site.brand.name}, I'd like to book a visit.`,
      `Name: ${v.name.trim()}`,
      `Role: ${v.role}`,
      `School: ${v.school.trim()}`,
      `Area: ${v.area.trim()}`,
      v.students && `Students: ${v.students}`,
      `Phone: +91 ${phone}`,
      v.days.length ? `Best days: ${v.days.join(", ")}` : "",
      v.note.trim() && `Note: ${v.note.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    // The conversion event fires only once the request was sent or handed to WhatsApp.
    const sent = (r: SubmitResult) => {
      if (r === "sent" || r === "whatsapp") track("book_visit_submit", { role: v.role, students: v.students || "not given" });
      done(r);
    };
    setWaUrl(leadWhatsappUrl(text));
    // No await before this call: the WhatsApp window must open inside the submit handler.
    const result = submitLead({ form: "book_visit", ...v, phone: `+91${phone}` }, text);
    if (typeof result === "string") sent(result);
    else {
      setStatus("sending");
      result.then(sent);
    }
  }

  if (status === "sent" || status === "whatsapp") {
    return (
      <SentPanel
        panelRef={statusRef}
        message={status === "sent" ? `Thank you, ${sentName}. We'll call you within one working day to fix a time.` : HANDOFF_TEXT}
        waUrl={status === "whatsapp" ? waUrl : undefined}
      />
    );
  }

  return (
    <>
      <noscript>
        <p className="text-17">{NOSCRIPT_TEXT}</p>
      </noscript>
      <form ref={formRef} noValidate onSubmit={onSubmit} className="needs-js relative grid gap-6" aria-describedby="book-required">
        <p id="book-required" className="text-14 text-ink-2">
          Fields marked * are needed.
        </p>
        <Field id="name" label="Your name" required autoComplete="name" value={v.name} error={errors.name} onChange={(e) => set("name", e.target.value)} />
        <Select id="role" label="Your role" required placeholder="Choose one" options={ROLES} value={v.role} error={errors.role} onChange={(e) => set("role", e.target.value)} />
        <Field id="school" label="School name" required autoComplete="organization" value={v.school} error={errors.school} onChange={(e) => set("school", e.target.value)} />
        <Field id="area" label="Area and city" required autoComplete="address-level2" value={v.area} error={errors.area} onChange={(e) => set("area", e.target.value)} />
        <Select id="students" label="Number of students" placeholder="Choose one" options={SIZES} value={v.students} onChange={(e) => set("students", e.target.value)} />
        <Field
          id="phone"
          label="Phone number"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          prefix="+91"
          hint="10 digits. We'll call this number to fix a time."
          value={v.phone}
          error={errors.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
        <CheckboxGroup legend="Best days for a visit" name="days" options={DAYS} values={v.days} onChange={(d) => set("days", d)} />
        <TextArea
          id="note"
          label="Anything we should know"
          maxLength={MAX_NOTE}
          hint={`${v.note.length} of ${MAX_NOTE} characters`}
          value={v.note}
          error={errors.note}
          onChange={(e) => set("note", e.target.value)}
        />
        <Honeypot value={trap} onChange={setTrap} />
        <div>
          <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
            {status === "sending" ? "Sending" : "Request a visit"}
          </button>
          <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
            {status === "error" && <p className="mt-4 text-16">{ERROR_TEXT}</p>}
            {status === "unconfigured" && <p className="mt-4 text-16">{unconfiguredText("Online booking isn't connected yet.")}</p>}
          </div>
        </div>
      </form>
    </>
  );
}

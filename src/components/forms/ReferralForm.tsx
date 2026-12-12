"use client";

import { useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/Button";
import { Field, Honeypot } from "@/components/forms/fields";
import { SentPanel } from "@/components/forms/FormStatus";
import { ERROR_TEXT, HANDOFF_TEXT, NOSCRIPT_TEXT, leadWhatsappUrl, normalisePhone, phoneError, submitLead, unconfiguredText, type SubmitResult } from "@/components/forms/submit";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

type Values = { yourName: string; yourSchool: string; yourPhone: string; theirSchool: string; theirPrincipal: string; theirPhone: string; told: boolean };
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.yourName.trim()) e.yourName = "Enter your name.";
  if (!v.yourSchool.trim()) e.yourSchool = "Enter your school's name.";
  const p1 = phoneError(v.yourPhone);
  if (p1) e.yourPhone = p1;
  if (!v.theirSchool.trim()) e.theirSchool = "Enter their school's name.";
  if (!v.theirPrincipal.trim()) e.theirPrincipal = "Enter their principal's name.";
  const p2 = phoneError(v.theirPhone);
  if (p2) e.theirPhone = p2;
  if (!v.told) e.told = "Please tell them first, then tick this box.";
  return e;
}

export function ReferralForm() {
  const [v, setV] = useState<Values>({ yourName: "", yourSchool: "", yourPhone: "", theirSchool: "", theirPrincipal: "", theirPhone: "", told: false });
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
    setSentName(v.yourName.trim());
    if (trap) return done("sent");
    const text = [
      `Hello ${site.brand.name}, I'd like to refer a school.`,
      `My name: ${v.yourName.trim()}`,
      `My school: ${v.yourSchool.trim()}`,
      `My phone: +91 ${normalisePhone(v.yourPhone)}`,
      `Their school: ${v.theirSchool.trim()}`,
      `Their principal: ${v.theirPrincipal.trim()}`,
      `Their phone: +91 ${normalisePhone(v.theirPhone)}`,
      "I've told them I'm sharing their number.",
    ].join("\n");
    // The conversion event fires only once the referral was sent or handed to WhatsApp.
    const sent = (r: SubmitResult) => {
      if (r === "sent" || r === "whatsapp") track("refer_submit", {});
      done(r);
    };
    setWaUrl(leadWhatsappUrl(text));
    // No await before this call: the WhatsApp window must open inside the submit handler.
    const result = submitLead(
      { form: "refer", ...v, yourPhone: `+91${normalisePhone(v.yourPhone)}`, theirPhone: `+91${normalisePhone(v.theirPhone)}` },
      text,
    );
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
        message={status === "sent" ? `Thank you, ${sentName}. We have your referral and will keep you posted.` : HANDOFF_TEXT}
        waUrl={status === "whatsapp" ? waUrl : undefined}
      />
    );
  }

  return (
    <>
      <noscript>
        <p className="text-17">{NOSCRIPT_TEXT}</p>
      </noscript>
      <form ref={formRef} noValidate onSubmit={onSubmit} className="needs-js relative grid gap-8">
        <p className="text-14 text-ink-2">All fields are needed.</p>
        <fieldset className="grid gap-6">
          <legend className="mb-4 font-head text-24 font-semibold font-stretch-head">About you</legend>
          <Field id="yourName" label="Your name" required autoComplete="name" value={v.yourName} error={errors.yourName} onChange={(e) => set("yourName", e.target.value)} />
          <Field id="yourSchool" label="Your school" required autoComplete="organization" value={v.yourSchool} error={errors.yourSchool} onChange={(e) => set("yourSchool", e.target.value)} />
          <Field id="yourPhone" label="Your phone" required type="tel" inputMode="tel" autoComplete="tel-national" prefix="+91" value={v.yourPhone} error={errors.yourPhone} onChange={(e) => set("yourPhone", e.target.value)} />
        </fieldset>
        <fieldset className="grid gap-6">
          <legend className="mb-4 font-head text-24 font-semibold font-stretch-head">About them</legend>
          <Field id="theirSchool" label="Their school" required autoComplete="off" value={v.theirSchool} error={errors.theirSchool} onChange={(e) => set("theirSchool", e.target.value)} />
          <Field id="theirPrincipal" label="Their principal's name" required autoComplete="off" value={v.theirPrincipal} error={errors.theirPrincipal} onChange={(e) => set("theirPrincipal", e.target.value)} />
          <Field id="theirPhone" label="Their phone" required type="tel" inputMode="tel" autoComplete="off" prefix="+91" value={v.theirPhone} error={errors.theirPhone} onChange={(e) => set("theirPhone", e.target.value)} />
        </fieldset>
        <div>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 text-17">
            <input
              type="checkbox"
              name="told"
              required
              checked={v.told}
              aria-invalid={errors.told ? true : undefined}
              aria-describedby={errors.told ? "told-error" : undefined}
              onChange={(e) => set("told", e.target.checked)}
              className="check"
            />
            I&apos;ve told them I&apos;m sharing their number
          </label>
          {errors.told && (
            <p id="told-error" className="mt-1 text-14 font-medium text-ink">
              {errors.told}
            </p>
          )}
        </div>
        <Honeypot value={trap} onChange={setTrap} />
        <div>
          <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
            {status === "sending" ? "Sending" : "Send referral"}
          </button>
          <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
            {status === "error" && <p className="mt-4 text-16">{ERROR_TEXT}</p>}
            {status === "unconfigured" && <p className="mt-4 text-16">{unconfiguredText("Online referrals aren't connected yet.")}</p>}
          </div>
        </div>
      </form>
    </>
  );
}

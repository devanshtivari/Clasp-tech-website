"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { MockPhone, PhoneBar } from "@/components/mockups/parts";

type Lang = "hi" | "en";

const copy = {
  hi: {
    child: "आरव मिश्रा · कक्षा 7-B",
    attendance: "आज की हाज़िरी:",
    present: "उपस्थित",
    fee: "फ़ीस बाक़ी ₹4,500",
    by: "10 जनवरी तक",
    pay: "अभी भरें",
    subject: "गणित",
    ptm: "PTM शनिवार, सुबह 10 बजे",
  },
  en: {
    child: "Aarav Mishra · Class 7-B",
    attendance: "Today:",
    present: "Present",
    fee: "Fee due ₹4,500",
    by: "by 10 Jan",
    pay: "Pay now",
    subject: "Maths",
    ptm: "PTM on Saturday, 10 am",
  },
} as const;

function Screen({ lang, hidden }: { lang: Lang; hidden: boolean }) {
  const t = copy[lang];
  const hi = lang === "hi";
  return (
    <div
      lang={hi ? "hi" : "en"}
      aria-hidden={hidden || undefined}
      className={`col-start-1 row-start-1 grid content-start gap-2 p-3 ${hi ? "font-deva" : ""} ${hidden ? "invisible" : ""}`}
    >
      <p className="text-14 font-semibold text-ink">{t.child}</p>
      <div className="flex items-center justify-between rounded-sm border border-rule px-3 py-2 text-14">
        <span className="text-ink-2">{t.attendance}</span>
        <span className="font-semibold text-ok">{t.present} ✓</span>
      </div>
      <div className="rounded-sm border border-rule px-3 py-2">
        <div className="text-14 font-semibold text-warn">{t.fee}</div>
        <div className="text-13 text-ink-2">{t.by}</div>
        <span className="mt-2 flex h-8 items-center justify-center rounded-sm bg-green text-14 font-medium text-paper">{t.pay}</span>
      </div>
      <div className="flex items-center justify-between rounded-sm border border-rule px-3 py-2 text-14">
        <span className="text-ink-2">{t.subject}</span>
        <span className="font-num tabular text-13 text-ink">
          78 <span aria-hidden="true">→</span> <span className="text-ok">86</span>
        </span>
      </div>
      <p className="px-1 text-13 text-ink-2">{t.ptm}</p>
    </div>
  );
}

/** The hero parent phone. Opens in Hindi; the toggle switches without layout shift. */
export function ParentPhone({ className = "" }: { className?: string }) {
  const [lang, setLang] = useState<Lang>("hi");
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-sm px-2 text-14 leading-none font-medium transition-colors ${l === "hi" ? "font-deva" : ""} ${lang === l ? "bg-ink text-paper" : "text-ink hover:bg-paper-2"}`}
    >
      {label}
    </button>
  );
  return (
    <MockPhone
      interactive
      summary="a parent's view for Aarav Mishra, Class 7-B: present today, fee of ₹4,500 due by 10 January, maths marks up from 78 to 86, PTM on Saturday at 10 am."
      className={className}
    >
      {/* Screen readers get the one-line summary and the language buttons, not every line. */}
      <div aria-hidden="true">
        <PhoneBar title={BRAND} sub="Parent" />
      </div>
      <div role="group" aria-label="Language" className="mx-3 mt-3 flex gap-1 rounded-sm border border-rule-strong p-1">
        {btn("hi", "हिंदी")}
        {btn("en", "English")}
      </div>
      {/* Both languages share one grid cell, so switching never changes the height. */}
      <div aria-hidden="true" className="grid">
        <Screen lang="hi" hidden={lang !== "hi"} />
        <Screen lang="en" hidden={lang !== "en"} />
      </div>
    </MockPhone>
  );
}

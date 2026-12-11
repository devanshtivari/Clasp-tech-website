import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buttonClass } from "@/components/Button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site } from "@/config/site";
import { emailHref, emailSet, phoneDisplay, phoneHref, phoneSet, whatsappHref, whatsappSet } from "@/lib/contact";

const icon = "mt-1 size-5 shrink-0 text-ink";

/** "Other ways to reach us": WhatsApp, call, email, address, hours. */
export function ContactPanel({ headingId = "reach-title" }: { headingId?: string }) {
  const c = site.contact;
  return (
    <aside aria-labelledby={headingId} className="rounded-sm border border-rule bg-card p-6 md:p-8">
      <h2 id={headingId} className="font-head text-24 font-semibold font-stretch-head md:text-32">
        Other ways to reach us
      </h2>
      {whatsappSet && (
        <a href={whatsappHref()} className={buttonClass("secondary", "md", "mt-6 w-full")}>
          <WhatsAppIcon className="size-5" />
          Prefer WhatsApp? Message us
        </a>
      )}
      <ul className="mt-6 grid gap-4 text-16">
        <li className="flex gap-3">
          <Phone aria-hidden="true" strokeWidth={1.5} className={icon} />
          {phoneSet ? (
            <a href={phoneHref} className="underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
              Call {phoneDisplay}
            </a>
          ) : (
            <span>{phoneDisplay}</span>
          )}
        </li>
        <li className="flex gap-3">
          <Mail aria-hidden="true" strokeWidth={1.5} className={icon} />
          {emailSet ? (
            <a href={emailHref} className="underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
              {c.email}
            </a>
          ) : (
            <span>{c.email}</span>
          )}
        </li>
        <li className="flex gap-3">
          <MapPin aria-hidden="true" strokeWidth={1.5} className={icon} />
          <span>{c.address}</span>
        </li>
        <li className="flex gap-3">
          <Clock aria-hidden="true" strokeWidth={1.5} className={icon} />
          <span>{c.hours}</span>
        </li>
      </ul>
      <p className="mt-6 border-t border-rule pt-4 text-14 text-ink-2">{c.enquiryReply}</p>
    </aside>
  );
}

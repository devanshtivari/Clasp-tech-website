import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonClass } from "@/components/Button";
import { Container } from "@/components/Container";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BOOK_HREF, phoneDisplay, phoneHref, phoneSet, whatsappHref, whatsappSet } from "@/lib/contact";

/** The --green-deep call-to-action band at the foot of every page. */
export function CtaBand({
  title,
  text,
  bookLabel = "Book a visit",
  contacts = false,
  id = "cta",
}: {
  title: string;
  text?: string;
  bookLabel?: string;
  /** Also offer WhatsApp and Call buttons (when configured). */
  contacts?: boolean;
  id?: string;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="on-green border-b border-green bg-green-deep py-16 text-paper lg:py-24">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id={`${id}-title`} className="font-head text-32 font-semibold font-stretch-head md:text-44">
            {title}
          </h2>
          {text && <p className="mt-4 text-17 text-paper-muted md:text-20">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link href={BOOK_HREF} className={buttonClass("on-dark", "lg")}>
            {bookLabel}
          </Link>
          {contacts && whatsappSet && (
            <a href={whatsappHref()} className={buttonClass("on-dark-secondary", "lg")}>
              <WhatsAppIcon className="size-5" />
              WhatsApp us
            </a>
          )}
          {contacts && phoneSet && (
            <a href={phoneHref} className={buttonClass("on-dark-secondary", "lg")}>
              <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
              Call {phoneDisplay}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}

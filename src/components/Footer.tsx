import Link from "next/link";
import { Logo } from "@/components/Logo";
import { footerNav } from "@/content/nav";
import { site } from "@/config/site";
import { BRAND } from "@/lib/brand";
import { emailHref, emailSet, phoneDisplay, phoneHref, phoneSet, whatsappHref, whatsappSet } from "@/lib/contact";

const socialLabels = { instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" } as const;

export function Footer() {
  const c = site.contact;
  const socials = (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).filter((k) => site.social[k]);
  const linkCls = "inline-flex min-h-11 items-center text-paper underline-offset-4 hover:underline";
  return (
    <footer id="site-footer" className="on-green bg-green-deep text-paper">
      <div className="mx-auto w-full max-w-site px-4 py-16 xs:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-4 text-17 text-paper-muted">{site.brand.tagline}</p>
            <p className="mt-6 text-16 text-paper">Serving schools in Kanpur and Lucknow</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h2 className="font-text text-14 font-medium text-paper-muted">{col.title}</h2>
                <ul className="mt-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} prefetch={false} className={linkCls}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-text text-14 font-medium text-paper-muted">Contact</h2>
            <address className="mt-3 grid gap-1 not-italic">
              {phoneSet ? (
                <a href={phoneHref} className={linkCls}>{phoneDisplay}</a>
              ) : (
                <span className="py-2">{phoneDisplay}</span>
              )}
              <a href={whatsappHref()} className={linkCls}>
                {whatsappSet ? "WhatsApp us" : "Book a visit"}
              </a>
              {emailSet ? (
                <a href={emailHref} className={linkCls}>{c.email}</a>
              ) : (
                <span className="py-2">{c.email}</span>
              )}
              <span className="pt-2 text-paper">{c.address}</span>
              <span className="text-paper-muted">{c.hours}</span>
            </address>
            {socials.length > 0 && (
              <ul className="mt-4 flex gap-4">
                {socials.map((k) => (
                  <li key={k}>
                    <a href={site.social[k]} className={linkCls} rel="noopener">
                      {socialLabels[k]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-green pt-6 text-14 text-paper-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legal.companyName}
            {site.legal.gstin ? ` · GSTIN ${site.legal.gstin}` : ""}
          </p>
          <p>{BRAND}. {site.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { buttonClass } from "@/components/Button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { mainNav } from "@/content/nav";
import { BRAND } from "@/lib/brand";
import { BOOK_HREF, phoneDisplay, phoneHref, phoneSet, whatsappHref, whatsappSet } from "@/lib/contact";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Hairline once scrolled; below 1024px hide on scroll down, return on scroll up.
  useEffect(() => {
    const html = document.documentElement;
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 2);
      if (y <= 64) html.dataset.header = "shown";
      else if (y > lastY + 6) html.dataset.header = "hidden";
      else if (y < lastY - 6) html.dataset.header = "shown";
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Close the sheet after navigation (state adjusted during render, not in an effect).
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <header
        className={`site-header sticky top-0 z-40 h-16 border-b bg-paper ${scrolled ? "border-rule" : "border-transparent"}`}
      >
        <div className="mx-auto flex h-full w-full max-w-site items-center justify-between gap-6 px-4 xs:px-6">
          <Link href="/" className="-mx-1 inline-flex min-h-12 items-center rounded-sm px-1" aria-label={`${BRAND}, home`}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={`inline-flex min-h-12 items-center rounded-sm px-3 text-16 transition-colors hover:text-ink ${current ? "font-medium text-ink underline decoration-ink decoration-2 underline-offset-8" : "text-ink-2"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="hidden lg:block">
            <Link href={BOOK_HREF} className={buttonClass("primary", "md")}>
              Book a visit
            </Link>
          </div>
          {/* Without JavaScript the sheet cannot open, so "Menu" jumps to the footer links. */}
          <noscript>
            <a href="#site-footer" className="-mr-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 text-16 font-medium lg:hidden">
              Menu
            </a>
          </noscript>
          <button
            ref={menuButtonRef}
            type="button"
            className="needs-js -mr-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 text-16 font-medium lg:hidden"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" strokeWidth={1.5} className="size-6" />
            Menu
          </button>
        </div>
      </header>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => {
          setOpen(false);
          menuButtonRef.current?.focus();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-transparent lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-rule px-4 xs:px-6">
            <Logo />
            <button
              type="button"
              className="-mr-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 text-16 font-medium"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="flex-1 overflow-y-auto px-4 xs:px-6">
            <ul>
              {[{ href: "/", label: "Home" }, ...mainNav].map((item) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex min-h-16 items-center font-head text-32 font-semibold font-stretch-head"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="grid shrink-0 gap-3 border-t border-rule px-4 pt-4 pb-[max(16px,env(safe-area-inset-bottom))] xs:px-6">
            <Link href={BOOK_HREF} onClick={() => setOpen(false)} className={buttonClass("primary", "lg", "w-full")}>
              Book a visit
            </Link>
            {(phoneSet || whatsappSet) && (
              <div className="grid grid-cols-2 gap-3">
                {phoneSet && (
                  <a href={phoneHref} className={buttonClass("secondary", "md", whatsappSet ? "" : "col-span-2")}>
                    <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
                    Call
                  </a>
                )}
                {whatsappSet && (
                  <a href={whatsappHref()} className={buttonClass("secondary", "md", phoneSet ? "" : "col-span-2")}>
                    <WhatsAppIcon className="size-5" />
                    WhatsApp
                  </a>
                )}
              </div>
            )}
            {!phoneSet && <p className="text-14 text-ink-2">{phoneDisplay}</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}

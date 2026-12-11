"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BOOK_HREF, phoneHref, phoneSet, whatsappHref, whatsappSet } from "@/lib/contact";

const HIDDEN_ON = ["/book-a-visit", "/refer"];

function isField(el: Element | null) {
  return !!el && el.matches("input, select, textarea, [contenteditable='true']");
}

/** Below 1024px: Call · WhatsApp · Book a visit. Appears after the first screen. */
export function StickyActionBar() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [typing, setTyping] = useState(false);
  const excluded = HIDDEN_ON.some((p) => pathname.startsWith(p));

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setPast(window.scrollY > window.innerHeight * 0.85);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const footer = document.getElementById("site-footer");
    const io = new IntersectionObserver(([e]) => setNearFooter(e.isIntersecting), { rootMargin: "0px 0px 120px 0px" });
    if (footer) io.observe(footer);

    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target as Element));
    const onFocusOut = () => requestAnimationFrame(() => setTyping(isField(document.activeElement)));
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [pathname]);

  if (excluded) return null;
  const show = past && !nearFooter && !typing;
  const cell = "flex h-14 items-center justify-center gap-2 text-16 font-medium";

  return (
    <nav
      aria-label="Quick contact"
      data-show={show}
      className="action-bar fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="flex divide-x divide-rule">
        {phoneSet && (
          <a href={phoneHref} className={`${cell} flex-1 text-ink`}>
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
            Call
          </a>
        )}
        {whatsappSet && (
          <a href={whatsappHref()} className={`${cell} flex-1 text-ink`}>
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
        )}
        <Link href={BOOK_HREF} className={`${cell} flex-[1.4] bg-green text-paper`}>
          Book a visit
        </Link>
      </div>
    </nav>
  );
}

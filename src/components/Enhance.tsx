"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Progressive enhancement for server-rendered markup:
 * - [data-animate] gets .is-in once it scrolls into view (draw-once effects).
 * - [data-swap] sections get the sticky mockup swap above 1024px.
 * - [data-spy] navs mark the link for the section in view.
 * - Clicks on wa.me and tel: links fire whatsapp_click / call_click.
 */
export function Enhance() {
  const pathname = usePathname();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animated = document.querySelectorAll<HTMLElement>("[data-animate]:not(.is-in)");
    if (reduce) {
      animated.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      animated.forEach((el) => io.observe(el));
      observers.push(io);
    }

    document.querySelectorAll<HTMLElement>("[data-swap]").forEach((root) => {
      const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-swap-step]"));
      const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-swap-panel]"));
      const setActive = (i: number) => panels.forEach((p, j) => p.toggleAttribute("data-current", j === i));
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setActive(steps.indexOf(e.target as HTMLElement));
          }
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      steps.forEach((s) => io.observe(s));
      observers.push(io);
    });

    document.querySelectorAll<HTMLElement>("[data-spy]").forEach((nav) => {
      const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
      const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            links.forEach((a) => {
              const on = a.hash === `#${e.target.id}`;
              if (on) {
                a.setAttribute("aria-current", "true");
                // Keep the active link visible in a horizontally scrolling nav, without moving the page.
                const scroller = a.closest<HTMLElement>("[data-spy-scroller]");
                if (scroller) {
                  const left = a.offsetLeft - scroller.offsetLeft;
                  if (left < scroller.scrollLeft || left + a.offsetWidth > scroller.scrollLeft + scroller.clientWidth) {
                    scroller.scrollTo({ left: Math.max(0, left - 16), behavior: reduce ? "auto" : "smooth" });
                  }
                }
              } else a.removeAttribute("aria-current");
            });
          }
        },
        { rootMargin: "-30% 0px -65% 0px" },
      );
      targets.forEach((t) => io.observe(t));
      observers.push(io);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const location = window.location.pathname;
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { location });
      else if (href.startsWith("tel:")) track("call_click", { location });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

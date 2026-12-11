import type { Metadata } from "next";
import { site } from "@/config/site";
import { b } from "@/lib/brand";

/** Per-page metadata with a canonical URL. Titles use " · " (never an em dash). */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const t = b(title);
  const d = b(description);
  return {
    title: t,
    description: d,
    alternates: { canonical: path },
    openGraph: { title: t, description: d, url: path, siteName: site.brand.name, locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title: t, description: d },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

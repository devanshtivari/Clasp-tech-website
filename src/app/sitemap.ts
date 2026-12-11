import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/pricing/", priority: 0.9 },
  { path: "/product/", priority: 0.9 },
  { path: "/book-a-visit/", priority: 0.9 },
  { path: "/a-school-day/", priority: 0.7 },
  { path: "/trust/", priority: 0.7 },
  { path: "/about/", priority: 0.6 },
  { path: "/refer/", priority: 0.5 },
  { path: "/privacy/", priority: 0.2 },
  { path: "/terms/", priority: 0.2 },
  { path: "/refund-policy/", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: absoluteUrl(r.path), changeFrequency: "monthly", priority: r.priority }));
}

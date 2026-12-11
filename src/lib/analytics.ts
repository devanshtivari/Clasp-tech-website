type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Fire a GA4 event. A no-op unless GA4 was loaded (site.analytics.ga4Id set). */
export function track(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

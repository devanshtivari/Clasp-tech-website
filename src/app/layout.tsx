import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { Analytics } from "@/components/Analytics";
import { Enhance } from "@/components/Enhance";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyActionBar } from "@/components/StickyActionBar";
import { site } from "@/config/site";
import { b } from "@/lib/brand";
import { absoluteUrl, ogImage } from "@/lib/seo";
import { emailSet, phoneSet } from "@/lib/contact";
import { tokens } from "@/lib/tokens";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: b("{BRAND} · School management software for Kanpur and Lucknow"),
    template: b("%s · {BRAND}"),
  },
  description: b(
    "{BRAND} is school management software for Kanpur and Lucknow schools: fees, attendance, marks and notices in one app for parents and one dashboard for you. Set up in person.",
  ),
  applicationName: site.brand.name,
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: { siteName: site.brand.name, locale: "en_IN", type: "website", url: "/", images: [ogImage] },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: tokens.paper,
  colorScheme: "light",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.brand.name,
  url: site.url,
  logo: absoluteUrl("/logo.svg"),
  slogan: site.brand.tagline,
  areaServed: [
    { "@type": "City", name: "Kanpur" },
    { "@type": "City", name: "Lucknow" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Kanpur", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  ...(phoneSet || emailSet
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
          ...(phoneSet ? { telephone: site.contact.phoneHref.replace("tel:", "") } : {}),
          ...(emailSet ? { email: site.contact.email } : {}),
        },
      }
    : {}),
};

// Runs before paint: marks the document as JS-enabled so draw-once effects can start hidden.
const jsFlag = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <JsonLd data={organization} />
      </head>
      <body className="min-h-dvh bg-paper text-ink">
        <a
          href="#main"
          className="sr-only-focusable left-4 top-4 z-50 rounded-sm bg-ink px-4 py-3 text-16 font-medium text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <StickyActionBar />
        <Enhance />
        <Analytics />
      </body>
    </html>
  );
}

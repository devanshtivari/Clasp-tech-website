import { Anek_Devanagari, Anek_Latin, Martian_Mono, Schibsted_Grotesk } from "next/font/google";

// Every family loads latin and latin-ext: ₹ (U+20B9) lives in latin-ext.

export const fontHeading = Anek_Latin({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-heading",
  display: "swap",
  adjustFontFallback: false,
});

export const fontBody = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: false,
});

export const fontMono = Martian_Mono({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// The hero phone opens in Hindi, so this one is preloaded.
export const fontHindi = Anek_Devanagari({
  subsets: ["devanagari", "latin", "latin-ext"],
  variable: "--font-hindi",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
});

export const fontVariables = [fontHeading, fontBody, fontMono, fontHindi].map((f) => f.variable).join(" ");

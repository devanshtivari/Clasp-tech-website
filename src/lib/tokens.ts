/**
 * Colour tokens as hex, for places that cannot read CSS variables:
 * the Open Graph image, generated icons and the viewport themeColor.
 * Keep in sync with :root in src/app/globals.css (same values).
 */
export const tokens = {
  paper: "#F6F5F0",
  paper2: "#ECEAE2",
  card: "#FFFFFF",
  ink: "#1B2430",
  ink2: "#4A5563",
  rule: "#D9D4C7",
  ruleStrong: "#857E70",
  green: "#123A63",
  greenDeep: "#0B1F3B",
  paperMuted: "#C9D6E5",
  marigold: "#E9A23B",
  redPen: "#B23A2A",
  ok: "#256B42",
  warn: "#8A5A10",
} as const;

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND, showMark } from "@/lib/brand";
import { OgMark } from "@/lib/og";
import { tokens } from "@/lib/tokens";

/** Square PNG icon: the takhti mark, or the brand initial on the brand colour if the brand is renamed. `rounded: false` for the home-screen icon. */
export async function iconImage(px: number, rounded = true) {
  const size = { width: px, height: px };
  // The brand initial is set in the heading font, like the wordmark.
  const heading = await readFile(join(process.cwd(), "src/assets/fonts/AnekLatin-SemiBold-87.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: showMark ? (rounded ? "transparent" : tokens.paper) : tokens.green, color: tokens.paper, fontFamily: "Anek", fontWeight: 600, fontSize: Math.round(px * 0.8), lineHeight: 1, borderRadius: rounded ? 4 : 0 }}>
        {showMark ? <OgMark width={Math.round(px * (rounded ? 0.69 : 0.53))} /> : BRAND.slice(0, 1)}
      </div>
    ),
    { ...size, fonts: [{ name: "Anek", data: heading, weight: 600, style: "normal" }] },
  );
}

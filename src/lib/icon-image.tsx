import { ImageResponse } from "next/og";
import { BRAND, showMark } from "@/lib/brand";
import { OgMark } from "@/lib/og";
import { tokens } from "@/lib/tokens";

/** Square PNG icon: the takhti mark, or the brand initial on green if the brand is renamed. */
export function iconImage(px: number) {
  const size = { width: px, height: px };
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: showMark ? "transparent" : tokens.green, color: tokens.paper, fontSize: Math.round(px * 0.69), borderRadius: 4 }}>
        {showMark ? <OgMark width={Math.round(px * 0.69)} /> : BRAND.slice(0, 1)}
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { BRAND, showMark } from "@/lib/brand";
import { OgMark } from "@/lib/og";
import { tokens } from "@/lib/tokens";

export const dynamic = "force-static";
const size = { width: 180, height: 180 };

/** 180×180 home-screen icon, served as /apple-touch-icon.png. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: showMark ? tokens.paper : tokens.green, color: tokens.paper, fontSize: 110 }}>
        {showMark ? <OgMark width={96} /> : BRAND.slice(0, 1)}
      </div>
    ),
    size,
  );
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { BRAND, showMark } from "@/lib/brand";
import { OgMark } from "@/lib/og";
import { tokens } from "@/lib/tokens";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src/assets/fonts");

/** The 1200×630 Open Graph image: brand colours and the home headline. Served as /og.png. */
export async function GET() {
  const [semibold, regular] = await Promise.all([
    readFile(join(fontDir, "AnekLatin-SemiBold-87.ttf")),
    readFile(join(fontDir, "AnekLatin-Regular-87.ttf")),
  ]);
  const lines = Array.from({ length: 19 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: tokens.paper, position: "relative", fontFamily: "Anek" }}>
        {lines.map((i) => (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 32 * (i + 1) - 1, height: 1, background: tokens.rule }} />
        ))}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 120, width: 1, background: tokens.rule }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 80px 0 160px", flexGrow: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {showMark && <OgMark width={36} />}
            <span style={{ fontSize: 44, fontWeight: 600, color: tokens.ink }}>{BRAND}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 72, fontSize: 96, fontWeight: 600, lineHeight: 1.05, color: tokens.ink, letterSpacing: -1 }}>
            <div style={{ display: "flex" }}>
              <span>Fees&nbsp;</span>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <span>on time.</span>
                <span style={{ height: 8, marginTop: -6, background: tokens.marigold, borderRadius: 4 }} />
              </span>
            </div>
            <span>Fewer calls from parents.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: tokens.greenDeep, color: tokens.paper, padding: "28px 80px 28px 160px", fontSize: 32 }}>
          <span>{site.brand.tagline}</span>
          <span style={{ color: tokens.paperMuted }}>Kanpur · Lucknow</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Anek", data: semibold, weight: 600, style: "normal" },
        { name: "Anek", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}

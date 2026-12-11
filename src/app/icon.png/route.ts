import { iconImage } from "@/lib/icon-image";

export const dynamic = "force-static";

/** 32×32 PNG icon, served as /icon.png. */
export function GET() {
  return iconImage(32);
}

import { iconImage } from "@/lib/icon-image";

export const dynamic = "force-static";

/** 180×180 home-screen icon, served as /apple-touch-icon.png (square: iOS rounds the corners). */
export function GET() {
  return iconImage(180, false);
}

import { iconImage } from "@/lib/icon-image";

export const dynamic = "force-static";

/** favicon.ico: one 32×32 PNG wrapped in an ICO container (supported by every current browser). */
export async function GET() {
  const png = new Uint8Array(await (await iconImage(32)).arrayBuffer());
  const header = new Uint8Array(22);
  const view = new DataView(header.buffer);
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, 1, true); // one image
  header[6] = 32; // width
  header[7] = 32; // height
  header[8] = 0; // palette
  header[9] = 0; // reserved
  view.setUint16(10, 1, true); // colour planes
  view.setUint16(12, 32, true); // bits per pixel
  view.setUint32(14, png.length, true); // image size
  view.setUint32(18, 22, true); // image offset
  const body = new Uint8Array(22 + png.length);
  body.set(header, 0);
  body.set(png, 22);
  return new Response(body, { headers: { "Content-Type": "image/x-icon" } });
}

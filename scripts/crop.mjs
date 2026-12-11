// Crop a region from a screenshot for close inspection: node scripts/crop.mjs in.jpg out.jpg top height
import sharp from "sharp";
const [, , input, output, top, height] = process.argv;
const meta = await sharp(input).metadata();
const t = Number(top), h = Math.min(Number(height), meta.height - t);
await sharp(input).extract({ left: 0, top: t, width: meta.width, height: h }).jpeg({ quality: 80 }).toFile(output);
console.log(`${output} ${meta.width}x${h}`);

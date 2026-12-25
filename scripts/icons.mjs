/**
 * Makes the site icons from assets/source/icon.svg (Google Search does not read SVG favicons).
 * Run: node scripts/icons.mjs
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const png = (size) =>
    sharp("assets/source/icon.svg", { density: 72 * (size / 96) * 2 }).resize(size, size).png().toBuffer();

/** ICO container around PNG images. */
function ico(images) {
    const header = Buffer.alloc(6 + 16 * images.length);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(images.length, 4);
    let offset = header.length;
    images.forEach(({ size, data }, i) => {
        const entry = 6 + 16 * i;
        header.writeUInt8(size, entry);
        header.writeUInt8(size, entry + 1);
        header.writeUInt16LE(1, entry + 4);
        header.writeUInt16LE(32, entry + 6);
        header.writeUInt32LE(data.length, entry + 8);
        header.writeUInt32LE(offset, entry + 12);
        offset += data.length;
    });
    return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size) })));
await Promise.all([
    writeFile("src/app/favicon.ico", ico(small)),
    writeFile("src/app/icon.png", await png(192)),
    writeFile("src/app/apple-icon.png", await png(180)),
    writeFile("public/images/logo.png", await png(512)),
]);

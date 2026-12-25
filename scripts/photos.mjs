/**
 * Cuts and colour-grades the web photos from assets/source.
 * Run: node scripts/photos.mjs
 * New photo? Put it in assets/source, change `source` and `crop` below and run it again,
 * so every picture on the site keeps the same light, warm look.
 */
import sharp from "sharp";

const photos = [
    { source: "studio.jpg", crop: [195, 180, 3700, 2775], size: [2400, 1800], out: "src/images/studio.webp" },
    { source: "studio.jpg", crop: [0, 0, 4032, 3024], size: [1600, 1200], out: "src/images/studio-cele.webp" },
    {
        // Already cut so that only Sára and her tools stay, the client is not shown.
        source: "sara.jpg",
        crop: [0, 0, 636, 848],
        out: "src/images/sara.webp",
        look: { lift: 0.8, saturation: 0.72, tint: 0.3, glow: 0.12 }, // daylight, strong colours
    },
    { source: "studio.jpg", crop: [195, 930, 3700, 1942], size: [1200, 630], out: "public/images/og-image.jpg" },
];

const look = {
    lift: 0.68, // gamma, lower opens the shadows more
    saturation: 0.86, // how much of the photo's own colour stays
    tint: 0.38, // how far colours move to the palette below
    glow: 0.16, // soft light over the whites
    palette: [
        [0, "#3f4030"],
        [0.35, "#a07a48"],
        [0.7, "#e8cda0"],
        [1, "#fdf8ee"],
    ],
};

const mix = (a, b, t) => a + (b - a) * t;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Palette colour for every brightness level 0-255. */
const ramp = Array.from({ length: 256 }, (_, level) => {
    const l = level / 255;
    const end = Math.max(1, look.palette.findIndex(([stop]) => stop >= l));
    const [from, a] = look.palette[end - 1];
    const [to, b] = look.palette[end];
    return rgb(a).map((value, i) => mix(value, rgb(b)[i], (l - from) / (to - from)));
});

async function render({ source, crop: [left, top, width, height], out, size, look: own }) {
    const { lift, saturation, tint, glow: glowOpacity } = { ...look, ...own };
    const [outWidth, outHeight] = size ?? [width, height];
    const { data, info } = await sharp(`assets/source/${source}`)
        .extract({ left, top, width, height })
        .resize(outWidth, outHeight, { kernel: "lanczos3" })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

    for (let i = 0; i < data.length; i += 3) {
        const pixel = [0, 1, 2].map((c) => 255 * (data[i + c] / 255) ** lift);
        const light = 0.299 * pixel[0] + 0.587 * pixel[1] + 0.114 * pixel[2];
        const tone = ramp[Math.round(light)];
        for (let c = 0; c < 3; c++) {
            data[i + c] = mix(mix(light, pixel[c], saturation), tone[c], tint);
        }
    }

    const graded = await sharp(data, { raw: info }).png({ compressionLevel: 1 }).toBuffer();
    const glow = await sharp(graded).blur(outWidth / 45).ensureAlpha(glowOpacity).png({ compressionLevel: 1 }).toBuffer();
    const lit = await sharp(graded).composite([{ input: glow, blend: "screen" }]).png({ compressionLevel: 1 }).toBuffer();

    let image = sharp(lit).removeAlpha();
    image = out.endsWith(".jpg") ? image.jpeg({ quality: 84, mozjpeg: true }) : image.webp({ quality: 88 });
    await image.toFile(out);
    console.log(out);
}

await Promise.all(photos.map(render));

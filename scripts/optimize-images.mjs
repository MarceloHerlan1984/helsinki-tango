#!/usr/bin/env node
/**
 * Reencoda las imágenes de public/ y src/assets/ en el lugar.
 *
 *   node scripts/optimize-images.mjs --dry     # sólo informa, no escribe
 *   node scripts/optimize-images.mjs           # escribe
 *
 * Las imágenes del proyecto están al tamaño original de cámara: hay JPEG de
 * 5 MB y un PNG de 1 MB que se muestra a 240 px de ancho. Eso hacía que la
 * página de bodas pesara 9,4 MB y la home 7,2 MB.
 *
 * DECISIÓN IMPORTANTE: se reencoda **en el mismo formato y con el mismo nombre**.
 * Convertir a WebP ahorraría algo más, pero obligaría a tocar cada `src` del
 * código; así el cambio es puramente de bytes y ninguna referencia se rompe.
 *
 * Los originales están versionados en git, así que se recuperan con
 * `git checkout -- public src/assets` si hiciera falta.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(import.meta.dirname, "..");
const DIRS = [path.join(ROOT, "public"), path.join(ROOT, "src", "assets")];
const DRY = process.argv.includes("--dry");

/** Ancho máximo por defecto: cubre pantallas grandes con margen de retina. */
const MAX_WIDTH = 1920;

/**
 * Anchos a medida para imágenes que se muestran mucho más chicas de lo que miden.
 * El logo del pie se renderiza con `w-60` (240 px): 480 alcanza para retina.
 */
const CUSTOM_WIDTH = {
  "public/footerimage.png": 480,
  "public/favicon-96x96.png": 96,
  "public/apple-touch-icon.png": 180,
  "public/og/default.png": 1200,
  "public/ogimage.png": 1200,
  "public/og-image.jpg": 1200,
};

/** Debajo de esto no vale la pena tocar nada. */
const MIN_BYTES = 60 * 1024;

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");
const kb = (n) => (n / 1024).toFixed(0).padStart(6) + " kB";

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.(jpe?g|png)$/i.test(e.name)) out.push(p);
  }
  return out;
}

async function optimize(file) {
  const before = fs.statSync(file).size;
  if (before < MIN_BYTES) return null;

  const key = rel(file);
  const targetWidth = CUSTOM_WIDTH[key] ?? MAX_WIDTH;
  // En Windows, pasarle la RUTA a sharp y después escribir ese mismo archivo
  // falla con "UNKNOWN: unknown error, open ...": libvips mantiene el archivo
  // abierto. Leyendo a un Buffer primero, sharp nunca toca el descriptor.
  const input = fs.readFileSync(file);
  const meta = await sharp(input).metadata();
  const width = Math.min(meta.width ?? targetWidth, targetWidth);

  let pipeline = sharp(input).rotate(); // respeta la orientación EXIF antes de redimensionar
  if ((meta.width ?? 0) > width) pipeline = pipeline.resize({ width, withoutEnlargement: true });

  const isPng = /\.png$/i.test(file);
  pipeline = isPng
    ? // Con alfa se mantiene PNG; sin alfa, la paleta comprime muchísimo mejor.
      pipeline.png({ quality: 80, compressionLevel: 9, palette: !meta.hasAlpha })
    : pipeline.jpeg({ quality: 78, mozjpeg: true, progressive: true });

  const buf = await pipeline.toBuffer();

  // Nunca empeorar: si el reencodeado pesa más, se deja el original.
  if (buf.length >= before) return { file: key, before, after: before, skipped: true };

  if (!DRY) fs.writeFileSync(file, buf);
  return { file: key, before, after: buf.length, width, origWidth: meta.width };
}

const files = DIRS.flatMap(walk);
let totalBefore = 0;
let totalAfter = 0;
const rows = [];

for (const f of files) {
  try {
    const r = await optimize(f);
    if (!r) continue;
    totalBefore += r.before;
    totalAfter += r.after;
    if (!r.skipped) rows.push(r);
  } catch (err) {
    console.error(`✗ ${rel(f)}: ${err.message}`);
  }
}

rows.sort((a, b) => b.before - b.after - (a.before - a.after));
for (const r of rows.slice(0, 20)) {
  const pct = Math.round((1 - r.after / r.before) * 100);
  const dim = r.origWidth && r.origWidth > r.width ? `  ${r.origWidth}→${r.width}px` : "";
  console.log(`${kb(r.before)} → ${kb(r.after)}  (-${String(pct).padStart(2)}%)  ${r.file}${dim}`);
}
if (rows.length > 20) console.log(`  … y ${rows.length - 20} más`);

console.log(
  `\n${DRY ? "[dry-run] " : ""}${rows.length} imagen(es): ` +
    `${(totalBefore / 1048576).toFixed(1)} MB → ${(totalAfter / 1048576).toFixed(1)} MB ` +
    `(-${Math.round((1 - totalAfter / totalBefore) * 100)}%)`,
);

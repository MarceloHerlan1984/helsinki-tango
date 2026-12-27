#!/usr/bin/env node
/**
 * Genera derivados WebP en varios anchos junto a cada imagen original.
 *
 *   node scripts/generate-image-variants.mjs --dry     # sólo informa
 *   node scripts/generate-image-variants.mjs           # escribe
 *   node scripts/generate-image-variants.mjs --only public/classes
 *
 * POR QUÉ HACE FALTA, SI YA CORRIÓ optimize-images.mjs
 *
 * Aquel script bajó cada archivo a un máximo de 1920 px y lo dejó en su formato
 * original. Sirvió, pero dejó intacto el problema más caro: la galería muestra
 * esas mismas fotos de 1920 px dentro de celdas de ~180 px en móvil. Medido en
 * Lighthouse, `/gallery` bajaba 415 kB para pintar `g1.jpg` en una celda de la
 * grilla. El navegador no puede arreglar eso solo: hay que ofrecerle tamaños.
 *
 * Por eso acá se generan derivados en 400/800/1600 px y en WebP, que el
 * componente `<Img>` sirve vía `<picture>` + `srcset`. El original queda tal
 * cual como fallback, así que ninguna referencia existente se rompe y el cambio
 * es reversible borrando los `-400.webp` y compañía.
 *
 * Nunca se agranda una imagen: si el original mide menos que el ancho pedido,
 * ese derivado se saltea.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(import.meta.dirname, "..");
const DRY = process.argv.includes("--dry");

const onlyIdx = process.argv.indexOf("--only");
const ONLY = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;

const DIRS = ONLY
  ? [path.resolve(ROOT, ONLY)]
  : [path.join(ROOT, "public"), path.join(ROOT, "src", "assets")];

/** Los anchos cubren: celda de grilla, media pantalla, y hero a pantalla completa. */
const WIDTHS = [400, 800, 1600];

/** Calidad de WebP. 72 es indistinguible a simple vista en fotos y pesa ~30 % de un JPEG q80. */
const QUALITY = 72;

const SOURCE_EXT = new Set([".jpg", ".jpeg", ".png"]);

/** Iconos y assets chicos donde un derivado no aporta nada. */
const SKIP = [
  /favicon/i,
  /apple-touch-icon/i,
  /web-app-manifest/i,
  /placeholder\.svg$/i,
  /^og/i,
];

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");

/**
 * Ruta pública tal como la pide el navegador: `public/classes/g1.jpg` -> `/classes/g1.jpg`.
 * Sólo tiene sentido para `public/`; lo de `src/assets/` lo resuelve Vite con hash.
 */
const publicUrl = (file) => {
  const r = rel(file);
  return r.startsWith("public/") ? r.slice("public".length) : null;
};

/**
 * Manifiesto que consume `<Img>`. Sin esto el componente tendría que adivinar
 * qué anchos existen, y un `srcset` que apunta a un 404 deja la foto rota: no
 * todas las imágenes llegan a 1600 px, varias ni a 800.
 */
const MANIFEST = path.join(ROOT, "src", "generated", "image-variants.json");

/**
 * Proporción de cada imagen del manifiesto. `<Img>` la usa para reservar el alto
 * antes de que llegue la foto y que el contenido de abajo no salte.
 */
const RATIOS = path.join(ROOT, "src", "generated", "image-ratios.json");

/** `foo.jpg` + 400 -> `foo-400.webp`, al lado del original. */
const variantPath = (file, width) => {
  const dir = path.dirname(file);
  const base = path.basename(file, path.extname(file));
  return path.join(dir, `${base}-${width}.webp`);
};

const isVariant = (file) => /-\d+\.webp$/.test(file);

async function main() {
  const files = DIRS.flatMap(walk).filter((f) => {
    const ext = path.extname(f).toLowerCase();
    if (!SOURCE_EXT.has(ext)) return false;
    if (isVariant(f)) return false;
    const base = path.basename(f);
    return !SKIP.some((re) => re.test(base));
  });

  let originalBytes = 0;
  let writtenBytes = 0;
  let written = 0;
  let skipped = 0;
  let upToDate = 0;
  const manifest = {};
  const ratios = {};

  for (const file of files) {
    const meta = await sharp(file).metadata();
    if (!meta.width) continue;
    originalBytes += fs.statSync(file).size;

    for (const width of WIDTHS) {
      // No agrandar: un derivado más ancho que el original pesa más y no se ve mejor.
      if (meta.width < width) {
        skipped++;
        continue;
      }
      const out = variantPath(file, width);
      const url = publicUrl(file);
      if (url) {
        (manifest[url] ??= []).push(width);
        ratios[url] = `${meta.width} / ${meta.height}`;
      }

      // Idempotente: si el derivado ya existe y es más nuevo que el original,
      // no se rehace. Así el paso de build cuesta ~1 min la primera vez y casi
      // nada en las siguientes.
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(file).mtimeMs) {
        upToDate++;
        continue;
      }

      const buf = await sharp(file)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toBuffer();

      writtenBytes += buf.length;
      written++;
      if (!DRY) fs.writeFileSync(out, buf);
    }
  }

  if (!DRY && !ONLY) {
    fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
    const sortKeys = (obj) => Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));
    const sorted = sortKeys(manifest);
    fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
    fs.writeFileSync(RATIOS, JSON.stringify(sortKeys(ratios), null, 2) + "\n");
    console.log(`manifiesto: ${rel(MANIFEST)} (${Object.keys(sorted).length} imágenes)`);
  }

  const mb = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
  console.log(`${DRY ? "[dry] " : ""}originales: ${files.length} (${mb(originalBytes)})`);
  console.log(`${DRY ? "[dry] " : ""}derivados : ${written} nuevos (${mb(writtenBytes)}), ${upToDate} ya al día, ${skipped} salteados por ser el original más chico`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

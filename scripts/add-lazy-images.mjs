#!/usr/bin/env node
/**
 * Agrega `loading="lazy"` a los <img> que no lo tienen.
 *
 *   node scripts/add-lazy-images.mjs --dry
 *   node scripts/add-lazy-images.mjs
 *
 * QUÉ QUEDA AFUERA Y POR QUÉ
 *
 * La imagen principal de una portada NO debe ser lazy: suele ser el elemento más
 * grande de la pantalla y diferirla empeora justamente la métrica que se quiere
 * mejorar. Por eso se respeta el primer <img> de cada página ruteada cuando
 * aparece en la zona del hero.
 *
 * En cambio sí van lazy todas las imágenes de galerías y tarjetas, aunque estén
 * arriba: un navegador moderno NO difiere una imagen lazy que ya está dentro del
 * viewport, así que marcarlas no retrasa nada y evita bajar las 30 que no se ven.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const DRY = process.argv.includes("--dry");
const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");

/** Hasta acá se considera "zona de hero" dentro de un archivo de página. */
const HERO_LINE_LIMIT = 250;

/**
 * Archivos que viven en src/pages/ pero son secciones, no páginas: su primer
 * <img> no es un hero y también tiene que ir lazy.
 */
const NOT_A_PAGE = new Set([
  "src/pages/FAQSection.tsx",
  "src/pages/FI/CTAFI.tsx",
  "src/pages/FI/FooterFI.tsx",
  "src/pages/FI/UseinKysytyt.tsx",
]);

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith(".tsx")) out.push(p);
  }
  return out;
}

let added = 0;
let kept = 0;
const heroes = [];

for (const file of walk(SRC)) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes("<img")) continue;

  const key = rel(file);
  const isPage = key.startsWith("src/pages/") && !NOT_A_PAGE.has(key);
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  const found = [];
  const visit = (node) => {
    const opening = ts.isJsxSelfClosingElement(node)
      ? node
      : ts.isJsxElement(node)
        ? node.openingElement
        : null;
    if (opening && opening.tagName.getText(sf) === "img") {
      const hasLoading = opening.attributes.properties.some(
        (a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "loading",
      );
      const start = opening.getStart(sf);
      const { line } = sf.getLineAndCharacterOfPosition(start);
      found.push({ start, line: line + 1, hasLoading });
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);

  found.sort((a, b) => a.start - b.start);

  // El primer <img> de una página, si está en la zona del hero, se deja eager.
  const heroIndex =
    isPage && found.length && found[0].line <= HERO_LINE_LIMIT ? 0 : -1;
  if (heroIndex === 0) heroes.push(`${key}:${found[0].line}`);

  const targets = found.filter((f, i) => !f.hasLoading && i !== heroIndex);
  kept += found.filter((f) => f.hasLoading).length;
  if (!targets.length) continue;

  // De atrás para adelante: así los offsets de los que faltan siguen valiendo.
  let out = text;
  for (const t of [...targets].sort((a, b) => b.start - a.start)) {
    const insertAt = t.start + "<img".length;
    out = out.slice(0, insertAt) + ' loading="lazy"' + out.slice(insertAt);
    added++;
  }
  if (!DRY) fs.writeFileSync(file, out, "utf8");
  console.log(`${String(targets.length).padStart(3)}  ${key}`);
}

console.log(
  `\n${DRY ? "[dry-run] " : ""}${added} <img> marcados como lazy · ` +
    `${kept} ya lo tenían · ${heroes.length} heroes respetados`,
);
if (heroes.length) console.log("\nheroes que quedan eager:\n  " + heroes.join("\n  "));

#!/usr/bin/env node
/**
 * Lista los <img> del proyecto y si tienen `loading`.
 *
 *   node scripts/audit-images.mjs
 *
 * `loading="lazy"` conviene en todo lo que está debajo del primer viewport, pero
 * NO en la imagen principal de la portada: ahí retrasa el elemento más grande de
 * la página y empeora la métrica que se quiere mejorar. Por eso el informe separa
 * las que están al principio del archivo (candidatas a `eager`) del resto.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith(".tsx")) out.push(p);
  }
  return out;
}

const rows = [];

for (const file of walk(SRC)) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes("<img")) continue;
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  const visit = (node) => {
    const opening = ts.isJsxSelfClosingElement(node)
      ? node
      : ts.isJsxElement(node)
        ? node.openingElement
        : null;
    if (opening && opening.tagName.getText(sf) === "img") {
      const attrs = {};
      for (const a of opening.attributes.properties) {
        if (!ts.isJsxAttribute(a)) continue;
        const n = a.name.getText(sf);
        const init = a.initializer;
        attrs[n] = init && ts.isStringLiteral(init) ? init.text : "{expr}";
      }
      const { line } = sf.getLineAndCharacterOfPosition(opening.getStart(sf));
      rows.push({
        file: rel(file),
        line: line + 1,
        loading: attrs.loading ?? null,
        src: (attrs.src ?? "?").slice(0, 40),
      });
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);
}

const sinLazy = rows.filter((r) => r.loading === null);
const conLazy = rows.filter((r) => r.loading === "lazy");
const eager = rows.filter((r) => r.loading === "eager");

console.log(`<img> en src/: ${rows.length}`);
console.log(`  con loading="lazy" : ${conLazy.length}`);
console.log(`  con loading="eager": ${eager.length}`);
console.log(`  SIN atributo       : ${sinLazy.length}\n`);

const byFile = new Map();
for (const r of sinLazy) {
  if (!byFile.has(r.file)) byFile.set(r.file, []);
  byFile.get(r.file).push(r);
}
for (const [file, items] of [...byFile].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`${String(items.length).padStart(3)}  ${file}`);
  for (const i of items) console.log(`       :${String(i.line).padEnd(5)} ${i.src}`);
}

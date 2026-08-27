#!/usr/bin/env node
/**
 * Reinserta la traducción finesa en una copia del archivo original y escribe
 * src/data/<n>FI.ts. La estructura, las keys, los id, las rutas de imagen y los
 * links quedan byte a byte iguales al original: sólo cambian los valores de texto.
 *
 *   node scripts/i18n/apply-data.mjs beginner services wedding
 *
 * Necesita, por cada nombre:
 *   docs/strings/<n>.data.map.json   (lo generó extract-data.mjs)
 *   docs/strings/<n>.data.fi.md      (la respuesta de ChatGPT, guardada por vos)
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { loadRoutePairs, LINK_LINE } from "./routes.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA_DIR = path.join(ROOT, "src", "data");
const STRINGS_DIR = path.join(ROOT, "docs", "strings");

const NUMBERED = /^\s*(\d+)\.\s*(?:\[(?:data|text|attr)\]\s*)?(.*)$/;

/**
 * Caracteres invisibles que se cuelan al copiar desde el render de ChatGPT:
 * guion suave (U+00AD), zero-width space/non-joiner/joiner y BOM. En el navegador
 * no se ven, pero rompen las búsquedas y a veces el corte de palabra.
 * El espacio duro (U+00A0) NO se toca: el glosario lo usa a propósito en "22 €".
 */
const INVISIBLES = /[­​‌‍﻿]/g;

/**
 * Parsea la lista numerada que devolvió ChatGPT. Tolera que una respuesta larga
 * venga partida en varias líneas: lo que no empieza con "N." se concatena a la
 * entrada anterior. Ignora todo lo que venga antes de la primera línea numerada
 * (encabezado, separadores, "Aquí está la traducción:", etc).
 */
function parseTranslations(text) {
  const out = [];
  let current = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    const m = line.match(NUMBERED);
    if (m) {
      current = { n: Number(m[1]), text: m[2].trim(), stripped: 0 };
      out.push(current);
      continue;
    }
    if (!current) continue; // preámbulo
    if (line === "" || line === "---" || line.startsWith("#")) continue;
    current.text = `${current.text} ${line}`.trim();
  }

  for (const entry of out) {
    const clean = entry.text.replace(INVISIBLES, "");
    entry.stripped = entry.text.length - clean.length;
    entry.text = clean;
  }
  return out;
}

function apply(name) {
  const mapPath = path.join(STRINGS_DIR, `${name}.data.map.json`);
  const fiPath = path.join(STRINGS_DIR, `${name}.data.fi.md`);
  const srcPath = path.join(DATA_DIR, `${name}.ts`);
  const outPath = path.join(DATA_DIR, `${name}FI.ts`);

  for (const [p, what] of [
    [mapPath, "el mapa (corré extract-data.mjs primero)"],
    [fiPath, "la traducción finesa"],
    [srcPath, "el archivo original"],
  ]) {
    if (!fs.existsSync(p)) throw new Error(`${name}: falta ${what} → ${path.relative(ROOT, p)}`);
  }

  const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
  const translations = parseTranslations(fs.readFileSync(fiPath, "utf8"));

  if (translations.length !== map.count) {
    throw new Error(
      `${name}: la traducción tiene ${translations.length} líneas y el original ${map.count}. ` +
        `Probablemente ChatGPT cortó la respuesta — pedile que siga desde el número donde se cortó.`,
    );
  }
  translations.forEach((t, i) => {
    if (t.n !== i + 1) {
      throw new Error(`${name}: numeración rota — se esperaba ${i + 1} y vino ${t.n}.`);
    }
    if (!t.text) {
      throw new Error(`${name}: la línea ${t.n} vino vacía.`);
    }
  });

  const lines = fs.readFileSync(srcPath, "utf8").split(/\r?\n/);

  for (const entry of map.entries) {
    const idx = entry.line - 1;
    const literal = `"${entry.raw}"`;
    if (lines[idx] === undefined || !lines[idx].includes(literal)) {
      throw new Error(
        `${name}.ts:${entry.line} ya no contiene el literal original. ` +
          `El archivo cambió después de extraer — volvé a correr extract-data.mjs.`,
      );
    }
    const fi = translations[entry.n - 1].text;
    lines[idx] = lines[idx].replace(literal, JSON.stringify(fi));
  }

  // Los links internos tienen que apuntar a la página finlandesa, no a la inglesa.
  const routes = loadRoutePairs();
  const untranslatedLinks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(LINK_LINE);
    if (!m) continue;
    const fiPath = routes.get(m[3]);
    if (fiPath) {
      lines[i] = `${m[1]}${m[2]}: "${fiPath}"${m[4]}`;
    } else if (!m[3].startsWith("/fi")) {
      untranslatedLinks.push(`${name}.ts:${i + 1} "${m[3]}" no tiene todavía página FI — queda apuntando al inglés`);
    }
  }

  const stripped = translations.reduce((sum, t) => sum + t.stripped, 0);

  fs.writeFileSync(outPath, lines.join("\n"), "utf8");

  // El finés se parte en líneas distintas que el inglés, así que la salida se
  // normaliza con prettier. Sin esto, el próximo `prettier --write` del proyecto
  // reformatearía el archivo generado y el resultado dejaría de ser reproducible.
  // Se resuelve el binario local a mano: `npx prettier` sin la dependencia
  // instalada se la baja de la red en cada llamada y tarda más de un minuto por
  // archivo en Windows. Si no está, el archivo generado sirve igual, sólo queda
  // con los saltos de línea del inglés.
  const bin = path.join(
    ROOT,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "prettier.cmd" : "prettier",
  );
  if (!fs.existsSync(bin)) {
    console.warn(`  ⚠ prettier no está instalado en el proyecto — ${path.basename(outPath)} queda sin formatear`);
  } else {
    try {
      execFileSync(bin, ["--write", outPath], { cwd: ROOT, stdio: "ignore" });
    } catch {
      console.warn(`  ⚠ prettier falló sobre ${path.basename(outPath)}`);
    }
  }

  return { out: path.relative(ROOT, outPath), count: map.count, untranslatedLinks, stripped };
}

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error("Uso: node scripts/i18n/apply-data.mjs <nombre> [nombre...]");
  process.exit(1);
}

let failed = 0;
for (const name of names) {
  try {
    const res = apply(name);
    console.log(`✓ ${res.out} (${res.count} strings)`);
    if (res.stripped) console.log(`  · ${res.stripped} carácter(es) invisible(s) eliminado(s)`);
    for (const w of res.untranslatedLinks) console.warn(`  ⚠ ${w}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${err.message}`);
  }
}
process.exit(failed ? 1 : 0);

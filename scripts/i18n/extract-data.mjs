#!/usr/bin/env node
/**
 * Extrae los strings traducibles de un archivo de src/data/*.ts a una lista
 * numerada lista para pegar en ChatGPT, junto con un mapa posicional que
 * apply-data.mjs usa después para reinsertar la traducción.
 *
 *   node scripts/i18n/extract-data.mjs beginner services wedding
 *
 * Produce, por cada nombre:
 *   docs/strings/<n>.data.strings.md   <- esto es lo que le pasás a ChatGPT
 *   docs/strings/<n>.data.map.json     <- sidecar interno, no lo toques
 */

import fs from "node:fs";
import path from "node:path";
import { TRANSLATABLE, KNOWN_SKIP } from "./keys.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA_DIR = path.join(ROOT, "src", "data");
const OUT_DIR = path.join(ROOT, "docs", "strings");

const KEY_INLINE = /^(\s*)([A-Za-z_$][\w$]*):\s*"((?:[^"\\]|\\.)*)"\s*,?\s*$/;
const KEY_ONLY = /^(\s*)([A-Za-z_$][\w$]*):\s*$/;
const VALUE_ONLY = /^\s*"((?:[^"\\]|\\.)*)"\s*,?\s*$/;

/** Convierte el literal tal como está en el .ts a texto plano. */
function unescape(raw) {
  try {
    return JSON.parse(`"${raw}"`);
  } catch {
    return raw.replace(/\\(["\\])/g, "$1");
  }
}

function extract(name) {
  const srcPath = path.join(DATA_DIR, `${name}.ts`);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`No existe ${path.relative(ROOT, srcPath)}`);
  }

  const lines = fs.readFileSync(srcPath, "utf8").split(/\r?\n/);
  const entries = [];
  const unmatched = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.includes("`")) {
      throw new Error(
        `${name}.ts:${i + 1} usa template literal; el extractor sólo soporta strings de una línea.`,
      );
    }

    const inline = line.match(KEY_INLINE);
    if (inline) {
      const key = inline[2];
      if (TRANSLATABLE.has(key)) {
        entries.push({ n: entries.length + 1, key, line: i + 1, raw: inline[3] });
      }
      continue;
    }

    const keyOnly = line.match(KEY_ONLY);
    if (keyOnly) {
      const key = keyOnly[2];
      if (!TRANSLATABLE.has(key)) continue;
      const next = lines[i + 1] ?? "";
      const value = next.match(VALUE_ONLY);
      if (!value) {
        unmatched.push(`${name}.ts:${i + 1} key "${key}" sin literal reconocible en la línea siguiente`);
        continue;
      }
      entries.push({ n: entries.length + 1, key, line: i + 2, raw: value[1] });
      i++; // la línea del valor ya quedó consumida
      continue;
    }

    // Aviso si aparece una key con valor string que no está ni en la allowlist
    // ni en la lista de "no traducir": puede ser texto nuevo que se nos escapa.
    const loose = line.match(/^\s*([A-Za-z_$][\w$]*):\s*["']/);
    if (loose && !TRANSLATABLE.has(loose[1]) && !KNOWN_SKIP.has(loose[1])) {
      unmatched.push(`${name}.ts:${i + 1} key desconocida "${loose[1]}" — revisá si hay que traducirla`);
    }
  }

  if (entries.length === 0) {
    throw new Error(`${name}.ts: no se extrajo ningún string.`);
  }

  const label = name.charAt(0).toUpperCase() + name.slice(1);
  const md = [
    `# ${label} (data) — strings to translate into Finnish`,
    "",
    `${entries.length} strings. Translate the text after each number.`,
    "Keep the numbering. Do not merge, split, reorder or drop any line.",
    "",
    "---",
    "",
    ...entries.map((e) => `${e.n}. [data] ${unescape(e.raw)}`),
    "",
  ].join("\n");

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${name}.data.strings.md`), md, "utf8");
  fs.writeFileSync(
    path.join(OUT_DIR, `${name}.data.map.json`),
    `${JSON.stringify({ source: `src/data/${name}.ts`, count: entries.length, entries }, null, 2)}\n`,
    "utf8",
  );

  return { name, count: entries.length, unmatched };
}

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error("Uso: node scripts/i18n/extract-data.mjs <nombre> [nombre...]");
  process.exit(1);
}

let warnings = 0;
for (const name of names) {
  const res = extract(name);
  console.log(`${res.name}.ts → docs/strings/${res.name}.data.strings.md (${res.count} strings)`);
  for (const w of res.unmatched) {
    warnings++;
    console.warn(`  ⚠ ${w}`);
  }
}
if (warnings) console.warn(`\n${warnings} aviso(s) — revisalos antes de traducir.`);

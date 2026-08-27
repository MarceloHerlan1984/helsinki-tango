#!/usr/bin/env node
/**
 * Genera src/pages/FI/<Fi>.tsx a partir de la página inglesa + la traducción.
 *
 *   node scripts/i18n/apply-page.mjs Milongas Events
 *
 * Necesita, por cada página:
 *   docs/strings/<Page>.page.map.json   (lo generó extract-page.mjs)
 *   docs/strings/<Page>.page.fi.md      (la respuesta de ChatGPT, guardada por vos)
 *
 * Sobre el archivo original aplica, además de la traducción:
 *   - renombre del componente y del export default (Milongas -> Milongat)
 *   - swap de los componentes que tienen gemelo FI (Header -> HeaderFI, etc.)
 *   - swap de los módulos de datos (@/data/milongas -> @/data/milongasFI)
 *   - remapeo de rutas internas a su gemela finlandesa (ROUTE_PAIRS)
 *
 * Todo se resuelve como reemplazos por OFFSET sobre el texto original, aplicados
 * de atrás para adelante para que un reemplazo no corra los offsets del siguiente.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { loadRoutePairs } from "./routes.mjs";
import { PAGE_PAIRS, COMPONENT_SWAPS } from "./pages.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PAGES_DIR = path.join(ROOT, "src", "pages");
const FI_DIR = path.join(PAGES_DIR, "FI");
const STRINGS_DIR = path.join(ROOT, "docs", "strings");

// El "↳" lo pone extract-page.mjs para marcar frases partidas; si ChatGPT lo
// devuelve tal cual, no tiene que terminar adentro de la página.
const NUMBERED = /^\s*(\d+)\.\s*(?:↳\s*)?(?:\[(?:text|attr|prop|data)\]\s*)?(.*)$/;

/**
 * Formatea con el prettier del proyecto. Se resuelve el binario local a mano:
 * `npx prettier` sin dependencia instalada se lo baja de la red en cada llamada
 * y tarda más de un minuto por archivo en Windows. Si no está, se avisa una vez
 * y se sigue: el archivo generado es válido igual, sólo queda con los saltos de
 * línea del inglés.
 */
const PRETTIER_BIN = path.join(
  ROOT,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "prettier.cmd" : "prettier",
);
let warnedNoPrettier = false;

function format(file) {
  if (!fs.existsSync(PRETTIER_BIN)) {
    if (!warnedNoPrettier) {
      warnedNoPrettier = true;
      console.warn(
        "  ⚠ prettier no está instalado en el proyecto — el archivo queda sin formatear.",
      );
    }
    return;
  }
  try {
    execFileSync(PRETTIER_BIN, ["--write", file], { cwd: ROOT, stdio: "ignore" });
  } catch {
    console.warn(`  ⚠ prettier falló sobre ${path.basename(file)}`);
  }
}

/** Mismos invisibles que apply-data.mjs: se cuelan al copiar del render de ChatGPT. */
const INVISIBLES = /[­​‌‍﻿]/g;

/** Rutas internas que hay que reapuntar a la página finlandesa. */
// "link" es la clave que usan los objetos de tarjetas ({ id, title, link }); las
// otras tres son atributos JSX. Van juntas porque el remapeo es el mismo.
const ROUTE_ATTRS = new Set(["to", "href", "path", "link"]);

function parseTranslations(text) {
  const out = [];
  let current = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    const m = line.match(NUMBERED);
    if (m) {
      const kind = (line.match(/[(text|attr|prop|data)]/) || [])[1] ?? null;
      current = { n: Number(m[1]), kind, text: m[2].trim(), stripped: 0 };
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

/**
 * Escapa el texto según dónde va a quedar. Adentro de un literal se escapan las
 * comillas; adentro de JSX hay que neutralizar `{`, `}`, `<` y `>`, que ahí son
 * sintaxis (una llave suelta rompe el parseo).
 */
function encode(kind, value) {
  if (kind === "text") {
    return value
      .replace(/[{}]/g, (c) => `{"${c}"}`)
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function collectRenames(sf, text, from, to) {
  const spans = [];
  const visit = (node) => {
    if (ts.isIdentifier(node) && node.text === from) {
      spans.push({ start: node.getStart(sf), end: node.getEnd(), text: to });
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);
  return spans;
}

function apply(pageName) {
  const pair = PAGE_PAIRS[pageName];
  if (!pair) throw new Error(`${pageName}: no está en PAGE_PAIRS (scripts/i18n/pages.mjs)`);

  const mapPath = path.join(STRINGS_DIR, `${pageName}.page.map.json`);
  const fiMdPath = path.join(STRINGS_DIR, `${pageName}.page.fi.md`);
  const srcPath = path.join(PAGES_DIR, `${pageName}.tsx`);
  const outPath = path.join(FI_DIR, `${pair.component}.tsx`);

  for (const [p, what] of [
    [mapPath, "el mapa (corré extract-page.mjs primero)"],
    [fiMdPath, "la traducción finesa"],
    [srcPath, "la página original"],
  ]) {
    if (!fs.existsSync(p)) {
      throw new Error(`${pageName}: falta ${what} → ${path.relative(ROOT, p)}`);
    }
  }

  const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
  const translations = parseTranslations(fs.readFileSync(fiMdPath, "utf8"));

  if (translations.length !== map.count) {
    throw new Error(
      `${pageName}: la traducción tiene ${translations.length} líneas y el original ${map.count}. ` +
        `Probablemente ChatGPT cortó la respuesta — pedile que siga desde el número donde se cortó.`,
    );
  }
  translations.forEach((t, i) => {
    if (t.n !== i + 1) {
      throw new Error(`${pageName}: numeración rota — se esperaba ${i + 1} y vino ${t.n}.`);
    }
    if (!t.text) throw new Error(`${pageName}: la línea ${t.n} vino vacía.`);
  });

  // El tag [text]/[attr]/[prop] de cada línea tiene que coincidir con el del mapa.
  // Es lo que detecta un desfase: si se insertó o se perdió una línea en el medio,
  // el conteo puede seguir dando bien y aun así cada traducción caer en el lugar
  // equivocado — un alt de foto con el texto de un párrafo, por ejemplo.
  const misaligned = [];
  map.entries.forEach((e, i) => {
    const got = translations[i]?.kind;
    if (got && got !== e.kind) misaligned.push(`#${e.n} el mapa dice [${e.kind}] y la traducción [${got}]`);
  });
  if (misaligned.length) {
    throw new Error(
      `${pageName}: la traducción está desfasada respecto del mapa ` +
        `(${misaligned.length} línea(s)). Primera: ${misaligned[0]}. ` +
        `Revisá si se insertó o se perdió una línea en el medio.`,
    );
  }

  const text = fs.readFileSync(srcPath, "utf8");
  const sf = ts.createSourceFile(
    `${pageName}.tsx`,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );

  const edits = [];

  // 1. Los textos traducidos, verificando que el original no haya cambiado.
  for (const entry of map.entries) {
    const actual = text.slice(entry.start, entry.end);
    if (actual !== entry.raw) {
      throw new Error(
        `${pageName}.tsx: el string #${entry.n} ya no está donde lo dejó el extractor ` +
          `(esperaba ${JSON.stringify(entry.raw.slice(0, 40))}, hay ${JSON.stringify(actual.slice(0, 40))}). ` +
          `La página cambió después de extraer — volvé a correr extract-page.mjs.`,
      );
    }
    edits.push({
      start: entry.start,
      end: entry.end,
      text: encode(entry.kind, translations[entry.n - 1].text),
    });
  }

  // 2. Renombre del componente (declaración, referencias y export default).
  edits.push(...collectRenames(sf, text, pageName, pair.component));

  // 3. Componentes con gemelo finlandés.
  const swapped = [];
  for (const [from, swap] of Object.entries(COMPONENT_SWAPS)) {
    if (!text.includes(`"${swap.from}"`)) continue;
    edits.push(...collectRenames(sf, text, from, swap.to));
    const at = text.indexOf(`"${swap.from}"`);
    edits.push({ start: at + 1, end: at + 1 + swap.from.length, text: swap.into });
    swapped.push(`${from} → ${swap.to}`);
  }

  // 4. Módulos de datos con gemelo finlandés, y rutas internas con gemela FI.
  const routes = loadRoutePairs();
  const pendingLinks = [];
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const spec = node.moduleSpecifier.text;

      // Los imports relativos se rompen al bajar un nivel: la página original vive
      // en src/pages/ y la generada en src/pages/FI/, así que "./FAQSection" deja
      // de resolver. Se recalcula la ruta contra el destino real. tsc no lo marca
      // (el bundler de producción sí), por eso hay que arreglarlo acá.
      if (spec.startsWith(".")) {
        const abs = path.resolve(PAGES_DIR, spec);
        let rel = path.relative(FI_DIR, abs).split(path.sep).join("/");
        if (!rel.startsWith(".")) rel = `./${rel}`;
        if (rel !== spec) {
          edits.push({
            start: node.moduleSpecifier.getStart(sf) + 1,
            end: node.moduleSpecifier.getEnd() - 1,
            text: rel,
          });
        }
      }
      const m = spec.match(/^@\/data\/([a-zA-Z]+)$/);
      if (m && fs.existsSync(path.join(ROOT, "src", "data", `${m[1]}FI.ts`))) {
        edits.push({
          start: node.moduleSpecifier.getStart(sf) + 1,
          end: node.moduleSpecifier.getEnd() - 1,
          text: `${spec}FI`,
        });
      }
    }
    // Las rutas no viven sólo en atributos JSX: las tarjetas de servicios las
    // llevan en objetos ({ id, title, link: "/classes" }) que después alimentan un
    // <Link to={item.link}>. Sin esto, una página finlandesa manda al inglés desde
    // adentro aunque el navbar esté bien.
    if (ts.isPropertyAssignment(node)) {
      const key = ts.isIdentifier(node.name) || ts.isStringLiteral(node.name) ? node.name.text : null;
      const init = node.initializer;
      if (key && ROUTE_ATTRS.has(key) && ts.isStringLiteral(init) && init.text.startsWith("/")) {
        const fiRoute = routes.get(init.text);
        if (fiRoute) {
          edits.push({
            start: init.getStart(sf) + 1,
            end: init.getEnd() - 1,
            text: fiRoute,
          });
        } else if (!init.text.startsWith("/fi")) {
          pendingLinks.push(`"${init.text}" no tiene página FI — queda apuntando al inglés`);
        }
      }
    }
    if (ts.isJsxAttribute(node) && ROUTE_ATTRS.has(node.name.getText(sf))) {
      const init = node.initializer;
      if (init && ts.isStringLiteral(init) && init.text.startsWith("/")) {
        const fiRoute = routes.get(init.text);
        if (fiRoute) {
          edits.push({
            start: init.getStart(sf) + 1,
            end: init.getEnd() - 1,
            text: fiRoute,
          });
        } else if (!init.text.startsWith("/fi")) {
          pendingLinks.push(`"${init.text}" no tiene página FI — queda apuntando al inglés`);
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);

  // De atrás para adelante, así los offsets de los que faltan siguen siendo válidos.
  edits.sort((a, b) => b.start - a.start);
  for (let i = 1; i < edits.length; i++) {
    if (edits[i].end > edits[i - 1].start) {
      throw new Error(
        `${pageName}: dos reemplazos se pisan en el offset ${edits[i].start}. ` +
          `Es un bug del script, no de la traducción.`,
      );
    }
  }

  let out = text;
  for (const e of edits) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }

  fs.mkdirSync(FI_DIR, { recursive: true });
  fs.writeFileSync(outPath, out, "utf8");

  format(outPath);

  const stripped = translations.reduce((sum, t) => sum + t.stripped, 0);
  return {
    out: path.relative(ROOT, outPath),
    count: map.count,
    route: pair.route,
    swapped,
    pendingLinks: [...new Set(pendingLinks)],
    // Sólo los avisos que siguen pendientes DESPUÉS de traducir. Los de "frase
    // partida" son para el traductor y ya quedaron resueltos en el .fi.md; repetirlos
    // acá sería ruido que tapa los que sí exigen tocar el archivo generado.
    manual: (map.warnings ?? []).filter(
      (w) => w.includes("traducilo a mano") || w.includes("revisá si hay que traducirlo"),
    ),
    stripped,
  };
}

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error("Uso: node scripts/i18n/apply-page.mjs <Página> [Página...]");
  process.exit(1);
}

let failed = 0;
for (const name of names) {
  try {
    const res = apply(name);
    console.log(`✓ ${res.out} (${res.count} strings) — registrá la ruta ${res.route}`);
    if (res.swapped.length) console.log(`  · ${res.swapped.join(", ")}`);
    if (res.stripped) console.log(`  · ${res.stripped} carácter(es) invisible(s) eliminado(s)`);
    for (const w of res.pendingLinks) console.warn(`  ⚠ ${w}`);
    for (const w of res.manual) console.warn(`  ⚠ a mano: ${w}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${err.message}`);
  }
}
process.exit(failed ? 1 : 0);

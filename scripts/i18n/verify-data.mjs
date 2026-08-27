#!/usr/bin/env node
/**
 * Comprueba la salud de los pares src/data/<n>.ts  ↔  src/data/<n>FI.ts.
 *
 *   node scripts/i18n/verify-data.mjs              # todos los pares que existan
 *   node scripts/i18n/verify-data.mjs beginner     # sólo uno
 *
 * Descubre solo los pares que existan, así que no hay lista que mantener.
 * Sale con código 1 si algo falla: sirve para CI o para un hook de pre-commit.
 *
 * Hace cuatro cosas:
 *
 *  1. PAR — que el archivo inglés y el finlandés no sean el mismo contenido, y que
 *     el inglés no contenga texto finlandés. Esto es lo que faltaba cuando
 *     rentStudio.ts quedó traducido en el lugar en vez de copiado: durante meses
 *     la página inglesa /rent sirvió la versión finlandesa entera y nada avisó.
 *
 *  2. MARCA — que el finlandés no decline "Tango Club Helsinki". El glosario
 *     (docs/i18n-glossary.md) exige la forma apositiva: "Tango Club Helsinki
 *     -studiolla", nunca "Tango Club Helsingissä".
 *
 *  3. ESTRUCTURA — que el FI tenga las mismas claves, el mismo orden, las mismas
 *     imágenes y los mismos ids que el original. Se compara por "esqueleto", no
 *     por líneas, así que correr prettier no rompe la comprobación.
 *
 *  4. LINKS — que el FI no apunte a una ruta inglesa que ya tiene gemela
 *     finlandesa registrada en ROUTE_PAIRS.
 */

import fs from "node:fs";
import path from "node:path";
import { loadRoutePairs, LINK_LINE } from "./routes.mjs";
import { TRANSLATABLE } from "./keys.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA_DIR = path.join(ROOT, "src", "data");

const routes = loadRoutePairs();

const read = (p) => fs.readFileSync(p, "utf8");
const lines = (p) => read(p).split(/\r?\n/);
/** Ignora finales de línea para que CRLF vs LF no cuente como diferencia. */
const normalise = (text) => text.replace(/\r\n/g, "\n");

/** Descubre los pares mirando qué archivos *FI.ts hay en src/data. */
function discoverPairs() {
  return fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith("FI.ts"))
    .map((f) => f.slice(0, -"FI.ts".length))
    .sort();
}

/** 1. El par no puede ser el mismo contenido, y el inglés no puede estar en finés. */
function checkPair(name, problems) {
  const enPath = path.join(DATA_DIR, `${name}.ts`);
  const fiPath = path.join(DATA_DIR, `${name}FI.ts`);

  if (!fs.existsSync(enPath)) {
    problems.push(`no existe el original src/data/${name}.ts`);
    return false;
  }

  const en = read(enPath);
  const fi = read(fiPath);

  if (normalise(en) === normalise(fi)) {
    problems.push(
      `${name}.ts y ${name}FI.ts tienen EXACTAMENTE el mismo contenido. ` +
        `Alguien tradujo el archivo en el lugar en vez de copiarlo: la página ` +
        `inglesa está sirviendo la versión finlandesa.`,
    );
    return false;
  }

  const finnishInEnglish = [];
  en.split(/\r?\n/).forEach((line, i) => {
    // Sólo dentro de literales: las rutas y los identificadores no llevan ä/ö.
    for (const m of line.matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
      if (/[äöÄÖ]/.test(m[1])) {
        finnishInEnglish.push(`  ${name}.ts:${i + 1}  ${m[1].slice(0, 70)}`);
      }
    }
  });
  if (finnishInEnglish.length) {
    problems.push(
      `${name}.ts (el archivo INGLÉS) contiene texto en finés:\n` +
        finnishInEnglish.join("\n"),
    );
  }

  return true;
}

/** 2. La marca nunca se declina en el archivo finlandés. */
function checkBrand(name, problems) {
  const fiLines = lines(path.join(DATA_DIR, `${name}FI.ts`));
  fiLines.forEach((line, i) => {
    // \w no cubre ä/ö, así que la terminación se lista explícitamente.
    const m = line.match(/Tango Club Helsingi[a-zA-ZäöåÄÖÅ]*/);
    if (m) {
      problems.push(
        `${name}FI.ts:${i + 1} declina la marca → "${m[0]}". ` +
          `Usá la forma apositiva: "Tango Club Helsinki -studiolla".`,
      );
    }
  });
}

/**
 * Reduce un archivo a su "esqueleto": misma estructura, pero con el contenido de
 * los textos traducibles y de los links internos reemplazado por un marcador, y
 * los espacios colapsados.
 *
 * Comparar esqueletos en vez de líneas hace la comprobación independiente del
 * formato. Hace falta porque el finés y el inglés no se parten igual: prettier
 * ajusta el salto según el largo del texto, así que dos archivos correctos
 * pueden tener distinta cantidad de líneas.
 */
function skeleton(text) {
  const keys = [...TRANSLATABLE].join("|");
  return text
    .replace(
      new RegExp(`\\b(${keys})\\s*:\\s*"(?:[^"\\\\]|\\\\.)*"`, "g"),
      '$1: "«texto»"',
    )
    .replace(
      /\b(link|href|to)\s*:\s*"(?:[^"\\]|\\.)*"/g,
      '$1: "«link»"',
    )
    .replace(/\s+/g, " ")
    .trim();
}

/** 3. El FI es el original con los textos traducidos y los links reapuntados. */
function checkStructure(name, problems) {
  const en = skeleton(read(path.join(DATA_DIR, `${name}.ts`)));
  const fi = skeleton(read(path.join(DATA_DIR, `${name}FI.ts`)));
  if (en === fi) return "revisado";

  // Localizar dónde divergen para que el mensaje sea accionable.
  const a = en.split(" ");
  const b = fi.split(" ");
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  problems.push(
    `la estructura del FI no coincide con el original ` +
      `(claves, orden, imágenes o ids). Primera diferencia:\n` +
      `    - ${a.slice(Math.max(0, i - 6), i + 8).join(" ")}\n` +
      `    + ${b.slice(Math.max(0, i - 6), i + 8).join(" ")}`,
  );
  return "revisado";
}

/** Los links del FI deben apuntar a la página finlandesa cuando exista. */
function checkLinks(name, problems) {
  const fiLines = lines(path.join(DATA_DIR, `${name}FI.ts`));
  fiLines.forEach((line, i) => {
    const m = line.match(LINK_LINE);
    if (!m) return;
    const fiPath = routes.get(m[3]);
    if (fiPath) {
      problems.push(
        `${name}FI.ts:${i + 1} apunta a la ruta inglesa "${m[3]}" ` +
          `teniendo gemela finlandesa "${fiPath}".`,
      );
    }
  });
}

function verify(name) {
  const problems = [];
  const fiPath = path.join(DATA_DIR, `${name}FI.ts`);
  if (!fs.existsSync(fiPath)) {
    return { problems: [`no existe src/data/${name}FI.ts`] };
  }

  const ok = checkPair(name, problems);
  checkBrand(name, problems);
  if (ok) {
    checkStructure(name, problems);
    checkLinks(name, problems);
  }
  return { problems };
}

const names = process.argv.slice(2);
const targets = names.length ? names : discoverPairs();

if (targets.length === 0) {
  console.error("No hay ningún par src/data/*FI.ts que verificar.");
  process.exit(1);
}

let failed = 0;
for (const name of targets) {
  try {
    const { problems } = verify(name);
    if (problems.length === 0) {
      console.log(`✓ ${name}`);
    } else {
      failed++;
      console.error(`✗ ${name}`);
      for (const p of problems) console.error(`    ${p}`);
    }
  } catch (err) {
    failed++;
    console.error(`✗ ${name}: ${err.message}`);
  }
}

console.log(
  failed
    ? `\n${failed} de ${targets.length} par(es) con problemas.`
    : `\n${targets.length} par(es) verificados.`,
);
process.exit(failed ? 1 : 0);

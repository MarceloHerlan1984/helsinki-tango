#!/usr/bin/env node
/**
 * Audita las etiquetas de SEO declaradas en el código, sin levantar el navegador.
 *
 *   node scripts/seo-audit.mjs
 *
 * Sale con código 1 si encuentra problemas, así que sirve para CI.
 *
 * Comprueba, sobre cada <SEO /> de src/pages:
 *
 *  1. LARGO      — títulos de más de 60 caracteres y descripciones fuera de
 *                  70–160: Google los corta o los reescribe.
 *  2. DUPLICADOS — dos páginas con el mismo título o la misma descripción
 *                  compiten entre sí en los resultados.
 *  3. PATH       — que el `path` coincida con la ruta real de App.tsx. Es lo que
 *                  alimenta la canonical y los hreflang: si apunta a otra página,
 *                  se le está diciendo a Google que el contenido es de otra URL.
 *  4. MARCA      — que el finés no decline "Tango Club Helsinki".
 *  5. COBERTURA  — rutas de App.tsx cuya página no renderiza <SEO>.
 *  6. SITEMAP    — rutas indexables que faltan en public/sitemap.xml.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES = path.join(ROOT, "src", "pages");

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

/** Props literales de cada <SEO ...>. Los que son expresiones se anotan aparte. */
function seoProps(file) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes("<SEO")) return [];
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];
  const visit = (node) => {
    const opening = ts.isJsxSelfClosingElement(node)
      ? node
      : ts.isJsxElement(node)
        ? node.openingElement
        : null;
    if (opening && opening.tagName.getText(sf) === "SEO") {
      const props = { dynamic: [] };
      for (const attr of opening.attributes.properties) {
        if (!ts.isJsxAttribute(attr)) continue;
        const name = attr.name.getText(sf);
        const init = attr.initializer;
        if (!init) {
          props[name] = true;
          continue;
        }
        if (ts.isStringLiteral(init)) props[name] = init.text;
        else if (ts.isJsxExpression(init) && init.expression && ts.isStringLiteral(init.expression))
          props[name] = init.expression.text;
        else props.dynamic.push(name);
      }
      found.push(props);
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);
  return found;
}

// --- rutas declaradas en App.tsx -------------------------------------------
const app = fs.readFileSync(path.join(ROOT, "src", "App.tsx"), "utf8");
const declaredPaths = new Set([...app.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]));
const routeByComponent = new Map();
// Cubre la forma en una línea y la que prettier parte en varias.
for (const m of app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)\s*\/>\}/g))
  routeByComponent.set(m[2], m[1]);
for (const m of app.matchAll(/<Route\s*\n\s*path="([^"]+)"\s*\n\s*element=\{<(\w+)\s*\/>\}/g))
  routeByComponent.set(m[2], m[1]);

const fileOfComponent = new Map();
for (const m of app.matchAll(/import (\w+) from "\.\/(pages\/[\w/]+)"/g))
  fileOfComponent.set(m[1], `src/${m[2]}.tsx`);

const routeOfFile = new Map();
for (const [comp, route] of routeByComponent) {
  const f = fileOfComponent.get(comp);
  if (f) routeOfFile.set(f, route);
}

// --- recolección ------------------------------------------------------------
const entries = [];
for (const f of walk(PAGES)) {
  for (const p of seoProps(f)) entries.push({ ...p, file: rel(f) });
}

const problems = [];
const push = (kind, msg) => problems.push(`${kind.padEnd(9)} ${msg}`);

const byTitle = new Map();
const byDesc = new Map();
// Se indexa por archivo, no por instancia: una página con varios <SEO> en
// ramas excluyentes (cargando / sin permiso / contenido) no es un duplicado.
const add = (map, key, value) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(value);
};

const BRAND_DECLINED = /Tango Club Helsingi[a-zA-ZäöåÄÖÅ]*/;

for (const s of entries) {
  if (typeof s.title === "string") {
    if (s.title.length > 60) push("LARGO", `${s.file} título de ${s.title.length} car.: "${s.title}"`);
    add(byTitle, s.title, s.file);
  }
  if (typeof s.description === "string") {
    if (s.description.length > 160)
      push("LARGO", `${s.file} descripción de ${s.description.length} car.`);
    if (s.description.length < 70)
      push("CORTO", `${s.file} descripción de ${s.description.length} car.: "${s.description}"`);
    add(byDesc, s.description, s.file);
  }

  const route = routeOfFile.get(s.file);
  if (typeof s.path === "string") {
    if (route && s.path !== route)
      push("PATH", `${s.file} declara path="${s.path}" pero su ruta es "${route}"`);
    if (!declaredPaths.has(s.path) && !s.path.includes(":"))
      push("PATH", `${s.file} declara path="${s.path}", que no existe en App.tsx`);
  }

  for (const key of ["title", "description"]) {
    const v = s[key];
    if (typeof v === "string" && BRAND_DECLINED.test(v))
      push("MARCA", `${s.file} (${key}) declina la marca: "${v.match(BRAND_DECLINED)[0]}"`);
  }
}

for (const [title, files] of byTitle)
  if (files.size > 1)
    push("DUPLICADO", `mismo título en ${[...files].join(" + ")}: "${title.slice(0, 60)}"`);
for (const [desc, files] of byDesc)
  if (files.size > 1)
    push("DUPLICADO", `misma descripción en ${[...files].join(" + ")}: "${desc.slice(0, 55)}…"`);

// --- cobertura: rutas sin <SEO> --------------------------------------------
const filesWithSeo = new Set(entries.map((e) => e.file));
for (const [file, route] of routeOfFile) {
  if (!filesWithSeo.has(file)) push("SIN SEO", `la ruta "${route}" (${file}) no renderiza <SEO>`);
}

// --- sitemap ----------------------------------------------------------------
const sitemapPath = path.join(ROOT, "public", "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const inSitemap = new Set(
    [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/"),
  );
  const noIndexFiles = new Set(entries.filter((e) => e.noIndex).map((e) => e.file));
  for (const [file, route] of routeOfFile) {
    if (noIndexFiles.has(file)) continue;
    if (route.includes("*") || route.includes(":") || route.startsWith("/admin")) continue;
    if (!inSitemap.has(route)) push("SITEMAP", `falta "${route}" en public/sitemap.xml`);
  }
}

const seoFiles = new Set(entries.map((e) => e.file)).size;
console.log(`Páginas con <SEO>: ${seoFiles}   ·   instancias: ${entries.length}`);
console.log(`Problemas: ${problems.length}\n`);
for (const p of problems.sort()) console.log("  " + p);

process.exit(problems.length ? 1 : 0);

#!/usr/bin/env node
/**
 * Corre Lighthouse sobre el build de producción y arma una tabla comparable.
 *
 *   npm run build
 *   # levantar el preview en :4173 (vite preview)
 *   node scripts/lighthouse-audit.mjs
 *   node scripts/lighthouse-audit.mjs --base http://localhost:4173 --label antes
 *
 * POR QUÉ ESTE SCRIPT Y NO `npx lighthouse` A MANO
 *
 * Los números de una corrida suelta no sirven para comparar: cambian entre
 * ejecuciones. Acá se corre siempre el mismo conjunto de páginas, con la misma
 * emulación (móvil, que es la que puntúa PageSpeed) y se guarda el JSON completo
 * en un archivo etiquetado, para poder diffear "antes" contra "después".
 *
 * OJO CON LOS NÚMEROS LOCALES
 *
 * Sin latencia de red ni CDN, el LCP local sale bastante mejor que el real. Sirve
 * para comparar dos builds entre sí, no como nota absoluta: para eso está
 * PageSpeed Insights sobre el sitio ya desplegado.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const lighthouse = (await import("lighthouse")).default;
const chromeLauncher = await import("chrome-launcher");

const args = process.argv.slice(2);
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = argOf("base", "http://localhost:4173");
const LABEL = argOf("label", "actual");
const OUT_DIR = argOf("out", path.join("reports", "lighthouse"));

/**
 * Las páginas que más pesan o más cambiaron.
 *
 * Son diez y no cuatro a propósito: con cuatro no se veía que `/gallery` era un
 * caso aparte (12,9 s de LCP contra ~4 s del resto), ni que páginas sin una sola
 * imagen como `/events` y `/milongas` ya arrancaban en 3,5 s. Ese piso sin fotos
 * es el dato que dice cuánto del problema es JavaScript y CSS, y cuánto imágenes.
 */
const PAGES = [
  { path: "/", name: "home EN" },
  { path: "/fi", name: "home FI" },
  { path: "/classes", name: "clases" },
  { path: "/events", name: "eventos" },
  { path: "/milongas", name: "milongas" },
  { path: "/gallery", name: "galería" },
  { path: "/wedding-dance-helsinki", name: "bodas" },
  { path: "/beginners", name: "principiantes" },
  { path: "/rent", name: "alquiler" },
  { path: "/about", name: "nosotros" },
];

const fmtMs = (v) => (v == null ? "—" : `${(v / 1000).toFixed(2)} s`);
const fmtCls = (v) => (v == null ? "—" : v.toFixed(3));
const pad = (s, n) => String(s).padEnd(n);
const padS = (s, n) => String(s).padStart(n);

/** Umbrales de Google para "bueno" / "necesita mejorar". */
const THRESHOLDS = {
  lcp: [2500, 4000],
  cls: [0.1, 0.25],
  tbt: [200, 600],
  fcp: [1800, 3000],
};
const verdict = (metric, value) => {
  const t = THRESHOLDS[metric];
  if (!t || value == null) return " ";
  return value <= t[0] ? "✓" : value <= t[1] ? "!" : "✗";
};

/** El nodo del elemento LCP, dentro del audit de descubrimiento (LH 13). */
const lcpNode = (lhr) => {
  const items = lhr.audits["lcp-discovery-insight"]?.details?.items ?? [];
  const node = items.find((i) => i.type === "node");
  return node ? (node.snippet ?? node.selector ?? null) : null;
};

/**
 * Las tres condiciones que Lighthouse le pide al recurso LCP. La tercera es la
 * que importa acá: confirma que la portada NO quedó marcada como lazy.
 */
const lcpChecks = (lhr) => {
  const items = lhr.audits["lcp-discovery-insight"]?.details?.items ?? [];
  const list = items.find((i) => i.type === "checklist")?.items;
  if (!list) return null;
  return Object.fromEntries(Object.entries(list).map(([k, v]) => [k, v.value]));
};

/** Elementos que movieron el layout, aplanando la lista anidada de LH 13. */
const shiftNodes = (lhr) => {
  const out = [];
  const walk = (d) => {
    if (!d || typeof d !== "object") return;
    if (Array.isArray(d.items))
      for (const i of d.items) {
        if (i.node?.snippet)
          out.push({ node: i.node.snippet.slice(0, 90), score: i.score ?? i.cumulativeLayoutShift });
        walk(i);
      }
    if (d.value) walk(d.value);
  };
  walk(lhr.audits["layout-shifts"]?.details);
  return out;
};

const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});

const results = [];
try {
  for (const page of PAGES) {
    const url = BASE + page.path;
    process.stdout.write(`  midiendo ${pad(page.name, 12)} `);
    const run = await lighthouse(
      url,
      { port: chrome.port, output: "json", logLevel: "error" },
      // Preset móvil: es el que usa PageSpeed para la nota que ve Google.
      undefined,
    );
    const lhr = run.lhr;
    const a = (id) => lhr.audits[id]?.numericValue ?? null;

    const row = {
      page: page.name,
      path: page.path,
      score: Math.round((lhr.categories.performance?.score ?? 0) * 100),
      seo: Math.round((lhr.categories.seo?.score ?? 0) * 100),
      a11y: Math.round((lhr.categories.accessibility?.score ?? 0) * 100),
      fcp: a("first-contentful-paint"),
      lcp: a("largest-contentful-paint"),
      cls: lhr.audits["cumulative-layout-shift"]?.numericValue ?? null,
      tbt: a("total-blocking-time"),
      bytes: a("total-byte-weight"),
      // Lighthouse 13 movió estos datos a los audits "insight": el elemento
      // LCP ya no vive en `largest-contentful-paint-element`.
      lcpElement: lcpNode(lhr),
      lcpChecks: lcpChecks(lhr),
      shifts: shiftNodes(lhr),
    };
    results.push(row);
    console.log(`perf ${padS(row.score, 3)}  LCP ${fmtMs(row.lcp)}  CLS ${fmtCls(row.cls)}`);

    fs.mkdirSync(path.join(OUT_DIR, LABEL), { recursive: true });
    const slug = page.path === "/" ? "home" : page.path.replace(/\//g, "-").replace(/^-/, "");
    fs.writeFileSync(path.join(OUT_DIR, LABEL, `${slug}.json`), run.report, "utf8");
  }
} finally {
  await chrome.kill();
}

console.log(`\n  ${LABEL}  ·  ${BASE}\n`);
console.log(
  `  ${pad("página", 14)}${padS("perf", 5)}  ${padS("LCP", 9)}   ${padS("CLS", 7)}   ${padS("TBT", 9)}   ${padS("peso", 9)}`,
);
console.log(`  ${"-".repeat(66)}`);
for (const r of results) {
  console.log(
    `  ${pad(r.page, 14)}${padS(r.score, 5)}  ${padS(fmtMs(r.lcp), 8)}${verdict("lcp", r.lcp)}  ${padS(fmtCls(r.cls), 6)}${verdict("cls", r.cls)}  ${padS(fmtMs(r.tbt), 8)}${verdict("tbt", r.tbt)}  ${padS((r.bytes / 1024 / 1024).toFixed(2) + " MB", 9)}`,
  );
}

console.log("\n  elemento LCP de cada página:");
for (const r of results) {
  const c = r.lcpChecks;
  const lazyOk = c ? (c.eagerlyLoaded ? "  no es lazy ✓" : "  ¡esta en lazy! ✗") : "";
  console.log(
    "    " + pad(r.page, 14) + (r.lcpElement ?? "-").slice(0, 76) + lazyOk,
  );
}

const conShifts = results.filter((r) => r.shifts.length);
if (conShifts.length) {
  console.log("\n  elementos que mueven el layout:");
  for (const r of conShifts) {
    console.log(`    ${r.page}:`);
    for (const s of r.shifts.slice(0, 4)) {
      console.log(`      ${(s.score ?? 0).toFixed(4)}  ${s.node}`);
    }
  }
} else {
  console.log("\n  ningún elemento registró salto de layout");
}

fs.writeFileSync(
  path.join(OUT_DIR, `${LABEL}.summary.json`),
  JSON.stringify({ label: LABEL, base: BASE, at: new Date().toISOString(), results }, null, 2),
  "utf8",
);
console.log(`\n  informes en ${path.join(OUT_DIR, LABEL)}/`);

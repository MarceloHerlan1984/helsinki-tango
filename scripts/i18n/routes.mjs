/**
 * Lee el mapa EN <-> FI desde src/config/i18nRoutes.ts sin necesidad de compilar
 * TypeScript. Se usa para reapuntar los `link:` de los archivos de datos FI a la
 * página finlandesa correspondiente.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");

export function loadRoutePairs() {
  const src = fs.readFileSync(
    path.join(ROOT, "src", "config", "i18nRoutes.ts"),
    "utf8",
  );
  const block = src.match(/ROUTE_PAIRS[^=]*=\s*\[([\s\S]*?)\n\];/);
  if (!block) throw new Error("No se pudo leer ROUTE_PAIRS de src/config/i18nRoutes.ts");

  const map = new Map();
  for (const m of block[1].matchAll(/en:\s*"([^"]+)"\s*,\s*fi:\s*"([^"]+)"/g)) {
    map.set(m[1], m[2]);
  }
  if (map.size === 0) throw new Error("ROUTE_PAIRS está vacío");
  return map;
}

/** Keys cuyo valor es una ruta interna del sitio. */
export const LINK_KEYS = new Set(["link", "href", "to"]);

export const LINK_LINE = /^(\s*)(link|href|to):\s*"(\/[^"]*)"(\s*,?\s*)$/;

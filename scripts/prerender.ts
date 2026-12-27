/**
 * Post-build prerendering for EVERY public route.
 *
 * Serves the just-built `dist/` folder locally, uses Puppeteer to render each
 * route (waiting for the network to go idle so client-side Sanity fetches have
 * resolved), then writes the resulting HTML to `dist/<route>/index.html`.
 *
 * Vercel serves static files before applying SPA rewrites, so crawlers that do
 * not execute JavaScript — Googlebot, GPTBot, ClaudeBot, PerplexityBot,
 * OAI-SearchBot — get real content instead of an empty root div.
 *
 * DE DÓNDE SALEN LAS RUTAS
 *
 * De las mismas dos fuentes que alimentan el sitemap:
 *   1. `public/sitemap.xml`, que `scripts/generate-sitemap.ts` escribe en el
 *      prebuild a partir de la lista estática + ROUTE_PAIRS (EN y FI).
 *   2. Una consulta en vivo a Sanity por cada slug de `event` y `milonga`.
 *
 * Nada de snapshots hardcodeados: un evento nuevo obtiene su entrada en el
 * sitemap y su página prerenderizada en el mismo build, sin tocar este archivo.
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { createClient } from "@sanity/client";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const PORT = 4321;
const CONCURRENCY = 4;

const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || "zos8z5hl";
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || "production";
const SANITY_API_VERSION = process.env.VITE_SANITY_API_VERSION || "2024-01-01";

async function routesFromSitemap(): Promise<string[]> {
  const file = path.resolve(__dirname, "../public/sitemap.xml");
  if (!existsSync(file)) return [];
  const xml = await readFile(file, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].replace(/^https?:\/\/[^/]+/, ""))
    .map((p) => (p === "" ? "/" : p));
}

async function routesFromSanity(): Promise<string[]> {
  const client = createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: false,
  });
  const [events, milongas] = await Promise.all([
    client.fetch<Array<{ path: string }>>(
      `*[_type == "event" && defined(slug.current)]{ "path": "/events/" + slug.current }`,
    ),
    client.fetch<Array<{ path: string }>>(
      `*[_type == "milonga" && defined(slug.current)]{ "path": "/milongas/" + slug.current }`,
    ),
  ]);
  return [...events, ...milongas].map((r) => r.path);
}

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

async function startStaticServer(port: number) {
  const indexHtml = await readFile(path.join(DIST, "index.html"));
  const server = createServer(async (req, res) => {
    try {
      const url = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(DIST, url);
      if (url.endsWith("/")) filePath = path.join(filePath, "index.html");
      if (existsSync(filePath) && !filePath.endsWith(path.sep)) {
        try {
          const data = await readFile(filePath);
          const ext = path.extname(filePath).toLowerCase();
          res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
          res.end(data);
          return;
        } catch {}
      }
      // SPA fallback
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(indexHtml);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  await new Promise<void>((r) => server.listen(port, r));
  return server;
}

async function renderRoute(browser: any, route: string) {
  const page = await browser.newPage();
  try {
    // Con movimiento reducido, AppearOnScroll deja todo visible: el HTML guardado
    // no lleva bloques en `opacity: 0` que dependan de JavaScript para verse.
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    // Give helmet a tick to flush any late head mutations.
    await new Promise((r) => setTimeout(r, 250));
    const html = await page.evaluate(() => {
      /**
       * Las hojas de fuentes de index.html se piden con `media="print"` y su
       * `onload` las pasa a `all`. Acá ese `onload` ya corrió, así que guardar
       * el DOM tal cual escribía `media="all"` en las páginas publicadas y las
       * fuentes volvían a bloquear el primer pintado. Se devuelve el valor
       * original antes de serializar.
       */
      document
        .querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][onload*="this.media"]')
        .forEach((link) => link.setAttribute("media", "print"));

      // Marca que lee src/lib/mountOverPrerender.ts para no borrar esta página.
      document.getElementById("root")?.setAttribute("data-prerendered", "");

      return "<!doctype html>\n" + document.documentElement.outerHTML;
    });
    if (/<link[^>]+media="all"[^>]+onload/.test(html)) {
      throw new Error("font stylesheet would block the first paint");
    }
    const outDir =
      route === "/" ? DIST : path.join(DIST, route.replace(/^\//, ""));
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), html, "utf8");
    console.log(`[prerender] ✓ ${route}`);
  } finally {
    await page.close();
  }
}

async function main() {
  if (!existsSync(path.join(DIST, "index.html"))) {
    console.error("[prerender] dist/index.html missing — run `vite build` first.");
    process.exit(1);
  }

  /**
   * `dist/index.html` deja de ser el shell del SPA: se sobrescribe con la home
   * ya renderizada. Por eso se guarda una copia intacta en `dist/app.html`, que
   * es a donde apunta el rewrite de Vercel para cualquier URL sin archivo
   * estático propio. Si el rewrite siguiera apuntando a `/index.html`, una URL
   * inexistente respondería 200 con el contenido de la home.
   */
  await writeFile(
    path.join(DIST, "app.html"),
    await readFile(path.join(DIST, "index.html")),
  );



  const [sitemapRoutes, sanityRoutes] = await Promise.all([
    routesFromSitemap(),
    routesFromSanity(),
  ]);
  const routes = [...new Set([...sitemapRoutes, ...sanityRoutes])];
  console.log(`[prerender] ${routes.length} routes to render`);

  const server = await startStaticServer(PORT);
  console.log(`[prerender] static server on http://localhost:${PORT}`);

  let browser;
  try {
    // PUPPETEER_EXECUTABLE_PATH permite usar un Chromium ya instalado
    // (útil para probar el prerender fuera de Vercel).
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath:
        process.env.PUPPETEER_EXECUTABLE_PATH || (await chromium.executablePath()),
      defaultViewport: chromium.defaultViewport,
      headless: true,
    });

  } catch (err) {
    console.warn(
      "[prerender] skipping — Chromium unavailable in this environment:",
      (err as Error).message,
    );
    server.close();
    return;
  }

  const queue = [...routes];
  const failures: Array<{ route: string; error: string }> = [];

  try {
    // Limited concurrency: 48+ pages at once tumba la máquina de build.
    await Promise.all(
      Array.from({ length: CONCURRENCY }, async () => {
        for (;;) {
          const route = queue.shift();
          if (!route) return;
          try {
            await renderRoute(browser, route);
          } catch (err) {
            failures.push({ route, error: (err as Error).message });
            console.error(`[prerender] ✗ ${route}: ${(err as Error).message}`);
          }
        }
      }),
    );
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length) {
    console.error(`[prerender] FAILED — ${failures.length} route(s) could not be rendered.`);
    process.exit(1);
  }

  console.log(`[prerender] done — ${routes.length} routes written.`);
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});

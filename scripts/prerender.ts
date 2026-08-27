/**
 * Post-build prerendering for SEO landing pages.
 *
 * Serves the just-built `dist/` folder locally, uses Puppeteer to render
 * each SEO route with react-helmet-async metadata applied, then writes
 * the resulting HTML to `dist/<slug>/index.html`.
 *
 * Vercel serves static files before applying SPA rewrites, so Googlebot
 * gets fully-populated <head> without executing JavaScript.
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");

/**
 * SÓLO rutas que existen de verdad en App.tsx.
 *
 * Acá había cinco slugs más —/private-tango-lessons-helsinki, /neotango-helsinki,
 * /milonga-helsinki, /tango-festival-helsinki y /corporate-tango-workshops-helsinki—
 * que nunca se rutearon. El prerender los visitaba igual, el router devolvía la
 * página 404 y ese 404 quedaba escrito como `dist/<slug>/index.html`.
 *
 * Eso es peor que no prerenderizar nada: Vercel sirve los archivos estáticos
 * antes de aplicar los rewrites, así que esas URLs respondían HTTP 200 con una
 * página de "no encontrado" adentro. Un soft-404 de manual. No llegaron a
 * indexarse porque salen con `noindex,nofollow`, pero se desplegaban igual.
 *
 * Antes de agregar un slug acá, verificá que tenga su <Route> en App.tsx.
 */
const ROUTES = [
  "/argentine-tango-helsinki",
  "/tango-classes-helsinki",
  "/beginner-tango-helsinki",
  "/tango-barre-helsinki",
  "/wedding-dance-helsinki",
];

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

async function main() {
  if (!existsSync(path.join(DIST, "index.html"))) {
    console.error("[prerender] dist/index.html missing — run `vite build` first.");
    process.exit(1);
  }

  const port = 4321;
  const server = await startStaticServer(port);
  console.log(`[prerender] static server on http://localhost:${port}`);

  let browser;
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      defaultViewport: chromium.defaultViewport,
      headless: true,
    });
  } catch (err) {
    console.warn("[prerender] skipping — Chromium unavailable in this environment:", (err as Error).message);
    server.close();
    return;
  }

  try {
    for (const route of ROUTES) {
      const page = await browser.newPage();
      const url = `http://localhost:${port}${route}`;
      console.log(`[prerender] → ${route}`);
      await page.goto(url, { waitUntil: "networkidle0", timeout: 45000 });
      // Give helmet a tick to flush any late head mutations.
      await new Promise((r) => setTimeout(r, 250));

      const html = await page.evaluate(() => {
        // Mark head tags injected client-side so hydration can dedupe if needed.
        return "<!doctype html>\n" + document.documentElement.outerHTML;
      });

      const outDir = path.join(DIST, route.replace(/^\//, ""));
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, "index.html"), html, "utf8");
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`[prerender] done — ${ROUTES.length} routes written.`);
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});

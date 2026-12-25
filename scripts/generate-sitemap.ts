// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Writes public/sitemap.xml with absolute URLs, including one entry per
// published Sanity event.

import { writeFileSync } from "fs";
import { resolve } from "path";
import { createClient } from "@sanity/client";
import { ROUTE_PAIRS } from "../src/config/i18nRoutes";

const BASE_URL = "https://www.tangoclubhelsinki.com";

const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || "zos8z5hl";
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || "production";
const SANITY_API_VERSION = process.env.VITE_SANITY_API_VERSION || "2024-01-01";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Only canonical, indexable, public pages belong here.
// Excluded on purpose: /registration, /privacy, /terms, 404
// (noindex) and the SEO landing slugs that have no content module yet
// (thin pages). /beginner-classes SI entra: su canonical apuntaba a
// /beginners y ahora se referencia a si misma, con titulo y descripcion
// propios, asi que es una pagina indexable por derecho propio.
const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/classes", changefreq: "weekly", priority: "0.9" },
  { path: "/events", changefreq: "weekly", priority: "0.9" },
  { path: "/milongas", changefreq: "weekly", priority: "0.9" },
  { path: "/rent", changefreq: "monthly", priority: "0.9" },
  { path: "/calendar", changefreq: "weekly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  {
    path: "/alejandro-herlan",
    changefreq: "monthly",
    priority: "0.9",
  },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/our-story", changefreq: "monthly", priority: "0.6" },
  { path: "/gallery", changefreq: "monthly", priority: "0.5" },
  { path: "/videos", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", changefreq: "yearly", priority: "0.5" },
  { path: "/learn-argentine-tango", changefreq: "monthly", priority: "0.9" },
  { path: "/beginners", changefreq: "monthly", priority: "0.8" },
  { path: "/beginner-classes", changefreq: "weekly", priority: "0.7" },
  { path: "/neotango", changefreq: "monthly", priority: "0.8" },
  { path: "/private-tango-lesson", changefreq: "monthly", priority: "0.8" },
  {
    path: "/corporate-entertainment-helsinki",
    changefreq: "monthly",
    priority: "0.8",
  },
  // SEO landing pages (only those with real, publish-ready content)
  ...[
    "argentine-tango-helsinki",
    "tango-barre-helsinki",
    "wedding-dance-helsinki",
  ].map((slug) => ({
    path: `/${slug}`,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
];

/**
 * Las URLs finlandesas salen de ROUTE_PAIRS, la misma fuente que alimenta los
 * hreflang y el selector de idioma. Antes eran una lista a mano y quedó
 * desactualizada: el sitemap anunciaba una sola página en finés ("/fi") cuando
 * ya existían veintiuna, así que Google no tenía cómo descubrir el resto.
 *
 * Cada gemela finlandesa hereda la prioridad de su par inglesa cuando esa par
 * está en la lista de arriba; si la inglesa se excluyó a propósito, la finlandesa
 * también queda afuera.
 */
const englishPriority = new Map(staticEntries.map((e) => [e.path, e]));

const finnishEntries: SitemapEntry[] = ROUTE_PAIRS.flatMap((pair) => {
  const twin = englishPriority.get(pair.en);
  if (!twin) return [];
  return [{
    path: pair.fi,
    changefreq: twin.changefreq,
    priority: twin.priority,
  }];
});

/** Páginas que sólo existen en finés, sin par en ROUTE_PAIRS. */
const finnishOnlyEntries: SitemapEntry[] = [
  { path: "/fi/paritanssikurssi", changefreq: "monthly", priority: "0.8" },
];

async function fetchEventEntries(): Promise<SitemapEntry[]> {
  if (!SANITY_PROJECT_ID) return [];
  try {
    const client = createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: SANITY_API_VERSION,
      useCdn: false,
      perspective: "published",
    });
    const events = await client.fetch<Array<{ _id: string; _updatedAt?: string; slug?: { current?: string } }>>(
      `*[_type == "event" && defined(slug.current) && coalesce(endDate, startDate) >= now()] | order(startDate asc) { _id, _updatedAt, slug }`,
    );
    return events.map((e) => ({
      path: `/events/${e.slug?.current ?? e._id}`,
      lastmod: e._updatedAt ? e._updatedAt.slice(0, 10) : undefined,
      changefreq: "weekly" as const,
      priority: "0.7",
    }));
  } catch (err) {
    console.warn("[sitemap] Sanity fetch failed:", err);
    return [];
  }
}

async function fetchMilongaEntries(): Promise<SitemapEntry[]> {
  if (!SANITY_PROJECT_ID) return [];
  try {
    const client = createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: SANITY_API_VERSION,
      useCdn: false,
      perspective: "published",
    });
    const milongas = await client.fetch<Array<{ _id: string; _updatedAt?: string; slug?: { current?: string } }>>(
      `*[_type == "milonga" && published == true && defined(slug.current) && (date + "T23:59:59Z") >= now()] | order(date asc) { _id, _updatedAt, slug }`,
    );
    return milongas
      .flatMap((m) => m.slug?.current ? [{
        path: `/milongas/${m.slug.current}`,
        lastmod: m._updatedAt ? m._updatedAt.slice(0, 10) : undefined,
        changefreq: "weekly" as const,
        priority: "0.7",
      }] : []);
  } catch (err) {
    console.warn("[sitemap] Sanity milongas fetch failed:", err);
    return [];
  }
}

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

(async () => {
  const [eventEntries, milongaEntries] = await Promise.all([fetchEventEntries(), fetchMilongaEntries()]);
  const all = [...staticEntries, ...finnishEntries, ...finnishOnlyEntries, ...eventEntries, ...milongaEntries];
  writeFileSync(resolve("public/sitemap.xml"), generateSitemap(all));
  console.log(
    `sitemap.xml written (${all.length} entries, ${finnishEntries.length} finnish, ${eventEntries.length} events, ${milongaEntries.length} milongas)`,
  );
})();

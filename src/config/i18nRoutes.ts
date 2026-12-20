/**
 * Central EN <-> FI route map.
 *
 * Every bilingual page must be registered here. It powers:
 *  - the language toggle in the header (Header / HeaderFI)
 *  - the hreflang alternates emitted by <SEO />
 *
 * Add a new entry the moment you create a Finnish twin of an English page.
 */

export type LocalePair = {
  /** English path, e.g. "/classes" */
  en: string;
  /** Finnish path, e.g. "/fi/tunnit" */
  fi: string;
};

export const ROUTE_PAIRS: LocalePair[] = [
  { en: "/", fi: "/fi" },
  { en: "/classes", fi: "/fi/tunnit" },
  { en: "/private-tango-lesson", fi: "/fi/yksityistunnit" },
  { en: "/rent", fi: "/fi/studion-vuokraus" },
  { en: "/studio-calendar", fi: "/fi/salin-saatavuus" },
  { en: "/our-story", fi: "/fi/historiamme" },
  { en: "/wedding-dance-helsinki", fi: "/fi/haatanssi" },
  { en: "/corporate-entertainment-helsinki", fi: "/fi/yritystilaisuudet" },
  { en: "/registration", fi: "/fi/ilmoittautuminen" },
  { en: "/privacy", fi: "/fi/tietosuojaseloste" },
  { en: "/terms", fi: "/fi/kayttoehdot" },
  { en: "/gallery", fi: "/fi/galleria" },
  { en: "/contact", fi: "/fi/yhteystiedot" },
  { en: "/videos", fi: "/fi/videot" },
  { en: "/beginner-classes", fi: "/fi/alkeiskurssit" },
  { en: "/events", fi: "/fi/tapahtumat" },
  { en: "/about", fi: "/fi/tietoa-meista" },
  { en: "/milongas", fi: "/fi/milongat" },
  { en: "/tango-barre-helsinki", fi: "/fi/tango-barre" },
  { en: "/services", fi: "/fi/palvelut" },
  { en: "/neotango", fi: "/fi/neotango" },
  { en: "/beginners", fi: "/fi/aloittelijat" },
];

/**
 * Planned Finnish slugs for pages that are not translated yet.
 * Keep them here so the naming stays consistent as pages get added:
 *
 *  /learn-argentine-tango                -> /fi/opi-argentiinalaista-tangoa
 *  /blog                                 -> /fi/blogi
 */

export type Locale = "en" | "fi";

const stripTrailingSlash = (path: string) => path.replace(/\/+$/, "") || "/";

export const localeOf = (path: string): Locale =>
  stripTrailingSlash(path) === "/fi" || path.startsWith("/fi/") ? "fi" : "en";

/**
 * Returns the counterpart of `path` in the other language,
 * or null when the current page has no translation yet.
 */
export const alternatePath = (path: string): string | null => {
  const current = stripTrailingSlash(path);
  const pair = ROUTE_PAIRS.find(
    (p) =>
      stripTrailingSlash(p.en) === current ||
      stripTrailingSlash(p.fi) === current,
  );
  if (!pair) return null;
  return localeOf(current) === "fi" ? pair.en : pair.fi;
};

/**
 * Both language versions of a path, when the page is bilingual.
 * Used by <SEO /> to emit hreflang alternates.
 */
export const alternatesFor = (path: string): LocalePair | null => {
  const current = stripTrailingSlash(path);
  return (
    ROUTE_PAIRS.find(
      (p) =>
        stripTrailingSlash(p.en) === current ||
        stripTrailingSlash(p.fi) === current,
    ) ?? null
  );
};

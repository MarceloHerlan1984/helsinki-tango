import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { alternatesFor } from "@/config/i18nRoutes";

/**
 * Etiquetas de <head> por página: título, descripción, canonical, hreflang,
 * Open Graph, Twitter y JSON-LD.
 *
 * Escribe el <head> directamente en un efecto, sin react-helmet-async. La
 * versión de Helmet que tenía el proyecto montaba bien y recibía los props
 * correctos, pero no llegaba a insertar una sola etiqueta: el <head> de toda la
 * web quedaba sin description, sin canonical, sin Open Graph, sin JSON-LD y sin
 * hreflang, tanto en inglés como en finés. Lo único que sostenía los títulos era
 * un `document.title = "..."` copiado a mano en trece páginas, que además pisaba
 * al <SEO> cuando ambos existían en la misma página.
 *
 * Manejar las etiquetas a mano son unas cuarenta líneas y elimina la dependencia
 * entera. React 18 no eleva <title>/<meta> al head por sí solo (eso llega recién
 * con React 19), así que el efecto imperativo es la forma correcta acá.
 */

type SEOProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, any> | Record<string, any>[];
  noIndex?: boolean;
};

const SITE_URL = "https://www.tangoclubhelsinki.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default.png`;

/**
 * Marca cada etiqueta que administra este componente, para poder distinguirlas
 * de las que ya vienen en index.html (favicons, viewport, fuentes).
 */
const MANAGED = "data-seo";

type TagSpec = {
  tag: "meta" | "link" | "script";
  attrs: Record<string, string>;
  text?: string;
};

function buildTags(input: {
  title: string;
  description: string;
  url: string;
  image: string;
  type: string;
  locale: "fi_FI" | "en_US";
  alternates: { en: string; fi: string } | null;
  ldArray: Record<string, any>[];
  noIndex: boolean;
}): TagSpec[] {
  const { title, description, url, image, type, locale, alternates, ldArray, noIndex } = input;

  const tags: TagSpec[] = [
    { tag: "meta", attrs: { name: "description", content: description } },
    { tag: "link", attrs: { rel: "canonical", href: url } },
  ];

  // Los hreflang salen del mapa central EN <-> FI, así que una página sólo
  // anuncia su traducción cuando esa traducción existe de verdad.
  if (alternates) {
    tags.push(
      { tag: "link", attrs: { rel: "alternate", hreflang: "en", href: `${SITE_URL}${alternates.en}` } },
      { tag: "link", attrs: { rel: "alternate", hreflang: "fi", href: `${SITE_URL}${alternates.fi}` } },
      { tag: "link", attrs: { rel: "alternate", hreflang: "x-default", href: `${SITE_URL}${alternates.en}` } },
    );
  }

  tags.push(
    { tag: "meta", attrs: { property: "og:title", content: title } },
    { tag: "meta", attrs: { property: "og:description", content: description } },
    { tag: "meta", attrs: { property: "og:type", content: type } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Tango Club Helsinki" } },
    { tag: "meta", attrs: { property: "og:locale", content: locale } },
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", attrs: { property: "og:image:type", content: "image/png" } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: title } },
    { tag: "meta", attrs: { name: "twitter:description", content: description } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
    {
      tag: "meta",
      attrs: {
        name: "robots",
        content: noIndex ? "noindex,nofollow" : "index,follow,max-image-preview:large",
      },
    },
  );

  for (const ld of ldArray) {
    tags.push({
      tag: "script",
      attrs: { type: "application/ld+json" },
      text: JSON.stringify(ld),
    });
  }

  return tags;
}

export default function SEO({
  title,
  description,
  path = "/",
  image,
  type = "website",
  jsonLd,
  noIndex = false,
}: SEOProps) {
  const { pathname } = useLocation();

  const url = path.startsWith("http") ? path : `${SITE_URL}${path}`;
  const fullImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;
  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const alternates = alternatesFor(path);
  const isFinnish = pathname.startsWith("/fi");

  const tags = buildTags({
    title,
    description,
    url,
    image: fullImage,
    type,
    locale: isFinnish ? "fi_FI" : "en_US",
    alternates,
    ldArray,
    noIndex,
  });

  // Se compara el contenido serializado y no la identidad del array: `tags` se
  // reconstruye en cada render, así que con [tags] el efecto correría siempre.
  const key = `${title}|${isFinnish}|${JSON.stringify(tags)}`;

  useEffect(() => {
    document.documentElement.lang = isFinnish ? "fi" : "en";
    document.title = title;

    const created = tags.map((spec) => {
      const el = document.createElement(spec.tag);
      for (const [name, value] of Object.entries(spec.attrs)) {
        el.setAttribute(name, value);
      }
      if (spec.text !== undefined) el.textContent = spec.text;
      el.setAttribute(MANAGED, "true");
      document.head.appendChild(el);
      return el;
    });

    // Al desmontar se limpia lo propio. Sin esto, navegar a una pantalla que no
    // renderiza <SEO> dejaría el canonical y los hreflang de la página anterior.
    return () => {
      for (const el of created) el.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}

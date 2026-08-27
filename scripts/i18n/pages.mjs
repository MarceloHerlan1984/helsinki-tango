/**
 * Qué página inglesa se convierte en qué página finlandesa.
 *
 * Los slugs vienen de la lista de "slugs planificados" que ya estaba anotada en
 * src/config/i18nRoutes.ts, así que el naming no se inventa acá.
 *
 * `component` es el nombre del componente en el archivo generado; `route` es la
 * ruta que hay que registrar en App.tsx y en ROUTE_PAIRS.
 */
export const PAGE_PAIRS = {
  Milongas: { component: "Milongat", route: "/fi/milongat", en: "/milongas" },
  Events: { component: "Tapahtumat", route: "/fi/tapahtumat", en: "/events" },
  Beginners: {
    component: "Aloittelijat",
    route: "/fi/aloittelijat",
    en: "/beginners",
  },
  Neotango: {
    component: "NeotangoFI",
    route: "/fi/neotango",
    en: "/neotango",
  },
  TangoBarre: {
    component: "TangoBarreFI",
    route: "/fi/tango-barre",
    en: "/tango-barre-helsinki",
  },
  Services: { component: "Palvelut", route: "/fi/palvelut", en: "/services" },
  About: {
    component: "TietoaMeista",
    route: "/fi/tietoa-meista",
    en: "/about",
  },
};

/**
 * Componentes compartidos que tienen gemelo finlandés. Al generar la página FI
 * se cambia tanto el identificador como la ruta del import.
 *
 * FAQSection no está acá a propósito: recibe el texto por props, así que la
 * página finlandesa le pasa strings en finés y el componente sirve igual.
 */
export const COMPONENT_SWAPS = {
  Header: { to: "HeaderFI", from: "@/components/Header", into: "@/pages/FI/HeaderFI" },
  Footer: { to: "FooterFI", from: "@/components/Footer", into: "@/pages/FI/FooterFI" },
  CTA: { to: "CTAFI", from: "@/components/CTA", into: "@/pages/FI/CTAFI" },
};

/** Módulos de datos que tienen gemelo finlandés en src/data. */
export const DATA_SWAP = /^@\/data\/([a-zA-Z]+)$/;

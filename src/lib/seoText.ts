/**
 * Límites orientativos de lo que Google muestra en un resultado. Los eventos
 * se cargan en Sanity con títulos y textos de cualquier largo, así que el
 * recorte se hace acá y no depende de quien carga el evento.
 */
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** Agrega " | Tango Club Helsinki" sólo cuando el título completo entra. */
export const seoTitle = (title: string, suffix = " | Tango Club Helsinki") => {
  const full = `${title}${suffix}`;
  return full.length <= TITLE_MAX ? full : title;
};

/** Recorta en el límite de una palabra, sin cortar palabras al medio. */
export const seoDescription = (text: string, max = DESCRIPTION_MAX) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).replace(/[\s,;:–—-]+$/, "")}…`;
};

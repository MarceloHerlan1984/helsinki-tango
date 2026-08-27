/**
 * Qué claves de los archivos de src/data llevan texto de cara al usuario.
 * Compartido por extract-data.mjs y verify-data.mjs para que no se desincronicen.
 */

export const TRANSLATABLE = new Set([
  "title",
  "name",
  "label",
  "eyebrow",
  "subtitle",
  "description",
  "question",
  "answer",
  "note",
  "caption",
  "buttonText",
  "weekday",
  "time",
  "location",
  "level",
  "price",
  "alt",
  "imageAlt",
  // Campo de schema.org que describe al público: lo lee el buscador, va traducido.
  "audienceType",
]);

/** Claves que sabemos que NO se traducen. Sirven para no alarmar de más. */
export const KNOWN_SKIP = new Set([
  "id",
  "image",
  "src",
  "link",
  "href",
  "to",
  "youtubeId",
  "icon",
  "number",
]);

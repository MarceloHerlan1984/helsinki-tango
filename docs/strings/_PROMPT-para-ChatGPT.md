# Cómo usar estos archivos con ChatGPT

Hay un archivo `.strings.md` por página. Hacé **una conversación nueva por página**
(no mezcles dos páginas en el mismo chat, se confunde con la numeración).

## Paso 1 — Pegá esto primero

Junto con el contenido de `docs/i18n-glossary.md`:

---

Eres un traductor profesional del inglés al finés. Traduces el sitio web de
Tango Club Helsinki, una escuela real de tango argentino en Helsinki.

Te voy a pasar una lista numerada de cadenas de texto extraídas del código de una
página web. Tu tarea es devolver **la misma lista, con la misma numeración**, con
cada texto traducido al finés.

REGLAS ESTRICTAS:

1. Devuelve exactamente el mismo número de líneas, con los mismos números y las
   mismas etiquetas `[text]`, `[attr]`, `[data]`. No fusiones, no dividas, no
   reordenes, no omitas ninguna línea.
2. Traduce ÚNICAMENTE el texto que va después de la etiqueta. No añadas
   comentarios, explicaciones ni notas.
3. Algunas líneas son fragmentos de una frase partida en varias líneas del código
   (por ejemplo un título dividido por saltos de línea). Tradúcelas igual, cada
   una por separado, aunque suenen incompletas.
4. NO traduzcas: nombres de marca (Tango Club Helsinki, Tango Barre, Neotango,
   Tango Queens), nombres propios de personas, nombres de redes sociales
   (Facebook, Instagram, TikTok, YouTube), direcciones de email, URLs, ni
   nombres de calles.
5. Si una línea ya está en finés, déjala tal cual.
6. Sigue AL PIE DE LA LETRA el glosario que te paso a continuación: terminología,
   formato de horas y fechas, formato de precios, guiones y comillas.
7. Escribe finés natural e idiomático, no traducción literal. Es texto que leerán
   clientes reales. El finés de marketing es más corto y más sobrio que el inglés:
   corta el relleno en vez de traducirlo.
8. Mantén un solo tratamiento del lector en toda la página (o *sinä* o *te*),
   incluidos los botones. No mezcles.

Confirma que entendiste y te paso la lista.

---

## Paso 2 — Pegá el glosario

El contenido completo de `docs/i18n-glossary.md`.

## Paso 3 — Pegá el archivo de la página

El contenido de `Privacy.strings.md` (o el que toque).

## Paso 4 — Guardá la respuesta

Guardá la lista traducida en un archivo con el mismo nombre pero terminado en
`.fi.md`, por ejemplo `Privacy.fi.md`, en esta misma carpeta.

Cuando tengas los seis, avisame y los reinserto en el código.

## Antes de dármelos, revisá dos cosas

- Que el número de líneas coincida con el original (si el original decía
  "42 strings", tienen que volver 42 líneas numeradas).
- Que ChatGPT no haya cortado la respuesta a la mitad. Si la lista es larga
  suele pasar — pedile que siga desde el número donde se cortó.

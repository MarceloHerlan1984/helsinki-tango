# Cómo traducir los archivos `*.page.strings.md`

Estos siete archivos salen de las páginas inglesas que todavía no tienen gemela
finlandesa. Son las que hacen que `HeaderFI` y `FooterFI` sigan mandando al inglés:
mientras la página FI no exista, el link no tiene adónde apuntar.

| Archivo | Página inglesa | Página finlandesa que va a generar | Strings |
|---|---|---|---|
| `Events.page.strings.md` | `/events` | `/fi/tapahtumat` | 32 |
| `About.page.strings.md` | `/about` | `/fi/tietoa-meista` | 42 |
| `Milongas.page.strings.md` | `/milongas` | `/fi/milongat` | 46 |
| `TangoBarre.page.strings.md` | `/tango-barre-helsinki` | `/fi/tango-barre` | 78 |
| `Services.page.strings.md` | `/services` | `/fi/palvelut` | 91 |
| `Neotango.page.strings.md` | `/neotango` | `/fi/neotango` | 92 |
| `Beginners.page.strings.md` | `/beginners` | `/fi/aloittelijat` | 201 |

**582 strings en total.** Están ordenados de menor a mayor a propósito: no hace falta
hacerlos todos de una. Cada archivo que traduzcas destraba su página y su link del
navbar, uno por uno. Si querés empezar por lo que más se nota, `Milongas` y `Events`
son los dos que ya tienen sus datos traducidos (`milongasFI.ts`, `eventsFI.ts`), así
que quedan completos en finés apenas apliques la traducción de la página.

## Paso 1 — Prompt inicial

Pegá el bloque "Paso 1" de `_PROMPT-para-ChatGPT.md` (el de "Eres un traductor
profesional del inglés al finés…"), y agregale esto al final:

---

Además, estos textos son páginas de una web cuyas otras páginas ya están traducidas.
Tienen que sonar como el resto del sitio. Respetá exactamente estas formas, que ya
están fijadas en el código:

- `Tango Barre`, `Neotango`, `Tango Club Helsinki` — nunca se traducen ni se declinan.
  Cuando la frase pediría un caso, usá la construcción apositiva con guion:
  `Tango Club Helsinki -studiolla`, nunca `Tango Club Helsingissä`.
- `argentiinalainen tango` en minúscula salvo al inicio de frase.
- Dirección: `Kuortaneenkatu 13, 2. krs, Helsinki`.
- Horas: `klo 18.00–19.00`. Precios: `22 €`. Porcentajes: `-50 %`.
- `adornot` (no *koristeet*), `kooste` para "resume/recap" de una clase.

Algunas líneas vienen marcadas con `↳`. Eso significa que continúan la frase de la
línea anterior: el original estaba partido por un `<em>` o por una variable. Leelas
juntas, traducí la oración completa, y después partila en finés en el mismo punto —
una parte por línea, respetando la numeración. El orden de palabras del finés no es el
del inglés, así que este es el único lugar donde el corte hay que pensarlo.

Las líneas marcadas `[attr]` son títulos y descripciones para buscadores, y `alt` de
imágenes. Las `[attr]` de `<SEO>` conviene mantenerlas por debajo de 60 caracteres el
título y 155 la descripción.

---

## Paso 2 — El glosario

Pegá `docs/i18n-glossary.md` completo.

## Paso 3 — Los archivos, uno por mensaje

Uno por mensaje, y guardá cada respuesta antes de mandar el siguiente. `Beginners` son
201 líneas: es muy probable que ChatGPT corte la respuesta en dos. Cuando pase, pedile
que siga desde el número donde cortó y pegá las dos partes en el mismo archivo.

## Paso 4 — Guardar

Cada respuesta va a `docs/strings/<mismo nombre>.page.fi.md`. O sea:
`Milongas.page.fi.md`, `Events.page.fi.md`, etc.

Antes de guardar, contá que vuelvan las mismas líneas. El script de reinserción rechaza
el archivo entero si el conteo no da, así que no se puede colar a medias — pero es más
rápido detectarlo acá.

## Paso 5 — Reinsertar

```
node scripts/i18n/apply-page.mjs Milongas Events
```

Escribe `src/pages/FI/Milongat.tsx` y `src/pages/FI/Tapahtumat.tsx` a partir de la
página inglesa. Además de meter la traducción, el script cambia solo:

- el nombre del componente y del `export default` (`Milongas` → `Milongat`)
- los componentes con gemelo FI (`Header` → `HeaderFI`, `Footer` → `FooterFI`, `CTA` → `CTAFI`)
- los módulos de datos con gemelo FI (`@/data/milongas` → `@/data/milongasFI`)
- las rutas internas que ya tienen gemela finlandesa registrada en `ROUTE_PAIRS`

Lo que **no** hace y hay que hacer a mano después (avisame y lo hago yo):

1. registrar la ruta en `src/App.tsx`
2. agregar el par a `ROUTE_PAIRS` en `src/config/i18nRoutes.ts` (esto es lo que hace
   andar el toggle de idioma y los `hreflang`)
3. apuntar el link correspondiente de `HeaderFI` y `FooterFI` a la ruta nueva

Los tres pasos van juntos: si agregás el par a `ROUTE_PAIRS` sin registrar la ruta, el
toggle de idioma manda a un 404.

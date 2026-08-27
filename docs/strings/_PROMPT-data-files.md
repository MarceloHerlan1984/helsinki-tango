# Cómo traducir los archivos `*.data.strings.md`

Estos cinco archivos salen de `src/data/*.ts` (FAQs, tarjetas de servicios, precios,
horarios). Funcionan igual que los `.strings.md` de páginas: lista numerada, misma
numeración de vuelta.

A diferencia de las páginas, acá **sí podés hacer todo en una sola conversación**: son
138 líneas en total y no hay riesgo de mezclar numeraciones si le pasás un archivo por
mensaje y guardás cada respuesta antes de pasarle el siguiente.

## Paso 1 — Prompt inicial

Pegá el bloque "Paso 1" de `_PROMPT-para-ChatGPT.md` (el de "Eres un traductor
profesional del inglés al finés…"), y agregale esto al final:

---

Además, estos textos son datos de la misma web cuyas páginas ya están traducidas.
Tienen que sonar como el resto del sitio. Respetá exactamente estas formas, que ya
están fijadas en el código:

- `Tango Barre`, `Neotango`, `Tango Club Helsinki` — nunca se traducen ni se declinan
  en el nominativo.
- `argentiinalainen tango` en minúscula salvo al inicio de frase.
- Dirección: `Kuortaneenkatu 13, 2. krs, Helsinki`.
- Horas: `klo 18.00–19.00` (punto como separador, guion corto sin espacios, `klo` delante).
- Precios: `22 €` — número, espacio, símbolo. Porcentajes: `-50 %`.
- Días: `Tiistai`, `Torstai`, `Sunnuntai`, `Lauantai`, `Perjantai`.
- Niveles: `Alkeistaso`, `Keskitaso–edistyneet`, `Kaikille tasoille`.
- `adornot` (no *koristeet*), `kooste` para "resume/recap" de una clase.

Son textos cortos de tarjetas, precios y FAQ. Muchas líneas son sólo dos o tres
palabras: mantenelas cortas en finés también, no las expandas en frases.

---

## Paso 2 — El glosario

Pegá `docs/i18n-glossary.md` completo.

## Paso 3 — Los archivos, uno por mensaje

1. `beginner.data.strings.md` (70)
2. `services.data.strings.md` (20)
3. `wedding.data.strings.md` (12)
4. `events.data.strings.md` (20)
5. `milongas.data.strings.md` (16)

## Paso 4 — Guardar

Cada respuesta va a `docs/strings/<mismo nombre>.data.fi.md`. O sea:
`beginner.data.fi.md`, `services.data.fi.md`, `wedding.data.fi.md`,
`events.data.fi.md`, `milongas.data.fi.md`.

Antes de guardar, contá que vuelvan las mismas líneas (70, 20, 12, 20, 16). Si ChatGPT
cortó la respuesta, pedile que siga desde el número donde se cortó — el script de
reinserción rechaza el archivo si el conteo no da, así que no se puede colar a medias.

## Paso 5 — Reinsertar

```
node scripts/i18n/apply-data.mjs beginner services wedding events milongas
node scripts/i18n/verify-data.mjs beginner services wedding events milongas
```

El primero escribe `src/data/<n>FI.ts`. El segundo confirma que lo único que cambió
respecto del original son los textos: ni un `id`, ni una ruta de imagen, ni un `link`.

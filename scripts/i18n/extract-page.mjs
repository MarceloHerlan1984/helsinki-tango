#!/usr/bin/env node
/**
 * Extrae los strings traducibles de una página .tsx a una lista numerada lista
 * para pegar en ChatGPT, junto con un mapa de posiciones que apply-page.mjs usa
 * después para reinsertar la traducción.
 *
 *   node scripts/i18n/extract-page.mjs Milongas Events Neotango
 *
 * Produce, por cada página:
 *   docs/strings/<Page>.page.strings.md   <- esto es lo que le pasás a ChatGPT
 *   docs/strings/<Page>.page.map.json     <- sidecar interno, no lo toques
 *
 * A diferencia de extract-data.mjs, acá no alcanza con expresiones regulares: en
 * un .tsx el texto convive con className, rutas, imports y expresiones. Por eso
 * se parsea con el compilador de TypeScript y se recorre el AST. El mapa guarda
 * OFFSETS de caracteres (no números de línea), así que la reinserción es exacta
 * y no se rompe si prettier reformatea.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { TRANSLATABLE } from "./keys.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PAGES_DIR = path.join(ROOT, "src", "pages");
const OUT_DIR = path.join(ROOT, "docs", "strings");

/**
 * Atributos JSX cuyo valor string ve el usuario. La base se hereda de las claves
 * de los archivos de datos (`title`, `description`, `buttonText`…), porque los
 * componentes las reciben como props con el mismo nombre; el resto son propias
 * del JSX. `to`, `href`, `src`, `className` e `id` quedan afuera a propósito.
 */
const TRANSLATABLE_ATTRS = new Set([
  ...TRANSLATABLE,
  "alt",
  "placeholder",
  "aria-label",
  "ctaTitle",
  "ctaDescription",
]);

/**
 * Atributos que sabemos que NO llevan texto de cara al usuario. Todo lo que no
 * esté ni acá ni en la allowlist y tenga pinta de frase se reporta como aviso:
 * es la red que faltaba cuando `ctaTitle`, `ctaDescription` y `buttonText` se
 * colaron en inglés a una página finlandesa ya generada.
 */
const KNOWN_SKIP_ATTRS = new Set([
  "className", "class", "id", "key", "src", "href", "to", "path", "type",
  "rel", "target", "role", "style", "loading", "width", "height", "color",
  "variant", "size", "side", "align", "viewBox", "xmlns", "fill", "stroke",
  "value", "htmlFor", "name", "method", "action", "autoComplete", "decoding",
  "sizes", "srcSet", "poster", "preload", "referrerPolicy", "itemProp",
  // Permissions-policy de los <iframe> de YouTube: parece frase pero no lo es.
  "allow", "allowFullScreen", "sandbox",
]);

/** Dos o más palabras con letras: parece una frase, no un identificador. */
const looksLikeSentence = (v) =>
  /\p{L}{2}/u.test(v) && v.trim().split(/\s+/).length >= 2;

/** Texto que no vale la pena traducir: sin ninguna letra (separadores, símbolos). */
const hasLetters = (s) => /\p{L}{2}/u.test(s);

/** Elementos que no cortan una frase: viven adentro del párrafo. */
const INLINE_TAGS = new Set([
  "em", "strong", "b", "i", "span", "a", "br", "sup", "sub", "code", "mark", "small", "u",
]);

/**
 * El elemento de bloque que contiene a un nodo de texto: se sube saltando los
 * elementos en línea. `<p>el <em>cabeceo</em> es...</p>` produce tres nodos de
 * texto en dos padres distintos, pero un solo bloque — y una sola frase.
 */
function blockAncestor(node) {
  let cur = node.parent;
  while (cur) {
    const opening = cur.openingElement ?? cur.openingFragment;
    const tag = opening?.tagName?.getText?.();
    if (!tag || !INLINE_TAGS.has(tag)) return cur;
    cur = cur.parent;
  }
  return node.parent;
}

/**
 * El texto JSX viene con los saltos de línea y la indentación del código.
 * Para el traductor se muestra en una sola línea; al reinsertar, prettier
 * vuelve a acomodarlo.
 */
const collapse = (s) => s.replace(/\s+/g, " ").trim();

function extract(pageName) {
  const srcPath = path.join(PAGES_DIR, `${pageName}.tsx`);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`No existe ${path.relative(ROOT, srcPath)}`);
  }

  const text = fs.readFileSync(srcPath, "utf8");
  const sf = ts.createSourceFile(
    `${pageName}.tsx`,
    text,
    ts.ScriptTarget.Latest,
    /* setParentNodes */ true,
    ts.ScriptKind.TSX,
  );

  const found = [];
  const warnings = [];

  const at = (pos) => {
    const { line, character } = sf.getLineAndCharacterOfPosition(pos);
    return `${pageName}.tsx:${line + 1}:${character + 1}`;
  };

  const visit = (node) => {
    // 1. Texto suelto dentro de JSX: <p>Hello world</p>
    if (ts.isJsxText(node)) {
      const raw = text.slice(node.pos, node.end);
      const lead = raw.length - raw.trimStart().length;
      const trail = raw.length - raw.trimEnd().length;
      const body = raw.slice(lead, raw.length - trail);
      if (hasLetters(body)) {
        found.push({
          kind: "text",
          start: node.pos + lead,
          end: node.end - trail,
          raw: body,
          value: collapse(body),
          // Se guarda el bloque contenedor para poder detectar después las
          // frases partidas: dos textos del mismo bloque son una sola oración.
          block: blockAncestor(node),
        });
      }
      return;
    }

    // 2. Atributos: alt="...", placeholder="...", title="..."
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sf);
      const init = node.initializer;
      if (TRANSLATABLE_ATTRS.has(name) && init) {
        if (ts.isStringLiteral(init)) {
          if (hasLetters(init.text)) {
            found.push({
              kind: "attr",
              key: name,
              // +1 / -1 para quedarnos adentro de las comillas.
              start: init.getStart(sf) + 1,
              end: init.getEnd() - 1,
              raw: text.slice(init.getStart(sf) + 1, init.getEnd() - 1),
              value: init.text,
            });
          }
        } else if (
          ts.isJsxExpression(init) &&
          init.expression &&
          ts.isStringLiteral(init.expression)
        ) {
          const lit = init.expression;
          if (hasLetters(lit.text)) {
            found.push({
              kind: "attr",
              key: name,
              start: lit.getStart(sf) + 1,
              end: lit.getEnd() - 1,
              raw: text.slice(lit.getStart(sf) + 1, lit.getEnd() - 1),
              value: lit.text,
            });
          }
        } else if (
          ts.isJsxExpression(init) &&
          init.expression &&
          ts.isTemplateExpression(init.expression)
        ) {
          warnings.push(
            `${at(init.getStart(sf))} atributo "${name}" usa template literal — traducilo a mano`,
          );
        }
      } else if (
        !KNOWN_SKIP_ATTRS.has(name) &&
        init &&
        ts.isStringLiteral(init) &&
        looksLikeSentence(init.text)
      ) {
        warnings.push(
          `${at(init.getStart(sf))} atributo desconocido "${name}" con texto ` +
            `"${init.text.slice(0, 40)}" — revisá si hay que traducirlo`,
        );
      }
      // Un atributo puede llevar datos adentro: photos={[{ src, alt }]}. Si acá se
      // cortara siempre, esos objetos no se visitarían nunca y sus textos saldrían
      // en inglés (fue lo que pasó con los alt de la galería de milongas). Se baja
      // sólo cuando el valor es una expresión, no un literal ya procesado.
      if (
        init &&
        ts.isJsxExpression(init) &&
        init.expression &&
        !ts.isStringLiteral(init.expression)
      ) {
        visit(init.expression);
      }
      return;
    }

    // 3. document.title = "..." — varias páginas lo setean a mano adentro de un
    //    useEffect. Corre después de que react-helmet escribió el suyo, así que
    //    le gana al <SEO> y es el título que ve el usuario en la pestaña. Si no
    //    se traduce, la página finlandesa queda con el título en inglés aunque
    //    el <SEO> esté bien.
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      ts.isPropertyAccessExpression(node.left) &&
      node.left.getText(sf) === "document.title" &&
      ts.isStringLiteral(node.right) &&
      hasLetters(node.right.text)
    ) {
      found.push({
        kind: "attr",
        key: "document.title",
        start: node.right.getStart(sf) + 1,
        end: node.right.getEnd() - 1,
        raw: text.slice(node.right.getStart(sf) + 1, node.right.getEnd() - 1),
        value: node.right.text,
      });
      return;
    }

    // 4. Objetos locales de la página: { title: "...", description: "..." }
    //    Usa la misma allowlist que los archivos de src/data.
    if (ts.isPropertyAssignment(node)) {
      const key = ts.isIdentifier(node.name)
        ? node.name.text
        : ts.isStringLiteral(node.name)
          ? node.name.text
          : null;
      if (key && TRANSLATABLE.has(key)) {
        const init = node.initializer;
        if (ts.isStringLiteral(init) && hasLetters(init.text)) {
          found.push({
            kind: "prop",
            key,
            start: init.getStart(sf) + 1,
            end: init.getEnd() - 1,
            raw: text.slice(init.getStart(sf) + 1, init.getEnd() - 1),
            value: init.text,
          });
          return;
        }
        if (ts.isTemplateExpression(init) || ts.isNoSubstitutionTemplateLiteral(init)) {
          warnings.push(
            `${at(init.getStart(sf))} "${key}" usa template literal — traducilo a mano`,
          );
        }
      }
    }

    ts.forEachChild(node, visit);
  };

  ts.forEachChild(sf, visit);

  // El AST no garantiza orden textual en todos los casos; el mapa sí lo exige.
  found.sort((a, b) => a.start - b.start);

  // Una frase partida por una expresión (<p>Hola {nombre}</p>) o por un elemento
  // en línea (<p>el <em>cabeceo</em> es...</p>) llega como entradas sueltas. En
  // finés el orden de palabras cambia, así que el traductor tiene que ver que son
  // mitades de una misma oración; si no, traduce cada pedazo por separado y la
  // frase queda al revés. Se marcan con "↳" en la lista.
  //
  // El criterio es la identidad del bloque contenedor, no lo que haya en el
  // medio: dos textos que salen del mismo <p> son la misma frase. Mirar el texto
  // intermedio no sirve — cualquier className={...} tiene llaves y hace saltar la
  // heurística en todos lados.
  for (let i = 1; i < found.length; i++) {
    const prev = found[i - 1];
    const cur = found[i];
    if (prev.kind !== "text" || cur.kind !== "text") continue;
    if (prev.block !== cur.block) continue;
    cur.joinsPrev = true;
    warnings.push(
      `${at(cur.start)} frase partida — los items ${i} y ${i + 1} son una sola oración`,
    );
  }

  const entries = found.map(({ block, ...e }, i) => ({ ...e, n: i + 1 }));

  if (entries.length === 0) {
    throw new Error(`${pageName}.tsx: no se extrajo ningún string.`);
  }

  const md = [
    `# ${pageName} (page) — strings to translate into Finnish`,
    "",
    `${entries.length} strings. Translate the text after each number.`,
    "Keep the numbering. Do not merge, split, reorder or drop any line.",
    "A line marked ↳ continues the sentence of the line above it: read them",
    "together, then split the Finnish sentence at the same point.",
    "",
    "---",
    "",
    ...entries.map(
      (e) => `${e.n}. ${e.joinsPrev ? "↳ " : ""}[${e.kind}] ${e.value}`,
    ),
    "",
  ].join("\n");

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${pageName}.page.strings.md`), md, "utf8");
  fs.writeFileSync(
    path.join(OUT_DIR, `${pageName}.page.map.json`),
    `${JSON.stringify(
      {
        source: `src/pages/${pageName}.tsx`,
        count: entries.length,
        // Los avisos se guardan acá para que apply-page.mjs los repita al generar
        // la página. Si sólo se imprimieran al extraer, quedarían enterrados en una
        // terminal de hace días y el template literal se colaría sin traducir.
        warnings,
        entries: entries.map(({ n, kind, key, start, end, raw }) => ({
          n,
          kind,
          ...(key ? { key } : {}),
          start,
          end,
          raw,
        })),
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  return { pageName, count: entries.length, warnings };
}

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error("Uso: node scripts/i18n/extract-page.mjs <Página> [Página...]");
  process.exit(1);
}

let warnings = 0;
for (const name of names) {
  try {
    const res = extract(name);
    console.log(
      `${res.pageName}.tsx → docs/strings/${res.pageName}.page.strings.md (${res.count} strings)`,
    );
    for (const w of res.warnings) {
      warnings++;
      console.warn(`  ⚠ ${w}`);
    }
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exitCode = 1;
  }
}
if (warnings) console.warn(`\n${warnings} aviso(s) — revisalos antes de traducir.`);

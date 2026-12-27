import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from "react";
import ratios from "@/generated/image-ratios.json";
import variants from "@/generated/image-variants.json";

/**
 * `<img>` que sirve derivados WebP por `srcset` cuando existen.
 *
 * EL PROBLEMA QUE RESUELVE
 *
 * Las fotos del proyecto están a 1920 px, y la galería las pinta en celdas de
 * ~180 px en móvil. Medido con Lighthouse, `/gallery` se bajaba 415 kB de
 * `g1.jpg` para una celda de la grilla; el derivado de 400 px pesa 30 kB. El
 * navegador no puede corregirlo solo: hay que darle los tamaños y decirle a qué
 * ancho se va a mostrar la imagen (`sizes`).
 *
 * POR QUÉ UN MANIFIESTO Y NO ARMAR EL srcset A OJO
 *
 * No todas las fotos llegan a 1600 px y varias ni a 800. Un `srcset` que apunta
 * a un derivado inexistente deja la imagen rota, así que los anchos disponibles
 * salen de `src/generated/image-variants.json`, que escribe
 * `scripts/generate-image-variants.mjs` en el prebuild. Si una ruta no está en
 * el manifiesto —por ejemplo un import de `src/assets/`, que resuelve Vite con
 * hash— el componente degrada a un `<img>` común con el original.
 *
 * `<picture>` va con `display: contents` para no meterse en el layout: el `<img>`
 * sigue siendo hijo directo de su contenedor y conserva sus clases, así que
 * cambiar `<img>` por `<Img>` no mueve nada en pantalla.
 *
 * POR QUÉ forwardRef NO ES OPCIONAL
 *
 * `AppearOnScroll` clona a su hijo y le pasa un `ref` para observarlo con
 * IntersectionObserver. Si `Img` no expone ese ref con `forwardRef`, React lo
 * descarta en silencio, el observer nunca dispara y la imagen se queda con
 * `opacity: 0` para siempre, dejando un hueco blanco del alto de la foto.
 *
 * ESPACIO RESERVADO
 *
 * `--img-ratio` le dice al navegador la proporción de la foto antes de bajarla
 * (la regla está en index.css). Sin eso, el texto de abajo saltaba al llegar la
 * imagen. Sólo vale mientras carga: después manda la proporción real, y las
 * clases `aspect-*` siguen ganando.
 */

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Ruta del original bajo `public/`, por ejemplo `/classes/g1.jpg`. */
  src: string;
  /**
   * Ancho al que se muestra la imagen, en sintaxis de `sizes`. Sin esto el
   * navegador asume el ancho del viewport y elige el derivado más grande,
   * que es exactamente lo que se quiere evitar.
   */
  sizes?: string;
};

const MAP = variants as Record<string, number[]>;
const RATIOS = ratios as Record<string, string>;

const webpFor = (src: string, width: number) =>
  `${src.replace(/\.[^./]+$/, "")}-${width}.webp`;

const Img = forwardRef<HTMLImageElement, Props>(
  ({ src, sizes, alt = "", style, ...rest }, ref) => {
    const widths = MAP[src];

    if (!widths || widths.length === 0) {
      return <img ref={ref} src={src} alt={alt} style={style} {...rest} />;
    }

    const srcSet = widths.map((w) => `${webpFor(src, w)} ${w}w`).join(", ");

    return (
      <picture className="contents">
        {/* Without display:none, a <source> inside a "contents" picture
            takes up its own empty cell when the picture sits in a grid. */}
        <source
          type="image/webp"
          srcSet={srcSet}
          sizes={sizes}
          style={{ display: "none" }}
        />
        <img
          ref={ref}
          src={src}
          alt={alt}
          sizes={sizes}
          style={{ "--img-ratio": RATIOS[src], ...style } as CSSProperties}
          {...rest}
        />
      </picture>
    );
  },
);

Img.displayName = "Img";

export default Img;

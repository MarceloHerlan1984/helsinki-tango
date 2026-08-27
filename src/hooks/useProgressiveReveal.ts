import { useEffect, useRef, useState } from "react";

/**
 * Revela una lista larga de a tandas, a medida que el usuario se acerca al final.
 *
 * POR QUÉ NO ALCANZA CON `loading="lazy"`
 *
 * La galería tenía las 32 fotos en el DOM desde el primer render, todas con
 * `loading="lazy"`. En una medición de Lighthouse con red lenta emulada el
 * navegador se bajó 25 de las 32 igual: el umbral de "lazy" no es el viewport,
 * Chrome lo ensancha muchísimo cuando estima que la conexión es lenta, que es
 * justo el caso que se quiere cuidar. Resultado: 3,4 MB de imágenes y un LCP de
 * 12,9 s en `/gallery`.
 *
 * Si el `<img>` no está en el DOM, no hay umbral que valga. Por eso acá se
 * controla cuántos elementos se montan, y `loading="lazy"` queda como segunda
 * línea de defensa para los que ya están montados.
 *
 * El centinela se observa con margen de una pantalla y media para que la tanda
 * siguiente llegue cargada, no cargando.
 */
export function useProgressiveReveal(total: number, initial = 9, step = 6) {
  const [count, setCount] = useState(() => Math.min(initial, total));
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (count >= total) return;
    const el = sentinelRef.current;
    if (!el) return;

    // Sin IntersectionObserver se muestra todo: es preferible a que las fotos
    // no aparezcan nunca.
    if (typeof IntersectionObserver === "undefined") {
      setCount(total);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCount((c) => Math.min(c + step, total));
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, total, step]);

  return { count, sentinelRef, done: count >= total };
}

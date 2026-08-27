import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  src: string;
  className?: string;
  poster?: string;
  /** Texto para lectores de pantalla; el video es decorativo si se omite. */
  label?: string;
};

/**
 * Video de fondo que no se descarga hasta que está por entrar en pantalla.
 *
 * El `<video autoPlay>` que había antes en la portada empezaba a bajar
 * `hero1.mp4` (7 MB) apenas se abría la página, aunque está bastante más abajo
 * del primer scroll: era el 99 % del peso de la home. `preload="none"` por sí
 * solo no alcanza, porque `autoPlay` obliga al navegador a buscar datos igual.
 * Por eso el `<source>` recién se monta cuando el observador dice que el
 * elemento está cerca del viewport.
 */
export default function LazyVideo({ src, className, poster, label }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) return;
    const el = ref.current;
    if (!el) return;

    // Sin IntersectionObserver (navegadores muy viejos) se carga y ya: es
    // preferible a que el video no aparezca nunca.
    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      // Se adelanta media pantalla para que llegue cargado, no cargando.
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    // `autoPlay` no dispara solo cuando el <source> se agrega después del montaje.
    ref.current?.play().catch(() => {
      /* Si el navegador bloquea la reproducción, queda el primer fotograma. */
    });
  }, [active]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    >
      {active && <source src={src} type="video/mp4" />}
    </video>
  );
}

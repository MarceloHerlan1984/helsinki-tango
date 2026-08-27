import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  src: string;
  className?: string;
  poster?: string;
  /** Texto para lectores de pantalla; el video es decorativo si se omite. */
  label?: string;
  /**
   * Cuándo montar el <source>:
   *  - "visible" (por defecto): cuando el elemento se acerca al viewport.
   *  - "hover": recién al pasar el mouse o al recibir foco. En dispositivos sin
   *    hover (touch) se vuelve al comportamiento "visible", porque si no el
   *    video no cargaría nunca y quedaría el poster para siempre.
   */
  loadOn?: "visible" | "hover";
};

/**
 * Video de fondo que no se descarga hasta que hace falta.
 *
 * El `<video autoPlay>` que había antes en la portada empezaba a bajar
 * `hero1.mp4` (7 MB) apenas se abría la página. `preload="none"` por sí solo no
 * alcanza, porque `autoPlay` obliga al navegador a buscar datos igual. Por eso
 * el `<source>` recién se monta cuando corresponde.
 */
export default function LazyVideo({ src, className, poster, label, loadOn = "visible" }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  // En touch no hay hover: ahí el modo "hover" degrada a observador.
  const [hoverCapable, setHoverCapable] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    setHoverCapable(!window.matchMedia("(hover: none)").matches);
  }, []);

  const useObserver = loadOn !== "hover" || !hoverCapable;

  useEffect(() => {
    if (active || !useObserver) return;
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
  }, [active, useObserver]);

  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;

    /*
      El `load()` no es redundante. Según la especificación, agregar un <source>
      a un <video> que ya corrió su algoritmo de selección de recurso no hace
      nada hasta que se llama `load()`. Chrome lo levanta igual y por eso no se
      notaba, pero Safari sigue la regla al pie de la letra y se queda en el
      poster para siempre: exactamente el síntoma que se reportó en móvil.

      Y `autoPlay` tampoco alcanza, porque no dispara solo cuando el <source>
      aparece después del montaje.
    */
    el.load();
    el.play().catch(() => {
      /* Si el navegador bloquea la reproducción, queda el poster. */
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
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
      tabIndex={useObserver ? undefined : 0}
    >
      {active && <source src={src} type="video/mp4" />}
    </video>
  );
}

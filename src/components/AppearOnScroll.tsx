import { ReactElement, forwardRef, useEffect, useImperativeHandle, useRef, useState, cloneElement } from "react";
import { useLocation } from "react-router-dom";

interface AppearOnScrollProps {
  delay?: number;
  children: ReactElement;
  className?: string;
}

const OFFSET = "translateY(8rem)"; // 5rem × 1.6 = 8rem (10px base)
const TRANSITION =
  "opacity 0.4s cubic-bezier(0.39, 0.57, 0.56, 1), transform 0.4s cubic-bezier(0.39, 0.57, 0.56, 1)";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** `key` de la primera entrada del historial que se pintó en esta carga. */
let firstLocationKey: string | undefined;

/**
 * Aparición suave al entrar en pantalla.
 *
 * REGLA: nunca se oculta algo que el visitante ya está viendo.
 *
 * Las páginas llegan con el contenido ya escrito en el HTML (scripts/prerender.ts).
 * Antes, al montar React, este componente ponía `opacity: 0` también a lo que
 * estaba en pantalla: el titular se veía, desaparecía y volvía a entrar.
 *
 *  - Primera página de la visita: todo nace visible. Sólo lo que queda debajo
 *    del borde de la pantalla se oculta, fuera de la vista, y entra al llegar.
 *  - Navegación dentro del sitio: la página es nueva, así que conserva la
 *    entrada completa, también en la cabecera.
 *  - `prefers-reduced-motion`: siempre visible y sin transición.
 */
const AppearOnScroll = forwardRef<HTMLElement, AppearOnScrollProps>(({ delay = 0, children, className = "" }, ref) => {
  const elementRef = useRef<HTMLElement>(null);
  const { key } = useLocation();
  firstLocationKey ??= key;

  // Se decide una vez, al montar: un re-render no puede volver a ocultar nada.
  const [reducedMotion] = useState(prefersReducedMotion);
  const [startsVisible] = useState(() => reducedMotion || key === firstLocationKey);

  useImperativeHandle(ref, () => elementRef.current as HTMLElement);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || reducedMotion) return;

    const makeVisible = () => {
      element.style.transition = TRANSITION;
      element.style.transitionDelay = "var(--delay), var(--delay)";
      element.style.opacity = "1";
      element.style.transform = "none";
    };

    // Sin IntersectionObserver no hay forma de saber cuándo revelar: se muestra.
    if (typeof IntersectionObserver === "undefined") {
      makeVisible();
      return;
    }

    const reveal = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          makeVisible();
          reveal.disconnect();
        }
      },
      { rootMargin: "0px 0px -120px 0px" },
    );

    if (!startsVisible) {
      reveal.observe(element);
      return () => reveal.disconnect();
    }

    // El observador mide sin forzar layout: importa cuando hay decenas de estos.
    const belowFold = new IntersectionObserver(([entry]) => {
      belowFold.disconnect();
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) return;
      element.style.transition = "none";
      element.style.opacity = "0";
      element.style.transform = OFFSET;
      reveal.observe(element);
    });
    belowFold.observe(element);

    return () => {
      belowFold.disconnect();
      reveal.disconnect();
    };
  }, [reducedMotion, startsVisible]);

  return cloneElement(children, {
    ...children.props,
    ref: elementRef,
    style: {
      ...children.props.style,
      "--delay": `${delay}ms`,
      opacity: startsVisible ? 1 : 0,
      transform: startsVisible ? "none" : OFFSET,
      transition: reducedMotion ? "none" : TRANSITION,
      transitionDelay: "var(--delay), var(--delay)",
    } as React.CSSProperties,
    className: `${className} ${children.props.className || ""} appear-on-scroll`,
  });
});

AppearOnScroll.displayName = "AppearOnScroll";

export default AppearOnScroll;

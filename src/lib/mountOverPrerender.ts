/**
 * Prepara el contenedor donde monta React sin borrar la página ya pintada.
 *
 * `createRoot` vacía su contenedor en el primer commit. En una página
 * prerenderizada eso quitaba el titular de la pantalla hasta que llegara el
 * código de la ruta (todas menos `/` son `lazy`) y, en las fichas de eventos y
 * milongas, hasta que respondiera Sanity.
 *
 * Acá React monta en un contenedor nuevo, ya maquetado pero invisible, y el HTML
 * prerenderizado se retira recién cuando el nuevo tiene su titular. El cambio
 * ocurre dentro de un MutationObserver, o sea antes del siguiente pintado: no
 * hay ningún fotograma vacío entre uno y otro.
 */

/** Si la página nunca llega a tener titular, no se espera para siempre. */
const MAX_WAIT_MS = 8000;

export function mountOverPrerender(prerendered: HTMLElement): HTMLElement {
  // El atributo lo escribe scripts/prerender.ts. Sin él (desarrollo, app.html)
  // el contenedor está vacío y se usa tal cual.
  if (!prerendered.hasAttribute("data-prerendered")) return prerendered;

  const live = document.createElement("div");
  live.id = prerendered.id;
  prerendered.removeAttribute("id");
  // `visibility` y no `display`: los IntersectionObserver necesitan medidas reales.
  live.style.cssText = "position:absolute;top:0;left:0;right:0;visibility:hidden";
  // Va antes para que `getElementById` encuentre los elementos vivos, no los viejos.
  prerendered.before(live);

  const waitForHeading = prerendered.querySelector("h1") !== null;
  let expired = false;
  let swapping = false;

  const trySwap = async () => {
    if (swapping) return;
    const ready = live.querySelector("h1") !== null || ((expired || !waitForHeading) && live.textContent?.trim());
    if (!ready) return;
    swapping = true;

    // Si la entrada en CSS (index.css) sigue en curso, se la deja terminar:
    // cortarla a la mitad haría saltar el texto.
    const entrance = prerendered
      .getAnimations?.({ subtree: true })
      .filter((a) => (a as CSSAnimation).animationName === "prerender-rise" && a.playState === "running");
    if (entrance?.length) await Promise.allSettled(entrance.map((a) => a.finished));

    observer.disconnect();
    window.clearTimeout(timer);
    prerendered.remove();
    live.removeAttribute("style");
  };

  const observer = new MutationObserver(trySwap);
  observer.observe(live, { childList: true, subtree: true });
  const timer = window.setTimeout(() => {
    expired = true;
    void trySwap();
  }, MAX_WAIT_MS);

  return live;
}

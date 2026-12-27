import { expect, test, type Page } from "@playwright/test";

/**
 * El titular no puede desaparecer una vez que se vio.
 *
 * El servidor de desarrollo sirve el `#root` vacío, así que se le agrega el HTML
 * que escribe scripts/prerender.ts para reproducir la carga real.
 */
async function servePrerendered(page: Page, route: string, title: string) {
  await page.route(
    (url) => url.pathname === route,
    async (r) => {
      const response = await r.fetch();
      const html = (await response.text()).replace(
        '<div id="root"></div>',
        `<div id="root" data-prerendered=""><h1 class="appear-on-scroll">${title}</h1></div>`,
      );
      await r.fulfill({ response, body: html });
    },
  );
}

/** Guarda, fotograma a fotograma, si hay algún h1 legible en la página. */
async function recordHeading(page: Page) {
  await page.addInitScript(() => {
    const seen: boolean[] = [];
    (window as unknown as { __seen: boolean[] }).__seen = seen;
    const readable = (h1: Element) => {
      if (getComputedStyle(h1).visibility !== "visible") return false;
      let opacity = 1;
      for (let el: Element | null = h1; el; el = el.parentElement) opacity *= Number(getComputedStyle(el).opacity);
      return opacity > 0.95;
    };
    const tick = () => {
      seen.push([...document.querySelectorAll("h1")].some(readable));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

for (const [route, title] of [
  ["/", "Argentine Tango in Helsinki"],
  ["/fi", "Argentiinalainen tango Helsingissä"],
  ["/classes", "Learn Argentine Tango in Helsinki"],
  ["/fi/aloittelijat", "Argentiinalaisen tangon alkeet Helsingissä"],
]) {
  test(`${route}: el titular prerenderizado nunca desaparece`, async ({ page }) => {
    await recordHeading(page);
    await servePrerendered(page, route, title);
    await page.goto(route);

    // React ya tomó el relevo: el HTML prerenderizado se retiró.
    await expect(page.locator("[data-prerendered]")).toHaveCount(0);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForTimeout(600);

    const seen = await page.evaluate(() => (window as unknown as { __seen: boolean[] }).__seen);
    const first = seen.indexOf(true);
    expect(first).toBeGreaterThanOrEqual(0);
    expect(seen.slice(first)).not.toContain(false);
  });
}

test("al navegar dentro del sitio se conserva la entrada animada", async ({ page }) => {
  await page.goto("/fi");
  await expect(page.locator("h1")).toHaveCSS("opacity", "1");
  await page.evaluate(() => {
    const opacities: number[] = [];
    (window as unknown as { __opacities: number[] }).__opacities = opacities;
    const tick = () => {
      const h1 = document.querySelector("h1");
      if (h1 && location.pathname === "/") opacities.push(Number(getComputedStyle(h1).opacity));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.locator('a[href="/"]').first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toHaveCSS("opacity", "1");
  const opacities = await page.evaluate(() => (window as unknown as { __opacities: number[] }).__opacities);
  expect(Math.min(...opacities)).toBeLessThan(0.5);
});

test("con movimiento reducido no se oculta ni se anima nada", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const styles = await page.locator(".appear-on-scroll").evaluateAll((els) =>
    els.map((el) => {
      const s = getComputedStyle(el);
      return [s.opacity, s.transform, s.transitionDuration, s.animationName].join("|");
    }),
  );
  expect(styles.length).toBeGreaterThan(3);
  expect(new Set(styles)).toEqual(new Set(["1|none|0s|none"]));
});

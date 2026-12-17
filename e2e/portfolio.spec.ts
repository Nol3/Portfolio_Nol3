import { expect, test } from '@playwright/test';

test.describe('Portfolio Nol3 — home', () => {
  test('carga la home y muestra la ficha destacada de F1-Steward con métricas sincronizadas', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Alejandro Cárdenas/);
    await expect(page.locator('h1')).toContainText(/Alejandro\s*Cárdenas/);

    const featured = page.locator('#f1-steward');
    await featured.scrollIntoViewIfNeeded();
    await expect(featured).toBeVisible();
    await expect(featured).toContainText('F1 Steward');
    await expect(featured).toContainText('545');
    await expect(featured).toContainText(/76[.,]97/);
    await expect(featured).toContainText(/(adaptador FastF1 real|real FastF1 adapter)/i);
    await expect(featured.locator('a[href="https://github.com/Nol3/F1-Steward"]').first()).toBeVisible();
  });

  test('muestra TransPoker como proyecto destacado y retiró las tarjetas antiguas', async ({ page }) => {
    await page.goto('/');
    const tp = page.locator('#transpoker');
    await tp.scrollIntoViewIfNeeded();
    await expect(tp).toBeVisible();
    await expect(tp).toContainText('TransPoker');
    await expect(tp.locator('a[href="https://transpoker-nol3.fly.dev"]').first()).toBeVisible();
    await expect(tp.locator('img[src="/projects/transpoker.png"]')).toBeVisible();

    await expect(page.getByRole('heading', { name: /^Inception$/ })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: /^ft_irc$/ })).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText(/ft_transcendence|Transcendence/i);
  });

  test('la navegación lleva a Proyectos y el cambio de idioma responde', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /^(Proyectos|Projects)$/ }).first().click();
    await expect(page.locator('#projects')).toBeInViewport();

    await page.getByRole('button', { name: /Switch to English/ }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toContainText(/Alejandro\s*Cárdenas/i);
  });

  test('PokéForge aparece como spotlight debajo de los proyectos ya publicados', async ({ page }) => {
    await page.goto('/');
    const pf = page.locator('#pokeforge');
    await pf.scrollIntoViewIfNeeded();
    await expect(pf).toBeVisible();
    await expect(pf).toContainText('PokéForge AI');
    await expect(pf.locator('a[href="https://poke-api-9egb.vercel.app/"]').first()).toBeVisible();
    await expect(pf.locator('a[href="https://github.com/Nol3/PokeApi_Globant"]').first()).toBeVisible();
    await expect(pf.locator('img[src="/projects/pokeforge-card.png"]')).toBeVisible();
    await expect(pf.locator('a[href="/pokeforge/caso-estudio/"]').first()).toBeVisible();

    const afterTrip = await page.locator('#projects').evaluate((section) => {
      const trip = section.querySelector('#trip-recommendator');
      const spotlight = section.querySelector('#pokeforge');
      if (!trip || !spotlight) return false;
      return Boolean(trip.compareDocumentPosition(spotlight) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(afterTrip).toBe(true);
  });

  test('TripRecommendator es un spotlight nuevo con portada y plan de día (y sin tarjetas antiguas)', async ({ page }) => {
    await page.goto('/?lang=es');
    const trip = page.locator('#trip-recommendator');
    await trip.scrollIntoViewIfNeeded();
    await expect(trip).toBeVisible();
    await expect(trip).toContainText('TripRecommendator');
    await expect(trip).toContainText('255');
    await expect(trip.locator('a[href="https://trip-recommendator-two.vercel.app/"]').first()).toBeVisible();
    await expect(trip.locator('a[href="https://github.com/Nol3/TripRecommendator"]').first()).toBeVisible();
    await expect(trip.locator('img[src="/projects/trip_recommendator.webp"]')).toBeVisible();

    await trip.getByRole('tab', { name: 'Plan de día' }).click();
    await expect(trip.locator('img[src="/projects/trip_recommendator_plan.webp"]')).toBeVisible();
    await expect(trip).toContainText('230');

    // Las cuatro tarjetas antiguas (01–04) ya no se renderizan
    await expect(page.locator('#projects .space-y-8')).toHaveCount(0);
    const projectsText = (await page.locator('#projects').innerText()).replace(/\s+/g, ' ');
    expect(projectsText).not.toContain('Limitador de Ancho de Banda');
    expect(projectsText).not.toContain('PokéAPI Explorer');
    expect(projectsText).not.toContain('Plataforma de recomendaciones de viaje impulsada por IA');
  });

  test('el recorrido abre por Proyectos (01) y el rail de la Piscina 42 despliega su panel', async ({ page }) => {
    await page.goto('/?lang=es');
    const order = await page.evaluate(() => {
      const ids = ['hero', 'projects', 'about', 'approach', 'experience', 'skills', 'terminal', 'evidence', 'contact'];
      return ids.map((id) => {
        const el = document.getElementById(id);
        return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1;
      });
    });
    expect(order.every((top) => top >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));

    await expect(page.locator('#projects')).toContainText('01 — Proyectos');
    await expect(page.locator('#about')).toContainText('02 — Sobre mí');
    await expect(page.locator('#approach')).toContainText('03 — Cómo trabajo');
    await expect(page.locator('#experience')).toContainText('04 — Experiencia');

    // La piscina queda a un clic desde el hero y desde el rail lateral
    await expect(page.locator('#hero a[href="/piscina-ciberseguridad-42/"]').first()).toBeVisible();
    const rail = page.locator('aside[aria-label="Acceso a la Piscina de Ciberseguridad 42"]');
    await expect(rail).toBeVisible();
    await expect(page.locator('#piscina-rail-panel')).toHaveAttribute('aria-hidden', 'true');
    await rail.locator('a').first().hover();
    await expect(page.locator('#piscina-rail-panel')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('#piscina-rail-panel a[href="/piscina-ciberseguridad-42/caso-estudio/"]')).toBeVisible();
  });
});

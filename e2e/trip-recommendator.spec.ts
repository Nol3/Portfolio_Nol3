import { expect, test } from '@playwright/test';

test.describe('TripRecommendator — caso de estudio', () => {
  test('la página tiene Article + FAQPage + BreadcrumbList, cifras y enlaces', async ({ page }) => {
    await page.goto('/trip-recommendator/caso-estudio/');
    await expect(page).toHaveTitle(/Caso de estudio · TripRecommendator/);
    await expect(page.locator('h1')).toContainText(/TripRecommendator/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/trip-recommendator/caso-estudio/',
    );

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const parsed = blocks.map((block) => JSON.parse(block));
    const types = parsed.map((item) => item['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));
    const article = parsed.find((item) => item['@type'] === 'Article');
    expect(article.headline).toMatch(/TripRecommendator/);
    const faq = parsed.find((item) => item['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(5);

    await expect(page.locator('body')).toContainText('51 ciudades');
    await expect(page.locator('body')).toContainText('255');
    await expect(page.locator('body')).toContainText('41 passed');
    await expect(page.locator('body')).toContainText(/0 infracciones/);
    await expect(page.locator('details')).toHaveCount(5);
    await expect(page.locator('img[src="/projects/trip_recommendator.webp"]')).toBeVisible();
    await expect(page.locator('#api')).toContainText('La API en tres llamadas');
    await expect(page.locator('body')).toContainText('POST /api/plan');
    await expect(page.locator('body')).toContainText('GET /api/cities');
    await expect(page.locator('#ruta-mapa')).toContainText('Ruta en el mapa');
    await expect(page.locator('img[src="/projects/trip_recommendator_map.webp"]')).toBeVisible();
    await expect(page.locator('a[href="https://trip-recommendator-two.vercel.app/"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://nol3.vercel.app/#trip-recommendator"]').first()).toBeVisible();
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflowX).toBeLessThanOrEqual(0);
  });

  test('la home enlaza la ficha de TripRecommendator con su caso de estudio', async ({ page }) => {
    await page.goto('/');
    const trip = page.locator('#trip-recommendator');
    await expect(trip).toBeVisible();
    await expect(trip.locator('a[href="/trip-recommendator/caso-estudio/"]').first()).toBeVisible();
  });
});

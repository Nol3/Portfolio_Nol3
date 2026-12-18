import { expect, test } from '@playwright/test';

test.describe('PokéForge — caso de estudio', () => {
  test('la página tiene Article + FAQPage + BreadcrumbList, cifras y enlaces', async ({ page }) => {
    await page.goto('/pokeforge/caso-estudio/');
    await expect(page).toHaveTitle(/Caso de estudio · PokéForge/);
    await expect(page.locator('h1')).toContainText(/PokéForge/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/pokeforge/caso-estudio/',
    );

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((block) => JSON.parse(block)['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));
    const article = blocks.map((block) => JSON.parse(block)).find((item) => item['@type'] === 'Article');
    expect(article.headline).toMatch(/PokéForge/);

    await expect(page.locator('body')).toContainText(/97 \/ 97/);
    await expect(page.locator('body')).toContainText(/1575 × 2200/);
    await expect(page.locator('a[href="https://poke-api-9egb.vercel.app/"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://github.com/Nol3/PokeApi_Globant"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://nol3.vercel.app/#pokeforge"]').first()).toBeVisible();
  });

  test('la home enlaza la ficha de PokéForge con su caso de estudio', async ({ page }) => {
    await page.goto('/');
    const pf = page.locator('#pokeforge');
    await pf.scrollIntoViewIfNeeded();
    await expect(pf).toBeVisible();
    await expect(pf.locator('a[href="/pokeforge/caso-estudio/"]').first()).toBeVisible();
  });
});

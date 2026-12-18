import { expect, test } from '@playwright/test';

test.describe('TransPoker — caso de estudio', () => {
  test('la página tiene Article + FAQPage + BreadcrumbList, cifras y enlaces', async ({ page }) => {
    await page.goto('/transpoker/caso-estudio/');
    await expect(page).toHaveTitle(/Caso de estudio · TransPoker/);
    await expect(page.locator('h1')).toContainText(/TransPoker/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/transpoker/caso-estudio/',
    );
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((block) => JSON.parse(block)['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));
    const article = blocks.map((block) => JSON.parse(block)).find((item) => item['@type'] === 'Article');
    expect(article.headline).toMatch(/TransPoker/);
    await expect(page.locator('body')).toContainText(/2\.598\.960/);
    await expect(page.locator('body')).toContainText(/26 passed/);
    await expect(page.locator('body')).toContainText(/0 P0/);
    await expect(page.locator('a[href="https://transpoker-nol3.fly.dev"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://nol3.vercel.app/#transpoker"]').first()).toBeVisible();
  });

  test('la home enlaza la ficha de TransPoker con su caso de estudio', async ({ page }) => {
    await page.goto('/');
    const tp = page.locator('#transpoker');
    await expect(tp).toBeVisible();
    await expect(tp.locator('a[href="/transpoker/caso-estudio/"]').first()).toBeVisible();
  });
});

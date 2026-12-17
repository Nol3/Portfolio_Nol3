import { expect, test } from '@playwright/test';

test.describe('Piscina de Ciberseguridad 42 — portal y caso de estudio', () => {
  test('el portal sirve el catálogo, filtra por área y abre la ficha', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/piscina-ciberseguridad-42/');
    await expect(page).toHaveTitle(/Piscina de Ciberseguridad 42/);
    await expect(page.locator('h1')).toContainText('Piscina de');
    await expect(page.locator('.card')).toHaveCount(8);
    await expect(page.locator('#result-count')).toContainText('Mostrando 8 de 8 proyectos');

    await page.locator('.filter', { hasText: /^Redes$/ }).click();
    await expect(page.locator('#result-count')).toContainText('Mostrando 2 de 8 proyectos');
    await expect(page.locator('.card:not([hidden]) .card-title')).toHaveText(['ft_onion', 'Inquisitor']);

    await page.locator('.filter', { hasText: /^Todos$/ }).click();
    await page.fill('#search', 'sqli');
    await expect(page.locator('.card:not([hidden]) .card-title')).toHaveText(['Vaccine']);

    await page.locator('button[data-open="vaccine"]').first().click();
    await expect(page.locator('dialog#detail')).toHaveAttribute('open', '');
    await expect(page.locator('#detail-title')).toHaveText('Vaccine');
    await expect(page.locator('#detail-body .doc-links a').first()).toHaveAttribute(
      'href',
      'https://github.com/Nol3/piscina-ciberseguridad-42/blob/main/projects/Vaccine/README.md',
    );
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog#detail')).not.toHaveAttribute('open', '');
    expect(errors).toEqual([]);
  });

  test('el caso de estudio tiene Article + FAQPage + BreadcrumbList, canonical y CTA', async ({ page }) => {
    await page.goto('/piscina-ciberseguridad-42/caso-estudio/');
    await expect(page).toHaveTitle(/Caso de estudio · Piscina de Ciberseguridad 42/);
    await expect(page.locator('h1')).toContainText(/Piscina de Ciberseguridad 42/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/piscina-ciberseguridad-42/caso-estudio/',
    );

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const parsed = blocks.map((block) => JSON.parse(block));
    const types = parsed.map((item) => item['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));
    const article = parsed.find((item) => item['@type'] === 'Article');
    expect(article.headline).toMatch(/Piscina de Ciberseguridad 42/);

    await expect(page.locator('body')).toContainText('230');
    await expect(page.locator('details.faq')).toHaveCount(6);
    await expect(page.locator('a[href="https://github.com/Nol3/piscina-ciberseguridad-42"]').first()).toBeVisible();
    await expect(page.locator('a[href="../"]').first()).toBeVisible();
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflowX).toBeLessThanOrEqual(0);
  });

  test('la home enlaza la Piscina como spotlight con su caso de estudio', async ({ page }) => {
    await page.goto('/?lang=es');
    const block = page.locator('#piscina-ciberseguridad-42');
    await block.scrollIntoViewIfNeeded();
    await expect(block).toBeVisible();
    await expect(block).toContainText('Piscina de Ciberseguridad 42');
    await expect(block).toContainText('230');
    await expect(block.locator('a[href="/piscina-ciberseguridad-42/"]').first()).toBeVisible();
    await expect(block.locator('a[href="https://github.com/Nol3/piscina-ciberseguridad-42"]').first()).toBeVisible();
    await expect(block.locator('a[href="/piscina-ciberseguridad-42/caso-estudio/"]').first()).toBeVisible();
    await expect(block.locator('img[src="/projects/piscina-ciberseguridad-42.png"]')).toBeVisible();
    const after = await page.locator('#projects').evaluate((section) => {
      const trip = section.querySelector('#trip-recommendator');
      const spotlight = section.querySelector('#piscina-ciberseguridad-42');
      if (!trip || !spotlight) return false;
      return Boolean(trip.compareDocumentPosition(spotlight) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(after).toBe(true);
  });

  test('la sección Evidencia verificable enlaza el portal (ES y EN)', async ({ page }) => {
    await page.goto('/?lang=es');
    const evidence = page.locator('#evidence');
    await evidence.scrollIntoViewIfNeeded();
    await expect(evidence.locator('a[href="https://nol3.vercel.app/piscina-ciberseguridad-42/"]')).toBeVisible();
    await expect(evidence).toContainText('Piscina de Ciberseguridad 42');
    await expect(evidence).toContainText('230');
    await expect(evidence.locator('.card-glow')).toHaveCount(5);

    await page.goto('/?lang=en');
    await evidence.scrollIntoViewIfNeeded();
    await expect(evidence).toContainText('42 Cybersecurity Piscine');
    await expect(evidence.locator('a[href="https://nol3.vercel.app/piscina-ciberseguridad-42/"]')).toBeVisible();
  });
});

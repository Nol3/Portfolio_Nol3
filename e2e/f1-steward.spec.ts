import { expect, test } from '@playwright/test';

test.describe('F1-Steward — landing y demo', () => {
  test('la landing tiene H1, FAQ visible y JSON-LD de SoftwareApplication + FAQPage', async ({ page }) => {
    await page.goto('/f1-steward/');
    await expect(page).toHaveTitle(/F1-Steward/);
    await expect(page.locator('h1')).toContainText(/steward de F1/i);
    await expect(page.locator('body')).toContainText(/adaptador FastF1 real/i);

    const faq = page.getByRole('heading', { name: /Preguntas frecuentes/i });
    await faq.scrollIntoViewIfNeeded();
    await expect(faq).toBeVisible();
    await expect(page.getByText(/¿F1-Steward da sanciones oficiales\?/i)).toBeVisible();

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((block) => JSON.parse(block)['@type']);
    expect(types).toEqual(expect.arrayContaining(['SoftwareApplication', 'FAQPage']));
    const software = blocks.map((block) => JSON.parse(block)).find((item) => item['@type'] === 'SoftwareApplication');
    expect(Array.isArray(software?.featureList)).toBe(true);
    expect(software.featureList.some((item: string) => /FastF1/i.test(item))).toBe(true);
  });

  test('la demo carga el workbench y analiza el pack real FastF1 en la pestaña Triage', async ({ page }) => {
    await page.goto('/demos/f1-steward/');
    await expect(page).toHaveTitle(/F1-Steward/);
    await expect(page.locator('body')).toContainText(/cuatro packs de triaje/i);

    await page.getByRole('tab', { name: /Triage/i }).click();
    const packSelect = page.locator('select').filter({ has: page.locator('option[value="fastf1-monza-2024-ver-nor"]') });
    await packSelect.selectOption('fastf1-monza-2024-ver-nor');
    await expect(page.locator('body')).toContainText(/FastF1 real/i);
    await expect(page.locator('body')).toContainText(/40\.66 m/);
    await expect(page.getByRole('button', { name: /Descargar el resultado del triaje en JSON/i })).toBeVisible();
    await expect(page.locator('body')).toContainText(/triage-kinematics-2026\.1/);
  });

  test('el caso de estudio tiene Article + FAQPage + BreadcrumbList y enlaces a demo y repo', async ({ page }) => {
    await page.goto('/f1-steward/caso-estudio/');
    await expect(page).toHaveTitle(/Caso de estudio · F1-Steward/);
    await expect(page.locator('h1')).toContainText(/F1-Steward/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/f1-steward/caso-estudio/',
    );
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((block) => JSON.parse(block)['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));
    const article = blocks.map((block) => JSON.parse(block)).find((item) => item['@type'] === 'Article');
    expect(article.headline).toMatch(/F1-Steward/);
    await expect(page.locator('body')).toContainText(/2\/5/);
    await expect(page.locator('body')).toContainText(/545/);
    await expect(page.locator('a[href="https://nol3.vercel.app/demos/f1-steward/"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://github.com/Nol3/F1-Steward"]').first()).toBeVisible();
  });
});

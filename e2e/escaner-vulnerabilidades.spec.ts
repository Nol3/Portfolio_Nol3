import { expect, test } from '@playwright/test';

test.describe('Escáner de Vulnerabilidades — spotlight y caso de estudio', () => {
  test('el spotlight enlaza al caso de estudio y muestra la captura del dashboard', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#escaner-de-vulnerabilidades');
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeVisible();
    await expect(card).toContainText(/Escáner de Vulnerabilidades|Vulnerability Scanner/);
    await expect(card).toContainText('CPE-first');
    await expect(card.locator('img[src="/projects/vuln_scanner.png"]')).toBeVisible();
    await expect(card.locator('a[href="/escaner-de-vulnerabilidades/caso-estudio/"]').first()).toBeVisible();
    await expect(card.locator('a[href="https://github.com/Nol3/Escaner-de-vulnerabilidades"]').first()).toBeVisible();
  });

  test('el caso de estudio incluye dashboard, detalle de escaneo e informe PDF', async ({ page }) => {
    await page.goto('/escaner-de-vulnerabilidades/caso-estudio/');
    await expect(page).toHaveTitle(/Escáner de Vulnerabilidades/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://nol3.vercel.app/escaner-de-vulnerabilidades/caso-estudio/',
    );
    await expect(page.locator('h1')).toHaveText('Escáner de Vulnerabilidades');

    const figures = page.locator('figure');
    await expect(figures).toHaveCount(3);
    await expect(figures.nth(0).locator('img[src="/projects/vuln_scanner.png"]')).toBeVisible();
    await expect(figures.nth(1).locator('img[src="/projects/vuln_scanner_scan.png"]')).toBeVisible();

    const report = figures.nth(2).locator('img[src="/projects/vuln_scanner_report.webp"]');
    await report.scrollIntoViewIfNeeded();
    await expect(report).toBeVisible();
    await expect(report).toHaveAttribute('alt', /Executive Summary/);
    await expect(figures.nth(2)).toContainText('Informe PDF real');

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((raw) => JSON.parse(raw)['@type']);
    expect(types).toContain('Article');
    expect(types).toContain('FAQPage');
    expect(types).toContain('BreadcrumbList');

    await page.setViewportSize({ width: 390, height: 844 });
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflowX).toBeLessThanOrEqual(0);
  });
});

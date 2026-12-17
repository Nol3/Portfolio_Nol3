import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'landing', path: '/f1-steward/' },
  { name: 'case-study', path: '/f1-steward/caso-estudio/' },
  { name: 'transpoker-case-study', path: '/transpoker/caso-estudio/' },
  { name: 'pokeforge-case-study', path: '/pokeforge/caso-estudio/' },
  { name: 'trip-recommendator-case-study', path: '/trip-recommendator/caso-estudio/' },
  { name: 'escaner-case-study', path: '/escaner-de-vulnerabilidades/caso-estudio/' },
  { name: 'piscina', path: '/piscina-ciberseguridad-42/' },
  { name: 'piscina-case-study', path: '/piscina-ciberseguridad-42/caso-estudio/' },
  { name: 'demo', path: '/demos/f1-steward/' },
];

for (const pageDef of PAGES) {
  test(`axe: ${pageDef.name} sin violaciones críticas/serias`, async ({ page }) => {
    await page.goto(pageDef.path);
    await page.waitForLoadState('networkidle').catch(() => undefined);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const outDir = join(process.cwd(), 'reports', 'axe');
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, `${pageDef.name}.json`), JSON.stringify(results, null, 2));

    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(
      serious.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
      `violaciones serias/críticas en ${pageDef.path}`,
    ).toEqual([]);
  });
}

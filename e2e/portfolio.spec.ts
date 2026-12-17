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

    const afterExisting = await page.locator('#projects').evaluate((section) => {
      const cards = section.querySelector('.space-y-8');
      const spotlight = section.querySelector('#pokeforge');
      if (!cards || !spotlight) return false;
      return Boolean(cards.compareDocumentPosition(spotlight) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(afterExisting).toBe(true);
  });
});

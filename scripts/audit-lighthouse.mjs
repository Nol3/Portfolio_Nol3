import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.AUDIT_BASE_URL || 'https://nol3.vercel.app';
const targets = process.argv.slice(2);
const pages = targets.length
  ? targets.map((item) => ({ name: item.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'page', url: item }))
  : [
      { name: 'home', url: `${base}/` },
      { name: 'landing', url: `${base}/f1-steward/` },
      { name: 'case-study', url: `${base}/f1-steward/caso-estudio/` },
      { name: 'transpoker-case-study', url: `${base}/transpoker/caso-estudio/` },
      { name: 'pokeforge-case-study', url: `${base}/pokeforge/caso-estudio/` },
      { name: 'escaner-case-study', url: `${base}/escaner-de-vulnerabilidades/caso-estudio/` },
      { name: 'trip-recommendator-case-study', url: `${base}/trip-recommendator/caso-estudio/` },
      { name: 'demo', url: `${base}/demos/f1-steward/` },
      { name: 'piscina', url: `${base}/piscina-ciberseguridad-42/` },
      { name: 'piscina-case-study', url: `${base}/piscina-ciberseguridad-42/caso-estudio/` },
    ];

const outDir = join(process.cwd(), 'reports', 'lighthouse');
mkdirSync(outDir, { recursive: true });

const lighthouseCli = join(process.cwd(), 'node_modules', 'lighthouse', 'cli', 'index.js');
if (!existsSync(lighthouseCli)) {
  console.error('Falta lighthouse: ejecuta npm install');
  process.exit(1);
}

let failed = false;
const summary = [];
for (const page of pages) {
  const outFile = join(outDir, `${page.name}.json`);
  console.log(`\nLighthouse: ${page.url}`);
  const run = spawnSync(
    process.execPath,
    [
      lighthouseCli,
      page.url,
      '--quiet',
      '--only-categories=performance,accessibility,best-practices,seo',
      '--output=json',
      `--output-path=${outFile}`,
      '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
    ],
    { stdio: 'inherit', timeout: 180_000 },
  );
  if (run.status !== 0 || !existsSync(outFile)) {
    console.error(`Lighthouse falló para ${page.url} (status ${run.status})`);
    failed = true;
    continue;
  }
  const report = JSON.parse(readFileSync(outFile, 'utf8'));
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([key, value]) => [key, Math.round((value.score ?? 0) * 100)]),
  );
  summary.push({ page: page.name, scores });
  console.log(`${page.name}:`, scores);
  const thresholds = { performance: 70, accessibility: 90, 'best-practices': 90, seo: 90 };
  for (const [key, min] of Object.entries(thresholds)) {
    if ((scores[key] ?? 0) < min) {
      console.error(`  ${page.name}: ${key}=${scores[key]} < ${min}`);
      failed = true;
    }
  }
  // El JSON completo queda en reports/lighthouse; el resumen pequeño se guarda aparte.
  writeFileSync(join(outDir, `${page.name}.summary.json`), JSON.stringify({ url: page.url, scores }, null, 2));
}
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2));
console.log('\nResumen:', JSON.stringify(summary));
if (failed) process.exit(1);

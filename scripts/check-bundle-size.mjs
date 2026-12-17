import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

// Presupuestos de tamaño de los bundles que se sirven en producción.
// Se miden los bytes gzip reales (no el tamaño del disco) porque es lo que viaja por la red.
// Si se supera el presupuesto, el script falla: hay que justificar el cambio o aplicar code splitting.
const bundles = [
  { name: 'home', dir: 'dist/assets', jsKiB: 140, cssKiB: 12 },
  { name: 'demo-f1-steward', dir: 'public/demos/f1-steward/assets', jsKiB: 120, cssKiB: 10 },
];

const KIB = 1024;
let failed = false;
const rows = [];

for (const bundle of bundles) {
  let files;
  try {
    files = readdirSync(bundle.dir).filter((file) => /\.(js|css)$/.test(file));
  } catch (error) {
    console.error(`No se puede leer ${bundle.dir}: ${error.message}`);
    failed = true;
    continue;
  }
  if (files.length === 0) {
    console.error(`No hay assets JS/CSS en ${bundle.dir}; ejecuta npm run build antes`);
    failed = true;
    continue;
  }
  let jsBytes = 0;
  let cssBytes = 0;
  for (const file of files) {
    const path = join(bundle.dir, file);
    const raw = readFileSync(path);
    const gzip = gzipSync(raw).length;
    if (file.endsWith('.js')) jsBytes += gzip;
    else cssBytes += gzip;
    rows.push({ bundle: bundle.name, file, raw: raw.length, gzip });
  }
  const jsKiB = jsBytes / KIB;
  const cssKiB = cssBytes / KIB;
  rows.push({
    bundle: bundle.name,
    file: 'TOTAL gzip',
    raw: statSync(bundle.dir).size,
    gzip: jsBytes + cssBytes,
    total: true,
  });
  if (jsKiB > bundle.jsKiB) {
    console.error(
      `${bundle.name}: JS ${jsKiB.toFixed(1)} KiB gzip > presupuesto ${bundle.jsKiB} KiB`,
    );
    failed = true;
  }
  if (cssKiB > bundle.cssKiB) {
    console.error(
      `${bundle.name}: CSS ${cssKiB.toFixed(1)} KiB gzip > presupuesto ${bundle.cssKiB} KiB`,
    );
    failed = true;
  }
}

console.log('Presupuesto de bundles (gzip):');
for (const row of rows) {
  const kind = row.total ? 'TOTAL' : 'asset';
  console.log(
    `  ${row.bundle.padEnd(18)} ${kind.padEnd(5)} ${row.file.padEnd(32)} ` +
      `${(row.gzip / KIB).toFixed(1).padStart(7)} KiB gzip  (${(row.raw / KIB).toFixed(1)} KiB raw)`,
  );
}

if (failed) {
  console.error('\nBundle fuera de presupuesto.');
  process.exit(1);
}
console.log('\nOK: todos los bundles dentro de presupuesto.');

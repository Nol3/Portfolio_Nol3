# Informe Lighthouse — 10 páginas del portfolio (2026-12-19)

Auditoría móvil de Lighthouse 13 sobre las **10 URLs del sitemap** en producción
(`https://nol3.vercel.app`), tras el botón «← Volver al portfolio» de la Piscina, la
sincronización del espejo y el fallback sin anclajes muertos (commit `e89631f`).
Pasada única y aislada, sin otras tareas en la máquina. Umbrales del script
`scripts/audit-lighthouse.mjs`: rendimiento ≥ 70, accesibilidad / buenas prácticas / SEO ≥ 90.

## Resultados

| Página | URL | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | `/` | **95** | 100 | 100 | 100 | 1,8 s | 1,8 s | 230 ms | 0 |
| Landing F1 | `/f1-steward/` | **98** | 100 | 100 | 100 | 1,9 s | 1,9 s | 0 ms | 0,043 |
| Caso F1 | `/f1-steward/caso-estudio/` | **99** | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0,017 |
| Caso TransPoker | `/transpoker/caso-estudio/` | **98** | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0 |
| Caso PokéForge | `/pokeforge/caso-estudio/` | **98** | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0 |
| Caso Escáner | `/escaner-de-vulnerabilidades/caso-estudio/` | **100** | 100 | 100 | 100 | 1,0 s | 1,6 s | 30 ms | 0 |
| Caso TripRecommendator | `/trip-recommendator/caso-estudio/` | **98** | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0 |
| Demo F1-Steward | `/demos/f1-steward/` | **98** | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0 |
| Portal Piscina 42 | `/piscina-ciberseguridad-42/` | **100** | 100 | 100 | 100 | 0,9 s | 0,9 s | 50 ms | 0 |
| Caso Piscina 42 | `/piscina-ciberseguridad-42/caso-estudio/` | **100** | 100 | 100 | 100 | 0,9 s | 0,9 s | 30 ms | 0 |

**10/10 páginas** cumplen los cuatro umbrales; accesibilidad, buenas prácticas y SEO salen
**100** en todas. Rendimiento 95–100, con la home en 95 (94 en la pasada del 17-dic) y LCP
≤ 1,9 s en todas las páginas (frente a los 2,89 s de la home el 17-dic; parte de la mejora es
la variación de red simulada entre pasadas). CLS ≤ 0,043 y TBT ≤ 230 ms.

## Artefactos y reproducción

- JSON completos, resúmenes por página y `summary.json`: `reports/lighthouse/` (ignorado por
  git) y copia fechada en `RAG_F1/docs/auditoria_2026-12-19/lighthouse/`.
- Métricas de este informe: `reports/lighthouse/2026-12-19_metrics.json`.
- Reproducir: `npm run audit:lighthouse` (10 páginas en `https://nol3.vercel.app`); para una
  sola: `node scripts/audit-lighthouse.mjs https://nol3.vercel.app/`.
- Nota metodológica: es una pasada de laboratorio (emulación móvil), no Core Web Vitals de
  campo; ejecutar Lighthouse en paralelo con otras tareas sube el TBT y baja la nota de forma
  artificial.

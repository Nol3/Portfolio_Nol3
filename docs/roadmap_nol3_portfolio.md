# Roadmap Portfolio_Nol3

Fecha de corte: **2026-12-16**. Fuentes: revisión de `Portfolio_Nol3`, landing de F1-Steward,
`docs/roadmap_f1_steward.md`, hallazgos de la auditoría competitiva y estado de SEO/indexación.

Estado de referencia: `nol3.vercel.app` desplegado por Vercel desde `main`; landing
`/f1-steward/` y demo `/demos/f1-steward/` responden 200; repo `Nol3/Portfolio_Nol3`.

## P0 — contenido y coherencia con F1-Steward

- [x] Ficha destacada de F1-Steward con 4 pilares: Reglamento, Race Engineer, Steward forense y
      Triaje determinista.
- [x] Métricas sincronizadas con la última medición limpia: **545 tests**, **76,97 %** cobertura,
      32 casos de evaluación (15 RAG · 9 forenses · 8 triaje).
- [x] Límites medidos en la misma ficha (n=9 forense, n=8 sintético de triaje, coste y latencia).
- [x] Pilar 04 actualizado con el **adaptador FastF1 real** (decímetros → metros) y contrato de
      unidades; demo con 3 packs sintéticos + 1 ejemplo real de Monza 2024 (VER/NOR).
- [x] Enlaces visibles a demo, GitHub, ficha del proyecto y documentación del repo.
- [x] README del portfolio con el proyecto y enlace a la demo y a la ficha.

## P0 — SEO y metadatos

- [x] Home con `<title>`, description, keywords, canonical, OG/Twitter, `og-image.png` 1200×630,
      JSON-LD `Person` + `ItemList` con `SoftwareApplication` de F1-Steward, `sameAs` y `codeRepository`.
- [x] Landing estática `/f1-steward/` con H1, canonical propio, OG/Twitter, `SoftwareApplication`
      con `featureList`, `FAQPage` y preguntas frecuentes visibles.
- [x] Sitemap con `/`, `/demos/f1-steward/` y `/f1-steward/`; `robots.txt`, `llms.txt`,
      `site.webmanifest` y `favicon.svg` de la demo.
- [x] Imagen OG de la demo 1200×630 y título canónico `F1-Steward — Explainable F1 Race Steward`.
- [x] Backlinks propios: README del perfil `github.com/Nol3`, README del repo de F1-Steward y
      descripción/topics del repo.
- [x] **Google Search Console**: propiedad `https://nol3.vercel.app/` verificada (archivo
      `public/googlec341ecc98db2c4a8.html`, servido en producción). Comprobado en Inspección de
      URLs el 2026-12-17: la home `/` **está indexada**; `/f1-steward/` y `/demos/f1-steward/`
      todavía no («Google no reconoce esta URL»); `/sitemap.xml` enviado y leído el 17-dic-2026
      (estado Correcto, 3 URLs descubiertas). «Solicitar indexación» intentado para `/` y
      `/f1-steward/`: Google responde **«Cuota superada»** (límite diario de la propiedad) →
      reintentar mañana.
- [ ] **Backlink externo**: publicar un post técnico o entrada de directorio que enlace la landing;
      sin autoridad externa el ranking de marca no se puede garantizar.
- [ ] **Monitorizar queries de marca** (`F1-Steward`, `F1 Steward`, `site:nol3.vercel.app f1-steward`).

## P1 — rendimiento, accesibilidad y calidad web

- [x] Build de producción con Vite (`npm run build`) verificado antes de cada push.
- [x] Demo estática sin claves ni backend; fuentes con `preconnect` y `display=swap`; imágenes con
      `alt`; navegación con breadcrumb al portfolio.
- [x] Botón de descarga JSON en el panel de triaje y texto de contrato de unidades visible.
- [x] Verificación en navegador de la demo: 4 pestañas y 4 ejemplos de triaje; título y JSON-LD
      correctos.
- [x] **Auditoría axe automatizada**: `e2e/accessibility.spec.ts` con `@axe-core/playwright`
      (WCAG 2 A/AA + 2.1 A/AA) sobre home, landing y demo; 3/3 en verde sin violaciones
      serias/críticas. Se corrigieron los contrastes de botones/textos y los `aria-label` que no
      incluían el texto visible; informes en `reports/axe/` (ignorado por git).
- [x] **Pruebas E2E**: Playwright (`e2e/portfolio.spec.ts`, `e2e/f1-steward.spec.ts`): home con la
      ficha de F1-Steward (545/76,97/adaptador FastF1), navegación a Proyectos y cambio de idioma,
      landing con FAQ + JSON-LD, demo con el pack real FastF1 en Triage y bloque destacado de
      TransPoker sin rastro de las tarjetas retiradas; 5/5 en verde.
- [x] **Scripts de auditoría**: `npm run test:e2e`, `npm run audit:axe`, `npm run audit:lighthouse`
      y `npm run audit`; `reports/`, `test-results/` y `playwright-report/` quedan fuera de git.
- [x] **Lighthouse automatizado**: `scripts/audit-lighthouse.mjs` ejecuta Lighthouse sobre home,
      landing y demo, guarda JSON + resumen y aplica umbrales (performance ≥70, accessibility ≥90,
      best-practices ≥90, SEO ≥90). Última pasada en vivo (2026-12-16): home **93/100/100/100**,
      landing **99/100/100/100**, demo **85/100/100/100** (performance/accessibility/best-practices/SEO),
      3/3 dentro de umbral; resumen en `RAG_F1\docs\auditoria_2026-12-16\lighthouse_summary.json`.
- [ ] **Presupuesto de rendimiento**: vigilar tamaño del bundle JS (>430 KB en la demo) y cargar
      vídeos/imágenes con `loading="lazy"` cuando aplique.

## P2 — evolución

- [x] **Caso de estudio**: `/f1-steward/caso-estudio/` con `Article` + `FAQPage` +
      `BreadcrumbList`, arquitectura, decisiones, cifras (incluido el 1/4 real), límites y enlaces
      a demo/repo; enlazado desde la landing, el `sitemap.xml` y `llms.txt`; E2E y axe lo cubren.
- [ ] Enlazar la ficha de F1-Steward desde el README del perfil y desde un post técnico.
- [ ] Revisar copy ES/EN cuando cambien métricas de tests/cobertura (hoy `translations.tsx` es la
      fuente de la ficha).

## Verificación de esta iteración

```bash
npm run build
git status --short
curl -sI https://nol3.vercel.app/f1-steward/
curl -sI https://nol3.vercel.app/demos/f1-steward/
```

Comprobado: home y landing 200; landing con 545 tests / 76,97 %; demo con 4 ejemplos de triaje y
botón de descarga JSON; metadatos y JSON-LD actualizados.

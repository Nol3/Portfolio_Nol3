# Roadmap Portfolio_Nol3

Fecha de corte: **2026-12-17**. Fuentes: revisión de `Portfolio_Nol3`, landing y caso de estudio de
F1-Steward, `docs/roadmap_f1_steward.md`, hallazgos de la auditoría competitiva y estado real de
SEO/indexación.

Estado de referencia: `nol3.vercel.app` desplegado por Vercel desde `main`; home, landing
`/f1-steward/`, caso de estudio `/f1-steward/caso-estudio/` y demo `/demos/f1-steward/` responden
200; repo `Nol3/Portfolio_Nol3`; sitemap con **4 URLs**.

## P0 — contenido y coherencia con F1-Steward

- [x] Ficha destacada de F1-Steward con 4 pilares: Reglamento, Race Engineer, Steward forense y
      Triaje determinista. **TransPoker** añadido como segundo proyecto destacado; retiradas las
      tarjetas antiguas (Inception, ft_irc, Transcendence) y sus capturas.
- [x] Métricas sincronizadas con la última medición limpia: **545 tests**, **76,97 %** cobertura,
      32 casos de evaluación (15 RAG · 9 forenses · 8 triaje) + set real n=4.
- [x] Límites medidos en la misma ficha (n=9 forense, n=8 sintético de triaje, n=4 real 1/4, coste
      y latencia).
- [x] Pilar 04 actualizado (ES y EN) con el **adaptador FastF1 real** (decímetros → metros) y
      contrato de unidades; demo con 3 packs sintéticos + 1 ejemplo real de Monza 2024 (VER/NOR).
- [x] Enlaces visibles a demo, GitHub, ficha del proyecto, caso de estudio y documentación del repo.
- [x] README del portfolio con el proyecto, demo, landing y caso de estudio.
- [x] CV ES/EN actualizados con F1-Steward y TransPoker.

## P0 — SEO y metadatos

- [x] Home con `<title>`, description, keywords, canonical, OG/Twitter, `og-image.png` 1200×630,
      JSON-LD `Person` + `ItemList` con `SoftwareApplication` de F1-Steward y TransPoker, `sameAs`
      y `codeRepository`.
- [x] Landing estática `/f1-steward/` con H1, canonical propio, OG/Twitter, `SoftwareApplication`
      con `featureList`, `FAQPage` y preguntas frecuentes visibles; CTA y footer al caso de estudio.
- [x] **Caso de estudio** `/f1-steward/caso-estudio/` con `Article` + `FAQPage` +
      `BreadcrumbList`, canonical, OG/Twitter, arquitectura, decisiones, cifras (545/76,97 %, n=4
      real 1/4), límites y enlaces a demo/repo/docs. Lighthouse **98/100/100/100**.
- [x] Sitemap con **4 URLs** (`/`, `/f1-steward/`, `/f1-steward/caso-estudio/`,
      `/demos/f1-steward/`); `robots.txt`, `llms.txt`, `site.webmanifest` y `favicon.svg` de la demo.
- [x] Imagen OG de la demo 1200×630 y título canónico `F1-Steward — Explainable F1 Race Steward`.
- [x] Backlinks propios: README del perfil `github.com/Nol3`, README del repo de F1-Steward y
      descripción/topics del repo; enlaces internos landing ↔ caso de estudio ↔ demo.
- [x] **Google Search Console — configuración**: propiedad `https://nol3.vercel.app/` verificada
      con `public/googlec341ecc98db2c4a8.html` (HTTP 200 en producción). `sitemap.xml` enviado el
      2026-12-17 (3 URLs descubiertas; después añadido el caso de estudio → 4 URLs en el sitemap).
      Inspección de URLs: home `/` **indexada**; `/f1-steward/` y `/demos/f1-steward/` aún no
      («Google no reconoce esta URL»); caso de estudio nuevo, pendiente de rastreo.
- [~] **Solicitar indexación**: cupo diario agotado el 2026-12-17 para `/f1-steward/` y
      `/demos/f1-steward/` («Cuota superada»). Reintentar en 24 h para esas dos y para
      `/f1-steward/caso-estudio/`; el sitemap ya las anuncia.
- [~] **Backlink externo**: material de LinkedIn y dev.to preparado en
      `Desktop\Linkedin_MOMENTO` (post principal, primer comentario, tarjeta 1:1, versión corta,
      English version y borrador dev.to con canonical); **pendiente publicar** desde las cuentas
      del propietario. El perfil de GitHub ya enlaza.
- [ ] **Monitorizar queries de marca** (`F1-Steward`, `F1 Steward`, `site:nol3.vercel.app f1-steward`)
      y revisar Search Console a los 3–7 días.

## P1 — rendimiento, accesibilidad y calidad web

- [x] Build de producción con Vite (`npm run build`) y `npm run lint` sin errores antes de cada push.
- [x] Demo estática sin claves ni backend; fuentes con `preconnect` y `display=swap`; imágenes con
      `alt`; navegación con breadcrumb al portfolio.
- [x] Botón de descarga JSON en el panel de triaje y texto de contrato de unidades visible.
- [x] **Auditoría axe automatizada**: `e2e/accessibility.spec.ts` con `@axe-core/playwright`
      (WCAG 2 A/AA + 2.1 A/AA) sobre home, landing, caso de estudio y demo; **4/4 en verde** sin
      violaciones serias/críticas. Se corrigieron contrastes de botones/textos y `aria-label` que
      no incluían el texto visible; informes en `reports/axe/` (ignorado por git).
- [x] **Pruebas E2E**: Playwright **6/6 en verde** (`e2e/portfolio.spec.ts`,
      `e2e/f1-steward.spec.ts`): home + ficha F1-Steward, TransPoker y retirada de tarjetas
      antiguas, navegación a Proyectos y cambio de idioma, landing con FAQ/JSON-LD, demo con el
      pack real FastF1 en Triage y caso de estudio con Article/FAQ/Breadcrumb y enlaces.
- [x] **Scripts de auditoría**: `npm run test:e2e`, `npm run audit:axe`, `npm run audit:lighthouse`
      y `npm run audit`; `reports/`, `test-results/` y `playwright-report/` quedan fuera de git.
- [x] **Lighthouse automatizado**: `scripts/audit-lighthouse.mjs` audita home, landing, caso de
      estudio y demo, guarda JSON + resumen y aplica umbrales (performance ≥70, accessibility ≥90,
      best-practices ≥90, SEO ≥90). Última pasada en vivo:
      - home: **93 / 100 / 100 / 100**
      - landing: **99 / 100 / 100 / 100**
      - caso de estudio: **98 / 100 / 100 / 100**
      - demo: **85 / 100 / 100 / 100**
      (performance / accessibility / best-practices / SEO); 4/4 dentro de umbral.
      Resumen en `RAG_F1\docs\auditoria_2026-12-16\lighthouse_summary.json`.
- [ ] **Presupuesto de rendimiento**: vigilar tamaño del bundle JS (>430 KB en la demo) y cargar
      vídeos/imágenes con `loading="lazy"` cuando aplique.

## P2 — evolución

- [x] Caso de estudio publicado y enlazado desde landing, sitemap y `llms.txt`; cubierto por E2E y axe.
- [x] Ficha de F1-Steward enlazada desde el README del perfil `github.com/Nol3`.
- [~] Post técnico que enlace la ficha y la landing: borrador listo en `Desktop\Linkedin_MOMENTO`;
      pendiente de publicar.
- [x] Copy ES/EN revisado cuando cambiaron métricas/adaptador (hoy `translations.tsx` es la fuente
      de la ficha y `545 / 76,97 %` está sincronizado).
- [ ] Revisar Core Web Vitals y páginas indexadas en Search Console cuando empiece a haber datos.

## Verificación de esta iteración

```bash
npm run lint
npm run build
npm run test:e2e
npm run audit:axe
npm run audit:lighthouse
curl -sI https://nol3.vercel.app/f1-steward/
curl -sI https://nol3.vercel.app/f1-steward/caso-estudio/
curl -sI https://nol3.vercel.app/demos/f1-steward/
```

Comprobado: home, landing, caso de estudio y demo responden 200; sitemap con 4 URLs; landing con
545 tests / 76,97 %, 4 ejemplos de triaje y descarga JSON; caso de estudio con JSON-LD válido;
E2E 6/6, axe 4/4 y Lighthouse 4/4 dentro de umbral.

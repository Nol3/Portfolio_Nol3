# Roadmap Portfolio_Nol3 — plan activo y handoff para siguientes sesiones

Fecha de corte: **2026-12-17**. Fuente de verdad del estado y del trabajo pendiente del portfolio
(React + TypeScript + Vite + Tailwind + Framer Motion; despliegue automático en Vercel desde `main`).

- Repo: **https://github.com/Nol3/Portfolio_Nol3**
- Web: **https://nol3.vercel.app/**
- Ficha F1-Steward: **https://nol3.vercel.app/f1-steward/**
- Caso de estudio: **https://nol3.vercel.app/f1-steward/caso-estudio/**
- Demo F1-Steward: **https://nol3.vercel.app/demos/f1-steward/**
- Roadmap hermano de producto/SEO/calidad de F1: `F1_steward/docs/roadmap_f1_steward.md`

## 0 · Retomar en 60 segundos

1. Lee **1 (Estado verificado)** y **5 (Backlog)**.
2. `git status --short && git log --oneline -5`; `npm install` solo si cambió `package.json`.
3. Verifica: `npm run lint && npm run build && npm run test:e2e && npm run audit:axe`.
4. Si tocas contenido de F1-Steward, mantén las cifras sincronizadas con
   `F1_steward/docs/roadmap_f1_steward.md` y `docs/qa/numeros.json` (hoy **545 tests / 76,97 %**).
5. Push a `main` ⇒ Vercel despliega automáticamente; comprueba las URLs en vivo y, si cambia el
   sitemap, añade/actualiza `<loc>` en `public/sitemap.xml` y refresca `llms.txt`.
6. Artefactos e informes: `RAG_F1` (fuera del repo). Material LinkedIn/dev.to: `Linkedin_MOMENTO/`.

## 1 · Estado verificado (2026-12-17)

| Elemento | Valor |
|---|---|
| Commits recientes | `e993665` fuera tarjetas antiguas + spotlight TripRecommendator · `a135d84` Proyectos primero, copy compacto, rail Piscina 42 y caso Trip · `7a6f043` gap uniforme entre proyectos, 02–05 más visuales y fuera el Terminal · `802a318` overflow móvil 0 px + API y ruta en mapa en el caso Trip · tanda actual: 3.ª figura (PDF) del caso Escáner, spec e2e del Escáner y axe 10/10 |
| Build / lint | `npm run build` OK · `npm run lint` «No issues found» |
| E2E (Playwright) | **21/21 en verde** en local en 7 specs (`portfolio`, `f1-steward`, `transpoker`, `pokeforge`, `piscina`, `trip-recommendator`, `escaner-vulnerabilidades`) · CI verde |
| axe-core | **10/10 páginas** sin violaciones serias/críticas (home, landings/casos F1, TransPoker, PokéForge, Escáner y TripRecommendator, portal Piscina y su caso, demo) |
| Lighthouse (en vivo, 17-dic) | home **94 / 100 / 100 / 100** · landing **98 / 100 / 100 / 100** · caso F1 **99 / 100 / 100 / 100** · caso TransPoker **99 / 100 / 100 / 100** · demo **98 / 100 / 100 / 100** (perf / a11y / best-practices / SEO) |
| Sitemap | **10 URLs**: `/`, `/f1-steward/`, `/f1-steward/caso-estudio/`, `/demos/f1-steward/`, `/transpoker/caso-estudio/`, `/pokeforge/caso-estudio/`, `/escaner-de-vulnerabilidades/caso-estudio/`, `/trip-recommendator/caso-estudio/`, `/piscina-ciberseguridad-42/`, `/piscina-ciberseguridad-42/caso-estudio/` |
| Search Console | Propiedad verificada con archivo; sitemap enviado (5 URLs tras añadir TransPoker); `/` **indexada**; landing, demo, caso F1 y caso TransPoker pendientes; cupo diario agotado el 17-dic; informe en `docs/informe_indexacion_cwv.md` |
| Bing Webmaster Tools | Alta por importación de Search Console; sitemap **Success** (4 URLs al importar; ahora 5); 3 URLs enviadas por URL Submission (17-dic); pendiente enviar el caso TransPoker |
| Demo | 4 pestañas; 4 ejemplos de triaje (3 sintéticos + 1 FastF1 real Monza 2024 VER/NOR); descarga JSON; sin claves ni backend |
| Fuente de métricas F1 | `src/i18n/translations.tsx` (ES/EN) + `public/f1-steward/index.html` + home `index.html` + caso de estudio: **545 tests / 76,97 %**; 32 casos de evaluación + benchmark real n=5 (2/5: Singapur y Azerbaiyán); caso F1 actualizado a 2/5 |

## 2 · Mapa del repo: dónde tocar cada cosa

| Área | Ficheros |
|---|---|
| App y secciones | `src/App.tsx` (Hero → 01 Proyectos → 02 Sobre mí → 03 Cómo trabajo → 04 Experiencia → 05 Habilidades → 06 Evidencia → 07 Contacto; sin Terminal desde `7a6f043`) · `src/components/{Header,Hero,About,Approach,Experience,Projects,Skills,Evidence,Contact,Footer,CountUp,CyberRail}.tsx` · `src/config/links.ts` · `src/hooks/useScrollReveal.ts` |
| Textos ES/EN | `src/i18n/translations.tsx` (hero, secciones 02–05, spotlights F1/TransPoker/Escáner/Trip/PokéForge/Piscina, rail, Evidencia; claves `terminal` eliminadas) |
| Landing F1-Steward | `public/f1-steward/index.html` (H1, tabla comparativa, FAQ visible, JSON-LD `SoftwareApplication` + `FAQPage`, CTA al caso de estudio) |
| Caso de estudio | `public/f1-steward/caso-estudio/index.html` (contenido largo, `Article` + `FAQPage` + `BreadcrumbList`, tabla de cifras, límites, 2/5 real, FAQ y enlaces) |
| Demo estática | `public/demos/f1-steward/` (build de `F1_steward/frontend` con `VITE_DEMO_MODE=1`; no editar a mano: reconstruir y copiar) |
| SEO / archivos raíz | `index.html`, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, `public/site.webmanifest`, `public/og-image.png`, `public/CV_Alejandro_Cardenas_{ES,EN}.pdf` |
| Verificación Google | `public/googlec341ecc98db2c4a8.html` (contenido: `google-site-verification: googlec341ecc98db2c4a8.html`) — **no borrar** |
| E2E | `playwright.config.ts`, `e2e/{portfolio,f1-steward,transpoker,pokeforge,piscina,trip-recommendator,escaner-vulnerabilidades,accessibility}.spec.ts` |
| Accesibilidad | `e2e/accessibility.spec.ts` (`@axe-core/playwright`, WCAG 2 A/AA + 2.1 A/AA) |
| Lighthouse | `scripts/audit-lighthouse.mjs` (`AUDIT_BASE_URL` o URLs por argumento; umbrales perf ≥70, resto ≥90) |
| Config | `package.json` scripts `dev/build/typecheck/lint/preview/test:e2e/audit:axe/audit:lighthouse/audit`; `vite.config.ts`; `.gitignore` ignora `reports/`, `test-results/`, `playwright-report/`, `*.tsbuildinfo` |
| Docs | `README.md`, `docs/roadmap_nol3_portfolio.md` (este) |

## 3 · Restricciones de diseño y contenido (no romper)

- **Sin claves ni backend en la demo pública**: fixtures precargados; la demo estática no llama a
  APIs reales; los enlaces a GitHub/landing sí.
- **Cifras sincronizadas**: 545 tests · 76,97 % cobertura · 45 módulos/media 83,9 % · 5948
  sentencias/1370 sin cubrir · bench sintético n=8 (8/8, 5/8, 6/8) y real n=5 (2/5) · forense n=9
  (8/9, 1/9, 1/4). Si cambia F1, actualizar `translations.tsx` (ES y EN), landing, caso de estudio,
  home y `llms.txt` si aplica.
- **Honestidad**: n=5 real = **2/5** y límites visibles; no llamar oráculo ni sanción oficial; no
  afiliación FIA/F1; no garantizar #1 en Google; no inventar ratings ni premios.
- **Accesibilidad**: mantener contrastes (`bg-blue-600`, `bg-sky-700`, `text-slate-400` aprox.),
  botones/idioma con `aria-label` que **incluya** el texto visible, breadcrumbs sin `aria-label`
  que oculte el texto, `:focus-visible` visible. Axe debe seguir 9/9; cualquier texto visible dentro de
  un enlace/botón debe estar en su `aria-label` (ya pasó con el rail: `label-content-name-mismatch`).
- **SEO**: cada página nueva estática necesita `<title>`, `meta description`, canonical propio,
  OG/Twitter, H1, contenido visible, JSON-LD válido; añadirla a `sitemap.xml` y a
  `e2e/accessibility.spec.ts` + `scripts/audit-lighthouse.mjs` + un test E2E.
- **Sin rutas locales de usuario** en HTML, JSON-LD, docs o artifacts publicados.
- **No dejar múltiples países/idiomas inconsistentes**: `translations.tsx` tiene ES y EN; los
  cambios de copy deben ir en ambos (p. ej. adaptador FastF1 se añadió a los dos).
- **TransPoker** es el segundo proyecto destacado; las tarjetas antiguas (Inception, ft_irc,
  Transcendence) se retiraron con sus capturas; no reintroducirlas sin decisión del usuario.

## 4 · Runbook: desarrollo, auditorías y despliegue

```bash
# desarrollo / calidad
npm install
npm run dev
npm run lint
npm run build                # tsc -b && vite build

# pruebas funcionales (local en 127.0.0.1:4173 con preview; en Windows usa Edge por defecto)
npm run test:e2e
E2E_BASE_URL=https://nol3.vercel.app npx playwright test e2e/portfolio.spec.ts e2e/f1-steward.spec.ts

# accesibilidad
npm run audit:axe
E2E_BASE_URL=https://nol3.vercel.app npx playwright test e2e/accessibility.spec.ts

# Lighthouse (por defecto home, landing, caso de estudio y demo en https://nol3.vercel.app)
npm run audit:lighthouse
node scripts/audit-lighthouse.mjs https://nol3.vercel.app/f1-steward/caso-estudio/

# publicar
git status --short && git add <archivos> && git commit -m "..." && git push origin main
# Vercel despliega main; comprobar con curl -sI https://nol3.vercel.app/<ruta>
```

- Playwright usa `channel: msedge` en Windows y `preview` en :4173; si el puerto está ocupado,
  `reuseExistingServer` reutiliza la instancia. Los informes van a `reports/` (ignorado).
- Para actualizar la demo: en `F1_steward/frontend`:
  `VITE_DEMO_MODE=1 VITE_API_DOCS=https://github.com/Nol3/F1-Steward npm run build`, borrar
  `Portfolio_Nol3/public/demos/f1-steward/*`, copiar `dist/*`, `npm run build` y push.
- Copias de informes en `RAG_F1/docs/auditoria_2026-12-16/`:
  `lighthouse_summary.json`, `home.json`, `landing.json`, `case-study.json`/`demo.json` de axe
  (actualizar si se re-ejecuta).
- Capturas recientes en `RAG_F1/docs/screenshots/`: demo triage, portfolio F1, landing FAQ y
  `2026-12-17_f1_caso_estudio.png`.

## 5 · Backlog priorizado (con criterios de aceptación)

Estados: `[x]` hecho · `[~]` parcial · `[ ]` pendiente · `[B]` bloqueo humano/externo.

### P0 — contenido, SEO y verificación (hecho)

- [x] **P0-01 Ficha F1-Steward**: 4 pilares, métricas 545/76,97, límites, enlaces a demo/repo/ficha/
  documentación; TransPoker como segundo destacado; README del portfolio actualizado; CV ES/EN
  actualizados.
- [x] **P0-02 Landing `/f1-steward/`**: H1, canonical, OG/Twitter, `SoftwareApplication` con
  `featureList`, `FAQPage` + FAQ visible, CTA al caso de estudio y `demo`.
- [x] **P0-03 Caso de estudio `/f1-steward/caso-estudio/`**: `Article` + `FAQPage` +
  `BreadcrumbList`, canonical, OG/Twitter, arquitectura, decisiones, tabla de cifras, 2/5 real,
  límites, FAQ y enlaces; enlazado desde landing, sitemap, `llms.txt`; cubierto por E2E, axe y
  Lighthouse.
- [x] **P0-04 SEO técnico**: sitemap con **5 URLs** (`/transpoker/caso-estudio/` añadida el 17-dic), `robots.txt`, `llms.txt` (F1-Steward + TransPoker), `site.webmanifest`,
  `favicon.svg`, OG 1200×630; home con `Person` + `ItemList` (F1-Steward y TransPoker), `sameAs`,
  `codeRepository`.
- [x] **P0-05 Backlinks propios**: README del perfil `github.com/Nol3`, README de F1-Steward,
  README de Portfolio, enlaces internos landing ↔ caso de estudio ↔ demo ↔ home.
- [x] **P0-06 Google Search Console — configuración**: propiedad
  `https://nol3.vercel.app/` verificada con `public/googlec341ecc98db2c4a8.html` (HTTP 200);
  sitemap enviado el 2026-12-17 (3 URLs leídas; después añadidas el caso de estudio F1 y el caso de estudio TransPoker; el sitemap sirve ya 5 URLs).
- [~] **P0-07 Solicitar indexación (humano, cuota)**: el 17-dic el cupo diario se agotó al intentar
  `/f1-steward/` y `/demos/f1-steward/` («Cuota superada»). Inspección: `/` ya **indexada**;
  landing, demo, caso F1 y caso TransPoker aún no. Informe: `docs/informe_indexacion_cwv.md`.
  - **Siguiente**: pasadas 24 h, inspeccionar y pulsar «Solicitar indexación» en este orden:
    1. `https://nol3.vercel.app/f1-steward/`
    2. `https://nol3.vercel.app/demos/f1-steward/`
    3. `https://nol3.vercel.app/f1-steward/caso-estudio/`
    4. `https://nol3.vercel.app/transpoker/caso-estudio/`
  - Si vuelve la cuota, esperar otro día. Reenviar `sitemap.xml` una vez para refrescar la 5.ª URL;
    no repetirlo a diario.
- [x] **P0-08 Backlink externo publicado (2026-12-17)**:
  - **LinkedIn**: https://www.linkedin.com/feed/update/urn:li:activity:7539121116389367808/ — post con la
    tarjeta 1:1 (`01-f1-steward-card.jpg`), sin enlaces en el cuerpo; primer comentario con caso de
    estudio, landing, demo, repo y evaluación **publicado y fijado**.
  - **dev.to**: https://dev.to/nol3/como-construi-f1-steward-un-steward-de-f1-explicable-y-por-que-el-benchmark-real-da-14-5835
    — perfil `dev.to/nol3` (cuenta creada con Google), canonical
    `https://nol3.vercel.app/f1-steward/caso-estudio/` respetado por dev.to («Originally published at
    nol3.vercel.app»), tags `llm`, `python`, `ai`, `rag`, portada OG de la demo.
- [x] **P0-09 Bing Webmaster Tools (2026-12-17)**: propiedad `https://nol3.vercel.app/` importada
  desde Google Search Console (cuenta propietaria de GSC, sin verificación adicional);
  `sitemap.xml` importado (estado **Success**, 4 URLs descubiertas); **URL Submission: 3 URLs
  enviadas** (`/`, `/f1-steward/`, `/demos/f1-steward/`), cuota 97/100 restante.

### P1 — rendimiento, accesibilidad y calidad

- [x] **P1-01 E2E Playwright**: `e2e/portfolio.spec.ts` (home + ficha F1, TransPoker y retirada de
  tarjetas, navegación/idioma), `e2e/f1-steward.spec.ts` (landing + FAQ/JSON-LD, demo + Triage
  FastF1 real, caso de estudio + JSON-LD/enlaces) y `e2e/transpoker.spec.ts` (caso TransPoker y
  enlace desde la home); **8/8** en verde local y CI verde.
- [x] **P1-02 axe-core**: `e2e/accessibility.spec.ts`; **5/5** páginas sin violaciones
  serias/críticas (incluido el caso TransPoker); corregidos contrastes y `aria-label` en pasadas
  anteriores.
- [x] **P1-03 Lighthouse**: `scripts/audit-lighthouse.mjs` sobre **5 páginas**; última pasada en
  vivo: home 94, landing 98, caso F1 99, caso TransPoker 99, demo 98 en performance, **100** en
  accesibilidad, buenas prácticas y SEO.
- [x] **P1-04 Scripts npm** de test/auditoría y `.gitignore` para `reports/`, `test-results/`,
  `playwright-report/`.
- [x] **P1-05 Presupuesto de rendimiento**: `scripts/check-bundle-size.mjs` mide gzip real y aplica
  presupuestos: home JS ≤ 140 KiB / CSS ≤ 12 KiB (medido 123,4 / 8,2 KiB); demo total JS+CSS ≤ 120 KiB
  (medido 117,7 KiB). Scripts `npm run check:bundle` y `npm run audit:bundle`; integrado en CI.
  Además la demo de F1-Steward divide los paneles con `React.lazy` y carga el fixture de triaje
  (25,1 KiB gzip) solo al abrir la pestaña: carga inicial de la demo ~83,5 KiB gzip
  (`index` 70,7 + `api` 4,3 + `RegulationsPanel` 2,0 + CSS 6,5) frente a ~113 KiB antes.
- [~] **P1-06 Core Web Vitals**: informe preparado en `docs/informe_indexacion_cwv.md`
  (17-dic): laboratorio móvil en vivo con 5 páginas; LCP bueno salvo la home (2,89 s > 2,5 s),
  CLS ≤0,034 y TBT ≤28 ms; PSI/CrUX devolvió 429 y no hay datos de campo ni INP real todavía.
  Siguiente: revisar Search Console → Core Web Vitals cuando haya tráfico y, si la home sigue
  >2,5 s en campo, optimizar su elemento LCP.
- [x] **P1-07 E2E/auditorías en CI del portfolio**: workflow `.github/workflows/ci.yml` en cada
  push/PR a `main`: `npm ci`, Playwright Chromium (`--with-deps`), `npm run lint`, `npm run build`,
  `npm run check:bundle`, `npm run test:e2e` y `npm run audit:axe` (Lighthouse queda fuera de CI
  porque depende de la URL desplegada). En Windows local se sigue usando Edge; en Linux CI usa el
  Chromium instalado por Playwright (`playwright.config.ts` ya no fija canal en Linux).
- [~] **P1-08 Imágenes/vídeos** (optimización hecha el 2026-12-18; falta Lighthouse en vivo):
  `loading="lazy"` + `decoding="async"` verificados en las tarjetas de `Projects.tsx`;
  `fetchPriority="high"` añadido a la foto del `Hero.tsx`; generadas versiones WebP de los PNG pesados
  de la home y servidas con `<picture>` (manteniendo los PNG para fallback, OG y E2E):
  `pokeforge-card` 961→78 KiB, `pokeforge-card-2` 500→55 KiB, `transpoker` 273→22 KiB,
  `piscina-ciberseguridad-42` 135→49 KiB, `vuln_scanner` 131→37 KiB; `f1_lab_poster.jpg` recomprimido
  como JPEG progresivo 106→61 KiB (total 2106→302 KiB, ~86 % menos). `npm run lint` y `tsc -b --noEmit`
  OK; **pendiente** ejecutar `npm run build`, `npm run test:e2e` y Lighthouse en vivo desde Windows o CI
  (en WSL faltaba `@rollup/rollup-linux-x64-gnu`).

### P2 — evolución y monitorización

- [x] **P2-01 Caso de estudio publicado** y enlazado en landing, sitemap, `llms.txt`; cubierto por
  E2E y axe; Lighthouse 98/100/100/100.
- [x] **P2-02 Enlazar F1-Steward desde el README del perfil `github.com/Nol3`** (hecho en la
  campaña anterior; mantener actualizado si cambian URLs).
- [x] **P2-03 Post técnico**: publicado en dev.to el 2026-12-17
  (https://dev.to/nol3/como-construi-f1-steward-un-steward-de-f1-explicable-y-por-que-el-benchmark-real-da-14-5835)
  con `canonical_url` al caso de estudio, portada OG y tags `llm`, `python`, `ai`, `rag`. Borrador
  fuente en `Linkedin_MOMENTO/2026-12-17_post_devto.md`.
- [~] **P2-04 Revisar Search Console** periódicamente: Páginas indexadas, consultas de marca,
  enlaces externos; no prometer #1; documentar fecha y resultados. Primer informe:
  `docs/informe_indexacion_cwv.md` (17-dic); quedan las comprobaciones humanas tras 24 h.
- [x] **P2-05 Caso de estudio de TransPoker** (17-dic): `public/transpoker/caso-estudio/` con
  `Article` + `FAQPage` + `BreadcrumbList`, canonical, OG/Twitter, cifras medidas (2.598.960 manos
  exhaustivas, 77+1 tests motor, 13 shared, 43 servidor, 26 e2e Chromium/WebKit, load test 100 WS
  0 rechazos, Lighthouse local 100/100/96), límites y FAQ; enlazado desde la ficha de la home,
  `sitemap.xml` (5 URLs), `llms.txt` y README; E2E `transpoker.spec.ts` 2/2, axe 5/5, Lighthouse
  en vivo 99/100/100/100. Queda como siguiente patrón para futuros proyectos.
- [~] **P2-06 Mantener sincronía con F1**: cuando F1 cambie tests/cobertura/benchmarks, ejecutar
  `grep -rn "545\|76,97\|76.97"` en Portfolio y actualizar todos los sitios; el verificador de
  números de F1 no revisa el Portfolio, así que es responsabilidad manual. **Verificado el 2026-12-18**:
  `545 tests / 76,97 %` coinciden con `F1_steward/docs/roadmap_f1_steward.md` en `translations.tsx` (ES/EN),
  `index.html`, `public/f1-steward/`, `public/demos/f1-steward/` y tests E2E.

## 6 · Search Console y SEO: estado exacto y runbook

Propiedad: `https://nol3.vercel.app/` (URL prefix). Archivo de verificación:
`public/googlec341ecc98db2c4a8.html` → `https://nol3.vercel.app/googlec341ecc98db2c4a8.html`
(HTTP 200, contenido exacto). **No borrarlo**: perderías la verificación.

Sitemap `https://nol3.vercel.app/sitemap.xml` — **5 URLs** (17-dic):

1. `https://nol3.vercel.app/` — **indexada**
2. `https://nol3.vercel.app/f1-steward/` — no indexada aún
3. `https://nol3.vercel.app/f1-steward/caso-estudio/` — sin rastrear
4. `https://nol3.vercel.app/demos/f1-steward/` — no indexada aún
5. `https://nol3.vercel.app/transpoker/caso-estudio/` — nueva, sin rastrear

Cuentas: la cuenta propietaria y una segunda cuenta de Gmail; la propiedad puede estar bajo la cuenta
principal. Si hace falta, en Search Console → Configuración → Usuarios y permisos añadir la otra
cuenta como Propietario. La verificación admite etiqueta HTML o archivo; ahora está hecho por
archivo.

Runbook (cuando pase la cuota de 24 h):

1. Search Console → Inspección de URLs → pegar URL → Enter.
2. Si «La URL no está en Google» → **Solicitar indexación** → esperar confirmación.
3. Repetir con las 4 pendientes. Si «Cuota superada», parar y reintentar al día siguiente.
4. No enviar el sitemap repetidamente ni quitar el archivo de verificación.
5. A los 3–7 días: revisar Páginas (indexadas / rastreada no indexada), Core Web Vitals y consultas
   de marca (`F1-Steward`, `F1 Steward`, `site:nol3.vercel.app f1-steward`).

### Bing Webmaster Tools (hecho el 2026-12-17)

- Propiedad `https://nol3.vercel.app/` dada de alta **importando desde Google Search Console**
  (con la cuenta propietaria de GSC; la otra cuenta no tiene la propiedad). No requiere archivo de
  verificación adicional.
- `Sitemaps`: `https://nol3.vercel.app/sitemap.xml` — estado **Success**, 4 URLs descubiertas al importar; ahora el sitemap tiene 5: reenviar una vez para refrescar.
- `URL Submission`: enviadas `/`, `/f1-steward/` y `/demos/f1-steward/` (17-dic, 3 URLs, cuota 97/100); pendiente enviar el caso TransPoker.
- Pendiente: inspeccionar dentro de unos días si Bing ha rastreado las URLs enviadas.

## 7 · Evidencias de auditoría (última pasada)

- **E2E** (`npm run test:e2e`): **8/8** — home + ficha F1 (545/76,97/adaptador FastF1), TransPoker
  + retirada de tarjetas antiguas, navegación Proyectos + cambio idioma, landing H1/FAQ/JSON-LD,
  demo Triage FastF1 real (NFA, 40,66 m, Descargar JSON, contrato unidades), caso de estudio F1
  Article/FAQ/Breadcrumb + enlaces (2/5 real), caso de estudio TransPoker (2 tests: contenido y
  enlace desde la home).
- **axe** (`npm run audit:axe`): **5/5** — home, landing, caso F1, caso TransPoker, demo; 0
  violaciones serias/críticas. Informes `reports/axe/*.json` y copia en
  `RAG_F1/docs/auditoria_2026-12-17/`.
- **Lighthouse** (17-dic): home 94/100/100/100, landing 98/100/100/100, caso F1 99/100/100/100,
  caso TransPoker 99/100/100/100, demo 98/100/100/100; JSON + resumen en
  `RAG_F1/docs/auditoria_2026-12-17/lighthouse_summary.json` (LCP/CLS/TBT en
  `docs/informe_indexacion_cwv.md`).
- **Build**: OK; **lint**: sin issues.

## 8 · Dependencias externas, riesgos y decisiones abiertas

- **Humano**: solicitar indexación en Search Console cuando pase la cuota de 24 h (las 4 URLs
  pendientes: landing, demo, caso F1 y caso TransPoker); reenviar sitemap una vez en Bing y enviar
  el caso TransPoker; actualizar el título de dev.to (aún dice 1/4). Hecho el
  2026-12-17: LinkedIn + dev.to publicados, propiedad de Bing Webmaster Tools dada de alta con
  sitemap importado y 3 URLs enviadas.
- **No tocar** sin decisión: archivo `googlec341ecc98db2c4a8.html`, `public/demos/f1-steward/`
  generado (reconstruir, no editar), tarjetas/proyectos retirados, métricas sin cambiar antes F1.
- **Riesgo de cifras**: si se añade un test en F1, actualizar este repo (ES/EN, landing, caso de
  estudio, home). Buscar `545` y `76,97` en el repo antes de cerrar.
- **Riesgo visual**: cambios de clases Tailwind pueden romper contraste/axe; ejecutar `audit:axe`
  y revisar captura; no usar `text-slate-500` sobre fondo oscuro ni `bg-blue-500` con blanco.
- **Riesgo SEO**: no duplicar canonical, no publicar páginas sin sitemap, no crear contenido
  prometiendo resultados no medidos; no prometer #1.
- **Vercel**: el push a `main` despliega; esperar 30–60 s y comprobar HTTP 200 y contenido antes de
  dar por cerrado.

## 9 · Próxima sesión: orden sugerido

1. Revisar `git status`, CI y este roadmap; comprobar que las 5 URLs siguen 200.
2. (Humano) solicitar indexación de las 4 URLs pendientes si ya pasaron 24 h; actualizar dev.to al
   nuevo benchmark (n=5, 2/5); comprobar en Bing WMT si las URLs enviadas aparecen rastreadas.
3. Revisar Search Console → Core Web Vitals cuando haya datos de campo; si la home sigue con LCP
   >2,5 s, optimizar su elemento LCP.
4. (Opcional) añadir más casos de estudio con el patrón ya probado (TransPoker) y mantener el
   presupuesto de bundles.
5. Mantener sincronía con `F1_steward/docs/roadmap_f1_steward.md`.


## 10 · Añadido 2026-12-17 — Piscina de Ciberseguridad 42 (portal en el portfolio)

- **Qué se añadió**: spotlight «Piscina de Ciberseguridad 42» en `src/components/Projects.tsx`
  (`#piscina-ciberseguridad-42`) después de PokéForge, con copy ES/EN en
  `src/i18n/translations.tsx` (`projects.piscina`), imagen `public/projects/piscina-ciberseguridad-42.png`
  y el portal estático copiado en `public/piscina-ciberseguridad-42/` (portada + caso de estudio + assets;
  fuente: `Nol3/piscina-ciberseguridad-42/docs/`).
- **URLs nuevas**: `https://nol3.vercel.app/piscina-ciberseguridad-42/` y
  `https://nol3.vercel.app/piscina-ciberseguridad-42/caso-estudio/` — añadidas a
  `public/sitemap.xml`, `public/llms.txt`, README e `index.html` (JSON-LD, ItemList posición 5).
- **Pruebas**: `e2e/piscina.spec.ts` incluido en `test:e2e`; las dos URLs nuevas añadidas a
  `e2e/accessibility.spec.ts` (axe) y a `scripts/audit-lighthouse.mjs`.
- **Motivo**: el dominio nol3.tech caducó; el portal de la piscine se sirve como subsitio estático del
  portfolio en Vercel (mismo origen, sin cuenta nueva) y mantiene espejo en GitHub Pages
  (`https://nol3.github.io/piscina-ciberseguridad-42/`).
- **Evidencia verificable**: la sección `#evidence` incluye la tarjeta «Piscina de Ciberseguridad 42 — 8 módulos y un portal» (ES/EN); rejilla 3+2 (6 columnas) con 5 tarjetas.
- **Indexación (2026-12-17, tras publicar el portal)**:
  - Google Search Console: `sitemap.xml` reenviado → toast «Se ha enviado el sitemap correctamente»;
    la tabla seguía mostrando 3 páginas descubiertas (se actualizará al releerlo; el sitemap tiene 7 URLs).
  - Inspección de `https://nol3.vercel.app/piscina-ciberseguridad-42/`: «La URL no está en Google»
    (Google no reconoce esta URL todavía). «Solicitar indexación» → **«Cuota superada… prueba mañana»**
    (cupo diario por propiedad; afecta igual a `/piscina-ciberseguridad-42/caso-estudio/`). Reintentar
    ambas mañana desde la cuenta propietaria.
  - Bing/IndexNow: `POST https://api.indexnow.org/indexnow` con las 2 URLs nuevas → **HTTP 200**;
    Bing Webmaster Tools no tenía sesión iniciada en el navegador local (solo «Sign In»), así que el
    reenvío del sitemap en BWT queda pendiente para cuando haya sesión; IndexNow ya notificó a Bing.
- **Difusión**: borradores (sin publicar) en `Desktop\Linkedin_MOMENTO\piscina-ciberseguridad-42\`
  (`post-principal.txt`, `primer-comentario.txt`, `post-linkedin.md`, `2026-12-17_post_devto.md`).
- **Sincronización del portal**: `python3 scripts/sync_portal.py` en `piscina-ciberseguridad-42`
  copia `docs/{index.html,caso-estudio/,assets/}` → `Portfolio_Nol3/public/piscina-ciberseguridad-42/`
  (espejo exacto; `--check` verifica SHA-256 y sale con 1 si difiere). El destino por defecto es
  este repo; `--target RUTA` permite otro. Probado: copia 8 ficheros, detecta cambios/sobrantes y los
  corrige; `--check` contra el portfolio actual → OK (8 ficheros idénticos, `projects.js` sha256
  `7dac09d2…`).
- **Tarjeta 1:1 para LinkedIn**: `Desktop\Linkedin_MOMENTO\piscina-ciberseguridad-42\01-piscina-42-card.jpg`
  (1200×1200, 203 KB), generada por `make_card.py` desde `source_portal_cards.png` (captura real del
  catálogo a 2x); `post-linkedin.md` y `README.md` del paquete actualizados.
- **Seguimiento (17-dic, 17:07 CET)**: recordatorio cron one-shot `69005143a02c` para el 2026-12-18 a las
  10:00 Europe/Madrid (entrega en Inbox) que abrirá GSC e intentará «Solicitar indexación» de
  `/piscina-ciberseguridad-42/` y `/piscina-ciberseguridad-42/caso-estudio/`; si sigue la cuota superada
  o falta sesión, dejará el aviso. El test `scripts/test_sync_portal.py` (4 tests) ya corre en el job QA
  del monorepo (commit `545a388`, run `50096185926` en verde). Versión EN del post de LinkedIn:
  `post-principal-en.txt` (2167 car.) + `post-linkedin-en.md`.
- **Catálogo a 8 proyectos (17-dic, tarde)**: se retiró la ficha anexa de la Piscina del portal, del repo
  público y de las releases; quedan **8 módulos / 8 proyectos / 230 comprobaciones**. Regenerados
  `projects.js`, `og.png`, captura del portal, imagen de la tarjeta del portfolio y las tarjetas 1:1 ES/EN;
  copy ES/EN del spotlight, Evidencia y `llms.txt` sin el anexo; E2E actualizado a 8 tarjetas.

## 11 · Añadido 2026-12-17 (noche) — Home reordenada, TripRecommendator al día y overflow móvil a 0

- **Orden y copy (commit `a135d84`)**: recorrido Hero → **01 Proyectos** → 02 Sobre mí → 03 Cómo trabajo →
  04 Experiencia → 05 Habilidades → 06 Evidencia verificable → 07 Contacto; menú y `aria-current` al día.
  Copy ES/EN compactado ~28 % (hero 79→66, about 113→85, approach 117→83, experience 109→66 palabras).
  Hero con 3 CTAs (Ver proyectos · Piscina 42 · CV) y tipo sin pill; Sobre mí sin `p3` y timeline con iconos.
- **Rail de la Piscina 42 (`CyberRail.tsx`)**: pestaña lateral fija con estética CLI en escritorio y píldora
  `./piscina_42` en móvil; hover/teclado/Escape, `aria-expanded`/`aria-controls`, enlace a
  `/piscina-ciberseguridad-42/`. La Piscina sigue siendo **subsitio del dominio** (no hay subdominio DNS).
- **Proyectos**: fuera `interface Project`, `PROJECTS` y las 4 mini-tarjetas antiguas; 6 spotlights
  (F1 Steward → TransPoker → Escáner de Vulnerabilidades → TripRecommendator → PokéForge → Piscina 42).
  Trip con 2 capturas webp (`trip_recommendator.webp`, `trip_recommendator_plan.webp`) y pestañas.
  Caso de estudio en `/trip-recommendator/caso-estudio/` (Article + FAQPage + BreadcrumbList), en
  `sitemap.xml` (10 URLs) y `llms.txt`.
- **Gap y visuales (commit `7a6f043`)**: las 6 tarjetas dentro de un único `div.space-y-12` → 48 px
  uniformes (antes Escáner→Trip era 0 px por `mb-12`/`mt-12` mezclados). 02–05 rediseñadas: iconos
  Lucide, contadores, stats 2×2 en la columna izquierda de Sobre mí, timeline con icono por hito,
  certificaciones plegadas con cabecera tipo botón, Approach con línea de proceso y cita en tarjeta,
  Experiencia con borde degradado y métricas 2×2, Habilidades con contador y chips de más contraste.
  **Terminal eliminado** (componente de 320 líneas, claves ES/EN, CSS, refs en App/Header y tests);
  bundle home JS 133,3 → **129,2 KiB gzip** (CSS 10,3 KiB).
- **Overflow horizontal móvil (esta tanda)**: a 390 px había 12 px de más. Causas: fila de enlaces del
  footer `nowrap` (410 px), `summary` de certificaciones con etiqueta `nowrap` (409 px) y el
  `translateX(28px)` inicial de los `reveal-right` sin recortar (borde derecho 394 px). Fixes: `flex-wrap`
  + centrado en el footer, etiqueta de `summary` con `min-w-0` y sin `nowrap` (separador oculto en
  móvil), `overflow-x-clip` en el wrapper de `App.tsx` (no crea contenedor de scroll y no afecta a los
  `fixed`) y `pb-24 md:pb-10` en el footer para que la píldora móvil no tape la última línea.
  Medido: `scrollWidth - clientWidth` = **0** en 390 / 375 / 360 / 320 px.
- **Caso Trip ampliado**: nuevas secciones `#api` (POST /api/search, POST /api/plan, GET /api/cities,
  límite 30 req/min, `visitedIds` hasta 100, 422 de ciudad fuera del catálogo; ejemplo real de Madrid:
  3 paradas · 230 min · energía 2.6) y `#ruta-mapa` con captura 2× del modal Leaflet
  (`public/projects/trip_recommendator_map.webp`, 1440×1032, 206 KB): polilínea discontinua +
  marcadores 1–3; tramos rectos entre paradas (no routing calle a calle). `e2e/trip-recommendator.spec.ts`
  ampliado con esas secciones. La API se verificó en vivo contra
  `https://trip-recommendator-two.vercel.app` el 17-dic-2026 (ojo: `trip-recommender-two` es el proyecto
  antiguo AddAStop; la demo válida es `trip-recommendat**o**r`).
- **Verificación**: `npm run typecheck` OK · `npm run lint` sin avisos · `npm run build` OK ·
  `npm run check:bundle` OK (JS 129,2 KiB < 140) · `npm run test:e2e` **21/21** · `npm run audit:axe`
  **10/10** · en vivo tras push: overflow 0 px y numeración 01–07 sin `#terminal`.
- **Caso Escáner**: las dos capturas del spotlight ya estaban en el caso desde `4565850`
  (dashboard y detalle del escaneo). Se añade una **tercera figura** con la página 2 real del PDF
  (`public/projects/vuln_scanner_report.webp`, 1241×1754, 112 KB). El PDF se obtuvo del stack local
  en Docker (`/api/v1/reports/6/pdf`, 5 páginas) y se renderizó con `pdftoppm` a 150 dpi. Al revisarlo
  se detectó que el pie fijo (`position: fixed`) se solapaba con la nota de fórmula (pág. 2) y con la
  última fila de la tabla de vulnerabilidades (pág. 4): **corregido en `Escaner-de-vulnerabilidades`**
  moviendo el pie a los margin boxes de `@page` (`@bottom-left`/`@bottom-right`, `@page :first` sin
  pie) con `margin: 48px 48px 92px`, y permitiendo que las páginas de contenido fragmenten en vez de
  desbordar; aserciones de regresión añadidas al test existente (170 tests siguen siendo 170). Se
  corrige además el overflow móvil **preexistente** de las tablas del caso de estudio
  (`@media (max-width:700px) { table { display:block; overflow-x:auto } }`; en escritorio quedan a
  ancho completo) → a 390 px `scrollWidth == clientWidth`. Nuevo `e2e/escaner-vulnerabilidades.spec.ts`
  (spotlight + caso con 3 figuras + sin overflow a 390) añadido a `package.json` (`test:e2e`), y el caso
  del Escáner entra en `e2e/accessibility.spec.ts` (axe 10/10).

## 12 · Auditoría del proyecto (2026-12-18) — puntos de mejora

Hallazgos verificados inspeccionando las 10 páginas HTML, `public/`, `src/`, `scripts/`, `e2e/`,
`.github/workflows/ci.yml` y `git status`. Lo positivo ya verificado: JSON-LD sintácticamente válido
en las 10 páginas (`errs=[]`), `h1_count=1` en todas, `canonical` presente en las 10, `alt` y
`width`/`height` en todas las `<img>`, 0 enlaces `target="_blank"` sin `rel="noopener"`, y sin rutas
locales de usuario filtradas (`C:\Users`, `/mnt/c/`, `/home/aleja`).

### P1 — alto impacto (SEO social, seguridad, cobertura de auditorías e higiene git)

- [x] **A1-01 Conectar los 4 `og-image.png` (1200×630) sin referenciar** (hecho el 2026-12-18):
  enlazados en `transpoker`, `pokeforge`, `escaner-de-vulnerabilidades` y `trip-recommendator`
  (`og:image`, `og:image:type`, `og:image:width`/`height` 1200×630, `twitter:image` e `image` del
  JSON-LD; JSON-LD validado en los 4 casos).
- [x] **A1-02 Crear `vercel.json` con cabeceras de seguridad y caché HTTP** (hecho el 2026-12-18):
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy` compatible con Google
  Fonts/EmailJS y `Cache-Control` largo/`immutable` para `/assets/*`, `/demos/f1-steward/assets/*` y
  `/projects/*` (JSON validado). Falta verificar cabeceras en vivo tras desplegar.
- [x] **A1-03 Actualizar `scripts/audit-lighthouse.mjs` de 7 a 10 páginas** (hecho el 2026-12-18):
  añadidos `/pokeforge/caso-estudio/`, `/escaner-de-vulnerabilidades/caso-estudio/` y
  `/trip-recommendator/caso-estudio/` (`node --check` OK).
- [x] **A1-04 Higiene de git (`graphify-out/`, `.gitattributes`, commits pendientes)** (cerrado el 2026-12-19):
  - [x] `graphify-out/` añadido a `.gitignore` (2026-12-18) y **sacado del índice** el 2026-12-19
    (`git rm -r --cached graphify-out`): seguía trackeado (23 ficheros, 2,4 MB) desde `248e813` porque
    `.gitignore` no desindexa lo ya commiteado. Los ficheros siguen en disco.
  - [x] `.gitattributes` creado (`* text=auto eol=lf` + binarios, 2026-12-18).
  - [x] Revisado y subido: `248e813` (SEO), `3cf1a8d` (seo2), `f1c1afc` (spotlights + specs) y
    `625dc24` (huérfanos) están en `origin/main`; el CI rojo de `3cf1a8d` (títulos «Caso de estudio · X»)
    se arregló en `f1c1afc` y los runs de `f1c1afc` y `625dc24` están en verde.

### P2 — medio impacto (SEO técnico, enlazado interno, PWA, assets y docs)

- [x] **A2-01 Acortar `<title>` y `<meta name="description">`** (hecho el 2026-12-18): ajustados en
  todas las páginas editables (`title` **45–52 car.**, `description` **142–154 car.**; `piscina`
  portal `67 / 145`). Queda solo `public/demos/f1-steward/index.html` (73 / 301), que es generado
  desde `F1_steward/frontend` y no debe editarse a mano.
- [x] **A2-02 Añadir enlazado interno cruzado («Proyectos relacionados»)** (hecho el 2026-12-18):
  los 6 casos de estudio enlazan ahora a **2–3 otros casos** dentro del `<body>`
  (`f1-steward`→Trip/Escáner, `transpoker`→F1/PokéForge, `pokeforge`→F1/TransPoker/Trip,
  `escaner`→Piscina/F1, `trip`→Escáner/F1, `piscina`→Escáner/F1).
- [x] **A2-03 Corregir inconsistencias de metadatos SEO** (hecho lo editable el 2026-12-18):
  - [x] `public/piscina-ciberseguridad-42/index.html`: añadido `<meta name="robots" content="index, follow, max-image-preview:large">`.
  - [x] Añadidos `og:image:alt` y `twitter:image:alt` en las 9 páginas editables (solo falta
    `twitter:image:alt` en `public/demos/f1-steward/index.html`, generado desde `F1_steward/frontend`).
  - [x] `<lastmod>` de las 10 URLs de `public/sitemap.xml` actualizado a `2026-12-18`.
  - [x] Verificado con `test:e2e` 21/21 y `audit:axe` 10/10 tras el cambio de títulos (A2-01 usó «Caso de estudio · X»).
  - [ ] Opcional (no bloqueante): páginas estáticas EN para `hreflang="en"` y OG dedicadas para `f1-steward/` y `f1-steward/caso-estudio/`.
- [x] **A2-04 Completar iconos PWA (`public/site.webmanifest` y `index.html`)** (hecho el
  2026-12-18): generados `public/icon-192.png`, `public/icon-512.png` y `public/apple-touch-icon.png`
  (180×180), añadidos al manifest (`any maskable`) y `<link rel="apple-touch-icon">` en `index.html`.
- [x] **A2-05 Limpiar activos huérfanos y optimizar medios de casos de estudio** (solo mejoras opcionales pendientes):
  - [x] Añadido `decoding="async"` a la 1.ª `<img>` de `public/escaner-de-vulnerabilidades/caso-estudio/index.html` (2026-12-18).
    - [x] Re-verificado con `test:e2e` 21/21 y `audit:axe` 10/10 tras la refactorización (2026-12-19).
    - [x] Borrados el 2026-12-19 tras tu confirmación: `perfil_42.png` (274 KiB) y
      `public/pokeforge/caso-estudio/mobile.jpg` (116 KiB), ambos sin referencias reales.
    - [ ] Duplicado `captura-portal.png` vs `public/projects/piscina-ciberseguridad-42.png`: se dejan
      ambos porque cada uno se referencia (caso del portal y spotlight de la home).
    - [ ] Opcional: pasar a WebP `pokeforge/caso-estudio/{studio,explore,modal}.jpg` y
      `vuln_scanner_scan.png`, y comprimir `pokeforge/og-image.png` (374 KiB).
- [x] **A2-06 Sincronizar `README.md` y cifras internas de este roadmap** (hecho el 2026-12-18 en
  `README.md`): añadidos **Escáner de Vulnerabilidades**, **TripRecommendator** y **PokéForge AI** y
  actualizados los contadores de tests (`7 specs / 21 tests`, `10/10` axe, `10` páginas Lighthouse).

### P3 — mantenibilidad y calidad de código

- [x] **A3-01 Refactorizar `src/components/Projects.tsx` (1.202 líneas)**: concentra ~26 % de todo
  `src/`; extraer cada spotlight a `src/components/projects/` para facilitar cambios y revisiones.
  (Hecho el 2026-12-19: `Projects.tsx` 1.202 → **110 líneas**; `Featured`, `TransPokerFeatured`,
  `ScannerSpotlight`, `TripSpotlight`, `PokeforgeSpotlight` y `PiscinaSpotlight` en
  `src/components/projects/`, más `CardShowcase` aparte. Mismo markup, estilos, aria y rutas; sin
  cambios de copy. `typecheck`/`lint` OK, build OK, home 129,4 KiB gzip (< 140), e2e 21/21, axe 10/10.)
- [x] **A3-02 Alinear TypeScript con `@typescript-eslint`**: `npm run lint` avisa que TS `5.6.3`
  supera el rango soportado por `@typescript-eslint/typescript-estree` (`<5.6.0`). Actualizar
  `typescript-eslint` o fijar versión de TS para dejar CI sin avisos.
  (Hecho el 2026-12-19: `typescript-eslint@8.8.1` soporta TS 5.6.3; `npm run lint` «No issues found».)
- [x] **A3-03 Revisar peso de los CVs en `public/`**: `CV_Alejandro_Cardenas_ES.pdf` (524 KiB) y
  `CV_Alejandro_Cardenas_EN.pdf` (521 KiB); comprobar periodicidad de actualización con la home y
  valorar compresión ligera.
  (Hecho el 2026-12-19: ambos creados el 2026-12-17, PDF etiquetados y enlazados desde la home;
  sin compresión para no degradar el texto.)

## 13 · Añadido 2026-12-19 — A3: mantenibilidad y cierre de la auditoría

- **A3-01** `Projects.tsx` 1.202 → **110 líneas**; los 6 spotlights viven en
  `src/components/projects/` (`Featured`, `TransPokerFeatured`, `ScannerSpotlight`, `TripSpotlight`,
  `PokeforgeSpotlight`, `PiscinaSpotlight`) y `CardShowcase` también. Mismo markup, clases, aria y
  rutas; sin cambios de copy.
- **A3-02** `typescript-eslint@8.8.1` soporta TS 5.6.3; `npm run lint` sin avisos.
- **A3-03** CVs ES/EN creados el 2026-12-17 (524/521 KiB, PDF etiquetados, enlazados desde la home);
  sin compresión para preservar texto.
- **Regresión corregida**: A2-01 cambió los títulos a «Caso de estudio · X» y 4 specs esperaban sin
  el `·`; alineados en `e2e/{f1-steward,pokeforge,transpoker,trip-recommendator}.spec.ts`.
- **Verificación 2026-12-19**: `typecheck` OK · `lint` sin issues · `build` OK (home 129,4 KiB gzip
  < 140) · `check:bundle` OK · `test:e2e` **21/21** · `audit:axe` **10/10**.
- **Publicación**: commit de este bloque a `main` → Vercel despliega; comprobar HTTP 200 y cabeceras
  en vivo (`vercel.json` ya confirmado en `https://nol3.vercel.app/`).

## 14 · Revisión 2026-12-19 — cambios SEO: estado real y correcciones

- **Los cambios SEO de Gemini ya estaban commiteados y subidos** (`248e813` SEO, `3cf1a8d` seo2,
  `f1c1afc` spotlights + specs, `625dc24` huérfanos; `origin/main` == HEAD == `625dc24`; CI en verde
  en `f1c1afc` y `625dc24`; Vercel sirve el build de `625dc24`). El único CI rojo fue `3cf1a8d`: las
  4 specs esperaban el título viejo «Caso de estudio X» y se alinearon en `f1c1afc`.
- **Verificación local (2026-12-19)**: `lint` OK · `typecheck` OK · `build` OK · `check:bundle` OK
  (home 129,4 KiB JS + 10,4 KiB CSS, demo 117,7) · `test:e2e` **21/21** · `audit:axe` **10/10**.
- **Verificación en vivo (`https://nol3.vercel.app`)**: las 10 URLs del sitemap HTTP 200; en las 10
  páginas 0 errores de consola, 0 peticiones fallidas, 0 imágenes rotas, 0 overflow horizontal,
  canonical == `og:url`, JSON-LD válido y 1 H1; toggle EN/ES OK; demo Triage FastF1 bajo la CSP nueva
  OK (40,66 m, JSON, versión); Lighthouse aislado home **91**/100/100/100 (variación normal vs 94 del
  17-dic), landing 99/100/100/100, demo 85–98 según pasada.
- **Corregido aquí**: `graphify-out/` seguía trackeado (23 ficheros, 2,4 MB) desde `248e813` pese a
  `.gitignore`; se sacó del índice con `git rm -r --cached graphify-out` (sigue en disco) y se actualizó
  `A1-04`.
- **Resuelto en §15 — espejo de la Piscina desincronizado**: los retoques SEO de
  `public/piscina-ciberseguridad-42/{index.html,caso-estudio/index.html}` (`description`, `robots`,
  `twitter:image:alt` y enlaces cruzados) se hicieron solo en el portfolio; `piscina-ciberseguridad-42/docs/`
  mantenía la versión anterior → `scripts/sync_portal.py --check` fallaba (2 ficheros diferían). Se
  portaron ambos HTML al monorepo y el espejo se regeneró (commit monorepo `a54f976`).
- **Observaciones menores**: mensajes de `f1c1afc` y `625dc24` con mojibake (`huÃ©rfanos`, `lÃ­neas`;
  cosmético, no se reescribe historia publicada); el fallback no-JS de `index.html` enlazaba
  `#about/#experience/#evidence/#contact` sin que existieran esas secciones (corregido en §15).

## 15 · Cierre 2026-12-19 (2.ª tanda) — botón Volver al portfolio, espejo y Lighthouse 10/10

- **Botón «← Volver al portfolio»** en la cabecera del subsitio de la Piscina (`docs/index.html` y
  `docs/caso-estudio/index.html` del monorepo; `.nav-portfolio` en `docs/assets/styles.css`; destino
  `https://nol3.vercel.app/`). Estilo cian como el botón de GitHub y sin margen en móvil; verificado
  en vivo a 1280 y 390 px (visible arriba, sin overflow, 0 errores de consola). Se añadió en el
  **origen** (monorepo) y el espejo se regeneró con `scripts/sync_portal.py`.
- **Espejo de la Piscina sincronizado**: `docs/index.html` y `docs/caso-estudio/index.html` reciben los
  metadatos SEO que solo estaban en el portfolio y `sync_portal.py --check` → OK (8 ficheros, SHA-256
  idéntico). Commits: monorepo `a54f976` (CI y Pages en verde) y portfolio `e89631f` (CI en verde).
- **Fallback no-JS**: `index.html` deja solo el enlace `#projects` en la nav; fuera `#about`,
  `#experience`, `#evidence` y `#contact`, que no existían sin JavaScript.
- **Lighthouse 10 páginas (aislado, 2026-12-19)**: `10/10` dentro de umbral; accesibilidad, buenas
  prácticas y SEO **100** en todas; rendimiento **95–100** (home 95, landing 98, F1 99, TransPoker 98,
  PokéForge 98, Escáner 100, Trip 98, demo 98, Piscina 100, caso Piscina 100); LCP ≤ 1,9 s y CLS ≤ 0,043.
  Informe `docs/informe_lighthouse_2026-12-19.md`; JSON en `RAG_F1/docs/auditoria_2026-12-19/lighthouse/`.
- **Verificación local**: `lint` OK · `test:e2e` 21/21 · `audit:axe` 10/10 · `check:bundle` OK;
  monorepo: `build_site_data --check`, `check_site.py` y 4 tests de `sync_portal` OK.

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
| Commits recientes antes de este doc | `ce8424e` docs roadmap · `d528ff6` TransPoker regression test · `ade434d` Search Console state · `2b149c1` CV ES/EN · `bb9cdc5` caso de estudio |
| Build / lint | `npm run build` OK · `npm run lint` «No issues found» |
| E2E (Playwright) | **6/6 en verde** en local y contra https://nol3.vercel.app |
| axe-core | **4/4 páginas** sin violaciones serias/críticas (home, landing, caso de estudio, demo) |
| Lighthouse (en vivo) | home **93 / 100 / 100 / 100** · landing **99 / 100 / 100 / 100** · caso de estudio **98 / 100 / 100 / 100** · demo **85 / 100 / 100 / 100** (perf / a11y / best-practices / SEO) |
| Sitemap | **4 URLs**: `/`, `/f1-steward/`, `/f1-steward/caso-estudio/`, `/demos/f1-steward/` |
| Search Console | Propiedad verificada con archivo; sitemap enviado; `/` **indexada**; landing, demo y caso de estudio pendientes; cupo diario agotado al pedir indexación el 17-dic |
| Bing Webmaster Tools | Alta por importación de Search Console; sitemap **Success** (4 URLs); 3 URLs enviadas por URL Submission (17-dic) |
| Demo | 4 pestañas; 4 ejemplos de triaje (3 sintéticos + 1 FastF1 real Monza 2024 VER/NOR); descarga JSON; sin claves ni backend |
| Fuente de métricas F1 | `src/i18n/translations.tsx` (ES/EN) + `public/f1-steward/index.html` + home `index.html` + caso de estudio: **545 tests / 76,97 %**; 32 casos de evaluación + set real n=4 |

## 2 · Mapa del repo: dónde tocar cada cosa

| Área | Ficheros |
|---|---|
| App y secciones | `src/App.tsx` · `src/components/{Header,Hero,About,Experience,Projects,Skills,Terminal,Evidence,Contact,Footer,CountUp}.tsx` |
| Textos ES/EN | `src/i18n/translations.tsx` (ficha F1-Steward, TransPoker, límites, bullets 545/76,97) |
| Landing F1-Steward | `public/f1-steward/index.html` (H1, tabla comparativa, FAQ visible, JSON-LD `SoftwareApplication` + `FAQPage`, CTA al caso de estudio) |
| Caso de estudio | `public/f1-steward/caso-estudio/index.html` (contenido largo, `Article` + `FAQPage` + `BreadcrumbList`, tabla de cifras, límites, 1/4 real, FAQ y enlaces) |
| Demo estática | `public/demos/f1-steward/` (build de `F1_steward/frontend` con `VITE_DEMO_MODE=1`; no editar a mano: reconstruir y copiar) |
| SEO / archivos raíz | `index.html`, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, `public/site.webmanifest`, `public/og-image.png`, `public/CV_Alejandro_Cardenas_{ES,EN}.pdf` |
| Verificación Google | `public/googlec341ecc98db2c4a8.html` (contenido: `google-site-verification: googlec341ecc98db2c4a8.html`) — **no borrar** |
| E2E | `playwright.config.ts`, `e2e/portfolio.spec.ts`, `e2e/f1-steward.spec.ts` |
| Accesibilidad | `e2e/accessibility.spec.ts` (`@axe-core/playwright`, WCAG 2 A/AA + 2.1 A/AA) |
| Lighthouse | `scripts/audit-lighthouse.mjs` (`AUDIT_BASE_URL` o URLs por argumento; umbrales perf ≥70, resto ≥90) |
| Config | `package.json` scripts `dev/build/typecheck/lint/preview/test:e2e/audit:axe/audit:lighthouse/audit`; `vite.config.ts`; `.gitignore` ignora `reports/`, `test-results/`, `playwright-report/`, `*.tsbuildinfo` |
| Docs | `README.md`, `docs/roadmap_nol3_portfolio.md` (este) |

## 3 · Restricciones de diseño y contenido (no romper)

- **Sin claves ni backend en la demo pública**: fixtures precargados; la demo estática no llama a
  APIs reales; los enlaces a GitHub/landing sí.
- **Cifras sincronizadas**: 545 tests · 76,97 % cobertura · 45 módulos/media 83,9 % · 5948
  sentencias/1370 sin cubrir · bench sintético n=8 (8/8, 5/8, 6/8) y real n=4 (1/4) · forense n=9
  (8/9, 1/9, 1/4). Si cambia F1, actualizar `translations.tsx` (ES y EN), landing, caso de estudio,
  home y `llms.txt` si aplica.
- **Honestidad**: n=4 real = **1/4** y límites visibles; no llamar oráculo ni sanción oficial; no
  afiliación FIA/F1; no garantizar #1 en Google; no inventar ratings ni premios.
- **Accesibilidad**: mantener contrastes (`bg-blue-600`, `bg-sky-700`, `text-slate-400` aprox.),
  botones/idioma con `aria-label` que **incluya** el texto visible, breadcrumbs sin `aria-label`
  que oculte el texto, `:focus-visible` visible. Axe debe seguir 4/4.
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
  `BreadcrumbList`, canonical, OG/Twitter, arquitectura, decisiones, tabla de cifras, 1/4 real,
  límites, FAQ y enlaces; enlazado desde landing, sitemap, `llms.txt`; cubierto por E2E, axe y
  Lighthouse.
- [x] **P0-04 SEO técnico**: sitemap con **4 URLs**, `robots.txt`, `llms.txt`, `site.webmanifest`,
  `favicon.svg`, OG 1200×630; home con `Person` + `ItemList` (F1-Steward y TransPoker), `sameAs`,
  `codeRepository`.
- [x] **P0-05 Backlinks propios**: README del perfil `github.com/Nol3`, README de F1-Steward,
  README de Portfolio, enlaces internos landing ↔ caso de estudio ↔ demo ↔ home.
- [x] **P0-06 Google Search Console — configuración**: propiedad
  `https://nol3.vercel.app/` verificada con `public/googlec341ecc98db2c4a8.html` (HTTP 200);
  sitemap enviado el 2026-12-17 (3 URLs leídas; después añadida la 4.ª, caso de estudio).
- [~] **P0-07 Solicitar indexación (humano, cuota)**: el 17-dic el cupo diario se agotó al intentar
  `/f1-steward/` y `/demos/f1-steward/` («Cuota superada»). Inspección: `/` ya **indexada**;
  landing y demo aún no; caso de estudio pendiente de rastreo.
  - **Siguiente**: pasadas 24 h, inspeccionar y pulsar «Solicitar indexación» en este orden:
    1. `https://nol3.vercel.app/f1-steward/`
    2. `https://nol3.vercel.app/demos/f1-steward/`
    3. `https://nol3.vercel.app/f1-steward/caso-estudio/`
  - Si vuelve la cuota, esperar otro día. No reenviar el sitemap repetidamente; si se quiere
    refrescar la 4.ª URL, hacerlo una vez en Sitemaps → `sitemap.xml` → Enviar.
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
  tarjetas, navegación/idioma) y `e2e/f1-steward.spec.ts` (landing + FAQ/JSON-LD, demo + Triage
  FastF1 real, caso de estudio + JSON-LD/enlaces); 6/6 en verde local y en vivo.
- [x] **P1-02 axe-core**: `e2e/accessibility.spec.ts`; 4/4 páginas sin violaciones serias/críticas;
  corregidos contrastes y `aria-label` en pasadas anteriores.
- [x] **P1-03 Lighthouse**: `scripts/audit-lighthouse.mjs` sobre 4 páginas; cumple umbrales
  (perf ≥70, resto ≥90) con 93/99/98/85 en performance y 100 en el resto.
- [x] **P1-04 Scripts npm** de test/auditoría y `.gitignore` para `reports/`, `test-results/`,
  `playwright-report/`.
- [x] **P1-05 Presupuesto de rendimiento**: `scripts/check-bundle-size.mjs` mide gzip real y aplica
  presupuestos: home JS ≤ 140 KiB / CSS ≤ 12 KiB (medido 123,4 / 8,2 KiB); demo total JS+CSS ≤ 120 KiB
  (medido 117,7 KiB). Scripts `npm run check:bundle` y `npm run audit:bundle`; integrado en CI.
  Además la demo de F1-Steward divide los paneles con `React.lazy` y carga el fixture de triaje
  (25,1 KiB gzip) solo al abrir la pestaña: carga inicial de la demo ~83,5 KiB gzip
  (`index` 70,7 + `api` 4,3 + `RegulationsPanel` 2,0 + CSS 6,5) frente a ~113 KiB antes.
- [ ] **P1-06 Core Web Vitals**: cuando Search Console tenga datos (3–7 días), revisar
  Experiencia/Core Web Vitals y corregir LCP/CLS/INP si aparecen URLs «necesita mejora».
- [x] **P1-07 E2E/auditorías en CI del portfolio**: workflow `.github/workflows/ci.yml` en cada
  push/PR a `main`: `npm ci`, Playwright Chromium (`--with-deps`), `npm run lint`, `npm run build`,
  `npm run check:bundle`, `npm run test:e2e` y `npm run audit:axe` (Lighthouse queda fuera de CI
  porque depende de la URL desplegada). En Windows local se sigue usando Edge; en Linux CI usa el
  Chromium instalado por Playwright (`playwright.config.ts` ya no fija canal en Linux).
- [ ] **P1-08 Imágenes/vídeos**: `loading="lazy"` donde aplique, posters optimizados y sin
  recursos pesados en la home; comprobar con Lighthouse si la home baja de 90.

### P2 — evolución y monitorización

- [x] **P2-01 Caso de estudio publicado** y enlazado en landing, sitemap, `llms.txt`; cubierto por
  E2E y axe; Lighthouse 98/100/100/100.
- [x] **P2-02 Enlazar F1-Steward desde el README del perfil `github.com/Nol3`** (hecho en la
  campaña anterior; mantener actualizado si cambian URLs).
- [x] **P2-03 Post técnico**: publicado en dev.to el 2026-12-17
  (https://dev.to/nol3/como-construi-f1-steward-un-steward-de-f1-explicable-y-por-que-el-benchmark-real-da-14-5835)
  con `canonical_url` al caso de estudio, portada OG y tags `llm`, `python`, `ai`, `rag`. Borrador
  fuente en `Linkedin_MOMENTO/2026-12-17_post_devto.md`.
- [ ] **P2-04 Revisar Search Console** periódicamente: Páginas indexadas, consultas de marca,
  enlaces externos; no prometer #1; documentar fecha y resultados.
- [ ] **P2-05 Añadir más casos de estudio/proyectos** con el mismo patrón: página estática +
  JSON-LD + sitemap + E2E + axe + Lighthouse + enlaces internos. Prioridad: TransPoker si el
  usuario quiere una ficha propia.
- [ ] **P2-06 Mantener sincronía con F1**: cuando F1 cambie tests/cobertura/benchmarks, ejecutar
  `grep -rn "545\|76,97\|76.97"` en Portfolio y actualizar todos los sitios; el verificador de
  números de F1 no revisa el Portfolio, así que es responsabilidad manual.

## 6 · Search Console y SEO: estado exacto y runbook

Propiedad: `https://nol3.vercel.app/` (URL prefix). Archivo de verificación:
`public/googlec341ecc98db2c4a8.html` → `https://nol3.vercel.app/googlec341ecc98db2c4a8.html`
(HTTP 200, contenido exacto). **No borrarlo**: perderías la verificación.

Sitemap `https://nol3.vercel.app/sitemap.xml` — 4 URLs:

1. `https://nol3.vercel.app/` — indexada
2. `https://nol3.vercel.app/f1-steward/` — no indexada aún
3. `https://nol3.vercel.app/f1-steward/caso-estudio/` — nueva, sin rastrear
4. `https://nol3.vercel.app/demos/f1-steward/` — no indexada aún

Cuentas: la cuenta propietaria y una segunda cuenta de Gmail; la propiedad puede estar bajo la cuenta
principal. Si hace falta, en Search Console → Configuración → Usuarios y permisos añadir la otra
cuenta como Propietario. La verificación admite etiqueta HTML o archivo; ahora está hecho por
archivo.

Runbook (cuando pase la cuota de 24 h):

1. Search Console → Inspección de URLs → pegar URL → Enter.
2. Si «La URL no está en Google» → **Solicitar indexación** → esperar confirmación.
3. Repetir con las 3 pendientes. Si «Cuota superada», parar y reintentar al día siguiente.
4. No enviar el sitemap repetidamente ni quitar el archivo de verificación.
5. A los 3–7 días: revisar Páginas (indexadas / rastreada no indexada), Core Web Vitals y consultas
   de marca (`F1-Steward`, `F1 Steward`, `site:nol3.vercel.app f1-steward`).

### Bing Webmaster Tools (hecho el 2026-12-17)

- Propiedad `https://nol3.vercel.app/` dada de alta **importando desde Google Search Console**
  (con la cuenta propietaria de GSC; la otra cuenta no tiene la propiedad). No requiere archivo de
  verificación adicional.
- `Sitemaps`: `https://nol3.vercel.app/sitemap.xml` — estado **Success**, 4 URLs descubiertas.
- `URL Submission`: enviadas `/`, `/f1-steward/` y `/demos/f1-steward/` (17-dic, 3 URLs, cuota 97/100).
- Pendiente: inspeccionar dentro de unos días si Bing ha rastreado landing, demo y caso de estudio.

## 7 · Evidencias de auditoría (última pasada)

- **E2E** (`npm run test:e2e`): 6/6 — home + ficha F1-Steward (545/76,97/adaptador FastF1),
  TransPoker + retirada de tarjetas antiguas, navegación Proyectos + cambio idioma, landing
  H1/FAQ/JSON-LD, demo Triage FastF1 real (NFA, 40,66 m, Descargar JSON, contrato unidades), caso
  de estudio Article/FAQ/Breadcrumb + enlaces.
- **axe** (`npm run audit:axe`): 4/4 — home, landing, caso de estudio, demo; 0 violaciones
  serias/críticas. Informes `reports/axe/*.json` (local) y copia en
  `RAG_F1/docs/auditoria_2026-12-16/`.
- **Lighthouse**: home 93/100/100/100, landing 99/100/100/100, caso de estudio 98/100/100/100,
  demo 85/100/100/100; JSON + resumen en `reports/lighthouse/` y copia en
  `RAG_F1/docs/auditoria_2026-12-16/lighthouse_summary.json`.
- **Build**: OK; **lint**: sin issues.

## 8 · Dependencias externas, riesgos y decisiones abiertas

- **Humano**: solicitar indexación en Search Console cuando pase la cuota de 24 h (las 3 URLs
  pendientes); decidir si se añade más contenido (TransPoker como caso de estudio). Hecho el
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

1. Revisar `git status`, CI y este roadmap; comprobar que las 4 URLs siguen 200.
2. (Humano) solicitar indexación de las 3 URLs pendientes si ya pasaron 24 h; el post de LinkedIn y
   el artículo de dev.to ya están publicados (URLs en P0-08 y P2-03); comprobar en Bing WMT si las
   URL enviadas aparecen rastreadas.
3. (Opcional) añadir workflow de CI para lint/build/E2E/axe y presupuesto de rendimiento.
4. (Opcional) revisar Core Web Vitals con datos reales y añadir caso de estudio de TransPoker.
5. Mantener sincronía con `F1_steward/docs/roadmap_f1_steward.md`.

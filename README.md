# Portfolio — Alejandro Cárdenas

Personal portfolio (React + TypeScript + Vite + Tailwind) deployed at **https://nol3.vercel.app/**.

## Featured project: F1-Steward

**F1-Steward — explainable open-source Formula 1 race steward** (MIT): FIA regulations RAG with
verified citations, FastF1 telemetry agent with LangGraph + human-in-the-loop, video forensic
steward with signed PDF dossiers and deterministic incident triage (kinematics, symbolic rules,
3-voter panel, FTS5/BM25).

- Live workbench: https://nol3.vercel.app/demos/f1-steward/
- Landing: https://nol3.vercel.app/f1-steward/
- Case study: https://nol3.vercel.app/f1-steward/caso-estudio/
- Source code: https://github.com/Nol3/F1-Steward
- Release: https://github.com/Nol3/F1-Steward/releases/tag/v1.1.0

The interactive demo lives in `public/demos/f1-steward/` (static build with preloaded fixtures,
no keys or backend exposed). The landing page lives in `public/f1-steward/index.html`.

## Featured project: TransPoker

**TransPoker** — real-time multiplayer poker, culo and mentiroso PWA (React 19 + Hono 5 +
WebSockets + PostgreSQL; private source): authoritative server, pure shared rules engine,
2,598,960 exhaustive hands, 26 Chromium/WebKit e2e tests and a 100-connection load test.

- Live app: https://transpoker-nol3.fly.dev
- Case study: https://nol3.vercel.app/transpoker/caso-estudio/
- Portfolio card: https://nol3.vercel.app/#transpoker

## Project: Piscina de Ciberseguridad 42

**Piscina de Ciberseguridad 42** — monorepo with the 8 modules of the 42 cybersecurity piscine
(Arachnida, ft_otp, ft_onion, Reverse me, Stockholm, Iron Dome, Inquisitor and Vaccine): 230 verified checks, uniform READMEs, study and defence docs per project, tests, Docker labs and a static portal with a
filterable catalogue and case study. Public repo, MIT license.

- Portal (served from this portfolio): https://nol3.vercel.app/piscina-ciberseguridad-42/
- Case study: https://nol3.vercel.app/piscina-ciberseguridad-42/caso-estudio/
- Source code: https://github.com/Nol3/piscina-ciberseguridad-42
- Releases per module: https://github.com/Nol3/piscina-ciberseguridad-42/releases
- Portfolio card: https://nol3.vercel.app/#piscina-ciberseguridad-42

The portal is copied into `public/piscina-ciberseguridad-42/` (same static files as
`Nol3/piscina-ciberseguridad-42/docs/`); the card image is `public/projects/piscina-ciberseguridad-42.png` (served as WebP via `<picture>`).

## Other featured case studies

- **Escáner de Vulnerabilidades** — authorized assessment workbench: TCP SYN engine in C (raw sockets), FastAPI/Celery, Next.js, CPE-first NVD matching, explainable priority 0–100 (CVSS, EPSS, CISA KEV), RBAC/TOTP and PDF/CSV reports. Case study: https://nol3.vercel.app/escaner-de-vulnerabilidades/caso-estudio/ · Source (GPL-3.0): https://github.com/Nol3/Escaner-de-vulnerabilidades
- **TripRecommendator** — travel recommender with a verified catalog (51 cities, 255 places), real walking times (Valhalla/OSM) and an explainable day plan without an LLM on the critical path. App: https://trip-recommendator-two.vercel.app/ · Case study: https://nol3.vercel.app/trip-recommendator/caso-estudio/ · Source (GPL-3.0): https://github.com/Nol3/TripRecommendator
- **PokéForge AI** — AI creature creator (FLUX.2 / Nano Banana) and collectible TCG cards with interactive holo and 1575×2200 PNG export. App: https://poke-api-9egb.vercel.app/ · Case study: https://nol3.vercel.app/pokeforge/caso-estudio/ · Source: https://github.com/Nol3/PokeApi_Globant

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Testing and audits

```bash
npm run test:e2e          # Playwright: 7 specs (21 tests) across home and case studies
npm run audit:axe         # axe-core (WCAG 2 A/AA + 2.1 A/AA) across all 10 sitemap pages
npm run audit:bundle      # build + presupuesto de tamaño gzip de home y demo
npm run audit:lighthouse  # Lighthouse (performance, accessibility, best-practices, SEO) across 10 pages
npm run audit             # E2E + axe + bundle + Lighthouse
```

Los informes locales quedan en `reports/axe/` y `reports/lighthouse/` (ignorados por git). GitHub Actions
(`.github/workflows/ci.yml`) ejecuta en cada push/PR: `lint`, `build`, presupuesto de bundles, E2E y axe. El
detalle de lo comprobado y lo pendiente está en
[`docs/roadmap_nol3_portfolio.md`](docs/roadmap_nol3_portfolio.md).

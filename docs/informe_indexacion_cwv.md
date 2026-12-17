> **Actualización (17-dic-2026, tarde):** el sitemap pasó de 5 a **7 URLs** con la Piscina de Ciberseguridad 42 (`/piscina-ciberseguridad-42/` y `/piscina-ciberseguridad-42/caso-estudio/`). Estado nuevo: `docs/roadmap_nol3_portfolio.md` §10 y `RAG_F1/docs/2026-12-17_indexacion_piscina_42.md`.

# Informe de indexación y Core Web Vitals — 2026-12-17

Alcance: **https://nol3.vercel.app/** (portfolio, F1-Steward y TransPoker) y la demo estática de
F1-Steward. Fuentes: comprobaciones HTTP en vivo, `sitemap.xml`, `robots.txt`, `llms.txt`, metadatos
y JSON-LD de las páginas, estado de Search Console / Bing Webmaster Tools registrado el 17-dic,
búsqueda web externa y auditoría Lighthouse móvil en vivo. Datos de Lighthouse:
`RAG_F1/docs/auditoria_2026-12-17/lighthouse_summary.json` (JSON completos y resúmenes por página).

## 1 · Resumen ejecutivo

- **5 URLs** en el sitemap; las 5 responden **HTTP 200**, con canonical propio y JSON-LD válido.
- **Google Search Console**: propiedad verificada; sitemap enviado; la home `/` está **indexada**;
  landing de F1-Steward, demo, caso de estudio de F1 y nuevo caso de estudio de TransPoker siguen
  pendientes de indexación. El cupo diario de «Solicitar indexación» se agotó el 17-dic.
- **Bing Webmaster Tools**: propiedad importada desde GSC, sitemap leído correctamente y 3 URLs
  enviadas el 17-dic (cuota 97/100). El nuevo caso de estudio de TransPoker aún no estaba en ese
  envío.
- **Búsqueda externa**: una consulta web devuelve la home y el artículo de dev.to; **no** aparecen
  todavía la landing ni los casos de estudio. El artículo de dev.to conserva en el título/slug el
  «1/4» antiguo del benchmark de triaje, aunque el caso de estudio ya publica **n=5: 2/5**.
- **Core Web Vitals de laboratorio (Lighthouse móvil, URL en vivo)**: 4 de 5 páginas con LCP dentro
  del umbral «bueno» (≤2,5 s); la **home** está en **2,89 s** (por encima de 2,5 s) y es la única
  oportunidad clara. CLS ≤0,034 y TBT ≤28 ms en todas. **No hay datos de campo (CrUX/PSI)** porque
  la API pública de PageSpeed devolvió cuota agotada y el sitio aún no tiene tráfico suficiente;
  INP real queda pendiente.

## 2 · Estado de indexación por URL

| URL | HTTP | Título / canonical | JSON-LD | Estado de indexación |
|---|---|---|---|---|
| `/` | 200 | canonical propio | `Person`, `ItemList`, `WebSite` | **Indexada** (GSC y búsqueda externa) |
| `/f1-steward/` | 200 | canonical propio | `SoftwareApplication`, `FAQPage` | Pendiente; cupo agotado el 17-dic |
| `/f1-steward/caso-estudio/` | 200 | canonical propio | `Article`, `FAQPage`, `BreadcrumbList`, `SoftwareApplication` | Pendiente; añadida al sitemap el 17-dic |
| `/transpoker/caso-estudio/` | 200 | canonical propio | `Article`, `FAQPage`, `BreadcrumbList`, `WebApplication` | Nueva; añadida al sitemap el 17-dic, sin rastrear |
| `/demos/f1-steward/` | 200 | canonical propio | JSON-LD de la demo | Pendiente; cupo agotado el 17-dic |
| `/sitemap.xml` | 200 | — | 5 `<url>` | Enviado a GSC y Bing WMT; refrescar en Bing |
| `/robots.txt` | 200 | — | `Allow: /` | Correcto |
| `/llms.txt` | 200 | — | F1-Steward + TransPoker | Correcto |
| `/googlec341ecc98db2c4a8.html` | 200 | — | token de verificación | **No borrar** |

Sitemap actual (5 URLs):

1. `https://nol3.vercel.app/`
2. `https://nol3.vercel.app/demos/f1-steward/`
3. `https://nol3.vercel.app/f1-steward/`
4. `https://nol3.vercel.app/f1-steward/caso-estudio/`
5. `https://nol3.vercel.app/transpoker/caso-estudio/`

Enlaces internos comprobados: home → ficha/caso de estudio de F1 y ficha/caso de estudio de
TransPoker; cada caso de estudio enlaza demo, ficha y el otro caso de estudio; `llms.txt` incluye
ambas secciones.

## 3 · Core Web Vitals de laboratorio (Lighthouse 13, móvil, en vivo)

Medición del **2026-12-17** sobre las URLs desplegadas; una pasada por página. Los valores son de
laboratorio (emulación móvil), no de campo.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Home `/` | 94 | 100 | 100 | 100 | 1,72 s | **2,89 s** ⚠️ | 28 ms | 0,008 |
| Landing `/f1-steward/` | 98 | 100 | 100 | 100 | 1,84 s | 1,84 s | 0 ms | 0,019 |
| Caso F1 `/f1-steward/caso-estudio/` | 99 | 100 | 100 | 100 | 1,78 s | 1,78 s | 0 ms | 0 |
| Caso TransPoker `/transpoker/caso-estudio/` | 99 | 100 | 100 | 100 | 1,73 s | 1,73 s | 0 ms | 0,034 |
| Demo `/demos/f1-steward/` | 98 | 100 | 100 | 100 | 1,84 s | 1,84 s | 0 ms | 0 |

Lectura honesta:

- **LCP**: umbral «bueno» ≤2,5 s. Home en 2,89 s está en «necesita mejora»; el resto en «bueno».
  La home carga el JS de la app (React + Framer Motion) y la foto; el LCP es el elemento mayor
  (probablemente el titular o la foto) y conviene medirlo en campo antes de tocar nada.
- **CLS**: todas ≤0,034, dentro del umbral ≤0,1.
- **TBT**: ≤28 ms en todas; Lighthouse no mide INP directamente. El INP de campo no está disponible.
- **Demo**: la división de paneles con `React.lazy` redujo la carga inicial y la última pasada da
  98/100/100/100 (frente a 85/100/100/100 de la pasada anterior); el rendimiento fluctúa entre
  pasadas y redes, no es un valor fijo.
- **PSI/CrUX**: la API pública de PageSpeed Insights respondió **429 Quota exceeded** para el
  proyecto anónimo; no se usaron datos de campo. El informe de Core Web Vitals de Search Console
  necesita tráfico y días de datos; se revisará cuando existan.

## 4 · Qué hacer ahora (orden recomendado)

1. **Google Search Console** (humano, cuando pase la cuota de 24 h): Inspección de URLs →
   «Solicitar indexación» para las 4 URLs pendientes, empezando por `/f1-steward/`,
   `/demos/f1-steward/`, `/f1-steward/caso-estudio/` y `/transpoker/caso-estudio/`. Reenviar
   `sitemap.xml` una sola vez para que Google vea la 5.ª URL.
2. **Bing Webmaster Tools**: reenviar `sitemap.xml` (ya tiene 5 URLs) y enviar la URL nueva
   `/transpoker/caso-estudio/` en URL Submission; comprobar en 3–7 días si pasa a rastreada.
3. **dev.to**: actualizar el título y el texto del artículo publicado para reflejar **n=5: 2/5**
   (el título actual dice «1/4»); mantener el canonical al caso de estudio. Es una edición manual
   desde la cuenta del propietario.
4. **Home LCP**: revisar en Search Console/CrUX cuando haya datos; si sigue >2,5 s en campo,
   priorizar el elemento LCP (preload/optimización de imagen o reducir JS inicial). No optimizar a
   ciegas con una sola pasada de laboratorio.
5. **Monitorización**: a los 3–7 días revisar Páginas (indexadas / rastreada no indexada),
   consultas de marca (`F1-Steward`, `F1 Steward`, `TransPoker`), Core Web Vitals y enlaces
   externos. Repetir `npm run audit:lighthouse` y guardar el resumen fechado en
   `RAG_F1/docs/auditoria_<fecha>/`.

## 5 · Comandos reproducibles

```bash
# estado HTTP de las páginas y sitemap
for u in / /f1-steward/ /f1-steward/caso-estudio/ /transpoker/caso-estudio/ /demos/f1-steward/; do
  curl -s -o /dev/null -w "%{http_code} https://nol3.vercel.app$u\n" "https://nol3.vercel.app$u"
done
curl -s https://nol3.vercel.app/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//'

# Lighthouse móvil de las 5 páginas (en Portfolio_Nol3)
npm run audit:lighthouse
```

## 6 · Evidencias y límites

- No se puede consultar Search Console ni Bing WMT sin la sesión del propietario; los estados de
  GSC/Bing son los registrados en `docs/roadmap_nol3_portfolio.md` el 17-dic y deben revalidarse
  tras solicitar indexación.
- La búsqueda externa usada para el informe es indicativa y no sustituye a Search Console; los
  resultados y posiciones cambian por región, idioma y motor.
- Los datos de laboratorio son una pasada; no son Core Web Vitals de campo ni una garantía de
  ranking. No se afirma el puesto #1 ni se promete indexación inmediata.

# Portfolio — Alejandro Cárdenas

Portfolio personal de [Alejandro Cárdenas](https://nol3.vercel.app/) — Full Stack Developer formado en 42 Málaga.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- EmailJS (formulario de contacto)
- i18n ES/EN integrado

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

## Variables de entorno

Copiar `.env.example` a `.env` y rellenar las credenciales de EmailJS:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Deploy

Automatizado en Vercel (`nol3.vercel.app`).

## Estructura

- `src/components/` — secciones de la página (Hero, About, Projects, Skills, Contact, Header, Footer)
- `src/hooks/` — `useScrollReveal`, `useTypewriter`
- `src/i18n/` — traducciones ES/EN (`translations.ts`, `LanguageContext.tsx`)
- `public/` — imágenes, favicon, og-image, robots.txt, sitemap.xml

export type Lang = 'es' | 'en';

export const translations = {
  es: {
    header: {
      about: 'Sobre mí',
      approach: 'Cómo trabajo',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    hero: {
      hello: 'Hola, soy',
      positioning: 'Ingeniero de Software × Ciberseguridad, Redes y DevOps · IA aplicada',
      roles: [
        'raw sockets en C',
        'agentes LLM con LangGraph',
        'drivers de kernel en Python',
        'RAG con citas verificables',
      ],
      rolePrefix: 'Construyo',
      downloadCv: 'Descargar CV',
      featured: {
        eyebrow: 'Proyecto principal',
        name: 'F1 Steward',
        line: 'RAG sobre los reglamentos de la FIA con citas verificables, agente de telemetría con HITL y steward forense que firma expedientes.',
        cta: 'Abrir workbench',
      },
      bio: (
        <>
          Construyo, despliego y aseguro sistemas que tienen que aguantar
          producción: de <span className="text-white font-medium">sockets crudos
          y drivers de kernel</span> a{' '}
          <span className="text-white font-medium">microservicios contenerizados</span>.
          Graduado del Common Core de{' '}
          <span className="text-white font-medium">42 Málaga</span> y Máster en
          Ciberseguridad (Deusto).
        </>
      ),
      available: 'Disponible para trabajar',
      viewProjects: 'Ver proyectos',
      contact: 'Contacto',
      scroll: 'scroll',
      location: 'Málaga, España',
      photoAlt: 'Alejandro Cárdenas — Ingeniero de Software',
      techBadges: ['C / C++', 'Python', 'TypeScript', 'React', 'FastAPI', 'Docker'],
    },
    about: {
      section: '01 — Sobre mí',
      title: '¿Quién soy?',
      p1: (
        <>
          Ingeniero de software con base académica en redes, concurrencia y
          sistemas: Common Core completado al 100% en{' '}
          <strong className="text-white font-semibold">42 Málaga</strong>{' '}
          (Fundación Telefónica) y Máster en Ciberseguridad y Pentesting por la
          Universidad de Deusto.
        </>
      ),
      p2: 'Entiendo lo que ocurre debajo del framework y de la red: desde raw sockets en C y drivers de kernel en Python hasta arquitecturas multi-contenedor bajo criterios OWASP Top 10. Cierro el ciclo entero — motor → API → interfaz → informe — y entrego herramientas que puede instalar alguien que no es programador.',
      p3: 'Experiencia profesional en administración de redes y soporte avanzado (Zelenza, L1/L1.5): incidencias ITIL bajo SLA, diagnóstico remoto vía SSH y hardening de equipamiento con una reducción del downtime del ~20%.',
      profile42: 'Perfil 42 Málaga (alcarden)',
      stackLabel: 'Stack principal',
      stack: ['C / C++', 'Python', 'TypeScript', 'React', 'Angular', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Linux', 'Git'],
      journey: 'Trayectoria',
      timeline: [
        { year: '2015–2017', title: 'Grado en Ingeniería Informática', desc: 'Universidad de Córdoba — tres cursos completados: fundamentos de algoritmia, sistemas y arquitectura de computadores.' },
        { year: '2018–2020', title: 'Técnico Superior DAW', desc: 'FP CEAC — Desarrollo de aplicaciones web front y back: HTML/CSS, JavaScript, bases de datos y servidores.' },
        { year: '2020', title: 'Máster en Ciberseguridad', desc: 'Universidad de Deusto — Pentesting, auditoría de sistemas, hardening de infraestructuras y seguridad ofensiva/defensiva.' },
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Programación de sistemas en C y C++, redes TCP/IP, concurrencia, administración Linux, gráficos (cub3d) y el proyecto final. Common Core completado al 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', title: 'Administrador de Redes y Soporte (L1/L1.5)', desc: 'Zelenza — Resolución de incidencias de red por SSH, corrección de plantillas de configuración (-20% downtime), gestión ITIL bajo SLA y briefings técnicos con equipos de campo.' },
        { year: '2026', title: 'Parte avanzada de 42', desc: 'Especializaciones en curso. Nivel actual 11.2/21 con 25 proyectos validados y 6 exam ranks aprobados.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
      ],
      viewCertificate: 'Ver transcript oficial',
      stats: [
        { value: '40+', label: 'Repos públicos', link: 'https://github.com/Nol3?tab=repositories' },
        { value: '25', label: 'Proyectos validados en 42', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '100%', label: 'Common Core', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '-20%', label: 'Downtime (Zelenza)', link: undefined },
      ],
      certificationsTitle: 'Formación & Certificaciones',
      certifications: [
        { year: '2026', name: 'Transcript Oficial 42 Málaga', org: '42 Málaga — 25 proyectos validados', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', name: 'Google Cybersecurity Professional Certificate', org: 'Google (Coursera)' },
        { year: 'en curso', name: 'Cisco CCNA', org: 'Certificación de redes' },
        { year: '2024', name: 'Preparación Azure Administrator (AZ-104)', org: 'Microsoft Azure' },
        { year: '2022', name: 'Ciberseguridad Avanzada', org: 'Deusto Formación' },
        { year: '2022', name: 'React.js + Algoritmos JS', org: 'FreeCodeCamp' },
        { year: '2020', name: 'Máster en Ciberseguridad y Pentesting', org: 'Universidad de Deusto' },
      ],
    },
    approach: {
      section: '02 — Cómo trabajo',
      title: 'Mi método, sin adjetivos',
      subtitle:
        'No listo tecnologías que no pueda enseñar. Todos los proyectos de esta página tienen código público y enlazado, escritos para que puedas abrirlos y juzgarlos tú mismo.',
      steps: [
        {
          n: '01',
          title: 'Entender',
          desc: 'Leo el repositorio y el sistema antes de tocar nada. Diagnostico con trazas y logs antes que parchear a ciegas.',
        },
        {
          n: '02',
          title: 'Construir',
          desc: 'Escribo el código ejecutándolo y rompiéndolo hasta verificar que hace exactamente lo que digo que hace.',
        },
        {
          n: '03',
          title: 'Probar',
          desc: 'Lo reproduzco en local y lo cubro con tests: pytest, Playwright (E2E), TDD y >80% de cobertura donde aplica.',
        },
        {
          n: '04',
          title: 'Documentar',
          desc: 'Informes técnicos, READMEs y post-mortems escritos para quien venga detrás — incluido tú, si me contratáis.',
        },
      ],
      quote:
        'Prefiero enseñarte el criterio con un caso real que describirlo con adjetivos.',
    },
    experience: {
      section: '03 — Experiencia',
      title: 'Dónde he operado',
      role: 'Administrador de Redes y Soporte Técnico (L1 / L1.5)',
      company: 'Zelenza',
      dates: 'Enero 2025 – Mayo 2025',
      location: 'Málaga, España',
      bullets: [
        {
          title: 'Diagnóstico y operación remota',
          desc: 'Resolución autónoma de incidentes críticos de conectividad y sistemas mediante acceso remoto seguro vía SSH y análisis metódico de trazas y logs de red.',
        },
        {
          title: 'Hardening y optimización de equipamiento',
          desc: 'Revisión, depuración y actualización de plantillas de configuración de equipamiento de red distribuido, reduciendo el tiempo de inactividad (downtime) en un ~20%.',
        },
        {
          title: 'Gestión de incidencias ITIL',
          desc: 'Clasificación, priorización y tramitación de tickets enterprise con cumplimiento de SLAs, informes post-mortem estructurados y comunicación directa con clientes.',
        },
        {
          title: 'Coordinación operativa',
          desc: 'Briefings técnicos diarios e intervenciones en directo coordinadas con técnicos de campo, asegurando la resolución en primera instancia.',
        },
      ],
      metrics: [
        { value: '-20%', label: 'Downtime reducido' },
        { value: 'L1 / L1.5', label: 'Nivel de soporte' },
        { value: 'ITIL', label: 'Gestión de incidencias' },
        { value: 'SLA', label: 'Cumplimiento garantizado' },
      ],
    },
    projects: {
      section: '04 — Proyectos',
      title: 'Lo que he construido',
      allRepos: 'Ver todos los repositorios',
      featured: {
        badge: 'Proyecto principal · AI Engineering sobre datos reales de F1',
        status: ['Repo público', 'MIT', 'CI en verde'],
        title: 'F1 Steward',
        subtitle: 'Un comisario de IA que cita el reglamento, calcula con datos y firma expedientes',
        description:
          'RAG híbrido sobre los reglamentos y las decisiones reales de la FIA, agente de telemetría con FastF1 + LangGraph, un steward forense que convierte un clip en un expediente firmado y un triaje determinista con reglas simbólicas, panel de tres comisarios y FTS5. La telemetría nunca entra en el contexto del LLM: las herramientas calculan los agregados y el modelo solo ve resúmenes. Las citas se verifican contra las fuentes y las decisiones que importan pasan por aprobación humana real (interrupt() + Command(resume)).',
        pillars: [
          {
            n: '01',
            name: 'Reglamento',
            tag: 'RAG híbrido · citas verificables',
            desc: 'Responde citando el artículo exacto con recuperación densa + BM25 + RRF y reranking local sobre 1.581 chunks y 45 decisiones FIA. Una cita que no está en las fuentes se bloquea.',
          },
          {
            n: '02',
            name: 'Race Engineer',
            tag: 'LangGraph · FastF1 · HITL',
            desc: 'Router de 6 nodos, 4 herramientas con schemas Pydantic, memoria SQLite por hilo y pausa hasta aprobación humana antes de una orden de parada.',
          },
          {
            n: '03',
            name: 'Steward forense',
            tag: 'Vídeo → expediente → firma',
            desc: 'Clip → fotogramas → observación con doble opinión → categoría y precedentes FIA → expediente md/json/PDF que solo vale si lo firma una persona.',
          },
          {
            n: '04',
            name: 'Triaje determinista',
            tag: 'Reglas · panel de 3 · FTS5',
            desc: 'Cinemática en el contacto, predicados con procedencia, reglas simbólicas del Apéndice L, panel Strict / LetThemRace / Data con consenso 2/3 y citas FTS5. Incluye adaptador FastF1 real (decímetros → metros) y unidades explícitas. Sin LLM, sin claves y mismo resultado siempre.',
          },
        ],
        decisions: [
          {
            title: 'La telemetría no entra al LLM',
            desc: 'pandas agrega 2 × 632 muestras × 8 canales; el modelo solo ve el resumen.',
          },
          {
            title: 'Cita que no existe, cita bloqueada',
            desc: 'verify_citations marca en rojo los artículos ausentes. Que el artículo exista no prueba que respalde la frase, y se dice.',
          },
          {
            title: 'Se abstiene cuando no sabe',
            desc: 'En la evaluación forense con n=9 acierta «hay algo que revisar» en 8/9, pero solo afirma contacto en 1/9.',
          },
        ],
        bullets: [
          { value: '545', label: 'tests en verde · smoke suite en ~4 s' },
          { value: '76.97', label: '% cobertura medida · umbral 70 %' },
          { value: '1581', label: 'chunks FIA indexados con jerarquía' },
          { value: '32', label: 'casos de evaluación: 15 RAG · 9 forenses · 8 triaje' },
        ],
        legendTitle: 'Código de color del workbench',
        legend: [
          { color: 'blue', label: 'dato determinista (pandas / Python)' },
          { color: 'amber', label: 'LLM' },
          { color: 'green', label: 'verificado' },
          { color: 'red', label: 'bloqueado' },
        ],
        limitsTitle: 'Límites medidos, en la misma tarjeta',
        limits:
          'Evaluación forense con n=9: detección 8/9, contacto afirmado 1/9, categoría 1/4, coches 10 %; el clip de control negativo falla. El set de triaje es sintético (n=8): 8/8 en modo completo, 5/8 solo con telemetría. Coste $0,0038 por análisis; 113 s de media en frío y 0,04 s con caché. Es un triaje que se abstiene, no un oráculo.',
        stack: ['Python', 'LangChain', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'FastF1', 'Ragas', 'LangSmith', 'Langfuse', 'FastAPI', 'React', 'pytest'],
        mediaLabel: 'Salida del agente: telemetría VER vs NOR · Monza 2024',
        demoLabel: 'Abrir workbench',
        demoHint: 'Datos precargados · sin claves ni backend',
        demo: 'https://nol3.vercel.app/demos/f1-steward/',
        repo: 'https://github.com/Nol3/F1-Steward',
        repoLabel: 'Código en GitHub',
        caseLabel: 'Ficha del proyecto',
        note: 'Demo pública estática; el orquestador completo se ejecuta en local con uv sync.',
      },
      transpoker: {
        badge: 'Proyecto destacado · Multijugador en tiempo real',
        status: ['En vivo', 'PWA instalable', 'Código privado'],
        title: 'TransPoker',
        subtitle: "Póker Texas Hold'em, culo y mentiroso para jugar con amigos desde el móvil",
        description:
          'Monorepo TypeScript estricto con motor de reglas puro y compartido, servidor autoritativo y PWA instalable en iOS y Android. Póker sit&go con bots, ante, bomb pot, straddle, espectadores, chat con reacciones y videollamada Jitsi; Culo y Mentiroso sobre la misma mesa. Desplegado en Fly.io con Docker, Postgres para historial y replay, backups diarios verificados con restauración, e2e en Chromium y WebKit y auditoría final con 0 P0/P1.',
        decisions: [
          {
            title: 'El servidor es la única fuente de verdad',
            desc: 'El cliente recibe view(state, seat): las cartas ajenas no existen en el payload. El motor de reglas es puro, sin dependencias ni RNG, y cada juego (póker, culo, mentiroso) se enchufa a la misma mesa.',
          },
          {
            title: 'Reproducible por construcción',
            desc: 'La baraja entra como dato y cada acción se guarda con su importe: misma baraja + mismas acciones = misma mano. El replay exacto y el historial en Postgres salen gratis.',
          },
          {
            title: 'Producción, no demo',
            desc: 'Hono 5 + WebSockets con Zod 4, migraciones versionadas con checksum, pino con redacción de secretos, /metrics Prometheus, rate limits, CSP, backups con pg_dump y load test de 100 conexiones a 10 acciones/s.',
          },
        ],
        mediaLabel: 'Mesa en producción: 4 jugadores, flop servido y probabilidad de mano en vivo',
        mediaAlt: 'Mesa de TransPoker en producción con cuatro jugadores, cartas comunitarias y panel de probabilidades',
        gamesTitle: 'Tres juegos, la misma mesa',
        games: [
          { name: 'Póker', tag: "Texas Hold'em · sit&go" },
          { name: 'Culo', tag: 'baraja española' },
          { name: 'Mentiroso', tag: 'apuestas 1–4 cartas' },
        ],
        bullets: [
          { value: '100', label: 'Lighthouse local: rendimiento y accesibilidad' },
          { value: '26', label: 'tests e2e en Chromium y WebKit' },
          { value: '100', label: 'conexiones WS en el load test · 0 rechazos' },
          { value: '3', label: 'juegos en la misma mesa' },
        ],
        stack: ['TypeScript', 'React 19', 'Vite 8', 'Tailwind 4', 'Zustand', 'Hono 5', 'WebSockets', 'Zod 4', 'PostgreSQL', 'PWA', 'Playwright', 'Docker', 'Fly.io'],
        demoLabel: 'Abrir la app',
        caseLabel: 'Caso de estudio',
        note: 'Código privado · demo pública en Fly.io (la máquina puede tardar unos segundos en despertar).',
      },
      pokeforge: {
        badge: 'Proyecto destacado · Creación de criaturas con IA',
        status: ['En vivo', 'Open source', 'Modo demo incluido'],
        title: 'PokéForge AI',
        subtitle: 'Describe una criatura imposible y llévate su carta TCG coleccionable con holo interactivo',
        description:
          'Evolución de mi PokeAPI de Globant: de consultar la Pokédex a crear criaturas originales. Una descripción libre + tipo, estilo y acabado alimentan un generador con FLUX.2 o Nano Banana, que devuelve la ilustración junto a PS, habilidad, ataques y rareza calculados de forma determinista. La carta se dibuja en React con container queries, tilt 3D y lámina holográfica, se exporta a PNG de 1575×2200 px desde <canvas> y se guarda en tu colección con GitHub OAuth y PostgreSQL.',
        decisions: [
          {
            title: 'Adaptador de IA desacoplado en servidor',
            desc: 'Interfaz ImageProvider intercambiable: FLUX.2 (BFL) → Nano Banana (Gemini) → demo SVG procedural. Las API keys nunca salen del servidor y el prompt enriquecido se muestra para auditar qué recibió el modelo.',
          },
          {
            title: 'Carta TCG real, no una captura',
            desc: 'Un solo componente con container queries escala de miniatura a 420 px; el export PNG se compone en canvas con la misma jerarquía visual, sin html2canvas ni marcas de agua.',
          },
          {
            title: 'Cuenta, colección y descarga fiable',
            desc: 'Me gusta persistentes por usuario, galería propia y página pública /c/[id] con Open Graph. La descarga va por una ruta del mismo origen (sin CORS del proveedor) y la imagen se sirve desde el propio almacén.',
          },
        ],
        mediaLabel: 'Carta de ejemplo generada por la app: Pyrofel, Ilustración Rara',
        mediaAlt: 'Carta TCG de ejemplo de PokéForge: criatura de fuego llamada Pyrofel con marco de Ilustración Rara',
        highlights: ['Holo 3D', 'Export PNG', 'Open Graph', 'Modo demo'],
        bullets: [
          { value: '2', label: 'motores de imagen frontera: FLUX.2 y Nano Banana' },
          { value: '4', label: 'acabados TCG con holo, tilt y rareza' },
          { value: '1575×2200', label: 'px del PNG exportado sin marca de agua' },
          { value: '97', label: 'tests unitarios · lint y build verificados' },
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'FLUX.2', 'Nano Banana', 'NextAuth', 'PostgreSQL', 'Canvas 2D', 'Vercel'],
        demoLabel: 'Probar la app',
        repoLabel: 'Ver código en GitHub',
        caseLabel: 'Caso de estudio',
        note: 'En Vercel sin API key arranca en modo demo (SVG procedural); con BFL_API_KEY o GEMINI_API_KEY ilustra con IA real.',
      },
      scanner: {
        badge: 'Proyecto · Escáner de Vulnerabilidades',
        status: ['Open source · GPL-3.0', 'TCP SYN + CPE-first', 'CI en verde'],
        title: 'Escáner de Vulnerabilidades',
        subtitle: 'De puertos abiertos a CVEs priorizados con una razón visible: CPE-first, EPSS, KEV y confianza del match',
        description:
          'Workbench de evaluación autorizada en tres capas: motor en C con sockets crudos, backend FastAPI + Celery y dashboard Next.js. El escaneo TCP SYN y el banner grabbing alimentan un enriquecimiento CPE-first contra NVD con fallback a palabra clave; cada hallazgo explica su prioridad 0–100 (CVSS · EPSS · CISA KEV · confianza) en la UI y en el PDF, junto al alcance y el resumen ejecutivo. Incluye RBAC, TOTP, cookies httpOnly, política de objetivos por CIDR, informes PDF/CSV y auditoría.',
        points: [
          {
            title: 'CPE primero, palabra clave como respaldo',
            desc: 'Mapa determinista servicio→producto CPE: si hay versión se consulta virtualMatchString en NVD (confianza 0.95); solo si no hay resultados se cae a keywordSearch (0.55). matched_by y confidence viajan hasta la API y la UI.'
          },
          {
            title: 'Prioridad explicable, no una caja negra',
            desc: 'Puntuación 0–100 = CVSS×5 + EPSS×20 + KEV×25 + confianza×5. La ficha de cada CVE muestra los cuatro factores y el desglose textual; el PDF añade resumen ejecutivo, alcance y top 5 por prioridad.'
          },
          {
            title: 'Límites de autorización y de motor',
            desc: 'El objetivo debe caer dentro del CIDR del activo y de la allowlist; loopback/link-local/reservados quedan bloqueados. UDP se rechaza de forma explícita en API, esquema y motor; sin CAP_NET_RAW el motor devuelve un error visible en vez de marcar todo filtrado.'
          },
        ],
        mediaLabel: 'Dashboard: postura de seguridad con métricas y distribución por severidad',
        mediaAlt: 'Dashboard oscuro de VulnScanner con tarjetas de activos, escaneos, puertos abiertos y críticos, y gráfico de vulnerabilidades por severidad',
        highlights: ['170 tests backend', '92% cobertura', 'CPE-first + EPSS/KEV', 'axe WCAG AA'],
        bullets: [
          { value: '170', label: 'tests backend en verde · 92% de cobertura local' },
          { value: '0–100', label: 'prioridad explicable por CVE en UI y PDF' },
          { value: '3', label: 'workflows CI en verde (backend, frontend, motor C)' },
          { value: 'GPL-3.0', label: 'código público · uso autorizado documentado' },
        ],
        stack: ['C11', 'Raw Sockets', 'FastAPI', 'SQLAlchemy', 'Celery', 'PostgreSQL', 'Redis', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Playwright', 'axe', 'Docker'],
        repoLabel: 'Ver código en GitHub',
        caseLabel: 'Caso de estudio',
        note: 'Demo local con Docker (run.sh): no hay instancia pública para no exponer un escáner de red. Uso autorizado únicamente.',
      },
      trip: {
        badge: 'Proyecto · Recomendador de viaje verificado',
        status: ['En vivo', 'Open source · GPL-3.0', 'CI en verde'],
        title: 'TripRecommendator',
        subtitle: 'Tu próximo destino, con lugares reales, fuentes y un plan de día explicable',
        description:
          'Rediseño completo del proyecto original para Globant 42Málaga: catálogo verificado de 51 ciudades y 255 lugares (imprescindibles y joyas locales), búsqueda con autocompletado y un plan de día que se recalcula según tiempo, energía y movilidad. Cada ficha cita su fuente (Wikipedia, Wikidata o Wikivoyage) con fecha de verificación; fuera del catálogo se consulta OpenStreetMap y, si no hay un lugar real, se responde 422. Sin LLM en el camino crítico.',
        points: [
          {
            title: 'Catálogo verificado, no inventado',
            desc: '255 fichas en 51 ciudades con coordenadas, porqué, historia, foto con crédito y fuente fechada. 62 de las 102 joyas locales llevan además cita de guía local de Wikivoyage.',
          },
          {
            title: 'Plan de día explicable',
            desc: 'Con tiempo, energía y movilidad, el motor ordena las paradas con tiempos a pie reales (matriz Valhalla/OSM en las 51 ciudades) y explica cada decisión. El plan se comparte por URL y se dibuja como ruta en Leaflet.',
          },
          {
            title: 'Honestidad como producto',
            desc: 'Fuera del catálogo: Nominatim + Overpass; si no hay resultados, 422. Sin valoraciones inventadas, stepFree nulo cuando no está verificado y axe sin infracciones WCAG AA.',
          },
        ],
        mediaTabsLabel: 'Vistas de TripRecommendator',
        tabHome: 'Portada',
        tabPlan: 'Plan de día',
        mediaLabelHome: 'Portada: buscador, 51 ciudades y destinos recomendados',
        mediaAltHome: 'Portada oscura de TripRecommendator con el titular «Tu próximo destino te está esperando», el buscador y tres tarjetas de destinos: Barcelona, Madrid y Valencia',
        mediaLabelPlan: 'Plan de día en Madrid: 3 paradas, 230 min y el porqué de cada una',
        mediaAltPlan: 'Panel Plan de día tras buscar Madrid: 3 paradas (Plaza Mayor, Puerta del Sol y Museo del Prado), 230 minutos totales y controles de tiempo, energía y movilidad',
        highlights: ['Catálogo verificado', 'Tiempos a pie reales', 'Plan por reglas', 'Ruta en mapa', 'Axe AA'],
        bullets: [
          { value: '51', label: 'ciudades · 255 lugares con fuente y fecha de verificación' },
          { value: '41', label: 'tests unitarios (Vitest) + 6 e2e Playwright en verde' },
          { value: '51/51', label: 'ciudades con tiempos a pie reales sobre calles OSM' },
          { value: '0', label: 'IA en el camino crítico · 0 infracciones axe' },
        ],
        stack: ['Express', 'Node.js', 'JavaScript', 'Leaflet', 'Valhalla · OSM', 'Nominatim · Overpass', 'Wikidata · Wikivoyage', 'Vercel', 'Vitest', 'Playwright'],
        demoLabel: 'Abrir la app',
        repoLabel: 'Ver código en GitHub',
        note: 'Proyecto original para Globant 42Málaga, rehecho con catálogo y motor de plan propios. Login solo opcional.',
      },
      piscina: {
        badge: 'Proyecto · Piscina de Ciberseguridad 42',
        status: ['En vivo', 'Open source · MIT', '8 proyectos'],
        title: 'Piscina de Ciberseguridad 42',
        subtitle: 'Ocho módulos de la piscina de ciberseguridad de 42 explicados desde el código: del crawler a la inyección SQL',
        description:
          'Monorepo público con los 8 módulos de la Piscine Pedago de Ciberseguridad de 42: Arachnida, ft_otp, ft_onion, Reverse me, Stockholm, Iron Dome, Inquisitor y Vaccine. Cada proyecto trae su README con ficha uniforme, documentación de estudio y defensa, tests y laboratorio Docker; un portal estático permite filtrar por área, abrir fichas y leer el caso de estudio.',
        points: [
          {
            title: 'Una ficha por proyecto',
            desc: 'Los ocho README abren con el mismo bloque (qué hace, stack, puntos de interés, verificación) y cierran con Aprendizajes clave, notas de ética y un docs/04_APRENDIZAJE.md como punto final.',
          },
          {
            title: 'Un monorepo con QA real',
            desc: 'data/projects.json es la fuente del portal; scripts/check_site.py valida esquema, READMEs, enlaces relativos y ausencia de rutas personales o secretos; la CI ejecuta QA y suites unitarias en Linux.',
          },
          {
            title: '230 comprobaciones verificadas',
            desc: '26 tests de Arachnida, 80 de ft_otp, 9/9 de ft_onion, 16/16 de Reverse me, 24 de Stockholm, 27 de Iron Dome, 22 de Inquisitor y 26 de Vaccine, con los labs Docker verificados en local y la CI en verde.',
          },
        ],
        mediaLabel: 'Portal: portada con el catálogo filtrable de los 8 proyectos',
        mediaAlt: 'Portada del portal de la Piscina de Ciberseguridad 42 con el titular, las cifras (8 módulos, 8 proyectos, 230 comprobaciones) y las primeras tarjetas de proyectos',
        highlights: ['8 módulos', '230 checks', '0 dependencias', 'CI + axe'],
        bullets: [
          { value: '8', label: 'módulos de la piscine en orden bloqueante' },
          { value: '230', label: 'comprobaciones verificadas en suites y laboratorios' },
          { value: '0', label: 'dependencias externas en los módulos Python' },
          { value: '100%', label: 'suites en verde · axe sin violaciones' },
        ],
        stack: ['Python 3', 'C11', 'libpcap', 'Docker', 'Tor', 'nginx', 'SQLite', 'MariaDB', 'ChaCha20', 'GitHub Actions'],
        demoLabel: 'Abrir el portal',
        repoLabel: 'Ver monorepo en GitHub',
        caseLabel: 'Caso de estudio',
        note: 'Monorepo público (MIT) · portal estático servido en este portfolio · espejo en GitHub Pages.',
      },
      cursus: {
        title: 'Bajo el capó — 42 Cursus',
        note: 'Sistemas, redes y algoritmia sin librerías que hagan el trabajo por mí. Todos con código público.',
        items: [
          { title: 'minishell', desc: 'Shell POSIX en C: parsing de tokens, pipes, redirecciones y señales.', repo: 'https://github.com/Nol3/Minishell' },
          { title: 'Philosophers', desc: 'Hilos POSIX con mutex y semáforos: cero condiciones de carrera y cero deadlocks.', repo: 'https://github.com/Nol3/Philosophers' },
          { title: 'Born2beroot', desc: 'Servidor Debian bastionado: LVM cifrado, UFW, sudo estricto y SSH securizado.', repo: 'https://github.com/Nol3/Born2beroot' },
          { title: 'push_swap', desc: 'Ordenación O(n log n) con dos pilas minimizando el número de operaciones.', repo: 'https://github.com/Nol3/Push_swap' },
          { title: 'libft', desc: 'Más de 50 funciones de la libc reimplementadas con gestión manual de memoria.', repo: 'https://github.com/Nol3/Libft' },
          { title: 'pipex', desc: 'Pipes y redirecciones gestionadas a bajo nivel con fork y exec.', repo: 'https://github.com/Nol3/Pipex' },
          { title: 'printf', desc: 'Reimplementación de printf con argumentos variádicos.', repo: 'https://github.com/Nol3/printf' },
          { title: 'fractol', desc: 'Fractales en tiempo real renderizados con minilibX.', repo: 'https://github.com/Nol3/fractol' },
          { title: 'so_long', desc: 'Juego 2D completo con minilibX y validación de mapas.', repo: 'https://github.com/Nol3/so_long' },
          { title: 'Net_practice', desc: 'Diseño de redes TCP/IP: direccionamiento, subredes y enrutamiento.', repo: 'https://github.com/Nol3/Net_practice' },
        ],
      },
    },
    skills: {
      section: '05 — Habilidades',
      title: 'Mi stack tecnológico',
      note: 'Solo lo que puedo demostrar con los proyectos de arriba.',
      categories: [
        { name: 'Ciberseguridad & Redes', skills: ['OWASP Top 10', 'Pentesting', 'Raw Sockets (C)', 'Wireshark', 'CVE / NVD', 'Hardening Linux', 'UFW / iptables', 'TLS / SSL', 'SSH', 'WinDivert (kernel)'] },
        { name: 'Backend & Datos', skills: ['Python', 'FastAPI', 'C / C++', 'Node.js', 'REST APIs', 'WebSockets', 'Celery / Redis', 'PostgreSQL', 'MongoDB', 'JWT / OAuth2', 'Pydantic v2'] },
        { name: 'IA aplicada & LLM', skills: ['LangChain / LCEL', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'Ragas', 'LangSmith', 'Langfuse', 'FastF1', 'HITL (interrupt)', 'Verificación de citas'] },
        { name: 'Frontend & Calidad', skills: ['React 19', 'Angular (SSR)', 'TypeScript', 'WebAssembly', 'Tailwind CSS', 'Vite', 'pytest', 'Playwright (E2E)', 'TDD'] },
        { name: 'Infra & DevOps', skills: ['Docker / Compose', 'Traefik', 'Nginx', 'Linux (Debian, Ubuntu, Kali)', 'Git / GitHub Flow', 'CI/CD', 'Vercel', 'VMware'] },
        { name: 'Sistemas & Bajo nivel', skills: ['C / C++', 'Raw Sockets', 'POSIX: pipes, fork, señales', 'Hilos: mutex, semáforos', 'WebAssembly', 'WinDivert (driver)'] },
      ],
      extraLabel: 'Operación & Metodología',
      extra: ['ITIL', 'Incidencias L1 / L1.5', 'Resolución remota', 'Scrum / Kanban', 'Code review', 'Documentación técnica', 'Bash / Shell'],
    },
    terminal: {
      section: '06 — Terminal',
      title: 'Interactúa, no solo mires',
      subtitle:
        'Este terminal no es decorativo: es el mismo tipo de herramienta que construí en C para minishell (parsing, pipes, señales). Escribe un comando y responde con datos reales de mi CV.',
      windowTitle: 'alcarden@nol3: ~/portfolio',
      hint: 'escribe help',
      placeholder: 'help',
      prompt: '$',
      statusOk: '● sesión activa',
      welcome: [
        'Última conexión: Málaga, España · disponibilidad inmediata',
        'Cargando perfil de Alejandro Cárdenas ....... [OK]',
        'Proyecto principal: F1 Steward — demo en /demos/f1-steward/',
        '25 proyectos validados en 42 Málaga · Common Core 100% · 40+ repos públicos',
        '',
        'Este terminal es real. Escribe un comando y pulsa Enter.',
      ],
      helpHeader: 'Comandos disponibles:',
      helpFooter: 'Consejo: ↑ ↓ recorren el historial y Tab autocompleta.',
      commands: [
        { cmd: 'whoami', desc: 'Quién soy, en cuatro líneas' },
        { cmd: 'cat perfil.txt', desc: 'Perfil profesional' },
        { cmd: 'ls proyectos/', desc: 'Proyectos con enlaces' },
        { cmd: 'open f1-steward', desc: 'Abre la demo del proyecto principal' },
        { cmd: 'cat skills.json', desc: 'Stack técnico completo' },
        { cmd: 'cat experiencia.log', desc: 'Trayectoria profesional' },
        { cmd: 'contact', desc: 'Cómo contactarme' },
        { cmd: 'cv', desc: 'Descargar el CV' },
        { cmd: 'sudo hire-me', desc: 'Concede todos los permisos' },
        { cmd: 'clear', desc: 'Limpiar la pantalla' },
      ],
      whoami: [
        'Alejandro Cárdenas Parejo — Ingeniero de Software',
        'Ciberseguridad · Redes · DevOps · Sistemas de bajo nivel',
        'Málaga, España · Remoto o híbrido (Málaga / Granada) · Incorporación inmediata',
        'Español nativo · Inglés B2 (documentación técnica e incidencias)',
      ],
      profile: [
        'Ingeniero de software con base académica en redes, concurrencia y sistemas.',
        'Formación: 42 Málaga (Common Core 100%), Máster en Ciberseguridad y',
        'Pentesting (Univ. de Deusto), Ingeniería Informática (Univ. de Córdoba) y DAW.',
        'Cubro el ciclo entero — raw sockets en C y drivers de kernel en Python,',
        'hasta microservicios contenerizados bajo criterios OWASP Top 10.',
      ],
      projects: [
        '01 · F1 Steward — RAG FIA + agente de telemetría LangGraph + steward forense',
        '     repo: https://github.com/Nol3/F1-Steward',
        '     demo: https://nol3.vercel.app/demos/f1-steward/',
        '02 · TransPoker — póker, culo y mentiroso: PWA multijugador en tiempo real',
        '     demo: https://transpoker-nol3.fly.dev',
        '03 · Escáner de Vulnerabilidades — C (raw sockets) + FastAPI + React 19',
        '     https://github.com/Nol3/Escaner-de-vulnerabilidades',
        '04 · TripRecommendator — 51 ciudades y 255 lugares verificados + plan de día',
        '     demo: https://trip-recommendator-two.vercel.app/',
        '     https://github.com/Nol3/TripRecommendator',
        '05 · minishell — shell POSIX en C: parsing, pipes y señales',
        '     https://github.com/Nol3/Minishell',
      ],
      openDemo: [
        'Abriendo el workbench de F1 Steward ....... [OK]',
        '  https://nol3.vercel.app/demos/f1-steward/',
        'Reglamento · Race Engineer · Steward forense · Triage — datos precargados, sin claves.',
      ],
      skills: [
        'lenguajes    C · C++ · Python · TypeScript · JavaScript · SQL · Bash',
        'seguridad    OWASP Top 10 · Pentesting · Raw Sockets (C) · Wireshark',
        '             CVE/NVD · Hardening Linux · UFW/iptables · TLS · SSH',
        'backend      FastAPI · Celery · Redis · PostgreSQL · JWT/OAuth2 · Pydantic v2',
        'frontend     React 19 · Angular (SSR) · Tailwind · WebAssembly · Vite',
        'infra        Docker/Compose · Traefik · Nginx · Linux · CI/CD · Git',
        'calidad      pytest · Playwright (E2E) · TDD · >80% de cobertura',
      ],
      experience: [
        '2025        Administrador de Redes y Soporte Técnico L1/L1.5 — Zelenza',
        '            · incidencias ITIL bajo SLA y diagnóstico remoto vía SSH',
        '            · hardening de equipamiento → ~20% menos downtime',
        '            · briefings técnicos y coordinación con técnicos de campo',
        '2023-2026   42 Málaga — Common Core completado al 100% (25 proyectos)',
        '2020        Máster en Ciberseguridad y Pentesting — Universidad de Deusto',
      ],
      contact: [
        'email      alejandrocp.dev@gmail.com',
        'teléfono   +34 622 713 901',
        'linkedin   https://www.linkedin.com/in/alejandro-cardenas-parejo/',
        'github     https://github.com/Nol3',
        'ubicación  Málaga, España (remoto o híbrido)',
      ],
      cv: [
        'Generando CV en el idioma de la web ....... [OK]',
        'También puedes descargarlo con los botones de abajo:',
        '  https://nol3.vercel.app/CV_Alejandro_Cardenas_ES.pdf',
      ],
      hire: [
        'Comprobando permisos ........ [OK]',
        'Acceso concedido: puedes escribirme cuando quieras.',
        'Requisitos del puesto: curiosidad, criterio y ganas de aprender.',
        'Estado: disponible para incorporación inmediata.',
      ],
      unknown: 'comando no encontrado',
      unknownHint: 'Escribe "help" para ver los comandos disponibles.',
    },
    evidence: {
      section: '07 — Evidencia verificable',
      title: 'Compruébalo tú mismo',
      subtitle:
        'Todo lo que afirmo en esta página tiene un enlace. Si quieres comprobar cómo trabajo antes de decidir, abre cualquiera de estos repositorios — o pásame vuestro código.',
      items: [
        {
          label: 'Proyecto principal',
          title: 'F1 Steward — repo público y demo',
          desc: 'RAG sobre reglamentos FIA con citas verificables, agente de telemetría LangGraph con HITL, steward forense que firma expedientes y triaje determinista. 545 tests en verde, 76,97 % de cobertura, CI en Actions y licencia MIT.',
          link: 'https://github.com/Nol3/F1-Steward',
          linkLabel: 'Abrir repositorio',
        },
        {
          label: 'Proyecto abierto',
          title: 'Piscina de Ciberseguridad 42 — 8 módulos y un portal',
          desc: 'Monorepo MIT con los 8 módulos de la piscine de ciberseguridad de 42: Arachnida, ft_otp, ft_onion, Reverse me, Stockholm, Iron Dome, Inquisitor y Vaccine. 230 comprobaciones verificadas, READMEs con ficha uniforme, laboratorios Docker, CI en verde y portal estático con catálogo filtrable y caso de estudio.',
          link: 'https://nol3.vercel.app/piscina-ciberseguridad-42/',
          linkLabel: 'Abrir el portal',
        },
        {
          label: 'Código fuente',
          title: '40+ repositorios públicos',
          desc: 'github.com/Nol3 — incluidos F1 Steward, el Escáner de Vulnerabilidades, Internet Limiter y el 42 Cursus completo, además de este portfolio. Código público y enlazado para que puedas juzgarlo tú mismo.',
          link: 'https://github.com/Nol3?tab=repositories',
          linkLabel: 'Abrir GitHub',
        },
        {
          label: 'Acreditación académica',
          title: 'Transcript oficial 42 Málaga',
          desc: 'Transcript oficial de 42 Málaga (C / Sistemas), 2026: 25 proyectos validados, 6 exam ranks aprobados y nivel 11.2/21.',
          link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view',
          linkLabel: 'Ver transcript',
        },
        {
          label: 'Portfolio personal',
          title: 'Este sitio también es un proyecto',
          desc: 'nol3.vercel.app — desplegado y accesible públicamente, con i18n ES/EN, SEO y despliegue automático en Vercel. React + TypeScript + Tailwind + Framer Motion.',
          link: 'https://github.com/Nol3/Portfolio_Nol3',
          linkLabel: 'Ver el código',
        },
      ],
      ctaTitle: '¿Prefieres verlo en un caso real?',
      ctaText:
        'Pásame vuestro código: lo levanto en local, reproduzco el problema y te escribo qué he visto. Prefiero enseñarte el criterio con un caso real que describirlo con adjetivos.',
      ctaButton: 'Escríbeme',
    },
    contact: {
      section: '08 — Contacto',
      title: 'Hablemos',
      heading: '¿Tienes un proyecto en mente?',
      text: 'Estoy abierto a nuevos desafíos y oportunidades: desarrollo backend/full stack, ciberseguridad, redes o DevOps. Si quieres colaborar o simplemente charlar de tecnología, escríbeme.',
      email: 'Email',
      phone: 'Teléfono',
      location: 'Ubicación',
      availabilityTitle: 'Disponibilidad & Idiomas',
      availability: [
        { label: 'Disponibilidad', value: 'Inmediata — remoto o híbrido (Málaga / Granada)' },
        { label: 'Idiomas', value: 'Español nativo · Inglés B2 (documentación técnica e incidencias)' },
        { label: 'Otros', value: 'Carnet B y vehículo propio · flexibilidad para guardias y turnos' },
      ],
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Email',
      emailPlaceholder: 'tu@email.com',
      subject: 'Asunto',
      subjectPlaceholder: '¿En qué puedo ayudarte?',
      message: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre tu proyecto...',
      send: 'Enviar mensaje',
      sending: 'Enviando...',
      successTitle: '¡Mensaje enviado!',
      successText: 'Gracias por contactarme. Te responderé lo antes posible.',
      mailtoTitle: 'Tu cliente de correo está abierto',
      mailtoText: 'He preparado el mensaje para que solo tengas que pulsar enviar. Si no se abre, escríbeme directamente a alejandrocp.dev@gmail.com.',
      error: 'No se pudo enviar el mensaje:',
    },
    footer: {
      built: 'Construido con React + TypeScript + Tailwind + Framer Motion',
      tagline: 'Ingeniero de Software × Ciberseguridad, Redes y DevOps',
    },
  },
  en: {
    header: {
      about: 'About',
      approach: 'How I work',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      hello: 'Hello, I\'m',
      positioning: 'Software Engineer × Cybersecurity, Networking & DevOps · Applied AI',
      roles: [
        'raw sockets in C',
        'LLM agents with LangGraph',
        'kernel drivers in Python',
        'RAG with verified citations',
      ],
      rolePrefix: 'I build',
      downloadCv: 'Download CV',
      featured: {
        eyebrow: 'Flagship project',
        name: 'F1 Steward',
        line: 'RAG over FIA regulations with verifiable citations, a telemetry agent with HITL and a forensic steward that signs dossiers.',
        cta: 'Open workbench',
      },
      bio: (
        <>
          I build, deploy and secure systems that have to hold up in
          production: from <span className="text-white font-medium">raw sockets
          and kernel drivers</span> to{' '}
          <span className="text-white font-medium">containerized microservices</span>.
          Common Core graduate of{' '}
          <span className="text-white font-medium">42 Málaga</span> and Master's
          in Cybersecurity (Deusto).
        </>
      ),
      available: 'Available for work',
      viewProjects: 'View projects',
      contact: 'Contact',
      scroll: 'scroll',
      location: 'Málaga, Spain',
      photoAlt: 'Alejandro Cárdenas — Software Engineer',
      techBadges: ['C / C++', 'Python', 'TypeScript', 'React', 'FastAPI', 'Docker'],
    },
    about: {
      section: '01 — About me',
      title: 'Who am I?',
      p1: (
        <>
          Software engineer with an academic foundation in networking,
          concurrency and systems: Common Core completed at 100% at{' '}
          <strong className="text-white font-semibold">42 Málaga</strong>{' '}
          (Fundación Telefónica) and Master's in Cybersecurity and Pentesting
          from the University of Deusto.
        </>
      ),
      p2: 'I understand what happens beneath the framework and the network: from raw sockets in C and kernel drivers in Python to multi-container architectures under OWASP Top 10 standards. I close the whole cycle — engine → API → interface → report — and deliver tools a non-programmer can install.',
      p3: 'Professional experience in network administration and advanced support (Zelenza, L1/L1.5): ITIL incident management under SLAs, remote SSH diagnostics and hardware hardening that cut downtime by ~20%.',
      profile42: '42 Málaga profile (alcarden)',
      stackLabel: 'Main stack',
      stack: ['C / C++', 'Python', 'TypeScript', 'React', 'Angular', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Linux', 'Git'],
      journey: 'Journey',
      timeline: [
        { year: '2015–2017', title: 'Bachelor\'s in Computer Engineering', desc: 'University of Córdoba — three years completed: foundations of algorithms, systems and computer architecture.' },
        { year: '2018–2020', title: 'Higher Technician DAW', desc: 'FP CEAC — Web application development front and back: HTML/CSS, JavaScript, databases and servers.' },
        { year: '2020', title: 'Master\'s in Cybersecurity', desc: 'University of Deusto — Pentesting, systems auditing, infrastructure hardening and offensive/defensive security.' },
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Systems programming in C and C++, TCP/IP networking, concurrency, Linux administration, graphics (cub3d) and the final project. Common Core completed at 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', title: 'Network Admin & Support (L1/L1.5)', desc: 'Zelenza — Solving network incidents over SSH, fixing configuration templates (-20% downtime), ITIL ticketing under SLA and technical briefings with field teams.' },
        { year: '2026', title: '42 Advanced part', desc: 'Specializations in progress. Current level 11.2/21 with 25 validated projects and 6 passed exam ranks.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
      ],
      viewCertificate: 'View official transcript',
      stats: [
        { value: '40+', label: 'Public repos', link: 'https://github.com/Nol3?tab=repositories' },
        { value: '25', label: 'Validated projects at 42', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '100%', label: 'Common Core', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '-20%', label: 'Downtime (Zelenza)', link: undefined },
      ],
      certificationsTitle: 'Education & Certifications',
      certifications: [
        { year: '2026', name: 'Official 42 Málaga Transcript', org: '42 Málaga — 25 validated projects', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', name: 'Google Cybersecurity Professional Certificate', org: 'Google (Coursera)' },
        { year: 'in progress', name: 'Cisco CCNA', org: 'Networking certification' },
        { year: '2024', name: 'Azure Administrator (AZ-104) Preparation', org: 'Microsoft Azure' },
        { year: '2022', name: 'Advanced Cybersecurity', org: 'Deusto Formación' },
        { year: '2022', name: 'React.js + JS Algorithms', org: 'FreeCodeCamp' },
        { year: '2020', name: 'Master\'s in Cybersecurity and Pentesting', org: 'University of Deusto' },
      ],
    },
    approach: {
      section: '02 — How I work',
      title: 'My method, no adjectives',
      subtitle:
        'I don\'t list technologies I couldn\'t teach you. Every project on this page has public, linked source code, written so you can open it and judge it yourself.',
      steps: [
        {
          n: '01',
          title: 'Understand',
          desc: 'I read the repository and the system before touching anything. Diagnosis with traces and logs before any blind patch.',
        },
        {
          n: '02',
          title: 'Build',
          desc: 'I write the code by running it and breaking it until I\'ve verified it does exactly what I say it does.',
        },
        {
          n: '03',
          title: 'Test',
          desc: 'I reproduce it locally and cover it with tests: pytest, Playwright (E2E), TDD and >80% coverage where it applies.',
        },
        {
          n: '04',
          title: 'Document',
          desc: 'Technical reports, READMEs and post-mortems written for whoever comes next — including you, if you hire me.',
        },
      ],
      quote:
        'I\'d rather show you my judgment on a real case than describe it with adjectives.',
    },
    experience: {
      section: '03 — Experience',
      title: 'Where I\'ve operated',
      role: 'Network Administrator & Technical Support Engineer (L1 / L1.5)',
      company: 'Zelenza',
      dates: 'January 2025 – May 2025',
      location: 'Málaga, Spain',
      bullets: [
        {
          title: 'Remote diagnostics & operations',
          desc: 'Autonomously diagnosed and resolved critical network connectivity and systems incidents via secure SSH remote access and methodical analysis of network traces and logs.',
        },
        {
          title: 'Device optimization & hardening',
          desc: 'Audited, debugged and updated configuration templates for distributed network hardware, reducing downtime by ~20%.',
        },
        {
          title: 'ITIL incident management',
          desc: 'Classified, prioritized and processed enterprise support tickets ensuring strict SLA compliance, authoring structured post-mortem reports and maintaining direct client communication.',
        },
        {
          title: 'Operational coordination',
          desc: 'Led daily technical briefings and coordinated live interventions with on-site field technicians, ensuring first-contact resolution.',
        },
      ],
      metrics: [
        { value: '-20%', label: 'Downtime reduced' },
        { value: 'L1 / L1.5', label: 'Support level' },
        { value: 'ITIL', label: 'Incident management' },
        { value: 'SLA', label: 'Compliance guaranteed' },
      ],
    },
    projects: {
      section: '04 — Projects',
      title: 'What I\'ve built',
      allRepos: 'View all repositories',
      featured: {
        badge: 'Flagship project · AI engineering on real F1 data',
        status: ['Public repo', 'MIT', 'CI green'],
        title: 'F1 Steward',
        subtitle: 'An AI steward that cites the rulebook, computes with data and signs dossiers',
        description:
          'Hybrid RAG over FIA regulations and real steward decisions, a FastF1 + LangGraph telemetry agent, a forensic steward that turns a clip into a signed dossier and deterministic triage with symbolic rules, a 3-voter panel and FTS5. Telemetry never enters the LLM context: tools compute the aggregates and the model only sees summaries. Citations are verified against the sources and decisions that matter go through real human approval (interrupt() + Command(resume)).',
        pillars: [
          {
            n: '01',
            name: 'Regulations',
            tag: 'Hybrid RAG · verified citations',
            desc: 'Answers citing the exact article through dense retrieval + BM25 + RRF and local reranking over 1,581 chunks and 45 FIA decisions. A citation that is not in the sources is blocked.',
          },
          {
            n: '02',
            name: 'Race Engineer',
            tag: 'LangGraph · FastF1 · HITL',
            desc: '6-node router, 4 tools with Pydantic schemas, SQLite memory per thread and a pause for human approval before any pit call.',
          },
          {
            n: '03',
            name: 'Forensic Steward',
            tag: 'Video → dossier → signature',
            desc: 'Clip → frames → dual-opinion observation → FIA category and precedents → md/json/PDF dossier that only counts once a person signs it.',
          },
          {
            n: '04',
            name: 'Deterministic Triage',
            tag: 'Rules · 3-voter panel · FTS5',
            desc: 'Contact kinematics, provenance-tagged predicates, Appendix L symbolic rules, Strict / LetThemRace / Data panel with 2-of-3 consensus and FTS5 citations. Includes a real FastF1 adapter (decimetres → metres) and explicit units. No LLM, no keys, same result every time.',
          },
        ],
        decisions: [
          {
            title: 'Telemetry never reaches the LLM',
            desc: 'pandas aggregates 2 × 632 samples × 8 channels; the model only sees the summary.',
          },
          {
            title: 'A citation that does not exist is blocked',
            desc: 'verify_citations flags missing articles in red. An article existing does not prove it supports the claim, and the UI says so.',
          },
          {
            title: 'It abstains when it does not know',
            desc: 'On the n=9 forensic eval it flags "something to review" in 8/9 cases but only asserts contact in 1/9.',
          },
        ],
        bullets: [
          { value: '545', label: 'tests green · smoke suite in ~4 s' },
          { value: '76.97', label: '% measured coverage · 70 % threshold' },
          { value: '1581', label: 'FIA chunks indexed with hierarchy' },
          { value: '32', label: 'eval cases: 15 RAG · 9 forensic · 8 triage' },
        ],
        legendTitle: 'Workbench colour code',
        legend: [
          { color: 'blue', label: 'deterministic data (pandas / Python)' },
          { color: 'amber', label: 'LLM' },
          { color: 'green', label: 'verified' },
          { color: 'red', label: 'blocked' },
        ],
        limitsTitle: 'Measured limits, on the same card',
        limits:
          'Forensic evaluation with n=9: detection 8/9, asserted contact 1/9, category 1/4, cars 10 %; the negative control clip fails. The triage set is synthetic (n=8): 8/8 in full mode, 5/8 with telemetry only. Cost $0.0038 per analysis; 113 s average cold, 0.04 s cached. It is triage that abstains, not an oracle.',
        stack: ['Python', 'LangChain', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'FastF1', 'Ragas', 'LangSmith', 'Langfuse', 'FastAPI', 'React', 'pytest'],
        mediaLabel: 'Agent output: VER vs NOR telemetry · Monza 2024',
        demoLabel: 'Open workbench',
        demoHint: 'Preloaded data · no keys, no backend',
        demo: 'https://nol3.vercel.app/demos/f1-steward/',
        repo: 'https://github.com/Nol3/F1-Steward',
        repoLabel: 'Code on GitHub',
        caseLabel: 'Project page',
        note: 'Static public demo; the full orchestrator runs locally with uv sync.',
      },
      transpoker: {
        badge: 'Featured project · Real-time multiplayer',
        status: ['Live', 'Installable PWA', 'Private code'],
        title: 'TransPoker',
        subtitle: "Texas Hold'em poker, culo and mentiroso to play with friends from your phone",
        description:
          'Strict TypeScript monorepo with a pure shared rules engine, an authoritative server and an installable PWA for iOS and Android. Sit&go poker with bots, ante, bomb pot, straddle, spectators, chat with reactions and a Jitsi video call; Culo and Mentiroso on the same table. Deployed on Fly.io with Docker, Postgres for history and replay, daily backups verified by restore, Chromium + WebKit e2e and a final audit with 0 P0/P1.',
        decisions: [
          {
            title: 'The server is the single source of truth',
            desc: "The client receives view(state, seat): other players' cards never exist in the payload. The rules engine is pure, dependency-free and RNG-free, and every game (poker, culo, mentiroso) plugs into the same table.",
          },
          {
            title: 'Reproducible by construction',
            desc: 'The deck enters as data and every action is stored with its amount: same deck + same actions = same hand. Exact replay and Postgres history come for free.',
          },
          {
            title: 'Production, not a demo',
            desc: 'Hono 5 + WebSockets with Zod 4, checksummed versioned migrations, pino with secret redaction, Prometheus /metrics, rate limits, CSP, pg_dump backups and a 100-connection load test at 10 actions/s.',
          },
        ],
        mediaLabel: 'Production table: 4 players, flop dealt and live hand equity',
        mediaAlt: 'TransPoker production table with four players, community cards and live equity panel',
        gamesTitle: 'Three games, one table',
        games: [
          { name: 'Poker', tag: "Texas Hold'em · sit&go" },
          { name: 'Culo', tag: 'Spanish deck' },
          { name: 'Mentiroso', tag: 'bid 1–4 cards' },
        ],
        bullets: [
          { value: '100', label: 'local Lighthouse: performance and accessibility' },
          { value: '26', label: 'e2e tests on Chromium and WebKit' },
          { value: '100', label: 'WS connections in the load test · 0 rejections' },
          { value: '3', label: 'games on the same table' },
        ],
        stack: ['TypeScript', 'React 19', 'Vite 8', 'Tailwind 4', 'Zustand', 'Hono 5', 'WebSockets', 'Zod 4', 'PostgreSQL', 'PWA', 'Playwright', 'Docker', 'Fly.io'],
        demoLabel: 'Open the app',
        caseLabel: 'Case study',
        note: 'Private source · public demo on Fly.io (the machine may take a few seconds to wake up).',
      },
      pokeforge: {
        badge: 'Featured project · AI creature creation',
        status: ['Live', 'Open source', 'Demo mode included'],
        title: 'PokéForge AI',
        subtitle: 'Describe an impossible creature and take home its collectible TCG card with interactive holo',
        description:
          'An evolution of my Globant PokeAPI: from browsing the Pokédex to creating original creatures. A free-form description plus type, style and finish feed a FLUX.2 or Nano Banana generator that returns the illustration together with HP, ability, attacks and rarity computed deterministically. The card is drawn in React with container queries, 3D tilt and a holographic foil layer, exported to a 1575×2200 px PNG from <canvas> and saved to your collection with GitHub OAuth and PostgreSQL.',
        decisions: [
          {
            title: 'Decoupled AI adapter on the server',
            desc: 'Swappable ImageProvider interface: FLUX.2 (BFL) → Nano Banana (Gemini) → procedural SVG demo. API keys never leave the server and the enriched prompt is shown so you can audit what the model received.',
          },
          {
            title: 'A real TCG card, not a screenshot',
            desc: 'A single component with container queries scales from thumbnail to 420 px; the PNG export is composed on canvas with the same visual hierarchy, no html2canvas and no watermarks.',
          },
          {
            title: 'Account, collection and reliable downloads',
            desc: 'Per-user persistent likes, a personal gallery and a public /c/[id] page with Open Graph. Downloads go through a same-origin route (no provider CORS) and the image is served from our own storage.',
          },
        ],
        mediaLabel: 'Sample card rendered by the app: Pyrofel, Illustration Rare',
        mediaAlt: 'PokéForge sample TCG card: a fire creature named Pyrofel in an Illustration Rare frame',
        highlights: ['3D holo', 'PNG export', 'Open Graph', 'Demo mode'],
        bullets: [
          { value: '2', label: 'frontier image engines: FLUX.2 and Nano Banana' },
          { value: '4', label: 'TCG finishes with holo, tilt and rarity' },
          { value: '1575×2200', label: 'px PNG export without watermarks' },
          { value: '97', label: 'unit tests · lint and build verified' },
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'FLUX.2', 'Nano Banana', 'NextAuth', 'PostgreSQL', 'Canvas 2D', 'Vercel'],
        demoLabel: 'Try the app',
        repoLabel: 'View code on GitHub',
        caseLabel: 'Case study',
        note: 'On Vercel without an API key it boots in demo mode (procedural SVG); with BFL_API_KEY or GEMINI_API_KEY it illustrates with real AI.',
      },
      scanner: {
        badge: 'Project · Vulnerability Scanner',
        status: ['Open source · GPL-3.0', 'TCP SYN + CPE-first', 'CI green'],
        title: 'Vulnerability Scanner',
        subtitle: 'From open ports to prioritized CVEs with a visible reason: CPE-first, EPSS, KEV and match confidence',
        description:
          'Authorized-assessment workbench in three layers: a raw-socket C engine, a FastAPI + Celery backend and a Next.js dashboard. TCP SYN discovery and banner grabbing feed CPE-first NVD enrichment with keyword fallback; every finding explains its 0–100 priority (CVSS · EPSS · CISA KEV · confidence) in the UI and in the PDF, alongside scope and executive summary. Includes RBAC, TOTP, httpOnly cookies, CIDR target policy, PDF/CSV reports and audit logging.',
        points: [
          {
            title: 'CPE first, keyword as fallback',
            desc: 'Deterministic service→CPE product map: when a version is available it queries NVD virtualMatchString (0.95 confidence); only if that returns nothing does it fall back to keywordSearch (0.55). matched_by and confidence travel through the API to the UI.'
          },
          {
            title: 'Explainable priority, not a black box',
            desc: '0–100 score = CVSS×5 + EPSS×20 + KEV×25 + confidence×5. Each CVE card shows all four factors and a textual breakdown; the PDF adds executive summary, scope and a top-5-by-priority table.'
          },
          {
            title: 'Authorization and engine limits',
            desc: 'The target must sit inside the asset CIDR and the allowlist; loopback/link-local/reserved ranges are blocked. UDP is explicitly rejected in the API, schema and engine; without CAP_NET_RAW the engine returns a visible error instead of marking every port filtered.'
          },
        ],
        mediaLabel: 'Dashboard: security posture metrics and severity distribution',
        mediaAlt: 'Dark VulnScanner dashboard with assets, scans, open ports and critical cards, plus a vulnerabilities-by-severity chart',
        highlights: ['170 backend tests', '92% coverage', 'CPE-first + EPSS/KEV', 'axe WCAG AA'],
        bullets: [
          { value: '170', label: 'backend tests green · 92% local coverage' },
          { value: '0–100', label: 'explainable per-CVE priority in UI and PDF' },
          { value: '3', label: 'CI workflows green (backend, frontend, C engine)' },
          { value: 'GPL-3.0', label: 'public source · authorized-use policy documented' },
        ],
        stack: ['C11', 'Raw Sockets', 'FastAPI', 'SQLAlchemy', 'Celery', 'PostgreSQL', 'Redis', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Playwright', 'axe', 'Docker'],
        repoLabel: 'View code on GitHub',
        caseLabel: 'Case study',
        note: 'Local Docker demo (run.sh): no public instance, to avoid exposing a network scanner. Authorized use only.',
      },
      trip: {
        badge: 'Project · Verified travel recommender',
        status: ['Live', 'Open source · GPL-3.0', 'CI green'],
        title: 'TripRecommendator',
        subtitle: 'Your next destination, with real places, sources and an explainable day plan',
        description:
          'Full redesign of the original Globant 42Málaga project: a verified catalogue of 51 cities and 255 places (must-sees and local gems), autocomplete search and a day plan that recalculates from time, energy and mobility. Every entry cites its source (Wikipedia, Wikidata or Wikivoyage) with a verification date; outside the catalogue it queries OpenStreetMap and returns an honest 422 when there is no real place. No LLM in the critical path.',
        points: [
          {
            title: 'Verified catalogue, not invented',
            desc: '255 entries across 51 cities with coordinates, why-visit, story, credited photo and dated source. 62 of the 102 local gems also carry a local-guide quote from Wikivoyage.',
          },
          {
            title: 'Explainable day plan',
            desc: 'Given time, energy and mobility, the engine orders stops with real walking times (Valhalla/OSM matrix in all 51 cities) and explains every decision. The plan is shareable via URL and drawn as a route in Leaflet.',
          },
          {
            title: 'Honesty as a feature',
            desc: 'Outside the catalogue: Nominatim + Overpass; no results, 422. No invented ratings, stepFree null when unverified, and axe with zero WCAG AA violations.',
          },
        ],
        mediaTabsLabel: 'TripRecommendator views',
        tabHome: 'Home',
        tabPlan: 'Day plan',
        mediaLabelHome: 'Home: search, 51 cities and recommended destinations',
        mediaAltHome: 'Dark TripRecommendator home with the headline “Tu próximo destino te está esperando”, the search bar and three destination cards: Barcelona, Madrid and Valencia',
        mediaLabelPlan: 'Day plan in Madrid: 3 stops, 230 min and the reason for each one',
        mediaAltPlan: 'Day plan panel after searching Madrid: 3 stops (Plaza Mayor, Puerta del Sol and Museo del Prado), 230 total minutes and time, energy and mobility controls',
        highlights: ['Verified catalogue', 'Real walking times', 'Rule-based plan', 'Route on map', 'Axe AA'],
        bullets: [
          { value: '51', label: 'cities · 255 places with source and verification date' },
          { value: '41', label: 'unit tests (Vitest) + 6 Playwright e2e green' },
          { value: '51/51', label: 'cities with real walking times over OSM streets' },
          { value: '0', label: 'LLM in the critical path · 0 axe violations' },
        ],
        stack: ['Express', 'Node.js', 'JavaScript', 'Leaflet', 'Valhalla · OSM', 'Nominatim · Overpass', 'Wikidata · Wikivoyage', 'Vercel', 'Vitest', 'Playwright'],
        demoLabel: 'Open the app',
        repoLabel: 'View code on GitHub',
        note: 'Original Globant 42Málaga project, rebuilt with its own catalogue and planning engine. Login optional.',
      },
      piscina: {
        badge: 'Project · 42 Cybersecurity Piscine',
        status: ['Live', 'Open source · MIT', '8 projects'],
        title: '42 Cybersecurity Piscine',
        subtitle: 'Eight modules of the 42 cybersecurity piscine explained from the code: from crawler to SQL injection',
        description:
          'Public monorepo with the 8 modules of the 42 Cybersecurity Piscine: Arachnida, ft_otp, ft_onion, Reverse me, Stockholm, Iron Dome, Inquisitor and Vaccine. Every project ships its README with a uniform data sheet, study and defence docs, tests and a Docker lab; a static portal lets you filter by area, open detail sheets and read the case study.',
        points: [
          {
            title: 'One data sheet per project',
            desc: 'All eight READMEs open with the same block (what it does, stack, points of interest, verification) and close with Key learnings, ethics notes and a docs/04_APRENDIZAJE.md as the final step.',
          },
          {
            title: 'A monorepo with real QA',
            desc: 'data/projects.json is the portal source; scripts/check_site.py validates schema, READMEs, relative links and the absence of personal paths or secrets; CI runs QA and unit suites on Linux.',
          },
          {
            title: '230 verified checks',
            desc: '26 Arachnida tests, 80 ft_otp, 9/9 ft_onion, 16/16 Reverse me, 24 Stockholm, 27 Iron Dome, 22 Inquisitor and 26 Vaccine, with the Docker labs verified locally and CI green.',
          },
        ],
        mediaLabel: 'Portal: home with the filterable catalogue of the 8 projects',
        mediaAlt: '42 Cybersecurity Piscine portal home with its headline, figures (8 modules, 8 projects, 230 checks) and the first project cards',
        highlights: ['8 modules', '230 checks', '0 dependencies', 'CI + axe'],
        bullets: [
          { value: '8', label: 'piscine modules in blocking order' },
          { value: '230', label: 'verified checks across suites and labs' },
          { value: '0', label: 'external dependencies in the Python modules' },
          { value: '100%', label: 'suites green · axe with zero violations' },
        ],
        stack: ['Python 3', 'C11', 'libpcap', 'Docker', 'Tor', 'nginx', 'SQLite', 'MariaDB', 'ChaCha20', 'GitHub Actions'],
        demoLabel: 'Open the portal',
        repoLabel: 'View monorepo on GitHub',
        caseLabel: 'Case study',
        note: 'Public monorepo (MIT) · static portal served in this portfolio · mirror on GitHub Pages.',
      },
      cursus: {
        title: 'Under the hood — 42 Cursus',
        note: 'Systems, networking and algorithms without libraries doing the work for me. All with public code.',
        items: [
          { title: 'minishell', desc: 'POSIX shell in C: token parsing, pipes, redirections and signals.', repo: 'https://github.com/Nol3/Minishell' },
          { title: 'Philosophers', desc: 'POSIX threads with mutexes and semaphores: zero race conditions, zero deadlocks.', repo: 'https://github.com/Nol3/Philosophers' },
          { title: 'Born2beroot', desc: 'Hardened Debian server: encrypted LVM, UFW, strict sudo and secured SSH.', repo: 'https://github.com/Nol3/Born2beroot' },
          { title: 'push_swap', desc: 'O(n log n) sorting with two stacks, minimising the number of operations.', repo: 'https://github.com/Nol3/Push_swap' },
          { title: 'libft', desc: '50+ libc functions reimplemented with rigorous manual memory management.', repo: 'https://github.com/Nol3/Libft' },
          { title: 'pipex', desc: 'Pipes and redirections handled at a low level with fork and exec.', repo: 'https://github.com/Nol3/Pipex' },
          { title: 'printf', desc: 'Reimplementation of printf with variadic arguments.', repo: 'https://github.com/Nol3/printf' },
          { title: 'fractol', desc: 'Real-time fractals rendered with minilibX.', repo: 'https://github.com/Nol3/fractol' },
          { title: 'so_long', desc: 'Complete 2D game with minilibX and map validation.', repo: 'https://github.com/Nol3/so_long' },
          { title: 'Net_practice', desc: 'TCP/IP network design: addressing, subnets and routing.', repo: 'https://github.com/Nol3/Net_practice' },
        ],
      },
    },
    skills: {
      section: '05 — Skills',
      title: 'My tech stack',
      note: 'Only what I can prove with the projects above.',
      categories: [
        { name: 'Cybersecurity & Networking', skills: ['OWASP Top 10', 'Pentesting', 'Raw Sockets (C)', 'Wireshark', 'CVE / NVD', 'Linux Hardening', 'UFW / iptables', 'TLS / SSL', 'SSH', 'WinDivert (kernel)'] },
        { name: 'Backend & Data', skills: ['Python', 'FastAPI', 'C / C++', 'Node.js', 'REST APIs', 'WebSockets', 'Celery / Redis', 'PostgreSQL', 'MongoDB', 'JWT / OAuth2', 'Pydantic v2'] },
        { name: 'Applied AI & LLM', skills: ['LangChain / LCEL', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'Ragas', 'LangSmith', 'Langfuse', 'FastF1', 'HITL (interrupt)', 'Citation verification'] },
        { name: 'Frontend & Quality', skills: ['React 19', 'Angular (SSR)', 'TypeScript', 'WebAssembly', 'Tailwind CSS', 'Vite', 'pytest', 'Playwright (E2E)', 'TDD'] },
        { name: 'Infra & DevOps', skills: ['Docker / Compose', 'Traefik', 'Nginx', 'Linux (Debian, Ubuntu, Kali)', 'Git / GitHub Flow', 'CI/CD', 'Vercel', 'VMware'] },
        { name: 'Systems & Low level', skills: ['C / C++', 'Raw Sockets', 'POSIX: pipes, fork, signals', 'Threads: mutex, semaphores', 'WebAssembly', 'WinDivert (driver)'] },
      ],
      extraLabel: 'Operations & Methodology',
      extra: ['ITIL', 'L1 / L1.5 Incident Management', 'Remote Troubleshooting', 'Scrum / Kanban', 'Code Review', 'Technical Documentation', 'Bash / Shell'],
    },
    terminal: {
      section: '06 — Terminal',
      title: 'Interact, don\'t just look',
      subtitle:
        'This terminal is not decorative: it is the same kind of tool I built in C for minishell (parsing, pipes, signals). Type a command and it answers with real data from my CV.',
      windowTitle: 'alcarden@nol3: ~/portfolio',
      hint: 'type help',
      placeholder: 'help',
      prompt: '$',
      statusOk: '● session active',
      welcome: [
        'Last login: Málaga, Spain · available immediately',
        'Loading Alejandro Cárdenas profile ....... [OK]',
        'Flagship project: F1 Steward — demo at /demos/f1-steward/',
        '25 validated projects at 42 Málaga · Common Core 100% · 40+ public repos',
        '',
        'This terminal is real. Type a command and press Enter.',
      ],
      helpHeader: 'Available commands:',
      helpFooter: 'Tip: ↑ ↓ walk through history and Tab autocompletes.',
      commands: [
        { cmd: 'whoami', desc: 'Who I am, in four lines' },
        { cmd: 'cat perfil.txt', desc: 'Professional profile' },
        { cmd: 'ls proyectos/', desc: 'Projects with links' },
        { cmd: 'open f1-steward', desc: 'Open the flagship project demo' },
        { cmd: 'cat skills.json', desc: 'Full technical stack' },
        { cmd: 'cat experiencia.log', desc: 'Professional track record' },
        { cmd: 'contact', desc: 'How to reach me' },
        { cmd: 'cv', desc: 'Download the CV' },
        { cmd: 'sudo hire-me', desc: 'Grants every permission' },
        { cmd: 'clear', desc: 'Clear the screen' },
      ],
      whoami: [
        'Alejandro Cárdenas Parejo — Software Engineer',
        'Cybersecurity · Networking · DevOps · Low-level systems',
        'Málaga, Spain · Remote or hybrid (Málaga / Granada) · Available immediately',
        'Native Spanish · English B2 (technical docs & incident handling)',
      ],
      profile: [
        'Software engineer with an academic foundation in networking, concurrency',
        'and systems: 42 Málaga (Common Core 100%), Master\'s in Cybersecurity and',
        'Pentesting (Univ. of Deusto), Computer Engineering (Univ. of Córdoba), DAW.',
        'I cover the whole cycle — raw sockets in C and kernel drivers in Python,',
        'through to containerized microservices under OWASP Top 10 standards.',
      ],
      projects: [
        '01 · F1 Steward — FIA RAG + LangGraph telemetry agent + forensic steward',
        '     repo: https://github.com/Nol3/F1-Steward',
        '     demo: https://nol3.vercel.app/demos/f1-steward/',
        '02 · TransPoker — poker, culo and mentiroso: real-time multiplayer PWA',
        '     demo: https://transpoker-nol3.fly.dev',
        '03 · Vulnerability Scanner — C (raw sockets) + FastAPI + React 19',
        '     https://github.com/Nol3/Escaner-de-vulnerabilidades',
        '04 · TripRecommendator — 51 cities and 255 verified places + day plan',
        '     demo: https://trip-recommendator-two.vercel.app/',
        '     https://github.com/Nol3/TripRecommendator',
        '05 · minishell — POSIX shell in C: parsing, pipes and signals',
        '     https://github.com/Nol3/Minishell',
      ],
      openDemo: [
        'Opening the F1 Steward workbench ....... [OK]',
        '  https://nol3.vercel.app/demos/f1-steward/',
        'Regulations · Race Engineer · Forensic Steward · Triage — preloaded data, no keys.',
      ],
      skills: [
        'languages    C · C++ · Python · TypeScript · JavaScript · SQL · Bash',
        'security     OWASP Top 10 · Pentesting · Raw Sockets (C) · Wireshark',
        '             CVE/NVD · Linux Hardening · UFW/iptables · TLS · SSH',
        'backend      FastAPI · Celery · Redis · PostgreSQL · JWT/OAuth2 · Pydantic v2',
        'frontend     React 19 · Angular (SSR) · Tailwind · WebAssembly · Vite',
        'infra        Docker/Compose · Traefik · Nginx · Linux · CI/CD · Git',
        'quality      pytest · Playwright (E2E) · TDD · >80% coverage',
      ],
      experience: [
        '2025        Network Administrator & Technical Support L1/L1.5 — Zelenza',
        '            · ITIL incidents under SLA and remote diagnostics over SSH',
        '            · device hardening → ~20% less downtime',
        '            · technical briefings and coordination with field engineers',
        '2023-2026   42 Málaga — Common Core completed at 100% (25 projects)',
        '2020        Master\'s in Cybersecurity and Pentesting — Univ. of Deusto',
      ],
      contact: [
        'email      alejandrocp.dev@gmail.com',
        'phone      +34 622 713 901',
        'linkedin   https://www.linkedin.com/in/alejandro-cardenas-parejo/',
        'github     https://github.com/Nol3',
        'location   Málaga, Spain (remote or hybrid)',
      ],
      cv: [
        'Rendering CV in the site language ....... [OK]',
        'You can also download it with the buttons below:',
        '  https://nol3.vercel.app/CV_Alejandro_Cardenas_EN.pdf',
      ],
      hire: [
        'Checking permissions ........ [OK]',
        'Access granted: feel free to write to me any time.',
        'Role requirements: curiosity, judgement and willingness to learn.',
        'Status: available for immediate start.',
      ],
      unknown: 'command not found',
      unknownHint: 'Type "help" to list the available commands.',
    },
    evidence: {
      section: '07 — Verifiable evidence',
      title: 'Check it yourself',
      subtitle:
        'Everything I claim on this page has a link. If you want to see how I work before deciding, open any of these repositories — or hand me your code.',
      items: [
        {
          label: 'Flagship project',
          title: 'F1 Steward — public repo and demo',
          desc: 'RAG over FIA regulations with verified citations, a LangGraph telemetry agent with HITL, a forensic steward that signs dossiers and deterministic triage. 545 tests green, 76.97 % coverage, GitHub Actions CI and MIT license.',
          link: 'https://github.com/Nol3/F1-Steward',
          linkLabel: 'Open repository',
        },
        {
          label: 'Open-source project',
          title: '42 Cybersecurity Piscine — 8 modules and a portal',
          desc: 'MIT monorepo with the 8 modules of the 42 cybersecurity piscine: Arachnida, ft_otp, ft_onion, Reverse me, Stockholm, Iron Dome, Inquisitor and Vaccine. 230 verified checks, uniform README data sheets, Docker labs, CI green and a static portal with a filterable catalogue and case study.',
          link: 'https://nol3.vercel.app/piscina-ciberseguridad-42/',
          linkLabel: 'Open the portal',
        },
        {
          label: 'Source code',
          title: '40+ public repositories',
          desc: 'github.com/Nol3 — including F1 Steward, the Vulnerability Scanner, Internet Limiter and the full 42 Cursus, plus this portfolio. Public, linked code so you can judge it yourself.',
          link: 'https://github.com/Nol3?tab=repositories',
          linkLabel: 'Open GitHub',
        },
        {
          label: 'Academic credential',
          title: 'Official 42 Málaga transcript',
          desc: 'Official 42 Málaga transcript (C / Systems), 2026: 25 validated projects, 6 passed exam ranks and level 11.2/21.',
          link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view',
          linkLabel: 'View transcript',
        },
        {
          label: 'Personal portfolio',
          title: 'This site is a project too',
          desc: 'nol3.vercel.app — deployed and publicly accessible, with ES/EN i18n, SEO and automatic deployment on Vercel. React + TypeScript + Tailwind + Framer Motion.',
          link: 'https://github.com/Nol3/Portfolio_Nol3',
          linkLabel: 'View the code',
        },
      ],
      ctaTitle: 'Prefer a real case?',
      ctaText:
        'Send me your code: I\'ll spin it up locally, reproduce the problem and write you back what I found. I\'d rather show you my judgment on a real case than describe it with adjectives.',
      ctaButton: 'Get in touch',
    },
    contact: {
      section: '08 — Contact',
      title: 'Let\'s talk',
      heading: 'Have a project in mind?',
      text: 'I\'m always open to new challenges and opportunities: backend/full stack development, cybersecurity, networking or DevOps. If you want to collaborate or just talk tech, reach out.',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      availabilityTitle: 'Availability & Languages',
      availability: [
        { label: 'Availability', value: 'Immediate — remote or hybrid (Málaga / Granada)' },
        { label: 'Languages', value: 'Native Spanish · English B2 (technical docs & incident handling)' },
        { label: 'Other', value: 'Category B driver\'s license & own vehicle · flexibility for on-call shifts' },
      ],
      name: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@email.com',
      subject: 'Subject',
      subjectPlaceholder: 'How can I help you?',
      message: 'Message',
      messagePlaceholder: 'Tell me about your project...',
      send: 'Send message',
      sending: 'Sending...',
      successTitle: 'Message sent!',
      successText: 'Thanks for reaching out. I\'ll get back to you as soon as possible.',
      mailtoTitle: 'Your mail client is open',
      mailtoText: 'The message is ready — just hit send. If nothing opens, email me directly at alejandrocp.dev@gmail.com.',
      error: 'Could not send the message:',
    },
    footer: {
      built: 'Built with React + TypeScript + Tailwind + Framer Motion',
      tagline: 'Software Engineer × Cybersecurity, Networking & DevOps',
    },
  },
};

export type Translation = typeof translations.es;
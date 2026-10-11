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
      positioning: 'Ingeniero de Software × Ciberseguridad, Redes y DevOps',
      roles: [
        'raw sockets en C',
        'drivers de kernel en Python',
        'microservicios contenerizados',
        'hardening bajo OWASP Top 10',
      ],
      rolePrefix: 'Construyo',
      downloadCv: 'Descargar CV',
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
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Programación de sistemas en C y C++, redes TCP/IP, concurrencia, administración Linux, gráficos (cub3d) y el proyecto final ft_transcendence. Common Core completado al 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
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
      github: 'Código',
      demo: 'Demo en vivo',
      systems: 'Proyecto de sistemas / infraestructura',
      personal: 'Proyecto personal de seguridad',
      allRepos: 'Ver todos los repositorios',
      featured: {
        badge: 'Proyecto en curso · Ingeniería de aplicaciones LLM',
        title: 'F1 LLM Lab',
        subtitle: 'RAG sobre los reglamentos de la FIA + agente de telemetría con FastF1 y LangGraph',
        description:
          'Laboratorio de ingeniería LLM sobre datos reales de Fórmula 1, con dos proyectos: un comisario virtual que responde citando el artículo exacto del reglamento (RAG híbrido con verificación de citas y evaluación contra ground truth real) y un ingeniero de carrera que analiza telemetría mediante herramientas deterministas con schemas Pydantic, memoria persistente y aprobación humana (HITL). La telemetría nunca entra en el contexto del LLM: las herramientas calculan los agregados y el modelo solo ve resúmenes.',
        bullets: [
          { value: '1581', label: 'chunks indexados con jerarquía' },
          { value: '15', label: 'casos de evaluación con ground truth' },
          { value: '2', label: 'plataformas de observabilidad' },
          { value: '4', label: 'herramientas FastF1 con schemas Pydantic' },
        ],
        stack: ['Python', 'LangChain', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'FastF1', 'RAGAS', 'LangSmith', 'Langfuse', 'FastAPI', 'pytest'],
        note: 'El código se publica cuando cierre la fase actual de desarrollo.',
        mediaLabel: 'Demo generada por el agente: comparativa de telemetría VER vs NOR — Monza 2024',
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
      items: [
        {
          title: 'Escáner de Vulnerabilidades',
          description: 'Plataforma enterprise de seguridad en 3 capas (C → Python → React). Motor de escaneo en C con raw sockets: TCP SYN stealth scan, UDP, banner grabbing y DNS enumeration inversa. Backend FastAPI con mapeo automático de CVEs contra NVD/Vulners, colas con Celery + Redis y JWT. Dashboard de riesgo por severidad CVSS con reportes PDF y alertas webhook. Cobertura de tests >80% y conformidad OWASP Top 10.',
          tags: ['C', 'Raw Sockets', 'FastAPI', 'Redis / Celery', 'CVE / NVD', 'React', 'OWASP'],
        },
        {
          title: 'Limitador de Ancho de Banda',
          description: 'Gestor de tráfico IP a nivel kernel para Windows. Interceptación de paquetes con el driver WinDivert, algoritmo Token Bucket con burst de 20 ms y Active Queue Management que descarta paquetes si la latencia supera 30 ms (anti-bufferbloat). Exclusión automática de LAN local y empaquetado como ejecutable autónomo con elevación UAC nativa.',
          tags: ['Python', 'WinDivert', 'Kernel', 'Token Bucket', 'AQM', 'PyInstaller'],
        },
        {
          title: 'TripRecommendator',
          description: 'Plataforma de recomendaciones de viaje impulsada por IA. Integra múltiples APIs externas para generar sugerencias personalizadas de destinos. Arquitectura orientada a servicios con gestión asíncrona de peticiones y respuestas de LLM.',
          tags: ['JavaScript', 'API Integration', 'AI / LLM', 'Vercel'],
        },
        {
          title: 'PokéAPI Explorer',
          description: 'Aplicación React con tipado estricto TypeScript que consume la PokéAPI y genera imágenes complementarias mediante IA. Implementa gestión de estado eficiente, lazy loading de recursos y renders optimizados. Desplegada en Vercel con CI automático.',
          tags: ['React', 'TypeScript', 'AI Images', 'Vite', 'REST API'],
        },
        {
          title: 'ft_transcendence',
          description: 'Plataforma completa de torneos de Pong online. Backend Django + frontend Angular comunicados por WebSockets en tiempo real, autenticación OAuth2, sistema ELO y motor de juego en C/WASM. Hardening de seguridad de extremo a extremo: WAF con ModSecurity, gestión de secretos con Vault, rate limiting y cabeceras CSP/HSTS.',
          tags: ['Angular', 'Django', 'WebSockets', 'Docker', 'ModSecurity', 'PostgreSQL'],
        },
        {
          title: 'Inception',
          description: 'Infraestructura completa en Docker Compose construida desde cero: NGINX con TLS, WordPress + PHP-FPM y MariaDB, cada uno en su propio contenedor con Dockerfile propio (sin imágenes prefabricadas). Redes internas aisladas, volúmenes persistentes y arranque orquestado de servicios.',
          tags: ['Docker', 'NGINX', 'MariaDB', 'WordPress', 'Linux', 'TLS'],
        },
        {
          title: 'ft_irc',
          description: 'Servidor IRC funcional escrito en C++98 desde cero, sin librerías de red externas. Manejo de múltiples clientes concurrentes con poll(), parsing completo del protocolo (JOIN, KICK, MODE, PRIVMSG, TOPIC...) y gestión de canales. Compatible con clientes IRC reales. Proyecto en pareja — contribución como co-autor.',
          tags: ['C++', 'Sockets TCP/IP', 'poll()', 'Concurrencia', 'Linux'],
        },
      ],
    },
    skills: {
      section: '05 — Habilidades',
      title: 'Mi stack tecnológico',
      note: 'Solo lo que puedo demostrar con los proyectos de arriba.',
      categories: [
        { name: 'Ciberseguridad & Redes', skills: ['OWASP Top 10', 'Pentesting', 'Raw Sockets (C)', 'Wireshark', 'CVE / NVD', 'Hardening Linux', 'UFW / iptables', 'TLS / SSL', 'SSH', 'WinDivert (kernel)'] },
        { name: 'Backend & Datos', skills: ['Python', 'FastAPI', 'C / C++', 'Node.js', 'REST APIs', 'WebSockets', 'Celery / Redis', 'PostgreSQL', 'MongoDB', 'JWT / OAuth2', 'Pydantic v2'] },
        { name: 'Frontend & Calidad', skills: ['React 19', 'Angular (SSR)', 'TypeScript', 'WebAssembly', 'Tailwind CSS', 'Vite', 'pytest', 'Playwright (E2E)', 'TDD'] },
        { name: 'Infra & DevOps', skills: ['Docker / Compose', 'Traefik', 'Nginx', 'Linux (Debian, Ubuntu, Kali)', 'Git / GitHub Flow', 'CI/CD', 'Vercel', 'VMware'] },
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
        '01 · Escáner de Vulnerabilidades — C (raw sockets) + FastAPI + React 19',
        '     https://github.com/Nol3/Escaner-de-vulnerabilidades',
        '02 · Limitador de Ancho de Banda — Python + WinDivert a nivel kernel',
        '     https://github.com/Nol3/Internet_Limiter',
        '03 · ft_transcendence — microservicios Docker + Traefik + Angular/Django',
        '     https://github.com/Nol3/Transcendence',
        '04 · Inception — infraestructura Docker Compose con TLS y NGINX',
        '     https://github.com/Nol3/Inception',
        '05 · minishell — shell POSIX en C: parsing, pipes y señales',
        '     https://github.com/Nol3/Minishell',
        '06 · F1 LLM Lab — RAG sobre la FIA + agente de telemetría (en curso)',
        '     demo: nol3.vercel.app/#terminal',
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
          label: 'Código fuente',
          title: '40+ repositorios públicos',
          desc: 'github.com/Nol3 — incluidos el Escáner de Vulnerabilidades, Internet Limiter, Transcendence y el 42 Cursus completo, además de este portfolio. Código público y enlazado para que puedas juzgarlo tú mismo.',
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
      positioning: 'Software Engineer × Cybersecurity, Networking & DevOps',
      roles: [
        'raw sockets in C',
        'kernel drivers in Python',
        'containerized microservices',
        'OWASP Top 10 hardening',
      ],
      rolePrefix: 'I build',
      downloadCv: 'Download CV',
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
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Systems programming in C and C++, TCP/IP networking, concurrency, Linux administration, graphics (cub3d) and the final project ft_transcendence. Common Core completed at 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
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
      github: 'Code',
      demo: 'Live demo',
      systems: 'Systems / infrastructure project',
      personal: 'Personal security project',
      allRepos: 'View all repositories',
      featured: {
        badge: 'Work in progress · LLM application engineering',
        title: 'F1 LLM Lab',
        subtitle: 'RAG over FIA regulations + telemetry agent with FastF1 and LangGraph',
        description:
          'An LLM engineering lab built on real Formula 1 data, with two projects: a virtual steward that answers citing the exact article of the regulations (hybrid RAG with citation verification and evaluation against real ground truth) and a race engineer that analyses telemetry through deterministic tools with Pydantic schemas, persistent memory and human approval (HITL). Telemetry never enters the LLM context: the tools compute the aggregates and the model only ever sees summaries.',
        bullets: [
          { value: '1581', label: 'chunks indexed with hierarchy' },
          { value: '15', label: 'evaluation cases with ground truth' },
          { value: '2', label: 'observability platforms' },
          { value: '4', label: 'FastF1 tools with Pydantic schemas' },
        ],
        stack: ['Python', 'LangChain', 'LangGraph', 'Qdrant', 'BM25 + RRF', 'FastF1', 'RAGAS', 'LangSmith', 'Langfuse', 'FastAPI', 'pytest'],
        note: 'The code will be published once the current development phase closes.',
        mediaLabel: 'Demo generated by the agent: VER vs NOR telemetry comparison — Monza 2024',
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
      items: [
        {
          title: 'Vulnerability Scanner',
          description: 'Enterprise security platform in 3 layers (C → Python → React). C scanning engine with raw sockets: TCP SYN stealth scan, UDP, banner grabbing and reverse DNS enumeration. FastAPI backend with automatic CVE mapping against NVD/Vulners, Celery + Redis queues and JWT auth. CVSS risk dashboard with PDF reports and webhook alerts. >80% test coverage and OWASP Top 10 compliance.',
          tags: ['C', 'Raw Sockets', 'FastAPI', 'Redis / Celery', 'CVE / NVD', 'React', 'OWASP'],
        },
        {
          title: 'Bandwidth Limiter',
          description: 'Kernel-level IP traffic manager for Windows. Packet interception with the WinDivert driver, Token Bucket algorithm with 20 ms burst and Active Queue Management dropping packets when latency exceeds 30 ms (anti-bufferbloat). Automatic LAN exclusion and standalone executable with native UAC elevation.',
          tags: ['Python', 'WinDivert', 'Kernel', 'Token Bucket', 'AQM', 'PyInstaller'],
        },
        {
          title: 'TripRecommendator',
          description: 'AI-powered travel recommendation platform. Integrates multiple external APIs to generate personalized destination suggestions. Service-oriented architecture with asynchronous handling of requests and LLM responses.',
          tags: ['JavaScript', 'API Integration', 'AI / LLM', 'Vercel'],
        },
        {
          title: 'PokéAPI Explorer',
          description: 'React app with strict TypeScript that consumes the PokéAPI and generates complementary images with AI. Efficient state management, resource lazy loading and optimized renders. Deployed on Vercel with automatic CI.',
          tags: ['React', 'TypeScript', 'AI Images', 'Vite', 'REST API'],
        },
        {
          title: 'ft_transcendence',
          description: 'Complete online Pong tournament platform. Django backend + Angular frontend connected through real-time WebSockets, OAuth2 authentication, ELO system and a C/WASM game engine. End-to-end security hardening: WAF with ModSecurity, secret management with Vault, rate limiting and CSP/HSTS headers.',
          tags: ['Angular', 'Django', 'WebSockets', 'Docker', 'ModSecurity', 'PostgreSQL'],
        },
        {
          title: 'Inception',
          description: 'Full Docker Compose infrastructure built from scratch: NGINX with TLS, WordPress + PHP-FPM and MariaDB, each in its own container with its own Dockerfile (no prebuilt images). Isolated internal networks, persistent volumes and orchestrated service startup.',
          tags: ['Docker', 'NGINX', 'MariaDB', 'WordPress', 'Linux', 'TLS'],
        },
        {
          title: 'ft_irc',
          description: 'Fully functional IRC server written in C++98 from scratch, without external networking libraries. Concurrent multi-client handling with poll(), full protocol parsing (JOIN, KICK, MODE, PRIVMSG, TOPIC...) and channel management. Compatible with real IRC clients. Pair project — contributed as co-author.',
          tags: ['C++', 'TCP/IP Sockets', 'poll()', 'Concurrency', 'Linux'],
        },
      ],
    },
    skills: {
      section: '05 — Skills',
      title: 'My tech stack',
      note: 'Only what I can prove with the projects above.',
      categories: [
        { name: 'Cybersecurity & Networking', skills: ['OWASP Top 10', 'Pentesting', 'Raw Sockets (C)', 'Wireshark', 'CVE / NVD', 'Linux Hardening', 'UFW / iptables', 'TLS / SSL', 'SSH', 'WinDivert (kernel)'] },
        { name: 'Backend & Data', skills: ['Python', 'FastAPI', 'C / C++', 'Node.js', 'REST APIs', 'WebSockets', 'Celery / Redis', 'PostgreSQL', 'MongoDB', 'JWT / OAuth2', 'Pydantic v2'] },
        { name: 'Frontend & Quality', skills: ['React 19', 'Angular (SSR)', 'TypeScript', 'WebAssembly', 'Tailwind CSS', 'Vite', 'pytest', 'Playwright (E2E)', 'TDD'] },
        { name: 'Infra & DevOps', skills: ['Docker / Compose', 'Traefik', 'Nginx', 'Linux (Debian, Ubuntu, Kali)', 'Git / GitHub Flow', 'CI/CD', 'Vercel', 'VMware'] },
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
        '01 · Vulnerability Scanner — C (raw sockets) + FastAPI + React 19',
        '     https://github.com/Nol3/Escaner-de-vulnerabilidades',
        '02 · Bandwidth Limiter — Python + WinDivert at kernel level',
        '     https://github.com/Nol3/Internet_Limiter',
        '03 · ft_transcendence — Docker microservices + Traefik + Angular/Django',
        '     https://github.com/Nol3/Transcendence',
        '04 · Inception — Docker Compose infrastructure with TLS and NGINX',
        '     https://github.com/Nol3/Inception',
        '05 · minishell — POSIX shell in C: parsing, pipes and signals',
        '     https://github.com/Nol3/Minishell',
        '06 · F1 LLM Lab — RAG over FIA rules + telemetry agent (in progress)',
        '     demo: nol3.vercel.app/#terminal',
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
          label: 'Source code',
          title: '40+ public repositories',
          desc: 'github.com/Nol3 — including the Vulnerability Scanner, Internet Limiter, Transcendence and the full 42 Cursus, plus this portfolio. Public, linked code so you can judge it yourself.',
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
      error: 'Could not send the message:',
    },
    footer: {
      built: 'Built with React + TypeScript + Tailwind + Framer Motion',
      tagline: 'Software Engineer × Cybersecurity, Networking & DevOps',
    },
  },
} as const;

export type Translation = typeof translations.es;

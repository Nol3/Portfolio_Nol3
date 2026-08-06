export type Lang = 'es' | 'en';

export const translations = {
  es: {
    header: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    hero: {
      hello: 'Hola, soy',
      roles: ['Full Stack Developer', 'Cybersecurity Specialist', 'Systems Programmer', 'UI/UX Craftsman'],
      downloadCv: 'Descargar CV',
      bio: (
        <>
          Construyo aplicaciones web de alto rendimiento con atención al detalle.
          Formado en <span className="text-white font-medium">42 Málaga</span>
          {' '}— redes, sistemas y bajo nivel son parte de mi ADN técnico.
        </>
      ),
      available: 'Disponible para trabajar',
      viewProjects: 'Ver proyectos',
      contact: 'Contacto',
      scroll: 'scroll',
      location: 'Málaga, España',
      photoAlt: 'Alejandro Cárdenas',
      techBadges: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'C / C++', 'Docker'],
    },
    about: {
      section: '01 — Sobre mí',
      title: '¿Quién soy?',
      p1: (
        <>
          Desarrollador full stack con base en ciberseguridad y sistemas. Completé el
          Common Core en <strong className="text-white font-semibold">42 Málaga</strong> al
          100% y actualmente curso la parte avanzada. Máster en Ciberseguridad y
          Pentesting por la Universidad de Deusto.
        </>
      ),
      p2: 'Mi formación de bajo nivel y en seguridad me permite entender lo que ocurre debajo del framework y de la red: desde raw sockets en C hasta hardening de arquitecturas multi-contenedor bajo estándares OWASP. Trabajo con el stack moderno de JavaScript y Python sin perder de vista el rendimiento y la seguridad de extremo a extremo.',
      p3: 'Experiencia profesional como administrador de redes y soporte técnico (Zelenza), resolviendo incidencias remotas por SSH y reduciendo tiempos de inactividad ~20%. Me apasionan los proyectos con impacto real, los retos técnicos complejos y el diseño de interfaces que importan al usuario.',
      profile42: 'Perfil 42 Málaga (alcarden)',
      stackLabel: 'Stack principal',
      stack: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Node.js', 'FastAPI', 'Python', 'C', 'C++', 'SQL', 'MongoDB', 'Docker', 'Linux', 'Git'],
      journey: 'Trayectoria',
      timeline: [
        { year: '2018–2020', title: 'Técnico Superior DAW', desc: 'FP CEAC — Desarrollo de aplicaciones web front y back: HTML/CSS, JavaScript, bases de datos y servidores.' },
        { year: '2020', title: 'Máster en Ciberseguridad', desc: 'Universidad de Deusto — Pentesting, auditoría de sistemas y ciberseguridad avanzada.' },
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Programación de sistemas en C y C++, redes TCP/IP, administración Linux, algoritmos, concurrencia, gráficos (cub3d) y el proyecto final ft_transcendence. Common Core completado al 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', title: 'Administrador de Redes y Soporte (L1)', desc: 'Zelenza — Resolución de incidencias de red por SSH, corrección de plantillas de configuración (-20% downtime) y briefings técnicos con equipos de campo.' },
        { year: '2026', title: 'Parte avanzada de 42', desc: 'Especializaciones en curso. Nivel actual 11.2/21 con 25 proyectos validados y 6 exam ranks aprobados.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
      ],
      viewCertificate: 'Ver certificado',
      stats: [
        { value: '25', label: 'Proyectos en 42', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '100%', label: 'Common Core', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '11.2/21', label: 'Nivel 42', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: 'Máster', label: 'Ciberseguridad', link: 'https://www.deusto.es/' },
      ],
      certificationsTitle: 'Formación & Certificaciones',
      certifications: [
        { year: '2026', name: 'Transcript Oficial 42 Málaga', org: '42 Málaga — 25 proyectos validados', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', name: 'Google Cybersecurity Professional Certificate', org: 'Google (Coursera)' },
        { year: '2022', name: 'Ciberseguridad Avanzada', org: 'Deusto Formación' },
        { year: '2022', name: 'React.js + Algoritmos JS', org: 'FreeCodeCamp' },
        { year: '2020', name: 'Máster en Ciberseguridad y Pentesting', org: 'Universidad de Deusto' },
      ],
    },
    projects: {
      section: '02 — Proyectos',
      title: 'Lo que he construido',
      github: 'Código',
      demo: 'Demo en vivo',
      systems: 'Proyecto de sistemas / infraestructura',
      personal: 'Proyecto personal de seguridad',
      allRepos: 'Ver todos los repositorios',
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
      section: '03 — Habilidades',
      title: 'Mi stack tecnológico',
      categories: [
        { name: 'Frontend', skills: ['React', 'Angular (SSR)', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Vite'] },
        { name: 'Backend', skills: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'C / C++', 'Java', 'GraphQL', 'REST APIs'] },
        { name: 'Datos & Infra', skills: ['PostgreSQL', 'MongoDB', 'Redis / Celery', 'Docker', 'Traefik', 'Nginx', 'Linux', 'Vercel', 'CI/CD'] },
      ],
      extraLabel: 'Redes, Sistemas & Seguridad',
      extra: ['TCP/IP & Sockets', 'Raw Sockets (C)', 'Pentesting', 'OWASP Top 10', 'CVE / NVD', 'Linux Admin', 'Bash / PowerShell', 'SSH', 'Wireshark', 'WinDivert (kernel)', 'Microservicios', 'WebSockets'],
    },
    contact: {
      section: '04 — Contacto',
      title: 'Hablemos',
      heading: '¿Tienes un proyecto en mente?',
      text: 'Estoy siempre abierto a nuevos desafíos y oportunidades. Si quieres colaborar, tienes una idea o simplemente quieres charlar de tecnología, no dudes en escribirme.',
      email: 'Email',
      phone: 'Teléfono',
      location: 'Ubicación',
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
      built: 'Construido con React + TypeScript + Tailwind',
    },
  },
  en: {
    header: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      hello: 'Hello, I\'m',
      roles: ['Full Stack Developer', 'Cybersecurity Specialist', 'Systems Programmer', 'UI/UX Craftsman'],
      downloadCv: 'Download CV',
      bio: (
        <>
          I build high-performance web applications with attention to detail.
          Trained at <span className="text-white font-medium">42 Málaga</span>
          {' '}— networks, systems and low-level programming are part of my DNA.
        </>
      ),
      available: 'Available for work',
      viewProjects: 'View projects',
      contact: 'Contact',
      scroll: 'scroll',
      location: 'Málaga, Spain',
      photoAlt: 'Alejandro Cárdenas',
      techBadges: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'C / C++', 'Docker'],
    },
    about: {
      section: '01 — About me',
      title: 'Who am I?',
      p1: (
        <>
          Full stack developer with a cybersecurity and systems background. I completed
          the <strong className="text-white font-semibold">42 Málaga</strong> Common Core
          at 100% and I\'m currently in the advanced part. Master\'s degree in
          Cybersecurity and Pentesting from the University of Deusto.
        </>
      ),
      p2: 'My low-level and security training lets me understand what happens beneath the framework and the network: from raw sockets in C to hardening multi-container architectures under OWASP standards. I work with the modern JavaScript and Python stack without losing sight of performance and end-to-end security.',
      p3: 'Professional experience as a network administrator and technical support (Zelenza), solving remote incidents over SSH and cutting downtime by ~20%. I\'m passionate about projects with real impact, complex technical challenges and interfaces that truly matter to the user.',
      profile42: '42 Málaga profile (alcarden)',
      stackLabel: 'Main stack',
      stack: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Node.js', 'FastAPI', 'Python', 'C', 'C++', 'SQL', 'MongoDB', 'Docker', 'Linux', 'Git'],
      journey: 'Journey',
      timeline: [
        { year: '2018–2020', title: 'Higher Technician DAW', desc: 'FP CEAC — Web application development front and back: HTML/CSS, JavaScript, databases and servers.' },
        { year: '2020', title: 'Master\'s in Cybersecurity', desc: 'University of Deusto — Pentesting, systems auditing and advanced cybersecurity.' },
        { year: '2023–2026', title: '42 Málaga — Common Core', desc: 'Systems programming in C and C++, TCP/IP networking, Linux administration, algorithms, concurrency, graphics (cub3d) and the final project ft_transcendence. Common Core completed at 100%.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', title: 'Network Admin & Support (L1)', desc: 'Zelenza — Solving network incidents over SSH, fixing configuration templates (-20% downtime) and technical briefings with field teams.' },
        { year: '2026', title: '42 Advanced part', desc: 'Specializations in progress. Current level 11.2/21 with 25 validated projects and 6 passed exam ranks.', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
      ],
      viewCertificate: 'View certificate',
      stats: [
        { value: '25', label: 'Projects at 42', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '100%', label: 'Common Core', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: '11.2/21', label: '42 Level', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { value: 'Master\'s', label: 'Cybersecurity', link: 'https://www.deusto.es/' },
      ],
      certificationsTitle: 'Education & Certifications',
      certifications: [
        { year: '2026', name: 'Official 42 Málaga Transcript', org: '42 Málaga — 25 validated projects', link: 'https://drive.google.com/file/d/1I5O4bnE08JOfMl7m5SYuMZjHzSRjS_Rw/view' },
        { year: '2025', name: 'Google Cybersecurity Professional Certificate', org: 'Google (Coursera)' },
        { year: '2022', name: 'Advanced Cybersecurity', org: 'Deusto Formación' },
        { year: '2022', name: 'React.js + JS Algorithms', org: 'FreeCodeCamp' },
        { year: '2020', name: 'Master\'s in Cybersecurity and Pentesting', org: 'University of Deusto' },
      ],
    },
    projects: {
      section: '02 — Projects',
      title: 'What I\'ve built',
      github: 'Code',
      demo: 'Live demo',
      systems: 'Systems / infrastructure project',
      personal: 'Personal security project',
      allRepos: 'View all repositories',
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
      section: '03 — Skills',
      title: 'My tech stack',
      categories: [
        { name: 'Frontend', skills: ['React', 'Angular (SSR)', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Vite'] },
        { name: 'Backend', skills: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'C / C++', 'Java', 'GraphQL', 'REST APIs'] },
        { name: 'Data & Infra', skills: ['PostgreSQL', 'MongoDB', 'Redis / Celery', 'Docker', 'Traefik', 'Nginx', 'Linux', 'Vercel', 'CI/CD'] },
      ],
      extraLabel: 'Networks, Systems & Security',
      extra: ['TCP/IP & Sockets', 'Raw Sockets (C)', 'Pentesting', 'OWASP Top 10', 'CVE / NVD', 'Linux Admin', 'Bash / PowerShell', 'SSH', 'Wireshark', 'WinDivert (kernel)', 'Microservices', 'WebSockets'],
    },
    contact: {
      section: '04 — Contact',
      title: 'Let\'s talk',
      heading: 'Have a project in mind?',
      text: 'I\'m always open to new challenges and opportunities. If you want to collaborate, have an idea or just want to talk tech, feel free to reach out.',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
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
      built: 'Built with React + TypeScript + Tailwind',
    },
  },
} as const;

export type Translation = typeof translations.es;

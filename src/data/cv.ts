// Todo el contenido del portal vive aquí. Para actualizar tu CV, edita este archivo.

export const perfil = {
  nombre: 'Jhon Pedro Roque Apón',
  nombreCorto: 'Jhon Roque',
  iniciales: 'JR',
  titulo: 'Ingeniero de Sistemas · Desarrollador Full-Stack',
  especialidad: 'Software para el sector financiero',
  ubicacion: 'Lima, Perú',
  email: 'j4pon@hotmail.com',
  // Número en formato internacional, sin "+" ni espacios (se usa para WhatsApp).
  whatsapp: '51987971988',
  linkedin: '', // ej. 'https://www.linkedin.com/in/tu-usuario'
  github: 'https://github.com/j4pon',
  resumen:
    'Ingeniero de Sistemas con más de 15 años construyendo software full-stack para banca y finanzas. Diseño y llevo a producción sistemas transaccionales, procesadores de transferencias, banca online, pasarelas de pago y apps móviles, de punta a punta: del análisis al despliegue, con foco en calidad, rendimiento y disponibilidad. Integro la inteligencia artificial en mi forma de trabajar, con agentes de código para diseñar, programar, probar y documentar, lo que me permite entregar más rápido sin sacrificar calidad.',
};

export const cifras = [
  { valor: '+15', etiqueta: 'años en desarrollo de software' },
  { valor: '+12', etiqueta: 'años en el sector financiero' },
  { valor: '7', etiqueta: 'lenguajes en producción' },
  { valor: 'E2E', etiqueta: 'del análisis al despliegue' },
];

// Lo que ofreces. Sirve como vitrina de servicios mientras armas la tienda.
export const servicios = [
  {
    icono: 'bank',
    titulo: 'Sistemas transaccionales y fintech',
    texto:
      'Procesadores de transferencias, banca online, colas de mensajería y conciliación, con trazabilidad completa de cada operación.',
  },
  {
    icono: 'plug',
    titulo: 'Integraciones y pasarelas de pago',
    texto:
      'Conexión con bancos, redes de pago y APIs de terceros (OAuth, JWT, firma de mensajes), con reintentos y control de estados.',
  },
  {
    icono: 'code',
    titulo: 'APIs y software a medida',
    texto:
      'APIs REST y sistemas web en Go, Java, C# o Node.js, con frontends en Angular, React o Vue.',
  },
  {
    icono: 'phone',
    titulo: 'Apps móviles',
    texto: 'Aplicaciones Android e iOS híbridas, publicadas en tiendas y conectadas a tu backend.',
  },
  {
    icono: 'db',
    titulo: 'Bases de datos y migraciones',
    texto:
      'Modelado, procedimientos almacenados y migraciones entre Oracle, SQL Server, PostgreSQL y MySQL.',
  },
  {
    icono: 'server',
    titulo: 'Despliegue e infraestructura',
    texto: 'Docker, servidores GNU/Linux, balanceo de carga y puesta en producción con monitoreo.',
  },
];

export const habilidades = [
  { grupo: 'Inteligencia artificial', items: ['Claude Code', 'Agentes de código', 'Prompting técnico', 'Generación de pruebas', 'Documentación asistida'] },
  { grupo: 'Lenguajes', items: ['Go', 'Java SE/EE', 'C#', 'TypeScript', 'JavaScript', 'Python', 'PHP'] },
  { grupo: 'Frontend', items: ['Angular', 'React', 'Vue.js', 'Astro', 'Ionic', 'Xamarin', 'HTML5', 'CSS3 / Sass', 'Bootstrap'] },
  { grupo: 'Backend', items: ['Spring', 'Hibernate / JPA', 'JBoss', 'Node.js', 'APIs REST/JSON', 'JWT / OAuth', 'SSE'] },
  { grupo: 'Bases de datos', items: ['Oracle (PL/SQL, AQ)', 'PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'SQLite', 'Firebase'] },
  { grupo: 'DevOps', items: ['Docker', 'Git', 'GNU/Linux', 'Balanceo de carga', 'Pruebas de carga', 'cPanel / hosting'] },
  { grupo: 'Datos y negocio', items: ['ETL', 'Dashboards', 'Análisis transaccional', 'SAP Business One', 'NetSuite'] },
];

export const proyectos = [
  {
    nombre: 'Servicredi — Procesador de adelantos de efectivo',
    rol: 'ADITIVA · Arquitectura y desarrollo',
    texto:
      'Plataforma fintech que recibe solicitudes de adelanto, valida al cliente y su línea de crédito, y abona en su cuenta vía API bancaria. Microservicios en Go con balanceador propio, cola Oracle AQ, journal append-only, notificaciones en tiempo real y consolas Angular para operadores.',
    tags: ['Go', 'Oracle AQ', 'Angular', 'OAuth', 'SSE'],
  },
  {
    nombre: 'Integración financiera Unibanca',
    rol: 'ADITIVA',
    texto:
      'Servicios transaccionales entre la financiera y la red Unibanca, cuidando disponibilidad y consistencia de cada transacción.',
    tags: ['Java EE', 'Transaccional', 'Alta disponibilidad'],
  },
  {
    nombre: 'Monitoreo transaccional Banco Ripley',
    rol: 'ADITIVA',
    texto: 'Servicios web sobre JBoss para seguir transacciones en tiempo real.',
    tags: ['JBoss', 'Servicios web', 'Tiempo real'],
  },
  {
    nombre: 'Banca online e intranet',
    rol: 'ADITIVA',
    texto:
      'Portal de clientes para transferencias, pago de créditos y consulta de saldos, sobre una arquitectura escalable.',
    tags: ['Web', 'APIs REST', 'Seguridad'],
  },
  {
    nombre: 'Apps móviles DATATEC y FAROCAPITAL',
    rol: 'ADITIVA',
    texto: 'Desarrollo y publicación de apps Android/iOS consumiendo APIs REST con JWT.',
    tags: ['Ionic', 'Xamarin', 'JWT'],
  },
  {
    nombre: 'Pasarela Visa y migración a SAP B1',
    rol: 'Jardines de la Paz',
    texto:
      'Integración de pagos electrónicos con Visa y liderazgo técnico en la migración del ERP interno a SAP Business One.',
    tags: ['Pagos', 'SAP B1', 'Migración'],
  },
];

export const experiencia = [
  {
    empresa: 'ADITIVA S.A.C.',
    cargo: 'Analista / Desarrollador Senior',
    periodo: 'Jul 2014 – Actualidad',
    descripcion: 'Servicios tecnológicos para el sector financiero y retail.',
    logros: [
      'Procesador de adelantos de efectivo para Servicredi: arquitectura y desarrollo de la plataforma que valida al cliente y su línea de crédito y abona en su cuenta vía API bancaria (BaaS). Microservicios en Go, balanceador propio, cola Oracle AQ, journal append-only, OAuth con firma de mensajes, notificaciones en tiempo real y consolas de operación en Angular.',
      'Desarrollo asistido por IA: uso agentes de código (Claude Code) en el día a día para diseñar, programar, probar y documentar, reduciendo los tiempos de entrega.',
      'Sistema de Administración de Tarjetas (SAT): solicitud y reparto de tarjetas a nivel nacional.',
      'Integración transaccional entre TFC y Unibanca.',
      'Banca online e intranet: transferencias, pago de créditos y consulta de saldos.',
      'Monitoreo transaccional en tiempo real para Banco Ripley sobre JBoss.',
      'Apps Android/iOS para DATATEC y FAROCAPITAL con Ionic y Xamarin.',
      'APIs RESTful con autenticación JWT para clientes web y móviles.',
      'Sistemas cliente-servidor de alta concurrencia y disponibilidad.',
    ],
  },
  {
    empresa: 'Jardines de la Paz',
    cargo: 'Desarrollador / Consultor',
    periodo: 'Dic 2013 – Feb 2014',
    logros: [
      'Liderazgo técnico en la migración del ERP interno a SAP Business One.',
      'Integración de la pasarela de pagos Visa.',
    ],
  },
  {
    empresa: 'ATM Grupo Tecnológico',
    cargo: 'Analista de Sistemas',
    periodo: 'Jun 2012 – Nov 2013',
    logros: [
      'Mantenimiento y evolución de los módulos de contabilidad y administración del ERP.',
      'Optimización de procesos internos con mejoras al ERP.',
    ],
  },
  {
    empresa: 'Netkrom Technology S.A.C.',
    cargo: 'Programador Web',
    periodo: 'Nov 2011 – May 2012',
    logros: [
      'Plataforma SRM para tareas, responsables y comunicación entre áreas.',
      'Sistema automatizado de campañas de email marketing.',
      'Capacitación en NetSuite: marketing, administración y contabilidad.',
    ],
  },
  {
    empresa: 'Nokia Siemens Networks / DCA S.A.C.',
    cargo: 'Analista de Soporte y Desarrollo',
    periodo: 'Dic 2010 – Jul 2011',
    logros: [
      'Proyecto Claro Empresas: telefonía e internet con antenas Alvarion 3.5 GHz y routers Cisco.',
      'Soporte remoto de averías en el proyecto Explor@.',
      'Sistemas internos de logística (ODUs, Gateway) y de caja chica.',
    ],
  },
];

export const formacion = [
  { anio: '2016', titulo: 'Ingeniero de Sistemas — Título profesional', lugar: 'Universidad Católica Los Ángeles de Chimbote (ULADECH)' },
  { anio: '2007 – 2011', titulo: 'Ingeniería de Sistemas', lugar: 'ULADECH' },
  { anio: '2017', titulo: 'Programador Java', lugar: 'Universidad Nacional de Ingeniería (UNI) — Sistemas UNI' },
  { anio: '2014', titulo: 'MCSD Web Applications', lugar: 'Instituto Cibertec' },
  { anio: '2018 – 2020', titulo: 'Inglés — nivel intermedio', lugar: 'ICPNA' },
];

export const idiomas = [
  { idioma: 'Español', nivel: 'Nativo' },
  { idioma: 'Inglés', nivel: 'Intermedio' },
];

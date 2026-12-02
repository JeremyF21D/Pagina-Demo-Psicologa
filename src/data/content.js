export const SITE_CONFIG = {
  brandName: 'Joennys Travez',
  subtitle: 'Psicología & Sexología',
  fullTitle: 'Psicóloga · Sexóloga · Terapia de Pareja',
  handle: '@joennys_travez',
  tiktokUrl: 'https://www.tiktok.com/@joennys_travez',
  // Cuando tengas el número real (ej. '584120000000'), colócalo aquí para abrir wa.me directamente.
  whatsappNumber: '',
};

export const NAV_LINKS = [
  { href: '#sobre-mi', label: 'Sobre mí', mobileLabel: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios', mobileLabel: 'Servicios' },
  { href: '#modalidades', label: 'Modalidades', mobileLabel: 'Modalidades y Planes' },
  { href: '#preguntas', label: 'Preguntas', mobileLabel: 'Preguntas frecuentes' },
];

export const PILLARS = [
  {
    icon: 'HeartHandshake',
    title: 'Enfoque cercano y humano',
    description: 'Acompañamiento empático y personalizado, respetando tus tiempos y tu historia.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Espacio libre de tabúes',
    description: 'Abordamos la sexualidad y la afectividad con naturalidad, rigor clínico y absoluta discreción.',
  },
  {
    icon: 'Globe',
    title: 'Modalidad Online y Presencial',
    description: 'Conéctate desde la comodidad de tu hogar en cualquier país o agenda tu sesión presencial.',
  },
];

export const SERVICES = [
  {
    icon: 'Flame',
    title: 'Terapia Sexual Individual',
    description:
      'Supera bloqueos, disminución del deseo, ansiedad ante el desempeño o dificultades íntimas desde el autoconocimiento y la confianza.',
    whatsappMessage: 'Hola Joennys, me gustaría información sobre Terapia Sexual Individual.',
  },
  {
    icon: 'Heart',
    title: 'Terapia de Pareja',
    description:
      'Fortalezcan la comunicación, salgan de la rutina, sanen heridas tras crisis o infidelidades y reconecten emocional y físicamente.',
    whatsappMessage: 'Hola Joennys, nos gustaría información sobre Terapia de Pareja.',
  },
  {
    icon: 'Sun',
    title: 'Psicoterapia Individual',
    description:
      'Gestión de ansiedad, fortalecimiento de autoestima, dependencia emocional, duelos afectivos y desarrollo del amor propio.',
    whatsappMessage: 'Hola Joennys, me gustaría información sobre Psicoterapia Individual.',
  },
  {
    icon: 'Compass',
    title: 'Orientación y Educación Sexual',
    description:
      'Asesoría puntual y cercana para resolver inquietudes sobre bienestar íntimo, placer saludable y etapas de cambio personal.',
    whatsappMessage: 'Hola Joennys, me gustaría información sobre Orientación y Educación Sexual.',
  },
];

export const PLANS = [
  {
    badge: 'Primer paso',
    duration: '50 min',
    title: 'Consulta de Valoración',
    subtitle: 'Ideal para conocernos, hablar sin tabúes y trazar juntos tus objetivos terapéuticos.',
    priceLabel: 'Inversión por sesión',
    priceValue: 'Consultar',
    priceUnit: '/ sesión única',
    features: [
      '1 sesión individual de 50 minutos',
      'Evaluación inicial y escucha empática',
      'Definición de plan de trabajo personalizado',
      'Modalidad Online o Presencial',
    ],
    ctaLabel: 'Reservar valoración',
    whatsappMessage: 'Hola Joennys, me gustaría recibir información para reservar una Consulta de Valoración.',
    featured: false,
  },
  {
    badge: 'Transformación integral',
    duration: '4 x 50 min',
    title: 'Proceso Continuo (4 Sesiones)',
    subtitle: 'Acompañamiento mensual recomendado para lograr cambios profundos y sostenidos.',
    priceLabel: 'Tarifa preferencial',
    priceValue: 'Plan Mensual',
    priceUnit: '/ 4 sesiones',
    features: [
      '4 sesiones mensuales (1 por semana, 50 min c/u)',
      'Seguimiento personalizado entre sesiones',
      'Herramientas y ejercicios prácticos a medida',
      'Prioridad en reserva de horarios',
      'Valor preferencial respecto a sesiones sueltas',
    ],
    ctaLabel: 'Elegir este plan',
    whatsappMessage: 'Hola Joennys, me interesa el Plan de Proceso Continuo de 4 sesiones. ¿Podrías darme más detalles?',
    featured: true,
    featuredTag: '★ Más elegida',
  },
  {
    badge: 'Para dos',
    duration: '60 min',
    title: 'Terapia de Pareja',
    subtitle: 'Espacio neutral de encuentro para reconstruir la confianza, el diálogo y la intimidad.',
    priceLabel: 'Inversión conjunta',
    priceValue: 'Consultar',
    priceUnit: '/ sesión pareja',
    features: [
      'Sesión conjunta extendida de 60 minutos',
      'Dinámicas de comunicación y acuerdos sanos',
      'Abordaje afectivo, vincular y sexológico',
      'Modalidad Online o Presencial',
    ],
    ctaLabel: 'Agendar en pareja',
    whatsappMessage: 'Hola Joennys, nos gustaría solicitar información para agendar una sesión de Terapia de Pareja.',
    featured: false,
  },
];

export const GALLERY_PHOTOS = [
  {
    image: '/images/joennys-perfil.jpg',
    label: 'Cercanía y empatía',
    alt: 'Joennys Travez - Cercanía y empatía',
    focusX: 56,
    focusY: 22,
    objectPosition: '50% 18%',
  },
  {
    image: '/images/joennys-hero.jpg',
    label: 'Espacio libre de tabúes',
    alt: 'Joennys Travez - Espacio libre de tabúes',
    focusX: 50,
    focusY: 18,
    objectPosition: '50% 15%',
  },
  {
    image: '/images/joennys-consulta.jpg',
    label: 'Acompañamiento clínico',
    alt: 'Joennys Travez - Acompañamiento clínico',
    focusX: 55,
    focusY: 32,
    objectPosition: '50% 25%',
  },
  {
    image: '/images/joennys-editorial.jpg',
    label: 'Bienestar integral',
    alt: 'Joennys Travez - Bienestar integral',
    focusX: 56,
    focusY: 18,
    objectPosition: '50% 15%',
  },
];

export const FAQS = [
  {
    question: '¿La información compartida en sesión es totalmente confidencial?',
    answer:
      'Absolutamente. Todo lo conversado durante las consultas está protegido por el secreto profesional ético. Es un entorno 100% seguro, privado y libre de juicios donde puedes hablar con total tranquilidad.',
  },
  {
    question: '¿Cómo funcionan las sesiones en modalidad online?',
    answer:
      'Se realizan por videollamada privada (Google Meet o Zoom) en el horario que acordemos previamente. Solo necesitas un espacio tranquilo donde te sientas cómodo y buena conexión a internet. Tienen exactamente la misma eficacia y calidez que la consulta presencial.',
  },
  {
    question: '¿Qué ocurre en la primera consulta de valoración?',
    answer:
      'Es un primer encuentro tranquilo para conocernos, sin presiones. Conversaremos sobre el motivo que te trae a consulta, resolveré tus dudas sobre el proceso terapéutico y definiremos juntos los objetivos que trabajaremos a tu propio ritmo.',
  },
  {
    question: 'Para terapia de pareja, ¿debemos asistir ambos desde el inicio?',
    answer:
      'Lo ideal es que en la primera sesión participen ambos para escuchar sus perspectivas y construir acuerdos en conjunto. Sin embargo, a lo largo del proceso también pueden realizarse sesiones individuales complementarias si la dinámica lo requiere.',
  },
];

// ============================================================================
// ÚNICA FUENTE DE VERDAD DEL TEMPLATE (Personalización en 15 minutos)
// Ningún componente JSX contiene textos, colores, teléfonos ni fotos propias.
// ============================================================================

export const clientConfig = {
  // 1. IDENTIDAD Y PALETA DINÁMICA (Inyectada en App.jsx como CSS Variables)
  theme: {
    bgPrimary: '#F4F6F8',
    bgSecondary: '#FFFFFF',
    bgDark: '#0F172A',
    textPrimary: '#0F172A',
    textMuted: '#475569',
    accent: '#059669',
    accentText: '#FFFFFF',
  },

  // 2. DATOS LEGALES Y DE CONTACTO DEL PROFESIONAL / CONSULTORIO
  brand: {
    shortName: 'KINESIS LAB',
    clinicName: 'Lic. Martín Valenzuela • Kinesiología & Rehabilitación',
    professionalName: 'Lic. Martín Valenzuela',
    roleTitle: 'Kinesiólogo Fisiatra • Especialista en Rehabilitación Deportiva',
    licenseCode: 'M.N. 14.892 / M.P. 6.410',
    city: 'Palermo, CABA',
    addressLine: 'Av. Santa Fe 3420, Piso 4 • Consultorio B',
    mapsUrl: 'https://maps.google.com/?q=Av.+Santa+Fe+3420,+Buenos+Aires',
    scheduleSummary: 'Lun a Vie • 08:00 a 20:00 hs',
    whatsappNumber: '5491155550199', // Formato internacional sin '+' ni espacios
    instagramHandle: '@kinesislab.rehab',
    instagramUrl: 'https://instagram.com',
    sessionDurationLabel: '45–60 MIN / SESIÓN',
    modalityBadge: 'OBRAS SOCIALES • REINTEGRO • PARTICULAR',
  },

  // 3. BANCO DE FOTOGRAFÍAS EDITORIALES (Máximo 5 imágenes en toda la web)
  // Reemplazar estas URLs de Unsplash por las fotografías reales del consultorio.
  images: {
    heroMain: {
      // [FOTO 1/5]: Evaluación biomecánica o sesión clínica principal
      url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85',
      alt: 'Evaluación funcional y análisis biomecánico en consultorio de kinesiología',
    },
    specialtyFeatured: {
      // [FOTO 2/5]: Bloque oscuro protagonista del Bento Grid (Rehabilitación deportiva / equipamiento)
      url: 'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&w=1000&q=85',
      alt: 'Sesión de readaptación deportiva y fortalecimiento funcional',
    },
    processStep: {
      // [FOTO 3/5]: Fotografía única de acompañamiento en la sección Sticky de Proceso
      url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=85',
      alt: 'Terapia manual y movilización articular personalizada',
    },
    professionalPortrait: {
      // [FOTO 4/5]: Retrato editorial del profesional en el bloque oscuro a sangre
      url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85',
      alt: 'Licenciado en Kinesiología y Fisiatría en consultorio',
    },
    clinicEnvironment: {
      // [FOTO 5/5]: Espacio de rehabilitación y equipamiento en bloque de cierre/contacto
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85',
      alt: 'Área de ejercicio terapéutico y rehabilitación funcional',
    },
  },

  // 4. NAVEGACIÓN
  navigation: [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Protocolo', href: '#metodologia' },
    { label: 'Profesional', href: '#profesional' },
    { label: 'Turnos & FAQs', href: '#turnos' },
  ],

  // 5. HERO ASIMÉTRICO + SELECTOR RÁPIDO DE MOTIVO DE CONSULTA
  hero: {
    eyebrow: 'REHABILITACIÓN BASADA EN EVIDENCIA',
    headlineLine1: 'Precisión clínica para',
    headlineLine2: 'recuperar tu movimiento.',
    subheadline:
      'Diagnóstico funcional, terapia manual y readaptación física personalizada. Abordaje integral sin protocolos genéricos desde la primera sesión.',
    quickSelectorLabel: '01 / SELECCIONÁ TU MOTIVO DE CONSULTA:',
    quickMotives: [
      {
        id: 'deportiva',
        label: 'Lesiones Deportivas',
        tag: 'RETURN TO PLAY',
      },
      {
        id: 'columna',
        label: 'Columna y Postura',
        tag: 'CERVICAL • LUMBAR',
      },
      {
        id: 'traumatologia',
        label: 'Post-Quirúrgico / Trauma',
        tag: 'LCA • HOMBRO • TOBILLO',
      },
      {
        id: 'fisioterapia',
        label: 'Fisioterapia y Dolor',
        tag: 'TERAPIA MANUAL',
      },
    ],
    primaryCtaLabel: 'Solicitar evaluación por WhatsApp',
    secondaryCtaLabel: 'Ver protocolo de atención',
    telemetryCard: {
      code: 'EVAL_01',
      title: 'Diagnóstico Funcional Inicial',
      detail: 'Evaluación de rango articular, control motor y plan de objetivos.',
    },
  },

  // 6. BENTO GRID ASIMÉTRICO DE ESPECIALIDADES (5 bloques: 4 claros + 1 oscuro protagonista)
  specialties: {
    code: 'ÁREAS CLÍNICAS // 02',
    title: 'Especialidades y equipamiento de rehabilitación',
    subtitle:
      'Cada bloque prepara una consulta directa según tu cuadro clínico. Tocá una especialidad para iniciar tu turno con el motivo precargado.',
    items: [
      {
        id: 'deportiva',
        code: 'SPEC_01',
        title: 'Kinesiología Deportiva & Readaptación',
        description:
          'Recuperación de desgarros, esguinces, tendinopatías y retorno progresivo a la competencia con control de cargas.',
        metrics: 'Control de fuerza y gesto deportivo',
        featuredDark: true, // Ocupa el bloque protagonista oscuro con specialtyFeatured
        spanClass: 'lg:col-span-7 lg:row-span-2',
        whatsappMessage:
          'Hola, quisiera consultar por un turno de Kinesiología Deportiva / Readaptación.',
      },
      {
        id: 'columna',
        code: 'SPEC_02',
        title: 'Columna, Cervicalgias y Lumbalgias',
        description:
          'Tratamiento activo de hernias discales, rectificación cervical, ciatalgia y dolor postural crónico.',
        metrics: 'Terapia manual + estabilización',
        featuredDark: false,
        spanClass: 'lg:col-span-5',
        whatsappMessage:
          'Hola, quisiera consultar por un turno por dolor de Columna / Cervical / Lumbar.',
      },
      {
        id: 'traumatologia',
        code: 'SPEC_03',
        title: 'Rehabilitación Traumatológica',
        description:
          'Protocolos post-operatorios de ligamento cruzado (LCA), meniscos, manguito rotador, prótesis y fracturas.',
        metrics: 'Seguimiento por fases clínicas',
        featuredDark: false,
        spanClass: 'lg:col-span-5',
        whatsappMessage:
          'Hola, quisiera consultar por Rehabilitación Traumatológica / Post-quirúrgica.',
      },
      {
        id: 'fisioterapia',
        code: 'SPEC_04',
        title: 'Fisioterapia Instrumental y Analgesia',
        description:
          'Magnetoterapia, electroanalgesia, ultrasonido y punción seca / liberación miofascial para control de inflamación aguda.',
        metrics: 'Equipamiento clínico certificado',
        featuredDark: false,
        spanClass: 'lg:col-span-6',
        whatsappMessage:
          'Hola, quisiera consultar por sesiones de Fisioterapia y manejo del dolor.',
      },
      {
        id: 'atm',
        code: 'SPEC_05',
        title: 'Rehabilitación Vestibular y ATM',
        description:
          'Abordaje específico de disfunciones temporomandibulares (bruxismo, dolor mandibular) y vértigo posicional.',
        metrics: 'Atención individual en gabinete',
        featuredDark: false,
        spanClass: 'lg:col-span-6',
        whatsappMessage:
          'Hola, quisiera consultar por Rehabilitación de ATM / Vestibular.',
      },
    ],
  },

  // 7. PROCESO DE ATENCIÓN STICKY (3 PASOS + RESOLUCIÓN DE OBJECIONES)
  methodology: {
    code: 'PROTOCOLO // 03',
    title: 'Cómo trabajamos desde la primera sesión',
    stickyLead:
      'Sin circuitos masivos donde te dejan conectado a un equipo mientras atienden a cinco pacientes a la vez. Atención uno a uno con métricas claras de evolución.',
    coverageBox: {
      title: 'Coberturas y Orden Médica',
      items: [
        'Atención Particular y emisión de factura para Reintegro en prepagas.',
        'Obras sociales seleccionadas (consultar cartilla vigente por WhatsApp).',
        'Podés realizar tu evaluación inicial con o sin orden médica previa.',
      ],
    },
    steps: [
      {
        number: '01',
        tag: 'SESIÓN INICIAL • 60 MIN',
        title: 'Evaluación funcional y biomecánica',
        description:
          'Analizamos tu historia clínica, estudios por imágenes si los tenés, movilidad articular, fuerza y patrones de movimiento para identificar el origen real del síntoma.',
      },
      {
        number: '02',
        tag: 'FASE ACTIVA • INDIVIDUAL',
        title: 'Plan de rehabilitación personalizado',
        description:
          'Combinamos terapia manual ortopédica, fisioterapia analgésica y ejercicio terapéutico dosificado según tu tolerancia y objetivos laborales o deportivos.',
      },
      {
        number: '03',
        tag: 'AUTONOMÍA • PREVENCIÓN',
        title: 'Alta funcional y prevención de recaídas',
        description:
          'Validamos criterios objetivos de fuerza y simetría antes del alta, entregándote una rutina breve de mantenimiento para evitar que la lesión vuelva.',
      },
    ],
  },

  // 8. SOBRE EL PROFESIONAL + CREDENCIALES (Bloque oscuro a sangre, ética médica)
  about: {
    code: 'DIRECCIÓN CLÍNICA // 04',
    title: 'Formación académica y criterio clínico',
    paragraphs: [
      'Licenciado en Kinesiología y Fisiatría egresado de la Universidad de Buenos Aires (UBA), con posgrado en Kinesiología Deportiva y Terapia Manual Ortopédica.',
      'Nuestro enfoque prioriza el movimiento activo y la educación del paciente: entender qué pasa en tu tejido y cómo cargarlo de forma segura acelera los tiempos reales de recuperación.',
    ],
    credentials: [
      { label: 'Matrícula Habilitante', value: 'M.N. 14.892 / M.P. 6.410' },
      { label: 'Formación de Grado', value: 'Lic. en Kinesiología y Fisiatría (UBA)' },
      { label: 'Especialización', value: 'Rehabilitación Deportiva & Columna' },
      { label: 'Modalidad de Atención', value: 'Sesiones individuales con turno previo' },
    ],
  },

  // 9. SELECTOR INTELIGENTE DE TURNOS POR WHATSAPP + FAQs
  contact: {
    code: 'TURNOS & CONSULTAS // 05',
    title: 'Prepará tu consulta en 20 segundos',
    subtitle:
      'Completá estas opciones para abrir WhatsApp con tu mensaje ya estructurado y agilizar la asignación de horario.',
    modalities: [
      { id: 'particular', label: 'Particular' },
      { id: 'reintegro', label: 'Prepaga (Con Reintegro)' },
      { id: 'obra-social', label: 'Obra Social' },
    ],
    timePreferences: [
      { id: 'manana', label: 'Mañana (08 a 13 hs)' },
      { id: 'tarde', label: 'Tarde (14 a 20 hs)' },
      { id: 'indistinto', label: 'Horario indistinto' },
    ],
    faqsTitle: 'Preguntas frecuentes antes de asistir',
    faqs: [
      {
        question: '¿Necesito orden médica para sacar turno?',
        answer:
          'Para una primera evaluación kinésica podés asistir sin orden médica. Si necesitás presentar sesiones por obra social o solicitar reintegro en tu prepaga, te indicamos exactamente qué debe decir la orden de tu médico.',
      },
      {
        question: '¿Qué ropa debo llevar a la sesión?',
        answer:
          'Ropa cómoda que permita evaluar y mover la zona a tratar (short deportivo para miembro inferior, musculosa o remera holgada para hombro o columna). En el consultorio contamos con vestuario.',
      },
      {
        question: '¿Cuántas sesiones voy a necesitar?',
        answer:
          'Depende de la antigüedad y tipo de lesión. En la primera sesión realizamos la evaluación funcional y te damos una estimación realista de plazos y frecuencia semanal.',
      },
      {
        question: '¿Debo llevar estudios previos (resonancia, radiografía, ecografía)?',
        answer:
          'Sí, si contás con informes o imágenes recientes traelos o envialos previamente. Complementan la evaluación física aunque no son excluyentes para empezar.',
      },
    ],
  },

  // 10. FOOTER Y METADATOS SEO
  footer: {
    disclaimer:
      'La información publicada tiene fines orientativos y no reemplaza una consulta médica o kinésica presencial.',
    copyrightHolder: 'Kinesis Lab • Kinesiología & Rehabilitación',
  },

  seo: {
    title: 'Lic. Martín Valenzuela | Kinesiología, Fisioterapia y Rehabilitación',
    description:
      'Consultorio de kinesiología deportiva, rehabilitación traumatológica, columna y fisioterapia. Atención personalizada con evaluación biomecánica inicial.',
    siteUrl: 'https://tu-dominio-cliente.vercel.app',
  },
}

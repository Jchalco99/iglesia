export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StoryPhotoItem {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface ServiceScheduleItem {
  day: string;
  times: string;
  title: string;
}

export interface FirstVisitStep {
  id: string;
  title: string;
  description: string;
}

export interface GospelPillar {
  title: string;
  verseRef: string;
  verseText: string;
  reflection: string;
}

export interface PastoralQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface MinistryItem {
  id: string;
  name: string;
  summary: string;
  schedule: string;
  location: string;
  leader: string;
  contactReason: ContactReason;
  prefillMessage: string;
}

export interface ChurchEvent {
  id: string;
  dateBadge: string;
  monthShort: string;
  dayNumber: string;
  title: string;
  time: string;
  location: string;
  description: string;
  spotsNote: string;
}

export type DiscipleshipLevel = 'Todos' | 'Primer nivel' | 'Segundo nivel' | 'Tercer nivel';

export interface DiscipleshipMaterial {
  id: string;
  level: Exclude<DiscipleshipLevel, 'Todos'>;
  title: string;
  sessions: string;
  format: string;
  description: string;
}

export interface BankAccount {
  id: string;
  bank: string;
  currency: string;
  accountNumber: string;
  cci: string;
}

export type ContactReason =
  | 'Petición de oración'
  | 'Información de discipulado'
  | 'Consejería pastoral'
  | 'Consulta general';

export const CHURCH_DATA = {
  identity: {
    name: 'Iglesia Evangélica Pentecostal de Jesucristo',
    shortName: 'IEPJ',
    tagline:
      'Id y haced discípulos a todas las naciones (Mateo 28:19). Enseñanza bíblica y vida comunitaria en Lima.',
    ruc: '20604829174',
    legalHolder: 'Iglesia Evangélica Pentecostal de Jesucristo (IEPJ), Lima',
    email: 'contacto@iepjlima.org',
    phoneDisplay: '+51 984 512 390',
    phoneHref: 'tel:+51984512390',
    whatsappNumber: '51984512390',
    whatsappDefaultMessage:
      'Hola, equipo de la Iglesia Evangélica Pentecostal de Jesucristo (IEPJ). Quisiera recibir más información sobre los cultos de este domingo.',
  },

  media: {
    logoImage: '/assets/aistudio/IEPJ_8e58f5ca.png',
    heroImage: '/src/assets/images/hero_congregation_lima_1795556191884.jpg',
    heroImageAlt:
      'Congregación reunida en un culto dominical en la Iglesia Evangélica Pentecostal de Jesucristo en Lima',
    sermonImage: '/src/assets/images/sermon_thumbnail_worship_1795556184279.jpg',
    sermonImageAlt:
      'Pastor enseñando con la Biblia abierta durante el culto dominical de IEPJ',
    communityImage: '/src/assets/images/community_small_group_1795556278597.jpg',
    communityImageAlt:
      'Familias y jóvenes compartiendo un estudio bíblico en una sala en Lima',
  },

  navLinks: [
    { label: 'Primera visita', href: '#planifica-visita' },
    { label: 'Nuestra fe', href: '#nuestra-fe' },
    { label: 'Ministerios', href: '#ministerios' },
    { label: 'Prédicas', href: '#predicas' },
    { label: 'Contacto', href: '#contacto' },
  ] as NavLinkItem[],

  footerLinks: [
    { label: 'Primera visita', href: '#planifica-visita' },
    { label: 'Nuestra fe', href: '#nuestra-fe' },
    { label: 'Ministerios', href: '#ministerios' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Prédicas', href: '#predicas' },
    { label: 'Discipulado', href: '#discipulado' },
    { label: 'Diezmos y ofrendas', href: '#generosidad' },
    { label: 'Ubicación y contacto', href: '#ubicacion' },
  ] as NavLinkItem[],

  hero: {
    title: 'Conoce a Jesús, camina en familia',
    subtitle:
      'Iglesia Evangélica Pentecostal de Jesucristo · Domingos 9:00 AM (ayuno) y 10:30 AM · Ate - Santa Anita, Lima',
    primaryCta: 'Planifica tu visita',
    secondaryCta: 'Cómo llegar',
  },

  storyGallery: {
    title: 'Somos una iglesia que camina con fe, sirve con amor y comparte a Cristo',
    description:
      'Durante estos 4 años hemos realizado distintas actividades, conferencias y muchas iniciativas para llevar el evangelio y expandir el reino de Dios.',
    photos: [
      {
        id: 'story-photo-01',
        src: '/src/assets/images/hero_congregation_lima_1795556191884.jpg',
        alt: 'Congregación reunida en culto dominical de IEPJ Ate - Santa Anita',
        objectPosition: 'object-center',
      },
      {
        id: 'story-photo-02',
        src: '/src/assets/images/sermon_thumbnail_worship_1795556184279.jpg',
        alt: 'Enseñanza de las Escrituras durante una conferencia bíblica de la iglesia',
        objectPosition: 'object-center',
      },
      {
        id: 'story-photo-03',
        src: '/src/assets/images/community_small_group_1795556278597.jpg',
        alt: 'Familias y hermanos compartiendo comunidad y estudio bíblico',
        objectPosition: 'object-left',
      },
      {
        id: 'story-photo-04',
        src: '/src/assets/images/hero_congregation_lima_1795556191884.jpg',
        alt: 'Adoración congregacional en la iglesia durante estos cuatro años',
        objectPosition: 'object-left',
      },
      {
        id: 'story-photo-05',
        src: '/src/assets/images/community_small_group_1795556278597.jpg',
        alt: 'Reunión de discipulado y comunión fraternal entre miembros',
        objectPosition: 'object-right',
      },
      {
        id: 'story-photo-06',
        src: '/src/assets/images/sermon_thumbnail_worship_1795556184279.jpg',
        alt: 'Jornada de doctrina y predicación de la Palabra de Dios',
        objectPosition: 'object-right',
      },
      {
        id: 'story-photo-07',
        src: '/src/assets/images/hero_congregation_lima_1795556191884.jpg',
        alt: 'Iglesia unida en oración y ayuno buscando a Dios',
        objectPosition: 'object-right',
      },
      {
        id: 'story-photo-08',
        src: '/src/assets/images/community_small_group_1795556278597.jpg',
        alt: 'Encuentro de jóvenes y familias en Ate - Santa Anita',
        objectPosition: 'object-center',
      },
      {
        id: 'story-photo-09',
        src: '/src/assets/images/sermon_thumbnail_worship_1795556184279.jpg',
        alt: 'Tiempo de enseñanza bíblica en conferencias de la iglesia',
        objectPosition: 'object-left',
      },
      {
        id: 'story-photo-10',
        src: '/src/assets/images/community_small_group_1795556278597.jpg',
        alt: 'Actividades comunitarias y evangelismo en Lima',
        objectPosition: 'object-top',
      },
      {
        id: 'story-photo-11',
        src: '/src/assets/images/hero_congregation_lima_1795556191884.jpg',
        alt: 'Alabanza y gratitud congregacional en servicio especial',
        objectPosition: 'object-bottom',
      },
      {
        id: 'story-photo-12',
        src: '/src/assets/images/sermon_thumbnail_worship_1795556184279.jpg',
        alt: 'Estudio de las Escrituras y liderazgo cristiano en la iglesia',
        objectPosition: 'object-top',
      },
    ] as StoryPhotoItem[],
  },

  serviceTimeOptions: ['Domingo 9:00 AM (ayuno)', 'Domingo 10:30 AM (servicio normal)'] as const,

  weeklySchedule: [
    {
      day: 'Lunes',
      times: '7:30 PM a 8:30 PM',
      title: 'Culto de oración',
    },
    {
      day: 'Lunes',
      times: '8:30 PM a 10:30 PM',
      title: 'Culto de Discipulado I (Anexo Villa El Salvador)',
    },
    {
      day: 'Martes',
      times: '7:30 PM a 10:30 PM',
      title: 'Culto de Discipulado II',
    },
    {
      day: 'Miércoles',
      times: '8:30 PM a 9:45 PM',
      title: 'Liderazgo (Anexo Villa El Salvador)',
    },
    {
      day: 'Jueves',
      times: '7:30 PM a 10:30 PM',
      title: 'Culto de doctrina',
    },
    {
      day: 'Viernes',
      times: '8:30 PM a 9:30 PM',
      title: 'Liturgia',
    },
    {
      day: 'Viernes',
      times: '9:30 PM a 10:30 PM',
      title: 'Liderazgo',
    },
    {
      day: 'Sábados',
      times: '7:30 PM a 10:30 PM',
      title: 'Cultos juveniles',
    },
    {
      day: 'Domingos',
      times: '9:00 AM (ayuno) · 10:30 AM (servicio normal)',
      title: 'Servicios dominicales',
    },
  ] as ServiceScheduleItem[],

  firstVisit: {
    title: 'Qué esperar en tu primera visita',
    subtitle:
      'Visitar una iglesia nueva suele traer preguntas prácticas. Aquí tienes lo básico antes de llegar este domingo.',
    steps: [
      {
        id: 'duration',
        title: 'Duración del culto',
        description:
          'Alrededor de 90 minutos de alabanza congregacional, oración y enseñanza bíblica aplicada a la vida diaria.',
      },
      {
        id: 'dress',
        title: 'Vestimenta',
        description:
          'Ven con la ropa que te resulte más cómoda. Entre nosotros verás desde jeans y zapatillas hasta tenida semiformal.',
      },
      {
        id: 'kids',
        title: 'Niños en IEPJ Kids',
        description:
          'En ambos horarios (9:00 AM en servicio de ayuno y 10:30 AM en servicio normal) recibimos a niños de 2 a 11 años con registro de pulsera familiar y maestros capacitados.',
      },
      {
        id: 'welcome',
        title: 'Llegada y bienvenida',
        description:
          'Nuestros anfitriones estarán en la puerta desde 15 minutos antes para orientarte y acompañarte a tu asiento.',
      },
    ] as FirstVisitStep[],
  },

  fourfoldGospel: {
    title: 'Cuatro verdades centradas en Jesucristo',
    subtitle:
      'Nuestra enseñanza y vida en comunidad se apoyan en las Escrituras y en la obra de Jesucristo.',
    referenceNote: 'Iglesia Evangélica Pentecostal de Jesucristo · Mateo 28:19',
    pillars: [
      {
        title: 'Cristo salva',
        verseRef: 'Hechos 4:12 (RVR1960)',
        verseText:
          'Y en ningún otro hay salvación; porque no hay otro nombre bajo el cielo, dado a los hombres, en que podamos ser salvos.',
        reflection:
          'El perdón, la reconciliación con Dios y la vida eterna se reciben por gracia mediante la fe en Jesucristo.',
      },
      {
        title: 'Cristo santifica',
        verseRef: '1 Corintios 1:30 (RVR1960)',
        verseText:
          'Mas por él estáis vosotros en Cristo Jesús, el cual nos ha sido hecho por Dios sabiduría, justificación, santificación y redención.',
        reflection:
          'El Espíritu Santo forma nuestro carácter cada día con integridad, paciencia y amor en el hogar y el trabajo.',
      },
      {
        title: 'Cristo sana',
        verseRef: 'Santiago 5:15 (RVR1960)',
        verseText:
          'Y la oración de fe salvará al enfermo, y el Señor lo levantará; y si hubiere cometido pecados, le serán perdonados.',
        reflection:
          'Oramos con fe por sanidad física, alivio emocional y restauración espiritual para quienes atraviesan enfermedad o duelo.',
      },
      {
        title: 'Cristo viene por segunda vez',
        verseRef: 'Hechos 1:11 (RVR1960)',
        verseText:
          'Este mismo Jesús, que ha sido tomado de vosotros al cielo, así vendrá como le habéis visto ir al cielo.',
        reflection:
          'Servimos a Lima y a las naciones con esperanza activa mientras aguardamos el regreso visible del Señor.',
      },
    ] as GospelPillar[],
  },

  pastoralQuotes: {
    title: 'Palabras de nuestro equipo pastoral',
    subtitle:
      'Convicciones sencillas que orientan la predicación y el cuidado mutuo en la congregación.',
    items: [
      {
        id: 'quote-1',
        quote:
          'Somos una familia redimida donde la gracia de Jesús y la presencia del Espíritu restauran cada historia.',
        author: 'Pr. Daniel Mendoza',
        role: 'Pastor principal',
      },
      {
        id: 'quote-2',
        quote:
          'Cuando abrimos la Escritura en casa y oramos unos por otros, el llamado de Mateo 28:19 cobra sentido en nuestros hogares y vecindarios.',
        author: 'Pra. Elena Valverde',
        role: 'Pastora de familias y discipulado',
      },
      {
        id: 'quote-3',
        quote:
          'Anunciar el evangelio en Lima con servicio humilde y alegría cotidiana es la manera más clara de mostrar el amor de Cristo.',
        author: 'Pr. Andrés Cárdenas',
        role: 'Pastor de jóvenes y misiones',
      },
    ] as PastoralQuote[],
  },

  ministries: {
    title: 'Ministerios para cada etapa',
    subtitle:
      'La fe crece cuando se comparte de cerca. Elige un espacio según tus horarios y etapa de vida.',
    items: [
      {
        id: 'small-groups',
        name: 'Grupos pequeños en casas',
        summary:
          'Reuniones semanales en hogares de Ate, Santa Anita y distritos cercanos para estudiar la Biblia y orar en confianza.',
        schedule: 'Martes, jueves y viernes · 7:30 PM a 9:00 PM',
        location: 'Hogares anfitriones en Ate, Santa Anita y distritos cercanos',
        leader: 'Coord. Mateo y Lucía Paredes',
        contactReason: 'Consulta general',
        prefillMessage:
          'Hola, deseo conocer qué grupo pequeño en casas de IEPJ queda más cerca de mi distrito.',
      },
      {
        id: 'kids',
        name: 'IEPJ Kids',
        summary:
          'Enseñanza bíblica creativa, música y juegos seguros por edades (2 a 4, 5 a 7 y 8 a 11 años) durante los cultos dominicales.',
        schedule: 'Domingos · 9:00 AM (ayuno) y 10:30 AM (servicio normal)',
        location: 'Templo central, 2do piso',
        leader: 'Coord. Sofía Huamán',
        contactReason: 'Consulta general',
        prefillMessage: 'Hola, quiero recibir información sobre IEPJ Kids para mis hijos.',
      },
      {
        id: 'youth',
        name: 'Jóvenes y adolescentes',
        summary:
          'Amistad sana, adoración, talleres vocacionales y estudio bíblico para estudiantes de secundaria y universidad.',
        schedule: 'Sábados · 7:30 PM a 10:30 PM',
        location: 'Templo central, Ate - Santa Anita',
        leader: 'Pr. Andrés Cárdenas',
        contactReason: 'Consulta general',
        prefillMessage:
          'Hola, me gustaría sumarme a las reuniones de jóvenes y adolescentes de IEPJ.',
      },
      {
        id: 'prayer',
        name: 'Oración e intercesión',
        summary:
          'Equipo que ora cada semana por las familias de la congregación, los enfermos, Lima y la obra misionera.',
        schedule: 'Lunes · 7:30 PM a 8:30 PM',
        location: 'Templo central, Ate - Santa Anita',
        leader: 'Diác. Rosa Chávez',
        contactReason: 'Petición de oración',
        prefillMessage:
          'Hola, deseo compartir un motivo de oración o unirme al equipo de intercesión.',
      },
      {
        id: 'social',
        name: 'Acción social y misiones',
        summary:
          'Apoyo alimentario a familias vulnerables, campañas médicas trimestrales y respaldo a congregaciones en la sierra y selva del Perú.',
        schedule: 'Primer y tercer sábado del mes · 8:30 AM',
        location:
          'Punto de encuentro en el templo, Urb. Zavaleta, Av. Los Virreyes Mz. B Lote 13, 2do piso',
        leader: 'Coord. Javier Salazar',
        contactReason: 'Consulta general',
        prefillMessage:
          'Hola, me interesa participar como voluntario en acción social y misiones.',
      },
      {
        id: 'counseling',
        name: 'Consejería familiar',
        summary:
          'Acompañamiento pastoral confidencial para matrimonios, padres, jóvenes y personas en momentos de duelo o decisiones difíciles.',
        schedule: 'Martes a viernes · Previa cita (presencial o virtual)',
        location: 'Oficina pastoral, Ate - Santa Anita',
        leader: 'Pra. Elena Valverde',
        contactReason: 'Consejería pastoral',
        prefillMessage:
          'Hola, quisiera agendar una conversación confidencial de consejería familiar.',
      },
    ] as MinistryItem[],
  },

  events: {
    title: 'Próximos eventos',
    subtitle:
      'Encuentros abiertos en nuestro templo de Ate - Santa Anita para compartir la Palabra y servir al vecindario.',
    items: [
      {
        id: 'evt-bienvenida',
        dateBadge: 'Domingo 6 de diciembre',
        monthShort: 'DIC',
        dayNumber: '06',
        title: 'Desayuno de bienvenida para nuevos visitantes',
        time: 'Al finalizar el servicio dominical',
        location: 'Salón comedor junto al patio principal',
        description:
          'Conversación informal con café y bocaditos para conocer al equipo pastoral y resolver tus dudas.',
        spotsNote: 'Ingreso libre · Cupo para 30 personas',
      },
      {
        id: 'evt-familias',
        dateBadge: 'Sábado 12 de diciembre',
        monthShort: 'DIC',
        dayNumber: '12',
        title: 'Taller para matrimonios y padres: hogares con paz',
        time: '5:00 PM a 7:30 PM',
        location: 'Auditorio principal · Incluye cuidado de niños',
        description:
          'Herramientas prácticas y bíblicas sobre comunicación diaria, manejo del tiempo en casa y crianza.',
        spotsNote: 'Inscripción gratuita · Material impreso incluido',
      },
      {
        id: 'evt-navidad',
        dateBadge: 'Domingo 20 de diciembre',
        monthShort: 'DIC',
        dayNumber: '20',
        title: 'Noche de alabanza y campaña solidaria en Ate - Santa Anita',
        time: '6:30 PM a 8:30 PM',
        location:
          'Templo central, Urb. Zavaleta, Av. Los Virreyes Mz. B Lote 13, 2do piso',
        description:
          'Celebración musical abierta para vecinos y familiares, acompañada de la entrega de canastas solidarias a 60 hogares.',
        spotsNote: 'Evento abierto para toda la familia',
      },
    ] as ChurchEvent[],
  },

  mediaBanner: {
    title: 'Escucha las prédicas dominicales',
    subtitle:
      'Si no puedes asistir al templo o deseas repasar la enseñanza de la semana, transmitimos cada domingo en vivo y publicamos las series en YouTube.',
    latestSermon: {
      series: 'Serie: Id y haced discípulos',
      title: 'Una esperanza firme en tiempos de incertidumbre',
      scripture: 'Hebreos 6:19 · Mateo 28:19-20',
      preacher: 'Pr. Daniel Mendoza',
      duration: '42 min',
      dateLabel: 'Domingo pasado',
      youtubeUrl: 'https://www.youtube.com/@iepjlima',
    },
    channelUrl: 'https://www.youtube.com/@iepjlima',
  },

  discipleship: {
    title: 'Materiales de discipulado',
    subtitle:
      'Recorre las Escrituras con guías prácticas ordenadas por etapa, de forma personal o junto a un mentor de la iglesia.',
    levels: ['Todos', 'Primer nivel', 'Segundo nivel', 'Tercer nivel'] as DiscipleshipLevel[],
    materials: [
      {
        id: 'disc-1',
        level: 'Primer nivel',
        title: 'Primeros pasos en la fe',
        sessions: '6 sesiones semanales',
        format: 'Guía impresa y PDF',
        description:
          'El centro del evangelio, la seguridad de la salvación, cómo leer la Biblia con provecho y hábitos de oración.',
      },
      {
        id: 'disc-2',
        level: 'Primer nivel',
        title: 'Conociendo a Jesús en el Evangelio de Marcos',
        sessions: '8 sesiones semanales',
        format: 'Cuaderno de estudio',
        description:
          'Lectura guiada por la vida, los milagros y la compasión de Jesús, pensada para quienes se acercan por primera vez.',
      },
      {
        id: 'disc-3',
        level: 'Segundo nivel',
        title: 'Vida en el Espíritu y doctrina bíblica',
        sessions: '8 sesiones semanales',
        format: 'Manual de grupo pequeño',
        description:
          'La obra del Espíritu Santo, la santidad cotidiana, los dones espirituales y el servicio en la congregación.',
      },
      {
        id: 'disc-4',
        level: 'Segundo nivel',
        title: 'Hogar, matrimonio y finanzas con sabiduría',
        sessions: '6 sesiones semanales',
        format: 'Guía práctica familiar',
        description:
          'Principios bíblicos aplicados al cuidado del hogar, la mayordomía responsable y decisiones cotidianas.',
      },
      {
        id: 'disc-5',
        level: 'Tercer nivel',
        title: 'Liderazgo de servicio y discipulado relacional',
        sessions: '10 sesiones semanales',
        format: 'Manual de mentores',
        description:
          'Preparación para acompañar a otros creyentes y guiar grupos pequeños en hogares con integridad.',
      },
      {
        id: 'disc-6',
        level: 'Tercer nivel',
        title: 'La Gran Comisión y misión en la ciudad',
        sessions: '8 sesiones semanales',
        format: 'Guía avanzada',
        description:
          'El propósito misionero en la Escritura y cómo compartir el evangelio con claridad y respeto en Lima.',
      },
    ] as DiscipleshipMaterial[],
  },

  generosity: {
    title: 'Diezmos y ofrendas',
    subtitle:
      'Si nos visitas por primera vez, eres nuestro invitado y no hay ninguna obligación de ofrendar. Para los miembros de IEPJ, la generosidad sostiene la obra local, el cuidado pastoral y la acción social en Lima.',
    yapePlin: {
      label: 'Yape / Plin oficial',
      holder: 'Iglesia Evangélica Pentecostal de Jesucristo (IEPJ)',
      numberDisplay: '984 512 390',
      numberRaw: '984512390',
      qrAvailabilityNote:
        'El código QR impreso está disponible en secretaría y en las mesas de bienvenida cada domingo.',
    },
    accounts: [
      {
        id: 'bcp-soles',
        bank: 'BCP, Cuenta corriente soles (S/)',
        currency: 'Soles (PEN)',
        accountNumber: '193-2648910-0-42',
        cci: '002-193-002648910042-15',
      },
      {
        id: 'bbva-soles',
        bank: 'BBVA, Cuenta recaudadora soles (S/)',
        currency: 'Soles (PEN)',
        accountNumber: '0011-0184-0100048291',
        cci: '011-184-000100048291-64',
      },
    ] as BankAccount[],
    transparencyNote:
      'Los informes financieros anuales están disponibles en secretaría para toda la congregación. Para constancias de donación, escribe a tesoreria@iepjlima.org.',
  },

  location: {
    title: 'Cómo llegar y contacto pastoral',
    addressLine: 'Urb. Zavaleta, Av. Los Virreyes Mz. B Lote 13, 2do piso · Ate - Santa Anita, Lima',
    reference: 'Referencia: a media cuadra de la ex-fábrica Surge.',
    parkingNote:
      'Acceso en 2do piso sobre Av. Los Virreyes, Urb. Zavaleta (Ate - Santa Anita).',
    officeHours: 'Atención pastoral: martes a viernes, 9:30 AM a 5:30 PM',
    coordinates: { lat: -12.0878, lng: -77.0338 },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Urb.+Zavaleta+Av.+Los+Virreyes+Mz.+B+Lote+13+Ate+Santa+Anita+Lima+Peru',
    wazeUrl:
      'https://waze.com/ul?q=Av.+Los+Virreyes+Urb.+Zavaleta+Ate+Santa+Anita+Lima&navigate=yes',
    contactReasons: [
      'Petición de oración',
      'Información de discipulado',
      'Consejería pastoral',
      'Consulta general',
    ] as ContactReason[],
  },

  privacyPolicy: {
    title: 'Política de Privacidad y Protección de Datos Personales',
    lawReference: 'Conforme a la Ley N.° 29733 y su Reglamento (D.S. N.° 003-2013-JUS)',
    lastUpdated: 'Actualizado para Lima, Perú',
    sections: [
      {
        heading: '1. Titular del banco de datos',
        body: 'La Iglesia Evangélica Pentecostal de Jesucristo (IEPJ), con domicilio en Urb. Zavaleta, Av. Los Virreyes Mz. B Lote 13, 2do piso, Ate - Santa Anita, Lima, es responsable del tratamiento confidencial de los datos personales que brindas voluntariamente en este sitio web.',
      },
      {
        heading: '2. Finalidad del tratamiento',
        body: 'Usamos tu nombre, celular y correo (opcional) únicamente para coordinar tu primera visita dominical, brindarte orientación pastoral, entregarte guías de discipulado o responder tus consultas. Nunca vendemos ni cedemos tus datos a terceros.',
      },
      {
        heading: '3. Protección de datos sensibles en peticiones de oración',
        body: 'Las peticiones de oración pueden incluir datos sensibles sobre salud, familia o convicciones religiosas. Reciben trato confidencial y solo son leídas por el equipo pastoral acreditado.',
      },
      {
        heading: '4. Derechos ARCO y revocación del consentimiento',
        body: 'Puedes ejercer en cualquier momento tus derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO) o solicitar la eliminación de tus datos escribiendo a contacto@iepjlima.org o al WhatsApp +51 984 512 390.',
      },
    ],
  },

  socials: [
    { name: 'YouTube', href: 'https://www.youtube.com/@iepjlima' },
    { name: 'Instagram', href: 'https://www.instagram.com/iepjlima' },
    { name: 'Facebook', href: 'https://www.facebook.com/iepjlima' },
  ],
} as const;

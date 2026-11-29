export type Language = 'en' | 'fr' | 'ar'

export type InquiryIntent = 'sponsor' | 'fight' | 'collab'

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  objectPosition: string
  aspectClass: string
  tag: {
    en: string
    fr: string
    ar: string
  }
  caption: {
    en: string
    fr: string
    ar: string
  }
}

export interface TrainingDiscipline {
  id: string
  code: string
  title: {
    en: string
    fr: string
    ar: string
  }
  focus: {
    en: string
    fr: string
    ar: string
  }
  detail: {
    en: string
    fr: string
    ar: string
  }
  status: {
    en: string
    fr: string
    ar: string
  }
  reelUrl?: string
}

export const FIGHTER_PROFILE = {
  fullName: 'Iyed Omri',
  alias: 'IYVER',
  handle: '@iyed._.omri',
  age: 18,
  record: '8–0',
  recordNote: {
    en: 'Amateur Boxing Record',
    fr: 'Palmarès Boxe Amateur',
    ar: 'سجل ملاكمة الهواة',
  },
  currentWeight: '63 kg',
  divisionRange: {
    en: 'Lightweight – Welterweight',
    fr: 'Poids Légers – Welters',
    ar: 'الوزن الخفيف – الوسط',
  },
  height: '184 cm',
  heightImperial: "6'0.5\"",
  reach: '187 cm',
  reachImperial: '73.6"',
  stance: {
    en: 'Southpaw · Switch-Hitter',
    fr: 'Fausse Patte · Switch-Hitter',
    ar: 'أعسر · تبديل الوضعيات',
  },
  style: {
    en: 'Boxer-Puncher',
    fr: 'Boxeur-Puncheur',
    ar: 'ملاكم تكتيكي وقوي الضربات',
  },
  experience: {
    en: 'Boxing & Combat Sports Competitor',
    fr: 'Compétiteur Boxe & Sports de Combat',
    ar: 'منافس في الملاكمة ورياضات القتال',
  },
  coachingTransparency: {
    en: 'Former Coach, Foussana Boxing Team (1 year) · Practical coaching experience (not formally certified)',
    fr: 'Ancien Coach, Équipe de Boxe de Foussana (1 an) · Expérience pratique sans certification officielle',
    ar: 'مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة) · خبرة تدريبية عملية دون شهادة تدريب رسمية',
  },
  city: 'Monastir',
  country: 'Tunisia',
  team: {
    en: 'Monastir Team · Tunisia',
    fr: 'Équipe de Monastir · Tunisie',
    ar: 'فريق المنستير · تونس',
  },
  education: {
    en: '1st-Year Computer Science Student',
    fr: 'Étudiant en 1re année Informatique',
    ar: 'طالب سنة أولى علوم الحاسوب',
  },
  languages: [
    { code: 'AR', name: { en: 'Arabic', fr: 'Arabe', ar: 'العربية' }, level: { en: 'Native', fr: 'Langue maternelle', ar: 'اللغة الأم' } },
    { code: 'FR', name: { en: 'French', fr: 'Français', ar: 'الفرنسية' }, level: { en: 'Fluent', fr: 'Courant', ar: 'طلاقة' } },
    { code: 'EN', name: { en: 'English', fr: 'Anglais', ar: 'الإنجليزية' }, level: { en: 'Fluent', fr: 'Courant', ar: 'طلاقة' } },
    { code: 'DE', name: { en: 'German', fr: 'Allemand', ar: 'الألمانية' }, level: { en: 'Basic', fr: 'Notions', ar: 'أساسيات' } },
  ],
  // Note: User typed iyedomri922@gmaim.com; normalized to @gmail.com in demo. Verify before moving to main.
  email: 'iyedomri922@gmail.com',
  whatsappDisplay: '+216 21 442 928',
  whatsappDigits: '21621442928',
  socials: {
    instagram: {
      handle: '@iyed._.omri',
      url: 'https://www.instagram.com/iyed._.omri/',
    },
    tiktok: {
      handle: '@iyed._.omri',
      url: 'https://www.tiktok.com/@iyed._.omri',
    },
    github: {
      handle: '@iyedomri',
      url: 'https://github.com/iyedomri',
    },
  },
} as const

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'bw-guard',
    src: '/images/iyed-bw-guard.jpg',
    alt: 'Iyed Omri in high boxing guard wearing Everlast gloves inside the ring',
    objectPosition: '50% 20%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'RING FOCUS',
      fr: 'CONCENTRATION',
      ar: 'تركيز الحلبة',
    },
    caption: {
      en: 'High guard and composure at 184 cm.',
      fr: 'Garde haute et sang-froid pour 184 cm.',
      ar: 'حراسة عالية وهدوء بطول 184 سم.',
    },
  },
  {
    id: 'ring-ropes',
    src: '/images/iyed-ring-ropes.jpg',
    alt: 'Iyed Omri resting on blue ring ropes between sparring rounds with green hand wraps',
    objectPosition: '50% 25%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'BETWEEN ROUNDS',
      fr: 'ENTRE LES ROUNDS',
      ar: 'بين الجولات',
    },
    caption: {
      en: '63 kg conditioning with 187 cm reach.',
      fr: 'Conditionné à 63 kg avec 187 cm d’allonge.',
      ar: 'جاهزية في وزن 63 كغ ومدى 187 سم.',
    },
  },
  {
    id: 'ring-corner',
    src: '/images/iyed-ring-corner.jpg',
    alt: 'Iyed Omri standing in the yellow ring corner in training apparel',
    objectPosition: '50% 22%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'CORNER PRESENCE',
      fr: 'PRÉSENCE AU COIN',
      ar: 'حضور في الزاوية',
    },
    caption: {
      en: 'Training discipline in the corner.',
      fr: 'Discipline d’entraînement dans le coin.',
      ar: 'انضباط التدريب في الزاوية.',
    },
  },
  {
    id: 'gym-guard',
    src: '/images/iyed-gym-guard.jpg',
    alt: 'Iyed Omri wrapped hands up in tight guard inside boxing ring',
    objectPosition: '50% 35%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'GYM WORK',
      fr: 'TRAVAIL EN SALLE',
      ar: 'العمل في الصالة',
    },
    caption: {
      en: 'Daily gym sessions—wraps, rounds, fundamentals.',
      fr: 'Séances quotidiennes—bandages, rounds et bases.',
      ar: 'حصص يومية—أربطة، جولات وأساسيات.',
    },
  },
]

export const TRAINING_DISCIPLINES: TrainingDiscipline[] = [
  {
    id: 'shadowboxing',
    code: '01',
    title: {
      en: 'Shadowboxing & Footwork',
      fr: 'Shadowboxing & Déplacements',
      ar: 'الملاكمة الهوائية وحركة القدمين',
    },
    focus: {
      en: 'Southpaw Angles · Switch Transitions',
      fr: 'Angles Gaucher · Transitions Switch',
      ar: 'زوايا الأعسر · تبديل الوضعية',
    },
    detail: {
      en: 'Rhythm, balance, defensive slips, and seamless stance shifts practiced deliberately at fight pace.',
      fr: 'Rythme, équilibre, esquives et changements de garde travaillés à allure réelle.',
      ar: 'الإيقاع، التوازن، المراوغة الدفاعية وتبديل الوضعية بسرعة النزال.',
    },
    status: {
      en: 'Posted on IG / TikTok',
      fr: 'Publié sur IG / TikTok',
      ar: 'منشور على IG / TikTok',
    },
  },
  {
    id: 'bagwork',
    code: '02',
    title: {
      en: 'Heavy Bag Rounds',
      fr: 'Rounds au Sac Lourd',
      ar: 'جولات كيس الملاكمة',
    },
    focus: {
      en: '187 cm Reach Control · Combinations',
      fr: 'Contrôle d’Allonge 187 cm · Enchaînements',
      ar: 'استغلال مدى 187 سم · تركيبات هجومية',
    },
    detail: {
      en: 'Long-range jabs, crisp body-head hooks, and maintaining leverage from the outside at 63 kg.',
      fr: 'Jabs longs, enchaînements corps-tête et frappe à distance à 63 kg.',
      ar: 'لكمات مستقيمة بعيدة المدى وتركيبات للجسم والرأس في وزن 63 كغ.',
    },
    status: {
      en: 'Documented in Training',
      fr: 'Documenté à l’entraînement',
      ar: 'موثق من التدريبات',
    },
  },
  {
    id: 'padwork',
    code: '03',
    title: {
      en: 'Padwork & Timing',
      fr: 'Pattes d’Ours & Timing',
      ar: 'البادز والتوقيت',
    },
    focus: {
      en: 'Coach-Led Drills · Counter Speed',
      fr: 'Travail avec Coach · Vitesse de Contre',
      ar: 'تمارين مع المدرب · سرعة الرد',
    },
    detail: {
      en: 'Sharp combinations, defensive exits, and reactive counters under coach supervision.',
      fr: 'Combinaisons rapides, sorties défensives et contres sous supervision du coach.',
      ar: 'تركيبات سريعة وخروج دفاعي وردود فعل تحت إشراف المدرب.',
    },
    status: {
      en: 'Active Camp Footage',
      fr: 'Vidéos de préparation',
      ar: 'لقطات التحضير',
    },
  },
  {
    id: 'sparring',
    code: '04',
    title: {
      en: 'Live Sparring',
      fr: 'Sparring Appuyé',
      ar: 'السبارينغ المباشر',
    },
    focus: {
      en: 'Composure · Distance Management',
      fr: 'Sang-froid · Gestion de Distance',
      ar: 'الهدوء · إدارة المسافة',
    },
    detail: {
      en: 'Testing ring IQ, guard discipline, and switch-hitting adjustments against varied styles.',
      fr: 'Mise en application du QI boxe, de la garde et des ajustements face à divers styles.',
      ar: 'اختبار الذكاء القتالي، الحراسة والتأقلم مع مختلف الأساليب.',
    },
    status: {
      en: 'Gym Sessions',
      fr: 'Sessions en salle',
      ar: 'حصص في النادي',
    },
  },
]

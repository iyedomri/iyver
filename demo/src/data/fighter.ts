export type Language = 'en' | 'fr' | 'ar'

export type InquiryIntent = 'sponsor' | 'fight' | 'coaching' | 'appearance'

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

export const FIGHTER_PROFILE = {
  fullName: 'Iyed Omri',
  alias: 'IYVER',
  handle: '@iyed._.omri',
  age: 18,
  record: '8–0',
  recordNote: {
    en: 'Undefeated Amateur Prospect',
    fr: 'Espoir Amateur Invaincu',
    ar: 'ملاكم هاوٍ بلا هزيمة',
  },
  currentWeight: '63 kg',
  divisionRange: {
    en: 'Lightweight – Welterweight',
    fr: 'Poids Légers – Welters',
    ar: 'الوزن الخفيف – الوسط',
  },
  height: '183 cm',
  heightImperial: "6'0\"",
  reach: '184 cm',
  reachImperial: '72.4"',
  stance: {
    en: 'Southpaw · Switch-Hitter',
    fr: 'Fausse Patte · Switch-Hitter',
    ar: 'أعسر (Southpaw) · تبديل الوضعيات',
  },
  style: {
    en: 'Boxer-Puncher',
    fr: 'Boxeur-Puncheur',
    ar: 'ملاكم تكتيكي وقوي الضربات',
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
  // Note: User typed iyedomri922@gmaim.com; normalized to @gmail.com in demo for testing. Verify before moving to main.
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
    alt: 'Iyed Omri in high boxing guard wearing Everlast gloves in monochrome lighting',
    objectPosition: '50% 20%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'RING FOCUS',
      fr: 'CONCENTRATION',
      ar: 'تركيز الحلبة',
    },
    caption: {
      en: 'High guard, sharp eyes, southpaw range.',
      fr: 'Garde haute, regard vif, allonge de gaucher.',
      ar: 'حراسة عالية، تركيز حاد، ومدى أعسر.',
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
      en: 'Conditioned at 63 kg with 183 cm frame.',
      fr: 'Affûté à 63 kg pour 183 cm.',
      ar: 'جاهزية بدنية في وزن 63 كغ بطول 183 سم.',
    },
  },
  {
    id: 'ring-corner',
    src: '/images/iyed-ring-corner.jpg',
    alt: 'Iyed Omri standing in the yellow ring corner backlit in training apparel',
    objectPosition: '50% 22%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'CORNER PRESENCE',
      fr: 'PRÉSENCE AU COIN',
      ar: 'حضور في الزاوية',
    },
    caption: {
      en: 'Calm under the lights before the bell.',
      fr: 'Calme sous les projecteurs avant le gong.',
      ar: 'هدوء تحت الأضواء قبل قرع الجرس.',
    },
  },
  {
    id: 'gym-guard',
    src: '/images/iyed-gym-guard.jpg',
    alt: 'Iyed Omri wrapped hands up in tight peekaboo guard inside boxing ring',
    objectPosition: '50% 35%',
    aspectClass: 'aspect-[3/4]',
    tag: {
      en: 'RAW WORK',
      fr: 'TRAVAIL BRUT',
      ar: 'تدريب حقيقي',
    },
    caption: {
      en: 'No shortcuts. Just rounds, sweat, and craft.',
      fr: 'Aucun raccourci. Rounds, sueur et maîtrise.',
      ar: 'لا طرق مختصرة. جولات وعرق وإتقان.',
    },
  },
]

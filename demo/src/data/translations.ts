import type { InquiryIntent, Language } from './fighter'

export interface TranslationContent {
  nav: {
    tape: string
    story: string
    training: string
    sponsors: string
    support: string
    contact: string
    cta: string
  }
  hero: {
    statusBadge: string
    akaLabel: string
    subtitle: string
    quote: string
    primaryCta: string
    secondaryCta: string
    pressKitCta: string
    statLabels: {
      record: string
      weight: string
      frame: string
      stance: string
    }
    photoBadgeTop: string
    photoBadgeBottom: string
  }
  quickLinks: {
    heading: string
    items: Array<{
      id: string
      eyebrow: string
      title: string
      desc: string
      actionLabel: string
      targetSection: string
      intent?: InquiryIntent
      externalUrl?: string
    }>
  }
  tape: {
    eyebrow: string
    title: string
    subtitle: string
    edgeCalloutTitle: string
    edgeCalloutBody: string
    bottomNote: string
    specs: Array<{ label: string; value: string; highlight?: boolean }>
  }
  story: {
    eyebrow: string
    title: string
    intro: string
    quoteTitle: string
    quoteBody: string
    tabs: Array<{
      id: string
      number: string
      title: string
      heading: string
      body: string
      points: string[]
    }>
  }
  gallery: {
    eyebrow: string
    title: string
    subtitle: string
    pressButton: string
    showcaseEyebrow: string
    showcaseTitle: string
    showcaseSubtitle: string
    showcaseCta: string
  }
  sponsors: {
    eyebrow: string
    title: string
    subtitle: string
    honestBadge: string
    honestTitle: string
    honestBody: string
    pillarsTitle: string
    pillars: Array<{ title: string; desc: string }>
    waysTitle: string
    ways: Array<{
      id: string
      code: string
      name: string
      tagline: string
      points: string[]
      cta: string
    }>
  }
  support: {
    eyebrow: string
    title: string
    subtitle: string
    transparencyBadge: string
    transparencyNote: string
    services: Array<{
      id: string
      number: string
      title: string
      scope: string
      desc: string
      includes: string[]
      cta: string
      intent: InquiryIntent
    }>
  }
  beyond: {
    eyebrow: string
    title: string
    csTitle: string
    csBody: string
    csCta: string
    langTitle: string
    langBody: string
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    handoffNote: string
    intents: Array<{ id: InquiryIntent; label: string; placeholderTopic: string }>
    form: {
      nameLabel: string
      namePlaceholder: string
      orgLabel: string
      orgPlaceholder: string
      topicLabel: string
      messageLabel: string
      messagePlaceholder: string
      whatsappBtn: string
      emailBtn: string
      copyMsgBtn: string
      copiedFeedback: string
    }
    directTitle: string
    directNote: string
    copyEmailBtn: string
  }
  mediaKit: {
    title: string
    subtitle: string
    printBtn: string
    copyBtn: string
    copiedBtn: string
    closeBtn: string
    bioLabel: string
    bioSummary: string
    backgroundLabel: string
    backgroundItems: string[]
    lookingForLabel: string
    lookingForItems: string[]
  }
  footer: {
    tagline: string
    demoNote: string
    rights: string
  }
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      tape: 'Tale of the Tape',
      story: 'Journey',
      training: 'Training & Media',
      sponsors: 'Partnerships',
      support: 'Coaching & Collab',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    hero: {
      statusBadge: 'TUNISIAN AMATEUR BOXER · 8–0 · MONASTIR · DEVELOPING PROSPECT',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle:
        '18-Year-Old Southpaw / Switch-Hitter · 63 kg · Boxing & Multi-Combat Competitor · CS Student',
      quote:
        '“I box for boxing—because inside the ring you feel what it truly means to be alive: fear, joy, pain, and life right on the edge.”',
      primaryCta: 'Partnerships & Support',
      secondaryCta: 'Training & Media',
      pressKitCta: 'Athlete Media Sheet',
      statLabels: {
        record: 'AMATEUR RECORD',
        weight: 'CURRENT WEIGHT',
        frame: 'HEIGHT / REACH',
        stance: 'SWITCH SOUTHPAW',
      },
      photoBadgeTop: 'TUNISIA · 63 KG',
      photoBadgeBottom: '184 CM · 187 CM REACH',
    },
    quickLinks: {
      heading: 'Direct Bio Hub — Choose Where To Start',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / BRANDS & SUPPORT',
          title: 'Equipment & Sponsorships',
          desc: 'Back a grounded 18-year-old prospect building openly through daily training & content.',
          actionLabel: 'Explore Collaboration',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / PROMOTERS & GYMS',
          title: 'Bouts & Sparring Camps',
          desc: 'Available at 63 kg (Lightweight–Welterweight) for amateur bouts & competitive sparring.',
          actionLabel: 'Send Fight Inquiry',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-training',
          eyebrow: '03 / FOOTAGE & WORK',
          title: 'Training & Technique Archive',
          desc: 'See how I work: shadowboxing, heavy bag, padwork, sparring, and gym documentation.',
          actionLabel: 'View Showcase',
          targetSection: '#gallery',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / OFF THE CANVAS',
          title: 'CS Projects on GitHub',
          desc: '1st-year Computer Science student sharing software work at github.com/iyedomri.',
          actionLabel: 'Open GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'VERIFIED ATHLETE SPECS',
      title: 'TALE OF THE TAPE',
      subtitle: 'Accurate physical measurements, competitive background, and current training profile.',
      edgeCalloutTitle: 'Long Frame at 63 kg (184 cm / 187 cm Reach)',
      edgeCalloutBody:
        'At 184 cm tall with a 187 cm reach fighting at 63 kg (Lightweight–Welterweight), distance control and southpaw/switch-hitting angles are core tactical strengths.',
      bottomNote:
        '184 cm height · 187 cm reach · 63 kg current weight · Active amateur training under coaching in Monastir, Tunisia.',
      specs: [
        { label: 'Full Name', value: 'Iyed Omri', highlight: true },
        { label: 'Handle / Brand', value: 'IYVER (@iyed._.omri)' },
        { label: 'Age', value: '18 Years Old' },
        { label: 'Amateur Record', value: '8 – 0', highlight: true },
        { label: 'Current Weight', value: '63 kg (Light – Welterweight)' },
        { label: 'Height', value: '184 cm (6\'0.5")', highlight: true },
        { label: 'Reach', value: '187 cm (73.6")', highlight: true },
        { label: 'Stance', value: 'Southpaw · Switch-Hitter' },
        { label: 'Fighting Style', value: 'Boxer-Puncher' },
        { label: 'Competition Background', value: 'Boxing & Other Combat Sports' },
        { label: 'Training Base', value: 'Monastir Team · Tunisia' },
        { label: 'Coaching Background', value: 'Former Coach, Foussana Boxing Team (1 year)' },
      ],
    },
    story: {
      eyebrow: 'THE WORK & THE CLIMB',
      title: 'HONEST FOUNDATION, HIGH AMBITION',
      intro:
        'No invented belts and no inflated titles. I am a developing Tunisian amateur boxer with an 8–0 record, experience across boxing and other combat sports, and a relentless commitment to earning every step forward.',
      quoteTitle: 'WHY I BOX',
      quoteBody:
        '“I don’t step into the ring for attention. I box because it strips everything down to truth—fear, joy, pain, and what it means to be alive.”',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'Background',
          heading: '8–0 in Boxing + Multi-Combat & Team Coaching Experience',
          body: 'Competing in both boxing and other combat sports shaped my composure under pressure. At 18, I continue training under my coach in Monastir and bring hands-on coaching experience as Former Coach, Foussana Boxing Team (1 year).',
          points: [
            '8–0 amateur boxing record',
            'Experience competing in boxing & other combat sports',
            'Former Coach, Foussana Boxing Team (1 year)',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'Style',
          heading: '184 cm Length · 187 cm Reach · Switch Angles',
          body: 'Fighting at 63 kg with a 184 cm frame and 187 cm reach lets me manage range from a southpaw base, switch stances to disrupt rhythm, and sit down on sharp boxer-puncher combinations.',
          points: [
            'Primary Southpaw with active switch-hitting transitions',
            '187 cm wingspan at 63 kg',
            'Boxer-puncher focus: distance first, crisp counters inside',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'Beyond Ring',
          heading: 'Computer Science Student & 4-Language Athlete',
          body: 'Off the canvas, I am a first-year Computer Science student building projects on GitHub (@iyedomri) and communicating in Arabic, French, English, and basic German.',
          points: [
            '1st-year Computer Science student (@iyedomri)',
            'Arabic, French, English & basic German',
            'Consistent, transparent training documentation',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'TRAINING & TECHNIQUE ARCHIVE',
      title: 'DOCUMENTED WORK',
      subtitle:
        'Photos from training and ring sessions. Tap any image to view full size, or review my four core training pillars below.',
      pressButton: 'Open 1-Page Media Sheet',
      showcaseEyebrow: 'TECHNIQUE & CONDITIONING PILLARS',
      showcaseTitle: 'WHAT I TRAIN & SHARE',
      showcaseSubtitle:
        'Video clips across shadowboxing, bagwork, padwork, and sparring are documented on Instagram & TikTok (@iyed._.omri) as I build toward bigger stages.',
      showcaseCta: 'Watch Clips on Instagram / TikTok',
    },
    sponsors: {
      eyebrow: 'SUPPORT & COLLABORATIONS',
      title: 'GROW WITH AN EMERGING FIGHTER',
      subtitle:
        'I am at the beginning of my journey—looking to earn long-term relationships with gear brands, gyms, nutrition companies, and local supporters through consistent work and honest content.',
      honestBadge: 'EARLY-STAGE TRANSPARENCY',
      honestTitle: 'Real work over empty hype',
      honestBody:
        'Instead of pretending to be an established pro champion, I offer transparency: an active 8–0 amateur building daily in Monastir, documenting real sessions in 4 languages, and looking for partners who value discipline from day one.',
      pillarsTitle: 'What Partners & Supporters Get',
      pillars: [
        {
          title: 'Daily Training Integration',
          desc: 'Gloves, wraps, footwear, and training wear actively tested and filmed in bagwork, padwork, and gym photography.',
        },
        {
          title: 'Multilingual Content',
          desc: 'Short-form training reels and stories on IG & TikTok (@iyed._.omri) in Arabic, French, or English.',
        },
        {
          title: 'Competition Visibility',
          desc: 'Kit placement and honest progress updates across regional bouts, tournaments, and sparring camps.',
        },
        {
          title: 'CS & Brand Reliability',
          desc: 'Clear communication, reliable turnaround, and analytical mindset from a student-athlete.',
        },
      ],
      waysTitle: 'Ways to Collaborate',
      ways: [
        {
          id: 'gear-support',
          code: '01',
          name: 'Gear & Apparel Support',
          tagline: 'Equipment, training kit, or nutrition backing',
          points: [
            'Consistent use during shadowboxing, bagwork, padwork & gym sessions',
            'Tagged IG & TikTok training clips and story documentation (@iyed._.omri)',
            'Credit & link featured directly on this bio page',
          ],
          cta: 'Discuss Gear Support',
        },
        {
          id: 'camp-support',
          code: '02',
          name: 'Competition & Camp Support',
          tagline: 'Supporting travel, sparring camps & tournament prep',
          points: [
            'Help fund tournament registration, travel & camp preparation',
            'Dedicated behind-the-scenes camp documentation',
            'Walkout / corner apparel visibility where permitted',
          ],
          cta: 'Support Competition Prep',
        },
        {
          id: 'brand-collab',
          code: '03',
          name: 'Content & Local Business Collab',
          tagline: 'Custom shoots, gym features & multilingual reels',
          points: [
            'Athletic modeling & sportswear shoots in the ring or gym',
            'Custom short-form video concepts tailored to your product',
            'Direct collaboration without agency middlemen',
          ],
          cta: 'Propose a Collaboration',
        },
      ],
    },
    support: {
      eyebrow: 'COACHING & COLLABORATIONS',
      title: 'COACHING & HOW WE CAN WORK TOGETHER',
      subtitle:
        'Grounded in 1 year as Former Coach, Foussana Boxing Team and active competition. Practical coaching and training support—clearly distinct from holding a formal coaching certification.',
      transparencyBadge: '1 YR TEAM COACHING EXPERIENCE · NOT FORMALLY CERTIFIED',
      transparencyNote:
        'Former Coach, Foussana Boxing Team (1 year) · Active amateur (8–0) · Competed in boxing & other combat sports · Hands-on coaching experience, distinct from formal federation certification.',
      services: [
        {
          id: 'group-basics',
          number: '01',
          title: 'Boxing Coaching & Fundamentals',
          scope: 'Former Coach, Foussana Boxing Team (1 yr)',
          desc: 'Practical 1-on-1 or group-style boxing coaching covering stance, guard discipline, footwork balance, shadowboxing, and bagwork structure.',
          includes: [
            'Stance, jab mechanics, guard & ring footwork',
            'Structured shadowboxing & heavy-bag rounds',
            'Practical coaching experience (distinct from formal certification)',
          ],
          cta: 'Book Boxing Coaching',
          intent: 'collab',
        },
        {
          id: 'peer-feedback',
          number: '02',
          title: 'Fight & Sparring Video Breakdown',
          scope: 'Coaching & Fighter Eye · Online',
          desc: 'Send sparring or bagwork clips for practical coaching notes and fighter observations on spacing, rhythm, and southpaw/orthodox reads.',
          includes: [
            'Actionable coaching notes on distance & timing',
            'Southpaw & switch-stance angle adjustments',
            'Targeted drills to sharpen habits on the bag',
          ],
          cta: 'Request Video Breakdown',
          intent: 'collab',
        },
        {
          id: 'sparring-camps',
          number: '03',
          title: 'Bout Offers & Sparring Rounds',
          scope: '63 kg · Monastir / Travel',
          desc: 'Available for organized amateur bouts, regional tournaments, and disciplined technical sparring camps.',
          includes: [
            '63 kg current weight (Lightweight – Welterweight)',
            'Southpaw / switch-hitter looks for opponents preparing',
            'Serious, respectful camp attitude',
          ],
          cta: 'Send Bout / Sparring Inquiry',
          intent: 'fight',
        },
        {
          id: 'shoots-events',
          number: '04',
          title: 'Athletic Shoots & Gym Collabs',
          scope: 'Media · Apparel · Events',
          desc: 'Available for sportswear campaigns, training content collaborations, gym features, and boxing media appearances.',
          includes: [
            'Ring & gym photography / video shoots',
            'Cross-posted IG & TikTok training collabs',
            'Communication in Arabic, French, English, or basic German',
          ],
          cta: 'Book Shoot / Collab',
          intent: 'collab',
        },
      ],
    },
    beyond: {
      eyebrow: 'DISCIPLINE OFF THE CANVAS',
      title: 'STUDENT-ATHLETE PROFILE',
      csTitle: '1st-Year Computer Science Student',
      csBody:
        'Alongside boxing training, I study Computer Science and build coding projects on GitHub (@iyedomri). Analytical thinking outside the gym pairs directly with studying angles and timing inside it.',
      csCta: 'Explore GitHub (@iyedomri)',
      langTitle: 'Four Languages Across Borders',
      langBody:
        'Able to communicate clearly with coaches, sponsors, and collaborators across North Africa, Europe, and international platforms.',
    },
    contact: {
      eyebrow: 'DIRECT COMMUNICATION',
      title: 'REACH OUT DIRECTLY',
      subtitle:
        'Select your reason for reaching out below. This builder prepares your message and opens WhatsApp or your email app directly.',
      handoffNote:
        'Static bio hub: clicking Send opens a pre-filled WhatsApp chat (+216 21442928) or email draft—no middleman or stored form database.',
      intents: [
        { id: 'sponsor', label: 'Sponsorship & Support', placeholderTopic: 'e.g. Gear Support / Content Collab' },
        { id: 'fight', label: 'Fights & Sparring', placeholderTopic: 'e.g. 63 kg Amateur Bout / Sparring Camp' },
        { id: 'collab', label: 'Coaching & Collabs', placeholderTopic: 'e.g. Boxing Coaching / Video Breakdown / Shoot' },
      ],
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Full name or contact person',
        orgLabel: 'Brand / Gym / Club (Optional)',
        orgPlaceholder: 'Company, gym, or personal inquiry',
        topicLabel: 'Topic',
        messageLabel: 'Message Details',
        messagePlaceholder: 'Share dates, location, idea, or what you are looking for...',
        whatsappBtn: 'Open in WhatsApp',
        emailBtn: 'Open Email Draft',
        copyMsgBtn: 'Copy Text',
        copiedFeedback: 'Copied!',
      },
      directTitle: 'Direct Channels',
      directNote: 'Tap to open or copy immediately.',
      copyEmailBtn: 'Copy Email',
    },
    mediaKit: {
      title: 'ATHLETE PROFILE & MEDIA SHEET',
      subtitle: 'IYED OMRI (IYVER) — FACTUAL ONE-PAGE OVERVIEW',
      printBtn: 'Print / Save PDF',
      copyBtn: 'Copy Summary',
      copiedBtn: 'Copied!',
      closeBtn: 'Close',
      bioLabel: 'VERIFIED PROFILE',
      bioSummary:
        'Iyed Omri (18) is an undefeated (8–0) Tunisian amateur boxer competing at 63 kg (Lightweight–Welterweight) with 184 cm height and 187 cm reach, fighting primarily as a switch-hitting southpaw boxer-puncher. He has competed in both boxing and other combat sports, served as Former Coach, Foussana Boxing Team (1 year) — hands-on coaching experience without formal certification — and studies first-year Computer Science (@iyedomri).',
      backgroundLabel: 'KEY CREDENTIALS & CONTEXT',
      backgroundItems: [
        'Record: 8–0 Amateur · Monastir Team, Tunisia',
        'Specs: 63 kg · 184 cm Height · 187 cm Reach · Southpaw / Switch-Hitter',
        'Combat Background: Boxing + multi-combat-sport competition experience',
        'Coaching Experience: Former Coach, Foussana Boxing Team (1 year) — non-certified',
        'Academics & Languages: 1st-yr CS student · Arabic, French, English, basic German',
      ],
      lookingForLabel: 'OPEN FOR',
      lookingForItems: [
        'Equipment, apparel, nutrition & travel support for amateur competition',
        'Organized amateur bouts & technical sparring camps (63 kg)',
        'Authentic training content collaborations & athletic shoots',
      ],
    },
    footer: {
      tagline: 'IYED OMRI · TUNISIAN AMATEUR BOXER · MONASTIR',
      demoNote: 'DEMO BUILD — REVIEW & TEST BEFORE MAIN DEPLOYMENT',
      rights: 'Built for bio link clarity · @iyed._.omri',
    },
  },

  fr: {
    nav: {
      tape: 'Fiche Technique',
      story: 'Parcours',
      training: 'Entraînement & Médias',
      sponsors: 'Partenariats',
      support: 'Coaching & Collab',
      contact: 'Contact',
      cta: 'Contacter',
    },
    hero: {
      statusBadge: 'BOXEUR AMATEUR TUNISIEN · 8–0 · MONASTIR · PROFIL EN DÉVELOPPEMENT',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle:
        '18 ans · Fausse Patte / Switch-Hitter · 63 kg · Compétiteur Boxe & Sports de Combat · Étudiant Informatique',
      quote:
        '« Je boxe pour l’essence même de la boxe — parce que sur le ring on ressent ce que veut dire être vivant : la peur, la joie, la douleur, sur le fil du rasoir. »',
      primaryCta: 'Partenariats & Soutien',
      secondaryCta: 'Entraînement & Médias',
      pressKitCta: 'Fiche Athlète (1 Page)',
      statLabels: {
        record: 'PALMARÈS AMATEUR',
        weight: 'POIDS ACTUEL',
        frame: 'TAILLE / ALLONGE',
        stance: 'FAUSSE PATTE SWITCH',
      },
      photoBadgeTop: 'TUNISIE · 63 KG',
      photoBadgeBottom: '184 CM · ALLONGE 187 CM',
    },
    quickLinks: {
      heading: 'Accès Direct — Choisissez Votre Sujet',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / MARQUES & SOUTIEN',
          title: 'Équipement & Partenariats',
          desc: 'Soutenez un espoir amateur de 18 ans qui documente son parcours avec transparence.',
          actionLabel: 'Voir les collaborations',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / PROMOTEURS & CLUBS',
          title: 'Combats & Sparrings',
          desc: 'Disponible à 63 kg (Légers–Welters) pour combats amateurs et sparrings.',
          actionLabel: 'Proposer un combat',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-training',
          eyebrow: '03 / TRAVAIL TECHNIQUE',
          title: 'Entraînement & Techniques',
          desc: 'Shadowboxing, sac lourd, pattes d’ours, sparring et photos d’entraînement.',
          actionLabel: 'Voir la vitrine',
          targetSection: '#gallery',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / HORS RING',
          title: 'Projets Code sur GitHub',
          desc: 'Étudiant en 1re année d’informatique partageant ses projets sur github.com/iyedomri.',
          actionLabel: 'Ouvrir GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'MENSURATIONS VÉRIFIÉES',
      title: 'TALE OF THE TAPE',
      subtitle: 'Dimensions exactes, expérience compétitive et profil d’entraînement actuel.',
      edgeCalloutTitle: 'Allonge & Taille à 63 kg (184 cm / 187 cm)',
      edgeCalloutBody:
        'Mesurer 184 cm avec 187 cm d’allonge à 63 kg offre un levier de distance marqué, renforcé par la garde fausse patte et les transitions switch.',
      bottomNote:
        '184 cm · 187 cm d’allonge · 63 kg · Amateur actif encadré par un coach à Monastir, Tunisie.',
      specs: [
        { label: 'Nom Complet', value: 'Iyed Omri', highlight: true },
        { label: 'Pseudo / Compte', value: 'IYVER (@iyed._.omri)' },
        { label: 'Âge', value: '18 ans' },
        { label: 'Palmarès Amateur', value: '8 – 0', highlight: true },
        { label: 'Poids Actuel', value: '63 kg (Légers – Welters)' },
        { label: 'Taille', value: '184 cm', highlight: true },
        { label: 'Allonge', value: '187 cm', highlight: true },
        { label: 'Garde', value: 'Fausse Patte · Switch-Hitter' },
        { label: 'Style', value: 'Boxeur-Puncheur' },
        { label: 'Expérience', value: 'Boxe & Autres Sports de Combat' },
        { label: 'Base', value: 'Équipe de Monastir · Tunisie' },
        { label: 'Coaching', value: 'Ancien Coach, Équipe de Boxe de Foussana (1 an)' },
      ],
    },
    story: {
      eyebrow: 'LE TRAVAIL & LA PROGRESSION',
      title: 'BASES SOLIDES, AMBITION CLAIRE',
      intro:
        'Aucune ceinture inventée ni titre exagéré. Un jeune boxeur amateur tunisien à 8–0, forgé en boxe et dans d’autres sports de combat, qui documente sa progression.',
      quoteTitle: 'POURQUOI JE BOXE',
      quoteBody:
        '« Je ne boxe pas pour le paraître. Je boxe parce que le ring met tout à nu : la peur, la joie, la douleur et le sentiment d’être vivant. »',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'Parcours',
          heading: '8–0 en Boxe + Multi-Combat & Expérience de Coaching',
          body: 'Avoir combattu en boxe et dans d’autres sports de combat m’a appris le calme sous pression. Je poursuis mon entraînement avec mon coach à Monastir et j’ai exercé comme Ancien Coach, Équipe de Boxe de Foussana (1 an).',
          points: [
            'Palmarès amateur de 8–0',
            'Expérience compétitive en boxe & autres sports de combat',
            'Ancien Coach, Équipe de Boxe de Foussana (1 an)',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'Style',
          heading: '184 cm · 187 cm d’Allonge · Angles Switch',
          body: 'À 63 kg, ma taille et mon allonge me permettent de contrôler l’extérieur en fausse patte tout en changeant de garde pour trouver des ouvertures.',
          points: [
            'Fausse patte principale + changements d’appuis',
            'Allonge de 187 cm à 63 kg',
            'Profil boxeur-puncheur : gestion de distance puis précision',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'Hors Ring',
          heading: 'Étudiant Informatique & Profil Quadrilingue',
          body: 'En parallèle du ring, j’étudie l’informatique en 1re année (@iyedomri) et je communique en arabe, français, anglais et notions d’allemand.',
          points: [
            'Étudiant 1re année Informatique (@iyedomri)',
            'Arabe, Français, Anglais & notions d’Allemand',
            'Documentation honnête et régulière',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'VITRINE TECHNIQUE & PHOTOS',
      title: 'TRAVAIL DOCUMENTÉ',
      subtitle:
        'Photos de salle et de ring. Cliquez pour agrandir ou consultez mes 4 axes d’entraînement ci-dessous.',
      pressButton: 'Ouvrir la Fiche Athlète',
      showcaseEyebrow: 'PILIERS D’ENTRAÎNEMENT',
      showcaseTitle: 'CE QUE JE TRAVAILLE & PUBLIE',
      showcaseSubtitle:
        'Des clips de shadowboxing, sac lourd, pattes d’ours et sparring sont publiés sur Instagram & TikTok (@iyed._.omri).',
      showcaseCta: 'Voir les vidéos sur IG / TikTok',
    },
    sponsors: {
      eyebrow: 'SOUTIEN & PARTENARIATS',
      title: 'GRANDIR AVEC UN PROFIL SÉRIEUX',
      subtitle:
        'Au début de mon parcours, je cherche à bâtir des collaborations sincères avec des marques d’équipement, salles, marques de nutrition et partenaires locaux.',
      honestBadge: 'TRANSPARENCE DÈS LE DÉBUT',
      honestTitle: 'Du travail réel avant les discours',
      honestBody:
        'Pas de promesses irréalistes : un amateur invaincu à 8–0 qui travaille chaque jour à Monastir, communique en 4 langues et documente sa progression.',
      pillarsTitle: 'Ce que j’apporte aux partenaires',
      pillars: [
        {
          title: 'Intégration Quotidienne',
          desc: 'Gants, bandages, chaussures et tenues utilisés et filmés au sac, aux pattes et en salle.',
        },
        {
          title: 'Contenu Multilingue',
          desc: 'Reels d’entraînement sur Instagram & TikTok (@iyed._.omri) en Arabe, Français ou Anglais.',
        },
        {
          title: 'Visibilité Compétitive',
          desc: 'Présence sur tenues d’entraînement et suivi transparent des combats et camps.',
        },
        {
          title: 'Fiabilité & Rigueur',
          desc: 'Communication claire et sérieuse d’un étudiant-athlète en informatique.',
        },
      ],
      waysTitle: 'Formats de Collaboration',
      ways: [
        {
          id: 'gear-support',
          code: '01',
          name: 'Soutien Équipement & Textile',
          tagline: 'Dotation matériel, tenue de ring ou nutrition',
          points: [
            'Utilisation réelle en shadowboxing, sac lourd, pattes & salle',
            'Mentions et tags sur Instagram & TikTok (@iyed._.omri)',
            'Lien et crédit partenaire sur ce site officiel',
          ],
          cta: 'Échanger : Équipement',
        },
        {
          id: 'camp-support',
          code: '02',
          name: 'Soutien Compétition & Camps',
          tagline: 'Aide aux déplacements, sparrings & préparation',
          points: [
            'Contribution aux frais de tournois et déplacements',
            'Suivi immersif de préparation sur les réseaux',
            'Visibilité sur tenue selon le règlement amateur',
          ],
          cta: 'Soutenir la préparation',
        },
        {
          id: 'brand-collab',
          code: '03',
          name: 'Contenu & Entreprises Locales',
          tagline: 'Shootings sportifs, vidéos salle & collaborations',
          points: [
            'Shootings photo/vidéo dans le ring ou en salle',
            'Reels courts adaptés à votre produit ou enseigne',
            'Contact direct sans intermédiaire',
          ],
          cta: 'Proposer une collaboration',
        },
      ],
    },
    support: {
      eyebrow: 'COACHING & COLLABORATIONS',
      title: 'COACHING & FORMES DE COLLABORATION',
      subtitle:
        'Fort d’une expérience d’Ancien Coach, Équipe de Boxe de Foussana (1 an) et de compétition active. Coaching pratique et accompagnement terrain — distinct d’une certification fédérale officielle.',
      transparencyBadge: '1 AN DE COACHING D’ÉQUIPE · SANS CERTIFICATION OFFICIELLE',
      transparencyNote:
        'Ancien Coach, Équipe de Boxe de Foussana (1 an) · Amateur actif (8–0) · Compétiteur boxe & sports de combat · Expérience pratique distincte d’un diplôme officiel de coaching.',
      services: [
        {
          id: 'group-basics',
          number: '01',
          title: 'Coaching Boxe & Fondamentaux',
          scope: 'Ancien Coach, Équipe de Foussana (1 an)',
          desc: 'Coaching pratique en individuel ou petit groupe : garde, posture, jeu de jambes, shadowboxing et structuration de séances au sac.',
          includes: [
            'Posture, mécanique du jab, garde et déplacements',
            'Rounds structurés au shadowboxing et au sac lourd',
            'Expérience pratique d’encadrement (hors certification officielle)',
          ],
          cta: 'Réserver du Coaching Boxe',
          intent: 'collab',
        },
        {
          id: 'peer-feedback',
          number: '02',
          title: 'Analyse & Retours Vidéo',
          scope: 'Regard de Coach & Boxeur · En ligne',
          desc: 'Partagez vos clips de sac ou sparring pour des retours concrets de coaching et de combattant sur la distance, le rythme et les angles.',
          includes: [
            'Notes pratiques sur l’espacement et le timing',
            'Ajustements d’angles pour gauchers et droitiers',
            'Exercices ciblés à travailler au sac',
          ],
          cta: 'Demander une Analyse Vidéo',
          intent: 'collab',
        },
        {
          id: 'sparring-camps',
          number: '03',
          title: 'Combats Amateurs & Sparrings',
          scope: '63 kg · Monastir / Déplacements',
          desc: 'Disponible pour combats amateurs organisés, tournois régionaux et séances de sparring techniques.',
          includes: [
            'Poids actuel 63 kg (Légers – Welters)',
            'Profil gaucher / switch-hitter pour préparer vos boxeurs',
            'Attitude sérieuse et respectueuse',
          ],
          cta: 'Proposer un combat / sparring',
          intent: 'fight',
        },
        {
          id: 'shoots-events',
          number: '04',
          title: 'Shootings & Collaborations Salle',
          scope: 'Médias · Textile · Événements',
          desc: 'Disponible pour shootings sportifs, tournages de marque, collaborations créateurs et événements.',
          includes: [
            'Photos et vidéos en tenue sportive sur ring',
            'Partages croisés sur Instagram & TikTok',
            'Échanges en Arabe, Français, Anglais ou notions d’Allemand',
          ],
          cta: 'Planifier un shooting / collab',
          intent: 'collab',
        },
      ],
    },
    beyond: {
      eyebrow: 'RIGUEUR HORS DU RING',
      title: 'PROFIL ÉTUDIANT-ATHLÈTE',
      csTitle: 'Étudiant en 1re année d’Informatique',
      csBody:
        'En plus de la boxe, j’étudie l’informatique et je publie mes projets sur GitHub (@iyedomri). La même logique analytique guide mon travail technique.',
      csCta: 'Voir GitHub (@iyedomri)',
      langTitle: 'Quatre Langues pour Collaborer',
      langBody:
        'Capacité à communiquer directement avec des marques, coachs et clubs en Afrique du Nord, en Europe et à l’international.',
    },
    contact: {
      eyebrow: 'CONTACT DIRECT',
      title: 'PRENDRE CONTACT SIMPLEMENT',
      subtitle:
        'Choisissez le motif de votre message ci-dessous : le formulaire prépare votre texte et l’ouvre dans WhatsApp ou votre messagerie.',
      handoffNote:
        'Site statique léger : le bouton ouvre directement WhatsApp (+216 21442928) ou un brouillon e-mail, sans base de données intermédiaire.',
      intents: [
        { id: 'sponsor', label: 'Sponsoring & Soutien', placeholderTopic: 'Ex : Équipement / Collaboration' },
        { id: 'fight', label: 'Combats & Sparring', placeholderTopic: 'Ex : Combat Amateur 63 kg' },
        { id: 'collab', label: 'Coaching & Médias', placeholderTopic: 'Ex : Coaching Boxe / Analyse Vidéo / Shooting' },
      ],
      form: {
        nameLabel: 'Votre Nom',
        namePlaceholder: 'Nom complet ou contact',
        orgLabel: 'Marque / Club / Salle (Optionnel)',
        orgPlaceholder: 'Entreprise, club ou demande perso',
        topicLabel: 'Sujet',
        messageLabel: 'Détails',
        messagePlaceholder: 'Dates, lieu, idée de partenariat ou contexte...',
        whatsappBtn: 'Ouvrir dans WhatsApp',
        emailBtn: 'Ouvrir par E-mail',
        copyMsgBtn: 'Copier le texte',
        copiedFeedback: 'Copié !',
      },
      directTitle: 'Canaux Directs',
      directNote: 'Cliquez pour ouvrir ou copier.',
      copyEmailBtn: 'Copier E-mail',
    },
    mediaKit: {
      title: 'FICHE ATHLÈTE & MÉDIAS',
      subtitle: 'IYED OMRI (IYVER) — RÉSUMÉ FACTUEL',
      printBtn: 'Imprimer / PDF',
      copyBtn: 'Copier le Résumé',
      copiedBtn: 'Copié !',
      closeBtn: 'Fermer',
      bioLabel: 'PROFIL VÉRIFIÉ',
      bioSummary:
        'Iyed Omri (18 ans) est un boxeur amateur tunisien invaincu (8–0) pesant 63 kg (Légers–Welters), pour 184 cm de taille et 187 cm d’allonge, fausse patte switch-hitter de style boxeur-puncheur. Il a combattu en boxe et dans d’autres sports de combat, exercé comme Ancien Coach, Équipe de Boxe de Foussana (1 an) — expérience pratique distincte d’une certification officielle — et étudie l’informatique (@iyedomri).',
      backgroundLabel: 'ÉLÉMENTS CLÉS',
      backgroundItems: [
        'Palmarès : 8–0 Amateur · Équipe de Monastir, Tunisie',
        'Mensurations : 63 kg · 184 cm · Allonge 187 cm · Fausse patte / Switch',
        'Expérience : Boxe & autres sports de combat',
        'Coaching : Ancien Coach, Équipe de Boxe de Foussana (1 an) — sans certification officielle',
        'Études & Langues : 1re année Informatique · AR, FR, EN, bases DE',
      ],
      lookingForLabel: 'OUVERT À',
      lookingForItems: [
        'Soutien en équipement, textile, nutrition et déplacements',
        'Combats amateurs & sparrings techniques (63 kg)',
        'Collaborations contenu sportif & shootings',
      ],
    },
    footer: {
      tagline: 'IYED OMRI · BOXEUR AMATEUR TUNISIEN · MONASTIR',
      demoNote: 'VERSION DÉMO — À VÉRIFIER AVANT MISE EN PRODUCTION',
      rights: 'Profil officiel pour lien en bio · @iyed._.omri',
    },
  },

  ar: {
    nav: {
      tape: 'البطاقة الفنية',
      story: 'المسار',
      training: 'التدريب والصور',
      sponsors: 'الشراكات',
      support: 'التدريب والتعاون',
      contact: 'تواصل',
      cta: 'تواصل مباشرة',
    },
    hero: {
      statusBadge: 'ملاكم هاوٍ تونسي · 8–0 · المنستير · موهبة في طور التطوير',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle:
        '18 سنة · أعسر / تبديل وضعية · 63 كغ · منافس في الملاكمة ورياضات القتال · طالب علوم حاسوب',
      quote:
        '« ألاكم من أجل الملاكمة نفسها — لأن الحلبة تجعلك تشعر بمعنى أن تكون حياً: الخوف، الفرح، الألم، والعيش على الحافة. »',
      primaryCta: 'الشراكات والدعم',
      secondaryCta: 'التدريب والصور',
      pressKitCta: 'بطاقة الرياضي (صفحة واحدة)',
      statLabels: {
        record: 'سجل الهواة',
        weight: 'الوزن الحالي',
        frame: 'الطول / مدى الذراع',
        stance: 'أعسر · تبديل وضعية',
      },
      photoBadgeTop: 'تونس · 63 كغ',
      photoBadgeBottom: 'طول 184 سم · مدى 187 سم',
    },
    quickLinks: {
      heading: 'وصول سريع — اختر الموضوع المناسب',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / العلامات التجارية',
          title: 'دعم المعدات والرعاية',
          desc: 'ادعم ملاكماً شاباً عمره 18 سنة يبني مسيرته ويوثق تدريباته بشفافية.',
          actionLabel: 'استكشاف التعاون',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / النوادي والمنظمون',
          title: 'النزالات ومعسكرات السبارينغ',
          desc: 'متاح في وزن 63 كغ (الخفيف – الوسط) لنزالات الهواة والسبارينغ.',
          actionLabel: 'طلب نزال أو سبارينغ',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-training',
          eyebrow: '03 / التدريب الموثق',
          title: 'أرشيف التدريب والتقنيات',
          desc: 'شاهد أسلوب العمل: الشادوبوكسينغ، الكيس، البادز، السبارينغ وصور الصالة.',
          actionLabel: 'عرض الأرشيف',
          targetSection: '#gallery',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / خارج الحلبة',
          title: 'مشاريع البرمجة على GitHub',
          desc: 'طالب سنة أولى علوم حاسوب ومطور مشاريع على github.com/iyedomri.',
          actionLabel: 'فتح GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'القياسات الحقيقية',
      title: 'البطاقة الفنية',
      subtitle: 'القياسات البدنية الدقيقة، الخلفية التنافسية، وملف التدريب الحالي.',
      edgeCalloutTitle: 'أفضلية الطول والمدى في وزن 63 كغ (184 سم / 187 سم)',
      edgeCalloutBody:
        'الجمع بين طول 184 سم ومدى ذراعين 187 سم في وزن 63 كغ يمنح تحكماً قوياً في المسافة، مع أسلوب أعسر وقدرة على تبديل الوضعيات.',
      bottomNote:
        'طول 184 سم · مدى 187 سم · وزن 63 كغ · ملاكم هاوٍ نشط يتدرب مع مدرب في المنستير، تونس.',
      specs: [
        { label: 'الاسم الكامل', value: 'إياد عمري', highlight: true },
        { label: 'الحساب / الهوية', value: 'IYVER (@iyed._.omri)' },
        { label: 'العمر', value: '18 سنة' },
        { label: 'سجل الهواة', value: '8 – 0', highlight: true },
        { label: 'الوزن الحالي', value: '63 كغ (الخفيف – الوسط)' },
        { label: 'الطول', value: '184 سم', highlight: true },
        { label: 'مدى الذراعين', value: '187 سم', highlight: true },
        { label: 'الوضعية', value: 'أعسر · تبديل الوضعيات' },
        { label: 'الأسلوب', value: 'ملاكم تكتيكي وقوي (Boxer-Puncher)' },
        { label: 'الخبرة القتالية', value: 'الملاكمة ورياضات قتالية أخرى' },
        { label: 'التمثيل', value: 'فريق المنستير · تونس' },
        { label: 'التجربة التدريبية', value: 'مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة)' },
      ],
    },
    story: {
      eyebrow: 'العمل والتطور',
      title: 'بداية صادقة وطموح كبير',
      intro:
        'بلا ألقاب وهمية ولا مبالغات. ملاكم تونسي هاوٍ بسجل 8–0 وتجربة تنافسية في الملاكمة ورياضات قتالية أخرى، يعمل يومياً على تطوير مستواه خطوة بخطوة.',
      quoteTitle: 'لماذا ألاكم',
      quoteBody:
        '« لا أصعد الحلبة بحثاً عن الضجيج. ألاكم لأن الحلبة تكشف كل شيء بصدق: الخوف، الفرح، الألم، ومعنى أن تكون حياً. »',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'الخلفية',
          heading: 'سجل 8–0 في الملاكمة + خبرة قتالية وتدريبية',
          body: 'التنافس في الملاكمة ورياضات قتالية أخرى منحني هدوءاً تحت الضغط. أواصل التدريب مع مدربي في المنستير وأمتلك خبرة ميدانية كمدرب سابق لفريق فوسانة للملاكمة (سنة واحدة).',
          points: [
            'سجل هواة 8–0',
            'تجربة تنافسية في الملاكمة ورياضات قتالية أخرى',
            'مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة)',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'الأسلوب',
          heading: 'طول 184 سم · مدى 187 سم · زوايا متعددة',
          body: 'في وزن 63 كغ، يمنحني الطول والمدى سيطرة واضحة من الوضعية العسرى مع تبديل الاتجاهات لاقتناص الفرص.',
          points: [
            'أعسر أساسي مع تبديل مرن للوضعية',
            'مدى ذراعين 187 سم في وزن 63 كغ',
            'أسلوب يجمع بين التحكم بالمسافة واللكمات الدقيقة',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'خارج الحلبة',
          heading: 'طالب علوم حاسوب ويتحدث 4 لغات',
          body: 'أدرس في السنة الأولى علوم الحاسوب مع مشاريع على GitHub (@iyedomri)، وأتواصل بالعربية والفرنسية والإنجليزية وأساسيات الألمانية.',
          points: [
            'طالب سنة أولى علوم حاسوب (@iyedomri)',
            'العربية، الفرنسية، الإنجليزية وأساسيات الألمانية',
            'توثيق منتظم وصادق للتدريبات',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'أرشيف التدريب والتقنيات',
      title: 'العمل الموثق',
      subtitle:
        'صور من الحصص التدريبية والحلبة. اضغط على أي صورة للتكبير، وتصفح محاور التدريب أدناه.',
      pressButton: 'فتح بطاقة الرياضي',
      showcaseEyebrow: 'محاور التدريب الأربعة',
      showcaseTitle: 'ما أتدرب عليه وأشاركه',
      showcaseSubtitle:
        'يتم توثيق مقاطع الشادوبوكسينغ، الكيس، البادز والسبارينغ عبر إنستغرام وتيك توك (@iyed._.omri).',
      showcaseCta: 'مشاهدة المقاطع على IG / TikTok',
    },
    sponsors: {
      eyebrow: 'الدعم والشراكات',
      title: 'انمُ مع موهبة في بدايتها',
      subtitle:
        'في بداية الطريق، أبحث عن بناء علاقات صادقة وطويلة المدى مع علامات المعدات والنوادي وشركات التغذية والداعمين عبر العمل المستمر والمحتوى الحقيقي.',
      honestBadge: 'شفافية منذ اليوم الأول',
      honestTitle: 'العمل الحقيقي قبل الكلام التسويقي',
      honestBody:
        'بدلاً من الادعاء الكاذب، أقدم الحقيقة: ملاكم هاوٍ بسجل 8–0 يتدرب يومياً في المنستير ويوثق رحلته بـ 4 لغات.',
      pillarsTitle: 'ما يحصل عليه الشركاء والداعمون',
      pillars: [
        {
          title: 'ظهور يومي في التدريب',
          desc: 'استخدام وتجربة القفازات والأربطة والملابس الرياضية في الكيس والبادز والصور.',
        },
        {
          title: 'محتوى بـ 4 لغات',
          desc: 'فيديوهات قصيرة عبر إنستغرام وتيك توك (@iyed._.omri) بالعربية أو الفرنسية أو الإنجليزية.',
        },
        {
          title: 'حضور في المنافسات',
          desc: 'ظهور العلامة في التحضيرات والمعسكرات والبطولات المتاحة.',
        },
        {
          title: 'التزام واحترافية',
          desc: 'تواصل واضح ومنظم من طالب علوم حاسوب وملاكم منضبط.',
        },
      ],
      waysTitle: 'طرق التعاون المتاحة',
      ways: [
        {
          id: 'gear-support',
          code: '01',
          name: 'دعم المعدات والملابس',
          tagline: 'توفير معدات ملاكمة، ملابس أو مكملات تدريب',
          points: [
            'استخدام فعلي في حصص الشادو والكيس والبادز والصالة',
            'مشاركات وتاغات عبر إنستغرام وتيك توك (@iyed._.omri)',
            'إدراج اسم ورابط العلامة في هذه الصفحة',
          ],
          cta: 'مناقشة دعم المعدات',
        },
        {
          id: 'camp-support',
          code: '02',
          name: 'دعم البطولات والمعسكرات',
          tagline: 'المساهمة في التنقل والبطولات والتحضيرات',
          points: [
            'دعم تكاليف السفر والمشاركات والمعسكرات',
            'توثيق كواليس التحضير للنزالات',
            'ظهور شعار الداعم وفق قوانين الهواة',
          ],
          cta: 'دعم التحضير للبطولات',
        },
        {
          id: 'brand-collab',
          code: '03',
          name: 'محتوى وتعاون مع شركات محلية',
          tagline: 'جلسات تصوير رياضي وفيديوهات مخصصة',
          points: [
            'جلسات تصوير احترافية في الحلبة والصالة',
            'فيديوهات قصيرة مخصصة لعرض منتجاتكم',
            'تواصل مباشر وسريع بدون وسطاء',
          ],
          cta: 'اقتراح تعاون',
        },
      ],
    },
    support: {
      eyebrow: 'التدريب والتعاون',
      title: 'التدريب ومجالات التعاون',
      subtitle:
        'انطلاقاً من خبرتي كمدرب سابق، فريق فوسانة للملاكمة (سنة واحدة) وتجربتي في المنافسات: تقديم تدريب عملي في الملاكمة وملاحظات تقنية — مع التمييز الواضح عن حمل شهادة تدريب رسمية معتمدة.',
      transparencyBadge: 'خبرة تدريب فريق (سنة واحدة) · دون شهادة رسمية',
      transparencyNote:
        'مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة) · ملاكم هاوٍ نشط (8–0) · منافس في الملاكمة ورياضات القتال · خبرة تدريب عملية تختلف عن الشهادة الأكاديمية المعتمدة.',
      services: [
        {
          id: 'group-basics',
          number: '01',
          title: 'تدريب الملاكمة والأساسيات',
          scope: 'مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة)',
          desc: 'تدريب عملي فردي أو جماعي يشمل الوقفة، انضباط الحراسة، توازن حركة القدمين، الشادوبوكسينغ، وهيكلة التمارين على الكيس.',
          includes: [
            'أساسيات الوقفة، اللكمة الأمامية، الحراسة والتحرك',
            'تنظيم جولات الشادوبوكسينغ وكيس الملاكمة',
            'خبرة تدريب عملية ميدانية (مع توضيح عدم حمل شهادة رسمية)',
          ],
          cta: 'حجز تدريب ملاكمة',
          intent: 'collab',
        },
        {
          id: 'peer-feedback',
          number: '02',
          title: 'تحليل وملاحظات الفيديو',
          scope: 'نظرة تدريبية وتنافسية · أونلاين',
          desc: 'شارك مقاطع الكيس أو السبارينغ للحصول على ملاحظات عملية حول المسافة والإيقاع والزوايا من واقع الخبرة التدريبية والتنافسية.',
          includes: [
            'ملاحظات تطبيقية على المسافة والتوقيت',
            'قراءة زوايا الأعسر وتبديل الوضعيات',
            'تمارين موجهة لتطوير الأداء على الكيس',
          ],
          cta: 'طلب تحليل فيديو',
          intent: 'collab',
        },
        {
          id: 'sparring-camps',
          number: '03',
          title: 'نزالات الهواة وجولات السبارينغ',
          scope: '63 كغ · المنستير / التنقل',
          desc: 'متاح لنزالات الهواة المنظمة، البطولات، ومعسكرات السبارينغ الفنية المنضبطة.',
          includes: [
            'الوزن الحالي 63 كغ (الخفيف – الوسط)',
            'توفير أسلوب أعسر / تبديل وضعية في السبارينغ',
            'انضباط وجدية تامة في العمل',
          ],
          cta: 'طلب نزال أو سبارينغ',
          intent: 'fight',
        },
        {
          id: 'shoots-events',
          number: '04',
          title: 'جلسات التصوير وتعاونات النوادي',
          scope: 'إعلام · ملابس رياضية · فعاليات',
          desc: 'متاح لتصوير حملات الملابس الرياضية، التعاون في محتوى التدريب، وحضور الفعاليات.',
          includes: [
            'تصوير فوتوغرافي وفيديو داخل الحلبة والصالة',
            'محتوى مشترك عبر إنستغرام وتيك توك',
            'التواصل بالعربية أو الفرنسية أو الإنجليزية وأساسيات الألمانية',
          ],
          cta: 'حجز تصوير أو تعاون',
          intent: 'collab',
        },
      ],
    },
    beyond: {
      eyebrow: 'الانضباط خارج الحلبة',
      title: 'ملف الطالب والرياضي',
      csTitle: 'طالب سنة أولى علوم الحاسوب',
      csBody:
        'إلى جانب الملاكمة، أدرس علوم الحاسوب وأطور مشاريع برمجية على GitHub (@iyedomri)، ما يعزز الدقة والتحليل داخل الحلبة وخارجها.',
      csCta: 'تصفح GitHub (@iyedomri)',
      langTitle: 'أربع لغات للتواصل',
      langBody:
        'القدرة على التواصل الواضح مع الشركاء والمدربين والجهات الرياضية في شمال إفريقيا وأوروبا.',
    },
    contact: {
      eyebrow: 'تواصل مباشر',
      title: 'تواصل معي مباشرة',
      subtitle:
        'اختر موضوع التواصل أدناه ليقوم النموذج بتجهيز رسالتك وفتحها مباشرة في واتساب أو البريد الإلكتروني.',
      handoffNote:
        'صفحة تعريفية ثابتة: الضغط على الإرسال يفتح محادثة واتساب جاهزة (+216 21442928) أو مسودة بريد مباشرة بدون وسطاء أو قاعدة بيانات.',
      intents: [
        { id: 'sponsor', label: 'رعاية ودعم', placeholderTopic: 'مثال: دعم معدات / تعاون محتوى' },
        { id: 'fight', label: 'نزالات وسبارينغ', placeholderTopic: 'مثال: نزال هاوٍ 63 كغ / سبارينغ' },
        { id: 'collab', label: 'تدريب وتصوير', placeholderTopic: 'مثال: تدريب ملاكمة / تحليل فيديو / تصوير' },
      ],
      form: {
        nameLabel: 'الاسم',
        namePlaceholder: 'الاسم الكامل',
        orgLabel: 'الشركة / النادي (اختياري)',
        orgPlaceholder: 'اسم العلامة أو النادي',
        topicLabel: 'الموضوع',
        messageLabel: 'التفاصيل',
        messagePlaceholder: 'التاريخ، المكان، أو فكرة التعاون...',
        whatsappBtn: 'فتح في واتساب',
        emailBtn: 'فتح مسودة البريد',
        copyMsgBtn: 'نسخ النص',
        copiedFeedback: 'تم النسخ!',
      },
      directTitle: 'قنوات التواصل المباشر',
      directNote: 'اضغط للفتح أو النسخ فوراً.',
      copyEmailBtn: 'نسخ البريد',
    },
    mediaKit: {
      title: 'بطاقة الرياضي والإعلام',
      subtitle: 'إياد عمري (IYVER) — ملخص حقائق صفحة واحدة',
      printBtn: 'طباعة / PDF',
      copyBtn: 'نسخ الملخص',
      copiedBtn: 'تم النسخ!',
      closeBtn: 'إغلاق',
      bioLabel: 'نبذة موثقة',
      bioSummary:
        'إياد عمري (18 سنة) ملاكم تونسي هاوٍ بلا هزيمة (8–0) في وزن 63 كغ (الخفيف – الوسط)، بطول 184 سم ومدى ذراعين 187 سم، يلاكم بأسلوب أعسر وتبديل الوضعيات. نافس في الملاكمة ورياضات قتالية أخرى، وعمل كـ مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة) — خبرة تدريب عملية تختلف عن حمل شهادة تدريب رسمية — ويدرس سنة أولى علوم حاسوب (@iyedomri).',
      backgroundLabel: 'البيانات والخبرة',
      backgroundItems: [
        'السجل: 8–0 هواة · فريق المنستير، تونس',
        'القياسات: 63 كغ · الطول 184 سم · المدى 187 سم · أعسر / تبديل وضعية',
        'الخلفية القتالية: الملاكمة ورياضات قتالية أخرى',
        'الخبرة التدريبية: مدرب سابق، فريق فوسانة للملاكمة (سنة واحدة) — دون شهادة رسمية',
        'الدراسة واللغات: سنة أولى علوم حاسوب · عربية، فرنسية، إنجليزية، أساسيات ألمانية',
      ],
      lookingForLabel: 'متاح لـ',
      lookingForItems: [
        'دعم المعدات والملابس الرياضية والتغذية والسفر للبطولات',
        'نزالات الهواة ومعسكرات السبارينغ الفنية (63 كغ)',
        'تعاونات المحتوى الرياضي وجلسات التصوير',
      ],
    },
    footer: {
      tagline: 'إياد عمري · ملاكم تونسي هاوٍ · المنستير',
      demoNote: 'نسخة تجريبية (DEMO) — للمراجعة قبل النشر الرسمي',
      rights: 'ملف تعريفي لرابط البايو · @iyed._.omri',
    },
  },
}

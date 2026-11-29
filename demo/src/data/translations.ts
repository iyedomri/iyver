import type { InquiryIntent, Language } from './fighter'

export interface TranslationContent {
  nav: {
    tape: string
    story: string
    gallery: string
    sponsors: string
    coaching: string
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
    zoomHint: string
  }
  sponsors: {
    eyebrow: string
    title: string
    subtitle: string
    earlyAdvantageBadge: string
    earlyAdvantageTitle: string
    earlyAdvantageBody: string
    categoriesTitle: string
    categories: Array<{ title: string; desc: string }>
    packagesTitle: string
    packages: Array<{
      id: string
      tier: string
      name: string
      tagline: string
      deliverables: string[]
      cta: string
    }>
  }
  coaching: {
    eyebrow: string
    title: string
    subtitle: string
    badge: string
    services: Array<{
      id: string
      number: string
      title: string
      delivery: string
      desc: string
      includes: string[]
      cta: string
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
      story: 'Story',
      gallery: 'Gallery',
      sponsors: 'Sponsors',
      coaching: 'Coaching',
      contact: 'Book / Contact',
      cta: 'Partner / Book',
    },
    hero: {
      statusBadge: '8–0 AMATEUR PROSPECT · MONASTIR, TUNISIA · OPEN FOR SPONSORS & BOUTS',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle: '18-Year-Old Undefeated Tunisian Southpaw · Boxer-Puncher · Computer Science Student',
      quote:
        '“I box for boxing—because inside the ring you feel what it truly means to be alive: fear, joy, pain, and life right on the edge.”',
      primaryCta: 'Sponsor & Partner',
      secondaryCta: 'Coaching & Plans',
      pressKitCta: 'Press & Media Kit',
      statLabels: {
        record: 'AMATEUR RECORD',
        weight: 'LIGHT / WELTER',
        frame: 'HEIGHT / REACH',
        stance: 'SWITCH SOUTHPAW',
      },
      photoBadgeTop: 'TUNISIA · 63 KG',
      photoBadgeBottom: '183 CM SOUTHPAW',
    },
    quickLinks: {
      heading: 'Direct Bio Hub — Tap Where You Want To Go',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / BRANDS',
          title: 'Sponsor Partnerships',
          desc: 'Back an undefeated 18-year-old prospect early across apparel, gear, nutrition & media.',
          actionLabel: 'Explore Sponsorship',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / PROMOTERS',
          title: 'Fights & Sparring Camps',
          desc: 'Available at 63 kg (Lightweight to Welterweight) for bouts, tournaments & camps.',
          actionLabel: 'Send Fight Inquiry',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-coach',
          eyebrow: '03 / TRAINING',
          title: 'Analysis, Workouts & S&C',
          desc: 'Video breakdown, custom boxing programs, strength & conditioning schedules, 1-on-1.',
          actionLabel: 'View Training Plans',
          targetSection: '#coaching',
          intent: 'coaching',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / OFF CANVAS',
          title: 'CS Projects on GitHub',
          desc: '1st-year Computer Science student building code projects at github.com/iyedomri.',
          actionLabel: 'Open GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'ATHLETE PROFILE',
      title: 'TALE OF THE TAPE',
      subtitle: 'Verified dimensions, tactical profile, and competitive readiness.',
      edgeCalloutTitle: 'Physical & Tactical Edge at 63 kg',
      edgeCalloutBody:
        'Standing 183 cm (6\'0") with a 184 cm reach in the 63 kg / Lightweight–Welterweight range creates severe distance leverage—amplified by fluid southpaw and switch-hitting angles.',
      specs: [
        { label: 'Full Name', value: 'Iyed Omri', highlight: true },
        { label: 'Handle / Brand', value: 'IYVER (@iyed._.omri)' },
        { label: 'Age', value: '18 Years Old' },
        { label: 'Record', value: '8 – 0 (Amateur)', highlight: true },
        { label: 'Current Weight', value: '63 kg' },
        { label: 'Division Range', value: 'Lightweight – Welterweight' },
        { label: 'Height', value: '183 cm (6\'0")' },
        { label: 'Reach', value: '184 cm (72.4")' },
        { label: 'Stance', value: 'Southpaw · Switch-Hitter', highlight: true },
        { label: 'Fighting Style', value: 'Boxer-Puncher' },
        { label: 'Representing', value: 'Monastir Team · Tunisia' },
        { label: 'Academic Track', value: 'Computer Science (1st Year)' },
      ],
    },
    story: {
      eyebrow: 'CHAPTER 01 · GROUND FLOOR',
      title: 'WHY I STEP BETWEEN THE ROPES',
      intro:
        'I am at the beginning of the road—no manufactured hype, no fake accolades. Just an 18-year-old building from the ground up with undefeated momentum, sharp boxing IQ, and total obsession with the craft.',
      quoteTitle: 'IN HIS OWN WORDS',
      quoteBody:
        '“I don’t box for noise or attention. I box because the ring brings everything into focus—fear, happiness, pain, and the pure edge of being alive.”',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'The Edge',
          heading: 'Fighting purely for what boxing demands',
          body: 'Starting with a clean 8–0 amateur slate in Tunisia, every round is earned through discipline. There are no shortcuts at 63 kg—only daily conditioning, honest sparring, and relentless hunger to reach bigger international stages.',
          points: [
            '8–0 undefeated amateur start',
            'Hungry prospect building real chapters from day one',
            'Consistent daily camp mentality in Monastir',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'Ring Craft',
          heading: '183 cm Boxer-Puncher with Switch-Hit Angles',
          body: 'Tall for Lightweight and Welterweight, I control the jab lane from a primary southpaw stance and shift angles smoothly when opponents try to crowd the pocket—balancing clean range boxing with crisp counter-punching power.',
          points: [
            'Primary Southpaw with seamless switch-hitting transitions',
            '184 cm reach advantage across 63–67 kg matchups',
            'Boxer-puncher rhythm: patient setup, decisive combinations',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'Ring & Code',
          heading: 'Discipline in Boxing. Precision in Computer Science.',
          body: 'Outside the gym, I am a first-year Computer Science student building software projects (@iyedomri) and speaking four languages. Brands get an athlete who communicates clearly, delivers content reliably, and thinks analytically.',
          points: [
            '1st-year CS student with active GitHub (@iyedomri)',
            'Multilingual: Arabic, French, English & basic German',
            'Professional reliability for sponsors and media teams',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'VISUAL ARCHIVE',
      title: 'IN THE CORNER',
      subtitle: 'Tap any frame to inspect full size, or open the printable one-page Sponsor Media Sheet.',
      pressButton: 'Open 1-Page Media Kit',
      zoomHint: 'View full frame',
    },
    sponsors: {
      eyebrow: 'PARTNERSHIPS & BRAND COLLABS',
      title: 'BACK THE CLIMB EARLY',
      subtitle:
        'Currently open for first official sponsors and strategic partners. Partnering at Chapter 01 means genuine loyalty, full visibility, and agile content across Instagram & TikTok.',
      earlyAdvantageBadge: 'GROUND-FLOOR ADVANTAGE',
      earlyAdvantageTitle: 'Why smart brands invest before the spotlight explodes',
      earlyAdvantageBody:
        'Most companies pay peak prices once a fighter already has an agency wall around them. Backing Iyed at 18 years old and 8–0 means your logo, gear, or product grows directly alongside every highlight, fight camp, and tournament run.',
      categoriesTitle: 'Ideal Brand Alignment',
      categories: [
        {
          title: 'Fight Gear & Athletic Apparel',
          desc: 'Gloves, wraps, boxing boots, compression kits, and lifestyle sportswear featured daily in ring & gym content.',
        },
        {
          title: 'Hydration, Nutrition & Recovery',
          desc: 'Electrolytes, protein, supplements, and recovery tools supporting intense 63 kg weight-cut & conditioning camps.',
        },
        {
          title: 'Tech, Wearables & Student Life',
          desc: 'Smartwatches, performance trackers, laptops, and audio gear matching the CS student-athlete story.',
        },
        {
          title: 'Local & MENA Business Partners',
          desc: 'Forward-thinking Tunisian, Maghreb, and European brands supporting rising North African sports talent.',
        },
      ],
      packagesTitle: 'Partnership Pathways',
      packages: [
        {
          id: 'kit-partner',
          tier: 'TIER 01',
          name: 'Kit & Gear Partner',
          tagline: 'Product support + authentic daily training integration',
          deliverables: [
            'Consistent gear/apparel use in training sessions & spar footage',
            'Tagged IG & TikTok Reels + Story shoutouts (@iyed._.omri)',
            'Brand logo & link featured in official bio website',
          ],
          cta: 'Inquire: Gear Partner',
        },
        {
          id: 'camp-partner',
          tier: 'TIER 02',
          name: 'Camp & Content Partner',
          tagline: 'Dedicated sponsorship campaign + multilingual Reels',
          deliverables: [
            'Custom product-focused Reels in English, French, or Arabic',
            'Behind-the-scenes fight camp integration & product placement',
            'Co-branded photo/video assets for your brand channels',
          ],
          cta: 'Inquire: Content Partner',
        },
        {
          id: 'lead-sponsor',
          tier: 'TIER 03',
          name: 'Lead Fight-Camp Sponsor',
          tagline: 'Primary placement across bouts, walkouts & full bio hub',
          deliverables: [
            'Lead placement on ring apparel & walkout gear',
            'Top hero sponsor credit on iyver website + Media Kit',
            'Priority event appearances, shoots & multi-month partnership',
          ],
          cta: 'Discuss Lead Sponsorship',
        },
      ],
    },
    coaching: {
      eyebrow: 'TRAINING, ANALYSIS & APPEARANCES',
      title: 'WORK WITH IYVER',
      subtitle:
        'From round-by-round fight film breakdown to full boxing S&C programming, online workouts, and live appearances.',
      badge: 'ONLINE WORLDWIDE & IN-PERSON (MONASTIR)',
      services: [
        {
          id: 'video-analysis',
          number: '01',
          title: 'Fight & Sparring Video Analysis',
          delivery: 'Online · Video Feedback',
          desc: 'Send your sparring or bout clips and receive sharp, actionable breakdowns of your footwork, guard discipline, distance, and counter openings.',
          includes: [
            'Timestamped technical & tactical notes',
            'Southpaw & orthodox angle adjustments',
            'Specific drill prescriptions to fix habits',
          ],
          cta: 'Book Video Analysis',
        },
        {
          id: 'online-workouts',
          number: '02',
          title: 'Custom Online Boxing Workouts',
          delivery: 'Online · Weekly Structure',
          desc: 'Tailored shadowboxing, heavy-bag combinations, defense sequences, and footwork blocks adapted to your level and available equipment.',
          includes: [
            'Custom skill blocks for beginners to competitors',
            'Combo & rhythm progressions you can follow anywhere',
            'Direct WhatsApp check-ins & form adjustments',
          ],
          cta: 'Start Boxing Plan',
        },
        {
          id: 'sc-schedule',
          number: '03',
          title: 'Boxing S&C Schedules & Camp Plans',
          delivery: 'Online · Full Roadmap',
          desc: 'Complete weekly Strength & Conditioning calendars engineered for boxing output—balancing explosive power, anaerobic engine, recovery, and weight management.',
          includes: [
            'Week-by-week boxing + S&C split calendar',
            'Roadwork, intervals, core & rotational power',
            'Pre-fight peaking & energy management structure',
          ],
          cta: 'Get S&C Schedule',
        },
        {
          id: 'appearances',
          number: '04',
          title: '1-on-1 Coaching & Brand Appearances',
          delivery: 'In-Person / Events',
          desc: 'Private padwork and boxing fundamentals in the Monastir area, plus commercial shoots, gym collaborations, sparring events, and paid appearances.',
          includes: [
            'Private 1-on-1 padwork & technical sharpening',
            'Commercial / sportswear model & athlete shoots',
            'Event appearances & creator collaborations',
          ],
          cta: 'Book Session / Appearance',
        },
      ],
    },
    beyond: {
      eyebrow: 'THE ATHLETE ADVANTAGE',
      title: 'DISCIPLINE BEYOND THE CANVAS',
      csTitle: 'Computer Science Student & Builder',
      csBody:
        'Currently in my first year studying Computer Science while maintaining software projects on GitHub (@iyedomri). The same structured problem-solving I bring to code goes into breaking down opponents inside the ring.',
      csCta: 'Explore GitHub (@iyedomri)',
      langTitle: 'Four-Language Reach for Global Brands',
      langBody:
        'Able to represent products and communicate directly with audiences, promoters, and sponsors across North Africa, Europe, and international platforms.',
    },
    contact: {
      eyebrow: 'DIRECT DESK · NO MIDDLEMEN',
      title: 'LOCK IN A DEAL OR SESSION',
      subtitle:
        'Choose what you need below and launch a pre-filled message directly to my WhatsApp or email—fast response guaranteed.',
      intents: [
        { id: 'sponsor', label: 'Sponsorship / Brand', placeholderTopic: 'e.g. Kit Partner / Content Deal' },
        { id: 'fight', label: 'Fight / Sparring Offer', placeholderTopic: 'e.g. 63 kg Amateur Bout / Camp' },
        { id: 'coaching', label: 'Coaching / S&C Plan', placeholderTopic: 'e.g. Video Analysis + S&C Schedule' },
        { id: 'appearance', label: 'Appearance / Media', placeholderTopic: 'e.g. Brand Shoot / Podcast / Event' },
      ],
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Full name or contact person',
        orgLabel: 'Brand / Gym / Organization (Optional)',
        orgPlaceholder: 'Company, promotion, or personal goal',
        topicLabel: 'Focus / Package',
        messageLabel: 'Details',
        messagePlaceholder: 'Share timeline, weight/dates, campaign idea, or training goals...',
        whatsappBtn: 'Send via WhatsApp',
        emailBtn: 'Send via Email',
        copyMsgBtn: 'Copy Message',
        copiedFeedback: 'Copied to clipboard!',
      },
      directTitle: 'Direct Channels',
      directNote: 'Tap to open or copy immediately.',
      copyEmailBtn: 'Copy Email',
    },
    mediaKit: {
      title: 'ATHLETE MEDIA & SPONSOR SHEET',
      subtitle: 'IYED OMRI (IYVER) — ONE-PAGE SUMMARY',
      printBtn: 'Print / Save PDF',
      copyBtn: 'Copy Full Pitch',
      copiedBtn: 'Pitch Copied!',
      closeBtn: 'Close',
      bioLabel: 'FIGHTER SUMMARY',
      bioSummary:
        'Iyed Omri (18) is an undefeated (8–0) Tunisian southpaw/switch-hitting boxer-puncher competing at 63 kg across Lightweight and Welterweight with a 183 cm frame and 184 cm reach. Outside the ring, he is a first-year Computer Science student (@iyedomri) fluent in Arabic, French, and English (plus basic German).',
      lookingForLabel: 'OPEN FOR OPPORTUNITIES IN',
      lookingForItems: [
        'Official Kit, Gear, Apparel & Nutrition Sponsorships',
        'Regional & International Amateur Bouts / Training Camps (63–67 kg)',
        'Online Video Analysis, Boxing Workouts & S&C Programming',
        'Brand Campaigns, Sportswear Shoots & Paid Appearances',
      ],
    },
    footer: {
      tagline: 'IYED OMRI · TUNISIAN AMATEUR BOXER · MONASTIR',
      demoNote: 'DEMO BUILD — REVIEW & TEST BEFORE MAIN DEPLOYMENT',
      rights: 'Built for bio link conversion · @iyed._.omri',
    },
  },

  fr: {
    nav: {
      tape: 'Fiche Technique',
      story: 'Histoire',
      gallery: 'Galerie',
      sponsors: 'Sponsors',
      coaching: 'Coaching',
      contact: 'Contact / Réserver',
      cta: 'Sponsor / Réserver',
    },
    hero: {
      statusBadge: 'ESPOIR AMATEUR 8–0 · MONASTIR, TUNISIE · OUVERT AUX SPONSORS & COMBATS',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle: 'Boxeur Tunisien Invaincu de 18 ans · Fausse Patte · Boxeur-Puncheur · Étudiant en Informatique',
      quote:
        '« Je boxe pour l’essence même de la boxe — parce que sur le ring on ressent ce que veut dire être vivant : la peur, la joie, la douleur, sur le fil du rasoir. »',
      primaryCta: 'Devenir Sponsor',
      secondaryCta: 'Coaching & Plans',
      pressKitCta: 'Kit Média / Presse',
      statLabels: {
        record: 'PALMARÈS AMATEUR',
        weight: 'LÉGERS / WELTERS',
        frame: 'TAILLE / ALLONGE',
        stance: 'FAUSSE PATTE SWITCH',
      },
      photoBadgeTop: 'TUNISIE · 63 KG',
      photoBadgeBottom: '183 CM FAUSSE PATTE',
    },
    quickLinks: {
      heading: 'Accès Direct — Choisissez Votre Besoin',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / MARQUES',
          title: 'Partenariats & Sponsors',
          desc: 'Soutenez tôt un espoir invaincu de 18 ans : équipement, nutrition, textile & contenu.',
          actionLabel: 'Voir les offres sponsor',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / PROMOTEURS',
          title: 'Combats & Camps',
          desc: 'Disponible à 63 kg (Légers à Welters) pour combats, tournois et sparrings.',
          actionLabel: 'Proposer un combat',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-coach',
          eyebrow: '03 / ENTRAÎNEMENT',
          title: 'Analyse, Workouts & S&C',
          desc: 'Analyse vidéo, séances boxe en ligne, préparation physique (S&C) et coaching 1-on-1.',
          actionLabel: 'Voir le coaching',
          targetSection: '#coaching',
          intent: 'coaching',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / HORS RING',
          title: 'Projets Code sur GitHub',
          desc: 'Étudiant en 1re année d’informatique publiant ses projets sur github.com/iyedomri.',
          actionLabel: 'Ouvrir GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'PROFIL ATHLÈTE',
      title: 'TALE OF THE TAPE',
      subtitle: 'Mensurations vérifiées, profil tactique et disponibilité compétitive.',
      edgeCalloutTitle: 'Avantage Physique & Tactique à 63 kg',
      edgeCalloutBody:
        'Mesurer 183 cm avec 184 cm d’allonge entre les poids Légers et Welters offre un levier de distance majeur — renforcé par une garde fausse patte fluide et le changement d’appuis.',
      specs: [
        { label: 'Nom Complet', value: 'Iyed Omri', highlight: true },
        { label: 'Identité / Pseudo', value: 'IYVER (@iyed._.omri)' },
        { label: 'Âge', value: '18 ans' },
        { label: 'Palmarès', value: '8 – 0 (Amateur)', highlight: true },
        { label: 'Poids Actuel', value: '63 kg' },
        { label: 'Catégories', value: 'Poids Légers – Welters' },
        { label: 'Taille', value: '183 cm' },
        { label: 'Allonge', value: '184 cm' },
        { label: 'Garde', value: 'Fausse Patte · Switch-Hitter', highlight: true },
        { label: 'Style', value: 'Boxeur-Puncheur' },
        { label: 'Équipe / Ville', value: 'Équipe de Monastir · Tunisie' },
        { label: 'Études', value: 'Informatique (1re année)' },
      ],
    },
    story: {
      eyebrow: 'CHAPITRE 01 · POINT DE DÉPART',
      title: 'POURQUOI JE MONTE SUR LE RING',
      intro:
        'Je suis au début de mon parcours — pas de faux palmarès ni de bruit inutile. Juste un jeune de 18 ans qui bâtit étape par étape avec un bilan invaincu et une discipline totale.',
      quoteTitle: 'SA PHILOSOPHIE',
      quoteBody:
        '« Je ne boxe pas pour le paraître. Je boxe parce que le ring révèle tout : la peur, le bonheur, la douleur et le sentiment pur d’être vivant. »',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'L’Intensité',
          heading: 'Boxer uniquement pour l’amour du noble art',
          body: 'Avec un départ invaincu à 8–0 en amateur en Tunisie, chaque round se mérite à la sueur. À 63 kg, rien n’est offert : uniquement le travail quotidien et la faim de viser plus haut.',
          points: [
            'Départ amateur invaincu à 8–0',
            'Un profil authentique dès le premier chapitre',
            'Discipline quotidienne à Monastir',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'La Technique',
          heading: 'Boxeur-Puncheur de 183 cm & Switch-Hitter',
          body: 'Grand pour sa catégorie, je contrôle la distance en fausse patte tout en sachant changer de garde pour créer des angles nets et contrer avec précision.',
          points: [
            'Garde gaucher principale + transitions switch fluides',
            'Allonge de 184 cm dominante en 63–67 kg',
            'Équilibre entre gestion de distance et frappe sèche',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'Ring & Code',
          heading: 'Rigueur sur le ring. Logique en informatique.',
          body: 'En dehors de la salle, j’étudie l’informatique en 1re année (projets sur @iyedomri) et je parle quatre langues. Un atout rare de sérieux et de communication pour les partenaires.',
          points: [
            'Étudiant en informatique actif sur GitHub (@iyedomri)',
            '4 langues : Arabe, Français, Anglais & notions d’Allemand',
            'Communication rapide et fiable pour vos campagnes',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'ARCHIVES VISUELLES',
      title: 'DANS LE COIN',
      subtitle: 'Cliquez sur une photo pour l’agrandir ou ouvrez le Kit Média imprimable en 1 page.',
      pressButton: 'Ouvrir le Kit Média',
      zoomHint: 'Voir en grand',
    },
    sponsors: {
      eyebrow: 'SPONSORING & COLLABORATIONS',
      title: 'INVESTIR DÈS LE DÉPART',
      subtitle:
        'Actuellement ouvert aux premiers sponsors officiels. Soutenir un athlète dès le Chapitre 01 assure une visibilité forte sur Instagram & TikTok et un partenariat sincère.',
      earlyAdvantageBadge: 'AVANTAGE PREMIER PARTENAIRE',
      earlyAdvantageTitle: 'Pourquoi les marques intelligentes soutiennent tôt',
      earlyAdvantageBody:
        'Soutenir Iyed à 18 ans (8–0) permet à votre équipement ou marque de grandir directement avec chaque camp d’entraînement, combat et publication virale.',
      categoriesTitle: 'Secteurs Compatibles',
      categories: [
        {
          title: 'Équipement & Textile Sportif',
          desc: 'Gants, bandages, chaussures, compression et streetwear sportif portés au quotidien.',
        },
        {
          title: 'Hydratation, Nutrition & Récupération',
          desc: 'Électrolytes, protéines et compléments pour soutenir les camps à 63 kg.',
        },
        {
          title: 'Tech, Montres & Vie Étudiante',
          desc: 'Capteurs sportifs, audio et tech adaptés au profil étudiant en informatique.',
        },
        {
          title: 'Entreprises Locales & MENA',
          desc: 'Marques tunisiennes, maghrébines et européennes souhaitant soutenir un talent prometteur.',
        },
      ],
      packagesTitle: 'Formules de Partenariat',
      packages: [
        {
          id: 'kit-partner',
          tier: 'NIVEAU 01',
          name: 'Partenaire Équipement',
          tagline: 'Dotation matériel + intégration réelle à l’entraînement',
          deliverables: [
            'Utilisation quotidienne de vos produits en sparring & salle',
            'Tags Reels IG & TikTok + mentions en Story (@iyed._.omri)',
            'Présence de votre logo et lien sur ce site officiel',
          ],
          cta: 'Demander : Partenaire Kit',
        },
        {
          id: 'camp-partner',
          tier: 'NIVEAU 02',
          name: 'Partenaire Camp & Contenu',
          tagline: 'Campagne dédiée + Reels multilingues',
          deliverables: [
            'Reels dédiés en Français, Anglais ou Arabe',
            'Placement produit dans la préparation de combat',
            'Contenus photo/vidéo utilisables sur vos propres réseaux',
          ],
          cta: 'Demander : Partenaire Contenu',
        },
        {
          id: 'lead-sponsor',
          tier: 'NIVEAU 03',
          name: 'Sponsor Principal',
          tagline: 'Visibilité majeure sur tenue de ring, entrée & bio web',
          deliverables: [
            'Emplacement principal sur short et tenue d’entrée',
            'Crédit Sponsor Principal en haut du site + Kit Média',
            'Shootings, apparitions événements & suivi multi-mois',
          ],
          cta: 'Discuter du Sponsoring Principal',
        },
      ],
    },
    coaching: {
      eyebrow: 'COACHING, ANALYSE & APPARITIONS',
      title: 'TRAVAILLER AVEC IYVER',
      subtitle:
        'Analyse vidéo combat/sparring, séances de boxe en ligne, plans S&C complets et apparitions.',
      badge: 'EN LIGNE PARTOUT & PRÉSENTIEL (MONASTIR)',
      services: [
        {
          id: 'video-analysis',
          number: '01',
          title: 'Analyse Vidéo Combat & Sparring',
          delivery: 'En ligne · Retour Vidéo',
          desc: 'Envoyez vos rounds et recevez une analyse détaillée : déplacements, garde, gestion de distance et opportunités de contre.',
          includes: [
            'Notes techniques minutées sur vos séquences',
            'Ajustements d’angles gaucher & droitier',
            'Exercices ciblés pour corriger vos réflexes',
          ],
          cta: 'Réserver une Analyse',
        },
        {
          id: 'online-workouts',
          number: '02',
          title: 'Programmes Boxe Sur-Mesure',
          delivery: 'En ligne · Suivi Hebdo',
          desc: 'Séances de shadowboxing, sac lourd, enchaînements et travail de jambes adaptés à votre niveau et à votre matériel.',
          includes: [
            'Blocs techniques débutants à compétiteurs',
            'Progressions de combinaisons et rythme',
            'Suivi WhatsApp et ajustements de forme',
          ],
          cta: 'Démarrer un Plan Boxe',
        },
        {
          id: 'sc-schedule',
          number: '03',
          title: 'Plans S&C & Préparation Physique',
          delivery: 'En ligne · Planning Complet',
          desc: 'Calendrier hebdomadaire Force & Conditionnement dédié à la boxe : explosivité, cardio anaérobie, récupération et gestion du poids.',
          includes: [
            'Planning complet Boxe + Préparation Physique',
            'Course, fractionné, gainage et puissance rotative',
            'Gestion de pic de forme avant échéance',
          ],
          cta: 'Obtenir mon Planning S&C',
        },
        {
          id: 'appearances',
          number: '04',
          title: 'Coaching 1-on-1 & Apparitions',
          delivery: 'Présentiel / Événements',
          desc: 'Séances privées aux pattes d’ours (région de Monastir), tournages commerciaux, collaborations créateurs et événements.',
          includes: [
            'Travail privé pattes d’ours & technique',
            'Shootings sportifs et campagnes de marque',
            'Apparitions publiques & événements',
          ],
          cta: 'Réserver / Collaborer',
        },
      ],
    },
    beyond: {
      eyebrow: 'ATOUT DIFFÉRENCIANT',
      title: 'LA RIGUEUR HORS DU RING',
      csTitle: 'Étudiant en Informatique & Développeur',
      csBody:
        'Étudiant en 1re année d’informatique avec des projets publiés sur GitHub (@iyedomri). La même logique analytique guide ma lecture tactique sur le ring.',
      csCta: 'Voir GitHub (@iyedomri)',
      langTitle: 'Portée en 4 Langues',
      langBody:
        'Capacité à collaborer directement avec des marques et promoteurs en Arabe, Français, Anglais et bases en Allemand.',
    },
    contact: {
      eyebrow: 'CONTACT DIRECT · SANS INTERMÉDIAIRE',
      title: 'LANCER UNE COLLABORATION',
      subtitle:
        'Sélectionnez votre demande et envoyez un message pré-rempli directement par WhatsApp ou e-mail.',
      intents: [
        { id: 'sponsor', label: 'Sponsoring / Marque', placeholderTopic: 'Ex : Partenaire Kit / Campagne' },
        { id: 'fight', label: 'Combat / Sparring', placeholderTopic: 'Ex : Combat Amateur 63 kg / Camp' },
        { id: 'coaching', label: 'Coaching / Plan S&C', placeholderTopic: 'Ex : Analyse Vidéo + Planning S&C' },
        { id: 'appearance', label: 'Apparition / Média', placeholderTopic: 'Ex : Shooting / Événement' },
      ],
      form: {
        nameLabel: 'Votre Nom',
        namePlaceholder: 'Nom complet ou responsable',
        orgLabel: 'Marque / Club / Organisation (Optionnel)',
        orgPlaceholder: 'Entreprise, promotion ou objectif',
        topicLabel: 'Objet / Formule',
        messageLabel: 'Détails',
        messagePlaceholder: 'Dates, catégorie, idée de partenariat ou objectifs...',
        whatsappBtn: 'Envoyer sur WhatsApp',
        emailBtn: 'Envoyer par E-mail',
        copyMsgBtn: 'Copier le message',
        copiedFeedback: 'Copié !',
      },
      directTitle: 'Canaux Directs',
      directNote: 'Cliquez pour ouvrir ou copier.',
      copyEmailBtn: 'Copier E-mail',
    },
    mediaKit: {
      title: 'FICHE PRESSE & SPONSORING',
      subtitle: 'IYED OMRI (IYVER) — RÉSUMÉ 1 PAGE',
      printBtn: 'Imprimer / PDF',
      copyBtn: 'Copier le Pitch',
      copiedBtn: 'Pitch Copié !',
      closeBtn: 'Fermer',
      bioLabel: 'RÉSUMÉ ATHLÈTE',
      bioSummary:
        'Iyed Omri (18 ans) est un boxeur tunisien amateur invaincu (8–0), fausse patte et switch-hitter, évoluant à 63 kg (Légers à Welters) pour 183 cm et 184 cm d’allonge. Également étudiant en 1re année d’informatique (@iyedomri), il maîtrise l’arabe, le français et l’anglais (notions d’allemand).',
      lookingForLabel: 'OUVERT AUX OPPORTUNITÉS',
      lookingForItems: [
        'Partenariats officiels Équipement, Textile & Nutrition',
        'Combats Amateurs & Camps d’Entraînement (63–67 kg)',
        'Analyse Vidéo, Programmes Boxe en ligne & Plans S&C',
        'Campagnes publicitaires, Shootings & Apparitions',
      ],
    },
    footer: {
      tagline: 'IYED OMRI · BOXEUR AMATEUR TUNISIEN · MONASTIR',
      demoNote: 'VERSION DÉMO — À TESTER AVANT MISE EN PRODUCTION',
      rights: 'Conçu pour le lien en bio · @iyed._.omri',
    },
  },

  ar: {
    nav: {
      tape: 'البطاقة الفنية',
      story: 'القصة',
      gallery: 'الصور',
      sponsors: 'الرعاية',
      coaching: 'التدريب',
      contact: 'تواصل / حجز',
      cta: 'رعاية / حجز',
    },
    hero: {
      statusBadge: 'ملاكم هاوٍ بلا هزيمة (8–0) · المنستير، تونس · متاح للرعاية والنزالات',
      akaLabel: 'IYVER · @iyed._.omri',
      subtitle: 'ملاكم تونسي أعسر عمره 18 سنة · بلا هزيمة · أسلوب تكتيكي وقوي · طالب علوم حاسوب',
      quote:
        '« ألاكم من أجل الملاكمة نفسها — لأن الحلبة تجعلك تشعر بمعنى أن تكون حياً: الخوف، الفرح، الألم، والعيش على الحافة. »',
      primaryCta: 'للرعاية والشراكات',
      secondaryCta: 'التدريب والخطط',
      pressKitCta: 'ملف الإعلام والرعاية',
      statLabels: {
        record: 'السجل (هاوٍ)',
        weight: 'الخفيف / الوسط',
        frame: 'الطول / مدى الذراع',
        stance: 'أعسر · تبديل وضعية',
      },
      photoBadgeTop: 'تونس · 63 كغ',
      photoBadgeBottom: '183 سم · أعسر',
    },
    quickLinks: {
      heading: 'وصول سريع — اختر وجهتك مباشرة',
      items: [
        {
          id: 'ql-sponsor',
          eyebrow: '01 / العلامات التجارية',
          title: 'الرعاية والشراكات',
          desc: 'ادعم موهبة صاعدة بلا هزيمة في سن 18 في المعدات والملابس الرياضية والتغذية والمحتوى.',
          actionLabel: 'استكشف باقات الرعاية',
          targetSection: '#sponsors',
          intent: 'sponsor',
        },
        {
          id: 'ql-fights',
          eyebrow: '02 / المنظمون',
          title: 'النزالات ومعسكرات التدريب',
          desc: 'متاح في وزن 63 كغ (من الخفيف إلى الوسط) للنزالات والبطولات ومعسكرات السبارينغ.',
          actionLabel: 'طلب نزال أو معسكر',
          targetSection: '#contact',
          intent: 'fight',
        },
        {
          id: 'ql-coach',
          eyebrow: '03 / التدريب',
          title: 'تحليل الفيديو وبرامج S&C',
          desc: 'تحليل نزالات، تمارين ملاكمة أونلاين، جداول إعداد بدني وتدريب فردي.',
          actionLabel: 'عرض برامج التدريب',
          targetSection: '#coaching',
          intent: 'coaching',
        },
        {
          id: 'ql-code',
          eyebrow: '04 / خارج الحلبة',
          title: 'مشاريع البرمجة على GitHub',
          desc: 'طالب سنة أولى علوم حاسوب ومطور مشاريع برمجية عبر github.com/iyedomri.',
          actionLabel: 'فتح GitHub',
          targetSection: '#beyond',
          externalUrl: 'https://github.com/iyedomri',
        },
      ],
    },
    tape: {
      eyebrow: 'ملف الرياضي',
      title: 'البطاقة الفنية',
      subtitle: 'القياسات الحقيقية والأسلوب القتالي والجاهزية التنافسية.',
      edgeCalloutTitle: 'أفضلية بدنية وتكتيكية في وزن 63 كغ',
      edgeCalloutBody:
        'الجمع بين طول 183 سم ومدى ذراعين 184 سم في فئة الوزن الخفيف إلى الوسط يمنح تفوقاً واضحاً في المسافة، مع قدرة عالية على القتال بالوضعية العسرى وتبديل الاتجاهات.',
      specs: [
        { label: 'الاسم الكامل', value: 'إياد عمري', highlight: true },
        { label: 'الحساب / الهوية', value: 'IYVER (@iyed._.omri)' },
        { label: 'العمر', value: '18 سنة' },
        { label: 'السجل', value: '8 – 0 (بلا هزيمة)', highlight: true },
        { label: 'الوزن الحالي', value: '63 كغ' },
        { label: 'الفئة', value: 'الوزن الخفيف – الوسط' },
        { label: 'الطول', value: '183 سم' },
        { label: 'مدى الذراعين', value: '184 سم' },
        { label: 'الوضعية', value: 'أعسر · تبديل الوضعيات', highlight: true },
        { label: 'الأسلوب', value: 'ملاكم تكتيكي وقوي (Boxer-Puncher)' },
        { label: 'التمثيل', value: 'فريق المنستير · تونس' },
        { label: 'الدراسة', value: 'سنة أولى علوم الحاسوب' },
      ],
    },
    story: {
      eyebrow: 'الفصل الأول · البداية الحقيقية',
      title: 'لماذا أصعد إلى الحلبة',
      intro:
        'أنا في بداية الطريق — بلا ضجيج مصطنع وبلا ألقاب وهمية. شاب في الثامنة عشرة يبني مسيرته خطوة بخطوة بسجل نظيف وانضباط كامل داخل الحلبة وخارجها.',
      quoteTitle: 'بكلماته الخاصة',
      quoteBody:
        '« لا ألاكم بحثاً عن الشهرة الفارغة. ألاكم لأن الحلبة تجعلك تشعر بكل شيء بصدق: الخوف، السعادة، الألم، ومعنى أن تكون حياً على الحافة. »',
      tabs: [
        {
          id: 'edge',
          number: '01',
          title: 'الشغف',
          heading: 'القتال من أجل جوهر الملاكمة',
          body: 'بسجل 8–0 في ملاكمة الهواة بتونس، كل جولة تُكسب بالتعب والانضباط اليومي للوصول إلى منصات أكبر.',
          points: [
            'انطلاقة بلا هزيمة (8–0)',
            'شفافية كاملة في بناء المسيرة من الصفر',
            'التزام يومي في معسكرات التدريب بالمنستير',
          ],
        },
        {
          id: 'craft',
          number: '02',
          title: 'الأسلوب',
          heading: 'طول 183 سم وأسلوب أعسر متعدد الزوايا',
          body: 'السيطرة على المسافة باليد الأمامية مع القدرة على تبديل الوضعية واقتناص اللكمات المرتدة بدقة وقوة.',
          points: [
            'أعسر أساسي مع مرونة التبديل (Switch-Hitter)',
            'تفوق مدى 184 سم في فئة 63–67 كغ',
            'توازن بين التكتيك والحسم باللكمات',
          ],
        },
        {
          id: 'mind',
          number: '03',
          title: 'الحلبة والبرمجة',
          heading: 'انضباط رياضي وعقلية تقنية',
          body: 'خارج الصالة أدرس علوم الحاسوب (@iyedomri) وأتحدث 4 لغات، ما يمنح الشركات والجهات الراعية تعاملاً احترافياً ومحتوى عالي الجودة.',
          points: [
            'طالب علوم حاسوب بمشاريع على GitHub (@iyedomri)',
            '4 لغات: العربية، الفرنسية، الإنجليزية وأساسيات الألمانية',
            'سرعة تواصل والتزام تام مع الشركاء',
          ],
        },
      ],
    },
    gallery: {
      eyebrow: 'أرشيف الصور',
      title: 'من قلب الحلبة',
      subtitle: 'اضغط على أي صورة لعرضها بالحجم الكامل أو افتح بطاقة الإعلام القابلة للطباعة.',
      pressButton: 'فتح ملف الإعلام (صفحة واحدة)',
      zoomHint: 'عرض بالحجم الكامل',
    },
    sponsors: {
      eyebrow: 'الشراكات والرعاية',
      title: 'ادعم المسيرة من بدايتها',
      subtitle:
        'مفتوح حالياً لأولى عقود الرعاية الرسمية. الاستثمار في البداية يمنح علامتك التجارية حضوراً صادقاً ومحتوى مستمراً عبر إنستغرام وتيك توك.',
      earlyAdvantageBadge: 'ميزة الشريك الأول',
      earlyAdvantageTitle: 'لماذا تستثمر العلامات الذكية في مرحلة الانطلاقة؟',
      earlyAdvantageBody:
        'دعم إياد في عمر 18 سنة وبسجل 8–0 يعني أن علامتك التجارية تنمو مع كل معسكر ونزال ومقطع فيديو من اليوم الأول.',
      categoriesTitle: 'مجالات الشراكة المناسبة',
      categories: [
        {
          title: 'المعدات والملابس الرياضية',
          desc: 'قفازات، أربطة يد، أحذية ملاكمة وملابس تدريب تظهر يومياً في الحلبة والمحتوى.',
        },
        {
          title: 'التغذية والاستشفاء الرياضي',
          desc: 'مكملات، بروتين، ترطيب وأدوات استشفاء تدعم معسكرات وزن 63 كغ.',
        },
        {
          title: 'التقنية والساعات الذكية',
          desc: 'أجهزة تتبع الأداء والصوتيات والتقنية المناسبة لطالب علوم الحاسوب والرياضي.',
        },
        {
          title: 'الشركات المحلية والإقليمية',
          desc: 'العلامات التونسية والمغاربية والأوروبية الداعمة للمواهب الرياضية الصاعدة.',
        },
      ],
      packagesTitle: 'مسارات التعاون المقترحة',
      packages: [
        {
          id: 'kit-partner',
          tier: 'المستوى 01',
          name: 'شريك المعدات والملابس',
          tagline: 'دعم بالمنتجات + ظهور طبيعي في التدريبات',
          deliverables: [
            'استخدام المعدات والملابس في الحصص اليومية والسبارينغ',
            'مشاركات وتاغات عبر إنستغرام وتيك توك (@iyed._.omri)',
            'إدراج شعار ورابط العلامة في الموقع الرسمي',
          ],
          cta: 'طلب باقة المعدات',
        },
        {
          id: 'camp-partner',
          tier: 'المستوى 02',
          name: 'شريك المعسكر والمحتوى',
          tagline: 'حملة محتوى مخصصة + فيديوهات بعدة لغات',
          deliverables: [
            'فيديوهات ريلز مخصصة بالعربية أو الفرنسية أو الإنجليزية',
            'إدماج المنتج في تحضيرات النزالات',
            'مواد تصوير احترافية جاهزة لحسابات شركتكم',
          ],
          cta: 'طلب باقة المحتوى',
        },
        {
          id: 'lead-sponsor',
          tier: 'المستوى 03',
          name: 'الراعي الرئيسي',
          tagline: 'ظهور رئيسي على زي النزال والصفحة الأولى',
          deliverables: [
            'مساحة الشعار الرئيسية على زي الحلبة والدخول',
            'ظهور بارز في أعلى الموقع وملف الرعاية',
            'جلسات تصوير وحضور فعاليات وشراكة ممتدة',
          ],
          cta: 'مناقشة الرعاية الرئيسية',
        },
      ],
    },
    coaching: {
      eyebrow: 'التدريب، التحليل والفعاليات',
      title: 'تدرّب مع إياد',
      subtitle:
        'من تحليل فيديوهات النزالات إلى برامج الإعداد البدني وجداول الملاكمة المخصصة والحصص الفردية.',
      badge: 'أونلاين لكل العالم وحضورياً (المنستير)',
      services: [
        {
          id: 'video-analysis',
          number: '01',
          title: 'تحليل فيديو النزالات والسبارينغ',
          delivery: 'أونلاين · مراجعة تقنية',
          desc: 'أرسل مقاطع تدريباتك أو نزالاتك لتحصل على تحليل دقيق لحركة القدمين، الحراسة، المسافة وفرص الرد.',
          includes: [
            'ملاحظات فنية وتكتيكية مفصلة بالدقيقة',
            'تعديلات الزوايا للأعسر والأيمن',
            'تمارين محددة لتصحيح الأخطاء المتكررة',
          ],
          cta: 'احجز تحليل فيديو',
        },
        {
          id: 'online-workouts',
          number: '02',
          title: 'برامج تمارين ملاكمة أونلاين',
          delivery: 'أونلاين · خطة أسبوعية',
          desc: 'حصص شادوبوكسينغ، كيس ملاكمة، تركيبات هجومية ودفاعية مصممة حسب مستواك وأدواتك المتاحة.',
          includes: [
            'خطط تناسب المبتدئين والمنافسين',
            'تدرج واضح في التوافق والسرعة والإيقاع',
            'متابعة عبر واتساب وتعديل الأداء',
          ],
          cta: 'ابدأ خطة الملاكمة',
        },
        {
          id: 'sc-schedule',
          number: '03',
          title: 'جداول الإعداد البدني (S&C) والمعسكرات',
          delivery: 'أونلاين · خارطة متكاملة',
          desc: 'جداول أسبوعية للقوة والتحمل البدني مخصصة للملاكمة: القوة الانفجارية، الجري، اللياقة وإدارة الوزن.',
          includes: [
            'توزيع أسبوعي متوازن للملاكمة واللياقة',
            'تمارين الجري، التحمل الدوري وقوة الجذع',
            'تحضير الذروة البدنية قبل المواعيد المهمة',
          ],
          cta: 'اطلب جدول S&C',
        },
        {
          id: 'appearances',
          number: '04',
          title: 'تدريب فردي وحضور الفعاليات',
          delivery: 'حضوري / فعاليات',
          desc: 'حصص خاصة في الملاكمة والبادز (منطقة المنستير)، بالإضافة لجلسات التصوير التجاري والفعاليات.',
          includes: [
            'تدريب فردي 1-on-1 على التقنية والتركيز',
            'تعاونات إعلانية وتصوير ملابس رياضية',
            'مشاركة في الفعاليات وتجارب المحتوى',
          ],
          cta: 'حجز حصة أو فعالية',
        },
      ],
    },
    beyond: {
      eyebrow: 'نقطة تميز إضافية',
      title: 'انضباط خارج الحلبة أيضاً',
      csTitle: 'طالب علوم حاسوب ومطور',
      csBody:
        'أدرس في السنة الأولى علوم الحاسوب مع مشاريع برمجية منشورة على GitHub (@iyedomri). نفس العقلية التحليلية أستخدمها لقراءة الخصوم.',
      csCta: 'تصفح GitHub (@iyedomri)',
      langTitle: 'تواصل بـ 4 لغات للعلامات العالمية',
      langBody:
        'القدرة على التمثيل والتواصل المباشر مع الشركاء والمنظمين باللغة العربية والفرنسية والإنجليزية وأساسيات الألمانية.',
    },
    contact: {
      eyebrow: 'تواصل مباشر · بلا وسطاء',
      title: 'ابدأ الشراكة أو التدريب الآن',
      subtitle:
        'اختر نوع الطلب وسيتم تجهيز رسالتك مباشرة للإرسال عبر واتساب أو البريد الإلكتروني.',
      intents: [
        { id: 'sponsor', label: 'رعاية / علامة تجارية', placeholderTopic: 'مثال: شريك معدات / حملة' },
        { id: 'fight', label: 'عرض نزال / معسكر', placeholderTopic: 'مثال: نزال هاوٍ 63 كغ' },
        { id: 'coaching', label: 'تدريب / خطة S&C', placeholderTopic: 'مثال: تحليل فيديو + برنامج' },
        { id: 'appearance', label: 'فعالية / إعلام', placeholderTopic: 'مثال: تصوير / مقابلة' },
      ],
      form: {
        nameLabel: 'الاسم',
        namePlaceholder: 'الاسم الكامل',
        orgLabel: 'الشركة / النادي / الجهة (اختياري)',
        orgPlaceholder: 'اسم العلامة أو هدفك الشخصي',
        topicLabel: 'الموضوع / الباقة',
        messageLabel: 'التفاصيل',
        messagePlaceholder: 'اكتب التفاصيل أو التواريخ أو أهدافك التدريبية...',
        whatsappBtn: 'إرسال عبر واتساب',
        emailBtn: 'إرسال عبر البريد',
        copyMsgBtn: 'نسخ الرسالة',
        copiedFeedback: 'تم النسخ!',
      },
      directTitle: 'قنوات التواصل المباشر',
      directNote: 'اضغط للفتح أو النسخ فوراً.',
      copyEmailBtn: 'نسخ البريد',
    },
    mediaKit: {
      title: 'ملف الإعلام والرعاية',
      subtitle: 'إياد عمري (IYVER) — ملخص صفحة واحدة',
      printBtn: 'طباعة / PDF',
      copyBtn: 'نسخ الملخص',
      copiedBtn: 'تم النسخ!',
      closeBtn: 'إغلاق',
      bioLabel: 'نبذة الرياضي',
      bioSummary:
        'إياد عمري (18 سنة) ملاكم تونسي هاوٍ بلا هزيمة (8–0) بأسلوب أعسر وتبديل وضعيات في وزن 63 كغ (الخفيف – الوسط)، بطول 183 سم ومدى 184 سم. طالب سنة أولى علوم حاسوب (@iyedomri) ويتحدث العربية والفرنسية والإنجليزية (مع أساسيات الألمانية).',
      lookingForLabel: 'متاح لفرص',
      lookingForItems: [
        'رعاية رسمية للمعدات والملابس والتغذية الرياضية',
        'نزالات هواة ومعسكرات تدريبية إقليمية ودولية (63–67 كغ)',
        'تحليل الفيديو وبرامج الملاكمة واللياقة S&C أونلاين',
        'حملات دعائية وجلسات تصوير وحضور فعاليات',
      ],
    },
    footer: {
      tagline: 'إياد عمري · ملاكم تونسي هاوٍ · المنستير',
      demoNote: 'نسخة تجريبية (DEMO) — للمراجعة والاختبار قبل النشر الرئيسي',
      rights: 'مصمم لرابط البايو · @iyed._.omri',
    },
  },
}

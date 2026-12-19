const PUBLIC_URL = process.env.PUBLIC_URL || "";

export const HERO_IMAGE = `${PUBLIC_URL}/images/cobalt-velocity-r1.jpg`;

export const PRODUCTS = [
  {
    id: "alpine-grip-pro",
    category: "running",
    price: "1 990 MAD",
    badgeVariant: "secondary",
    image: `${PUBLIC_URL}/images/alpine-grip-pro.jpg`,
    fr: {
      discipline: "RUNNING · TRAIL",
      title: "Alpine Grip Pro",
      description: "Crampons multidirectionnels et plaque anti-roches intégrée.",
      badge: "DROP LIMITÉ",
    },
    ar: {
      discipline: "الجري · المسارات",
      title: "Alpine Grip Pro",
      description: "نتوءات متعددة الاتجاهات ولوحة حماية مدمجة ضد الصخور.",
      badge: "إصدار محدود",
    },
  },
  {
    id: "apex-core-lift",
    category: "training",
    price: "1 690 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/apex-core-lift.jpg`,
    fr: {
      discipline: "TRAINING · GYM",
      title: "Apex Core Lift",
      description:
        "Base large et renfort TPU au talon pour une stabilité maximale.",
      badge: "EN STOCK",
    },
    ar: {
      discipline: "التدريب · القاعة",
      title: "Apex Core Lift",
      description: "قاعدة عريضة ودعم TPU في الكعب لأقصى درجات الثبات.",
      badge: "متوفر",
    },
  },
  {
    id: "zurich-court-low",
    category: "athleisure",
    price: "1 790 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/zurich-court-low.jpg`,
    fr: {
      discipline: "ATHLEISURE",
      title: "Zurich Court Low",
      description:
        "Ligne épurée en cuir souple et semelle ergonomique haute durabilité.",
      badge: "CAPSULE",
    },
    ar: {
      discipline: "أسلوب رياضي",
      title: "Zurich Court Low",
      description: "تصميم أنيق من الجلد المرن ونعل مريح عالي المتانة.",
      badge: "كبسولة",
    },
  },
  {
    id: "velocity-marathon-x",
    category: "running",
    price: "2 190 MAD",
    badgeVariant: "secondary",
    image: HERO_IMAGE,
    fr: {
      discipline: "RUNNING · ROUTE",
      title: "Velocity Marathon X",
      description:
        "Plaque carbone intégrale et mousse azotée pour battre vos records.",
      badge: "NOUVEAU",
    },
    ar: {
      discipline: "الجري · الطريق",
      title: "Velocity Marathon X",
      description: "لوحة كربون كاملة ورغوة خفيفة لتحطيم أرقامك القياسية.",
      badge: "جديد",
    },
  },
  {
    id: "kaysar-pulse-hiit",
    category: "training",
    price: "1 490 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/apex-core-lift.jpg`,
    fr: {
      discipline: "TRAINING · HIIT",
      title: "Kaysar Pulse HIIT",
      description:
        "Amorti réactif avant-pied et maintien latéral pour sprints et sauts.",
      badge: "EN STOCK",
    },
    ar: {
      discipline: "التدريب · HIIT",
      title: "Kaysar Pulse HIIT",
      description: "امتصاص سريع في المقدمة ودعم جانبي للانطلاقات والقفز.",
      badge: "متوفر",
    },
  },
  {
    id: "geneva-knit-runner",
    category: "athleisure",
    price: "1 590 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/zurich-court-low.jpg`,
    fr: {
      discipline: "ATHLEISURE · URBAIN",
      title: "Geneva Knit Runner",
      description:
        "Maille technique respirante et semelle légère pour le quotidien.",
      badge: "BEST SELLER",
    },
    ar: {
      discipline: "أسلوب رياضي · يومي",
      title: "Geneva Knit Runner",
      description: "نسيج شبكي مسامي ونعل خفيف للراحة اليومية.",
      badge: "الأكثر مبيعاً",
    },
  },
];

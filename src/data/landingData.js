const PUBLIC_URL = process.env.PUBLIC_URL || "";

export const HERO_IMAGE = `${PUBLIC_URL}/images/cobalt-velocity-r1.jpg`;

const DEFAULT_SIZES = ["39", "40", "41", "42", "43", "44", "45"];

export const HERO_PRODUCT = {
  id: "cobalt-velocity-r1",
  sku: "KS-CVR1-00",
  category: "running",
  price: "2 390 MAD",
  badgeVariant: "secondary",
  image: HERO_IMAGE,
  sizes: DEFAULT_SIZES,
  colors: [
    { id: "cobalt", hex: "#1D4ED8", fr: "Cobalt / Blanc", ar: "أزرق كوبالت / أبيض" },
    { id: "navy", hex: "#05345C", fr: "Bleu Nuit / Signal", ar: "أزرق ليلي / قرمزي" },
  ],
  specs: {
    weight: "186 g",
    drop: "8 mm",
    cushion: "87 %",
    surface: { fr: "Route & Compétition", ar: "الطريق والمنافسة" },
  },
  fr: {
    discipline: "RUNNING · COMPÉTITION",
    title: "COBALT VELOCITY R1",
    description:
      "Géométrie suisse taillée pour la compétition. Retour d'énergie à 87 %, empeigne aérée sans coutures et talon stabilisateur.",
    longDescription:
      "Conçue pour les marathons et les séances au seuil, la Cobalt Velocity R1 associe une plaque carbone sur toute la longueur à une mousse double densité à haut rendement énergétique.",
    badge: "DROP LIMITÉ · 150 PAIRES",
    features: [
      "Plaque fibre de carbone incurvée pour une propulsion nette",
      "Empeigne monobloc en mesh technique ultra-respirant sans coutures",
      "Coque talonnière stabilisatrice réduisant la déperdition latérale",
      "Semelle extérieure en caoutchouc haute abrasion adaptée au bitume humide",
    ],
    materials:
      "Tige : Mesh polyester recyclé 82 % / TPU 18 %. Semelle intermédiaire : Mousse Pebax + plaque carbone. Nettoyage à la main à l'eau froide.",
  },
  ar: {
    discipline: "الجري · المنافسة",
    title: "COBALT VELOCITY R1",
    description:
      "هندسة سويسرية مصممة للمنافسة. استرجاع طاقة بنسبة 87٪، جزء علوي مهوى بدون خياطة وكعب مثبت.",
    longDescription:
      "مصممة لسباقات الماراثون والتدريبات السريعة، تجمع Cobalt Velocity R1 بين لوحة كربون كاملة الطول ورغوة مزدوجة الكثافة عالية الأداء.",
    badge: "إصدار محدود · 150 زوجاً",
    features: [
      "لوحة ألياف الكربون المنحنية لدفع أقوى في كل خطوة",
      "جزء علوي شبكي قطعة واحدة بدون خياطة للتهوية المثالية",
      "دعامة كعب مثبتة لتقليل الانحراف الجانبي",
      "نعل خارجي مقاوم للتآكل بثبات عالٍ على الطرق المبللة",
    ],
    materials:
      "الجزء العلوي: شبك بوليستر معاد تدويره 82% / TPU 18%. النعل الأوسط: رغوة Pebax + لوحة كربون. تنظيف يدوي بماء بارد.",
  },
};

export const PRODUCTS = [
  {
    id: "alpine-grip-pro",
    sku: "KS-AGP-01",
    category: "running",
    price: "1 990 MAD",
    badgeVariant: "secondary",
    image: `${PUBLIC_URL}/images/alpine-grip-pro.jpg`,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "slate-cobalt", hex: "#1D4ED8", fr: "Ardoise / Cobalt", ar: "رمادي داكن / كوبالت" },
      { id: "crimson", hex: "#BC103B", fr: "Nuit / Signal", ar: "ليلي / قرمزي" },
    ],
    specs: {
      weight: "258 g",
      drop: "6 mm",
      cushion: "82 %",
      surface: { fr: "Trail & Rocaille", ar: "المسارات والصخور" },
    },
    fr: {
      discipline: "RUNNING · TRAIL",
      title: "Alpine Grip Pro",
      description: "Crampons multidirectionnels et plaque anti-roches intégrée.",
      longDescription:
        "Taillée pour les terrains techniques et dénivelés exigeants, l'Alpine Grip Pro sécurise chaque appui grâce à ses crampons de 4,5 mm et son pare-pierres renforcé.",
      badge: "DROP LIMITÉ",
      features: [
        "Crampons multidirectionnels 4,5 mm haute adhérence sur boue et roche",
        "Plaque anti-roches flexible sous l'avant-pied",
        "Pare-pierres caoutchouc moulé à l'avant pour protéger les orteils",
        "Laçage rapide avec pochette de rangement sur la languette",
      ],
      materials:
        "Tige : Ripstop déperlant + renforts TPU. Semelle : Caoutchouc haute adhérence. Brossage doux après sortie boueuse.",
    },
    ar: {
      discipline: "الجري · المسارات",
      title: "Alpine Grip Pro",
      description: "نتوءات متعددة الاتجاهات ولوحة حماية مدمجة ضد الصخور.",
      longDescription:
        "مصممة للمسارات الجبلية والتضاريس الصعبة، تمنحك Alpine Grip Pro ثباتاً فائقاً بفضل نتوءات 4.5 ملم وحماية أمامية معززة.",
      badge: "إصدار محدود",
      features: [
        "نتوءات متعددة الاتجاهات 4.5 ملم لثبات ممتاز على الطين والصخور",
        "لوحة مرنة مضادة للصخور تحت مقدمة القدم",
        "حماية مطاطية أمامية لحماية الأصابع",
        "رباط سريع مع جيب مدمج في اللسان",
      ],
      materials:
        "الجزء العلوي: نسيج Ripstop مقاوم للماء + دعامات TPU. النعل: مطاط عالي الالتصاق. تنظيف بفرشاة ناعمة.",
    },
  },
  {
    id: "apex-core-lift",
    sku: "KS-ACL-02",
    category: "training",
    price: "1 690 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/apex-core-lift.jpg`,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "ice-cobalt", hex: "#1D4ED8", fr: "Blanc Glace / Cobalt", ar: "أبيض جليدي / كوبالت" },
      { id: "steel", hex: "#38485D", fr: "Acier / Noir", ar: "فولاذي / أسود" },
    ],
    specs: {
      weight: "312 g",
      drop: "4 mm",
      cushion: "74 %",
      surface: { fr: "Salle & Charges Lourdes", ar: "القاعة والأوزان" },
    },
    fr: {
      discipline: "TRAINING · GYM",
      title: "Apex Core Lift",
      description:
        "Base large et renfort TPU au talon pour une stabilité maximale.",
      longDescription:
        "Développée pour le squat, le soulevé de terre et le training fonctionnel, l'Apex Core Lift offre une plateforme rigide au talon et une flexibilité contrôlée à l'avant-pied.",
      badge: "EN STOCK",
      features: [
        "Talon rigide avec insert TPU stabilisateur anti-écrasement",
        "Base élargie offrant un ancrage optimal au sol",
        "Empeigne renforcée résistante aux frottements de corde",
        "Rainures de flexion sous les métatarses pour fentes et sauts",
      ],
      materials:
        "Tige : Mesh balistique + renforts synthétiques. Semelle : Caoutchouc plat haute densité. Nettoyage avec chiffon humide.",
    },
    ar: {
      discipline: "التدريب · القاعة",
      title: "Apex Core Lift",
      description: "قاعدة عريضة ودعم TPU في الكعب لأقصى درجات الثبات.",
      longDescription:
        "مصممة لتمارين السكوات ورفع الأثقال والتدريب الوظيفي، توفر Apex Core Lift منصة صلبة عند الكعب ومرونة مضبوطة في المقدمة.",
      badge: "متوفر",
      features: [
        "كعب صلب مع دعامة TPU تمنع الانضغاط تحت الأوزان",
        "قاعدة عريضة لثبات مثالي على الأرضية",
        "جزء علوي مقاوم للاحتكاك والتمارين المكثفة",
        "أخاديد مرنة في المقدمة للقفز والاندفاع",
      ],
      materials:
        "الجزء العلوي: شبك باليستي + دعامات صناعية. النعل: مطاط مسطح عالي الكثافة. تنظيف بقطعة قماش مبللة.",
    },
  },
  {
    id: "zurich-court-low",
    sku: "KS-ZCL-03",
    category: "athleisure",
    price: "1 790 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/zurich-court-low.jpg`,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "white-cobalt", hex: "#1D4ED8", fr: "Blanc Pur / Cobalt", ar: "أبيض نقي / كوبالت" },
      { id: "ice-grey", hex: "#94A3B8", fr: "Gris Glace / Blanc", ar: "رمادي جليدي / أبيض" },
    ],
    specs: {
      weight: "290 g",
      drop: "7 mm",
      cushion: "80 %",
      surface: { fr: "Urbain & Quotidien", ar: "المدينة والاستعمال اليومي" },
    },
    fr: {
      discipline: "ATHLEISURE",
      title: "Zurich Court Low",
      description:
        "Ligne épurée en cuir souple et semelle ergonomique haute durabilité.",
      longDescription:
        "Inspirée du design architectural suisse, la Zurich Court Low marie cuir pleine fleur souple, suède contrasté et semelle cupsole amortissante pour un confort toute la journée.",
      badge: "CAPSULE",
      features: [
        "Cuir pleine fleur souple avec empiècements en suède respirant",
        "Semelle intérieure ergonomique à mémoire de forme",
        "Cousu latéral cupsole garantissant une excellente longévité",
        "Contrefort talon Cobalt signature Kaysar Shop",
      ],
      materials:
        "Tige : Cuir pleine fleur 75 % / Suède 25 %. Doublure textile respirante. Entretien avec brosse douce et baume cuir.",
    },
    ar: {
      discipline: "أسلوب رياضي",
      title: "Zurich Court Low",
      description: "تصميم أنيق من الجلد المرن ونعل مريح عالي المتانة.",
      longDescription:
        "مستوحاة من التصميم المعماري السويسري، تجمع Zurich Court Low بين الجلد الطبيعي المرن والشمواه مع نعل مريح للاستخدام اليومي الطويل.",
      badge: "كبسولة",
      features: [
        "جلد طبيعي مرن مع لمسات من الشمواه المسامي",
        "نعل داخلي مريح يتكيف مع شكل القدم",
        "خياطة جانبية Cupsole لمتانة عالية",
        "لمسة كعب بلون الكوبالت المميز لـ Kaysar Shop",
      ],
      materials:
        "الجزء العلوي: جلد طبيعي 75% / شمواه 25%. بطانة قماشية مسامية. يُنظف بفرشاة ناعمة ومنظف جلد.",
    },
  },
  {
    id: "velocity-marathon-x",
    sku: "KS-VMX-04",
    category: "running",
    price: "2 190 MAD",
    badgeVariant: "secondary",
    image: HERO_IMAGE,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "cobalt-ice", hex: "#1D4ED8", fr: "Cobalt / Glace", ar: "كوبالت / جليدي" },
      { id: "navy-white", hex: "#05345C", fr: "Marine / Blanc", ar: "كحلي / أبيض" },
    ],
    specs: {
      weight: "194 g",
      drop: "8 mm",
      cushion: "89 %",
      surface: { fr: "Route & Semi-Marathon", ar: "الطريق ونصف الماراثون" },
    },
    fr: {
      discipline: "RUNNING · ROUTE",
      title: "Velocity Marathon X",
      description:
        "Plaque carbone intégrale et mousse azotée pour battre vos records.",
      longDescription:
        "Pensée pour les longues distances à allure soutenue, la Velocity Marathon X réduit la fatigue musculaire grâce à sa géométrie à bascule avant fluide.",
      badge: "NOUVEAU",
      features: [
        "Mousse infusée à l'azote ultra-légère et réactive",
        "Géométrie rocker favorisant une transition talon-orteils fluide",
        "Languette anatomique fine évitant les points de pression",
        "Semelle optimisée pour l'asphalte sec et humide",
      ],
      materials:
        "Tige : Tricot technique ventilé. Semelle intermédiaire : Mousse azotée + plaque carbone. Séchage à l'air libre.",
    },
    ar: {
      discipline: "الجري · الطريق",
      title: "Velocity Marathon X",
      description: "لوحة كربون كاملة ورغوة خفيفة لتحطيم أرقامك القياسية.",
      longDescription:
        "مصممة للمسافات الطويلة والسرعات العالية، تقلل Velocity Marathon X من إجهاد العضلات بفضل انحناءتها السلسة.",
      badge: "جديد",
      features: [
        "رغوة خفيفة جداً غنية بالنيتروجين لاستجابة فورية",
        "تصميم Rocker يسهل الانتقال السلس من الكعب إلى الأصابع",
        "لسان تشريحي رقيق يمنع نقاط الضغط",
        "نعل مخصص للإسفلت الجاف والمبلل",
      ],
      materials:
        "الجزء العلوي: نسيج محبوك مهوى. النعل الأوسط: رغوة النيتروجين + لوحة كربون. تجفيف بالهواء الطلق.",
    },
  },
  {
    id: "kaysar-pulse-hiit",
    sku: "KS-KPH-05",
    category: "training",
    price: "1 490 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/apex-core-lift.jpg`,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "cobalt-steel", hex: "#1D4ED8", fr: "Cobalt / Acier", ar: "كوبالت / فولاذي" },
      { id: "crimson-dark", hex: "#BC103B", fr: "Signal / Marine", ar: "قرمزي / كحلي" },
    ],
    specs: {
      weight: "275 g",
      drop: "5 mm",
      cushion: "79 %",
      surface: { fr: "HIIT & Cardio", ar: "التمارين عالية الكثافة" },
    },
    fr: {
      discipline: "TRAINING · HIIT",
      title: "Kaysar Pulse HIIT",
      description:
        "Amorti réactif avant-pied et maintien latéral pour sprints et sauts.",
      longDescription:
        "Conçue pour les enchaînements explosifs, la Kaysar Pulse HIIT combine amorti dynamique sous les orteils et cages latérales pour les changements de direction rapides.",
      badge: "EN STOCK",
      features: [
        "Capsule d'amorti réactive à l'avant-pied pour les box jumps",
        "Renforts latéraux verrouillant le médio-pied lors des pas chassés",
        "Col rembourré assurant un maintien confortable de la cheville",
        "Semelle non-marquante adaptée aux sols de studio",
      ],
      materials:
        "Tige : Mesh respirant + renforts thermocollés. Semelle : EVA double densité + caoutchouc. Lavage à la main.",
    },
    ar: {
      discipline: "التدريب · HIIT",
      title: "Kaysar Pulse HIIT",
      description: "امتصاص سريع في المقدمة ودعم جانبي للانطلاقات والقفز.",
      longDescription:
        "مصممة للتمارين الانفجارية السريعة، تجمع Kaysar Pulse HIIT بين امتصاص الصدمات في المقدمة والدعم الجانبي لتغيير الاتجاه بسرعة.",
      badge: "متوفر",
      features: [
        "وسادة امتصاص نشطة في المقدمة لتمارين القفز",
        "دعامات جانبية تثبت منتصف القدم أثناء الحركة الجانبية",
        "ياقة مبطنة لراحة وثبات الكاحل",
        "نعل لا يترك أثراً على أرضيات الصالات",
      ],
      materials:
        "الجزء العلوي: شبك مسامي + دعامات حرارية. النعل: EVA مزدوج الكثافة + مطاط. غسيل يدوي.",
    },
  },
  {
    id: "geneva-knit-runner",
    sku: "KS-GKR-06",
    category: "athleisure",
    price: "1 590 MAD",
    badgeVariant: "primary-container",
    image: `${PUBLIC_URL}/images/zurich-court-low.jpg`,
    sizes: DEFAULT_SIZES,
    colors: [
      { id: "ice-blue", hex: "#1D4ED8", fr: "Glace / Cobalt", ar: "جليدي / كوبالت" },
      { id: "slate-white", hex: "#38485D", fr: "Ardoise / Blanc", ar: "رمادي / أبيض" },
    ],
    specs: {
      weight: "232 g",
      drop: "8 mm",
      cushion: "85 %",
      surface: { fr: "Marche & Voyage", ar: "المشي والسفر" },
    },
    fr: {
      discipline: "ATHLEISURE · URBAIN",
      title: "Geneva Knit Runner",
      description:
        "Maille technique respirante et semelle légère pour le quotidien.",
      longDescription:
        "Légère comme une chaussure de course et sobre comme une sneaker suisse, la Geneva Knit Runner s'enfile facilement et accompagne vos journées actives sans fatigue.",
      badge: "BEST SELLER",
      features: [
        "Tige en maille tricotée 3D épousant la forme du pied",
        "Semelle intermédiaire ultra-souple absorbant les chocs urbains",
        "Tirant arrière facilitant l'enfilage rapide",
        "Poids plume de 232 g idéal pour les voyages et longues marches",
      ],
      materials:
        "Tige : Maille 3D respirante. Semelle : Mousse EVA légère + patins caoutchouc. Nettoyage doux à l'éponge.",
    },
    ar: {
      discipline: "أسلوب رياضي · يومي",
      title: "Geneva Knit Runner",
      description: "نسيج شبكي مسامي ونعل خفيف للراحة اليومية.",
      longDescription:
        "خفيفة كحذاء جري وأنيقة كحذاء سويسري يومي، تمنحك Geneva Knit Runner راحة فائقة طوال اليوم أثناء المشي والسفر.",
      badge: "الأكثر مبيعاً",
      features: [
        "نسيج محبوك ثلاثي الأبعاد يتكيف مع شكل القدم",
        "نعل أوسط مرن يمتص صدمات المشي اليومي",
        "شريط خلفي لسهولة الارتداء السريع",
        "وزن خفيف 232 غرام مثالي للسفر والمشي الطويل",
      ],
      materials:
        "الجزء العلوي: نسيج 3D مسامي. النعل: رغوة EVA خفيفة + مطاط. تنظيف لطيف بإسفنجة مبللة.",
    },
  },
];

export const ALL_PRODUCTS = [HERO_PRODUCT, ...PRODUCTS];

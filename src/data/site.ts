/**
 * ==========================================================
 *  EMS — بيانات الموقع كلها في مكان واحد
 *  عدّل أي نص / رقم / صورة / مشروع من هنا والموقع يتحدث تلقائياً
 *  ⚠️ البيانات الحالية أمثلة توضيحية — استبدلها ببيانات الشركة الحقيقية
 * ==========================================================
 */

const img = (name: string) => `/images/${name}.webp`;

/* ---------------- Images bank (local for instant loading) ---------------- */
export const IMG = {
  realReception1: img("real-reception-1"),
  realReception2: img("real-reception-2"),
  realDining: img("real-dining"),
  realKitchen1: img("real-kitchen-1"),
  realKitchen2: img("real-kitchen-2"),
  realKitchen3: img("real-kitchen-3"),
  realDressing1: img("real-dressing-1"),
  realDressing2: img("real-dressing-2"),
  realTvUnit: img("real-tv-unit"),
  realWoodWall: img("real-wood-wall"),
  realColumnLed: img("real-column-led"),
  realMirrorWall: img("real-mirror-wall"),
  realHiddenDoor: img("real-hidden-door"),
  realPanelWall: img("real-panel-wall"),
  villaNight: img("villaNight"),
  villaWood: img("villaWood"),
  villaPool: img("villaPool"),
  villaPool2: img("villaPool2"),
  villaPool3: img("villaPool3"),
  villaDark: img("villaDark"),
  houseModern: img("houseModern"),
  livingWarm: img("livingWarm"),
  livingOpen: img("livingOpen"),
  livingBeige: img("livingBeige"),
  livingYellow: img("livingYellow"),
  livingStairs: img("livingStairs"),
  livingGlass: img("livingGlass"),
  livingGrey: img("livingGrey"),
  livingBlue: img("livingBlue"),
  livingBright: img("livingBright"),
  livingBoho: img("livingBoho"),
  livingWood: img("livingWood"),
  livingPink: img("livingPink"),
  livingPanorama: img("livingPanorama"),
  diningRed: img("diningRed"),
  bedroomDark: img("bedroomDark"),
  bedroomWhite: img("bedroomWhite"),
  bedroomGreen: img("bedroomGreen"),
  bedroomLight: img("bedroomLight"),
  kitchenWhite: img("kitchenWhite"),
  kitchenIsland: img("kitchenIsland"),
  kitchenGrey: img("kitchenGrey"),
  bathroom: img("bathroom"),
  stairs: img("stairs"),
  hallway: img("hallway"),
  officeHall: img("officeHall"),
  officeLoft: img("officeLoft"),
  officeLounge: img("officeLounge"),
  construction: img("construction"),
  site: img("site"),
  drawing: img("drawing"),
  metalwork: img("metalwork"),
};

/* ---------------- Company ---------------- */
export const company = {
  name: "EMS",
  fullNameAr: "EMS للتشطيبات والديكورات",
  fullNameEn: "EMS Finishes & Decorations",
  slogan: "Finishing Today . Living Tomorrow",
  sloganAr: "نشطّب النهارده .. وتعيش بكرة",
  description:
    "شركة متخصصة في التصميم الداخلي والتشطيبات والديكورات للشقق والفلل والمقرات الإدارية والتجارية، نسلّمك مساحتك على المفتاح بجودة عالية والتزام كامل بالمواعيد.",
  phone: "+20 111 483 8609",
  phones: ["+20 111 483 8609"],
  whatsapp: "201114838609",
  email: "sales@emsegypt-eng.com",
  address: "القاهرة، جمهورية مصر العربية",
  hours: "السبت – الخميس: 10 ص – 8 م",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61597707321152",
    instagram: "https://www.instagram.com/ems.eng.eg",
    tiktok: "https://www.tiktok.com/@ems.eng.eg",
    youtube: "",
  },
};

export const nav = [
  { label: "الرئيسية", href: "/#home" },
  { label: "من نحن", href: "/#about" },
  { label: "خدماتنا", href: "/#services" },
  { label: "نظام الإشراف", href: "/#supervision" },
  { label: "حاسبة التكلفة", href: "/#calculator" },
  { label: "مشروعاتنا", href: "/projects" },
  { label: "تواصل معنا", href: "/#contact" },
];

/* ---------------- Stats ---------------- */
export const stats = [
  { value: 8, suffix: "+", label: "سنة خبرة" },
  { value: 150, suffix: "+", label: "مشروع منفّذ" },
  { value: 98, suffix: "%", label: "رضا العملاء" },
  { value: 60, suffix: "+", label: "مهندس وفني" },
];

/* ---------------- Services ---------------- */
export type Service = {
  slug: string;
  no: string;
  title: string;
  en: string;
  short: string;
  points: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "finishing",
    no: "01",
    title: "الديكور والتشطيبات",
    en: "Finishing & Decor",
    short: "تشطيب متكامل من المحارة حتى التسليم على المفتاح بأعلى معايير الجودة.",
    points: ["محارة وسباكة وكهرباء", "أرضيات رخام وبورسلين وباركيه", "دهانات وتأثيرات ديكورية"],
    image: IMG.realReception1,
  },
  {
    slug: "interior-design",
    no: "02",
    title: "التصميم الداخلي",
    en: "Interior Design",
    short: "تصميمات عصرية وكلاسيكية تعكس شخصيتك وتستغل كل متر في مساحتك.",
    points: ["مودرن – نيو كلاسيك – بوهو", "اختيار الخامات والألوان", "توزيع إضاءة احترافي"],
    image: IMG.realTvUnit,
  },
  {
    slug: "3d-design",
    no: "03",
    title: "تصميمات 3D",
    en: "3D Visualization",
    short: "شوف بيتك قبل ما يتنفذ بتصميمات ثلاثية الأبعاد واقعية بكل تفاصيلها.",
    points: ["رندر واقعي عالي الجودة", "جولات افتراضية 360°", "تعديلات حتى الاعتماد"],
    image: IMG.realWoodWall,
  },
  {
    slug: "consulting",
    no: "04",
    title: "التصميمات والاستشارات الهندسية",
    en: "Engineering Consulting",
    short: "رسومات تنفيذية ومخططات كهرباء وسباكة وتكييف وإشراف هندسي كامل.",
    points: ["رسومات تنفيذية", "حصر كميات وتسعير", "إشراف على التنفيذ"],
    image: "",
  },
  {
    slug: "construction",
    no: "05",
    title: "الإنشاءات والمقاولات",
    en: "Construction",
    short: "تنفيذ أعمال الإنشاءات الخرسانية والمباني بأعلى معايير السلامة.",
    points: ["هياكل خرسانية", "أعمال مباني وعزل", "ترميم وتدعيم"],
    image: "",
  },
  {
    slug: "project-management",
    no: "06",
    title: "إدارة المشروعات",
    en: "Project Management",
    short: "نخطط وندير مشروعك بجدول زمني واضح وتقارير دورية لحد التسليم.",
    points: ["جدول زمني ملزم", "تقارير أسبوعية بالصور", "ضبط التكلفة والجودة"],
    image: "",
  },
  {
    slug: "kitchens",
    no: "07",
    title: "تصميم وتنفيذ المطابخ",
    en: "Kitchens",
    short: "مطابخ عصرية بخامات HPL وأكريليك وخشب طبيعي وإكسسوارات أوروبية.",
    points: ["تصميم حسب المساحة", "خامات مقاومة للرطوبة", "ضمان على التصنيع"],
    image: IMG.realKitchen1,
  },
  {
    slug: "doors",
    no: "08",
    title: "الأبواب المخفية والأعمال الخشبية",
    en: "Hidden Doors & Woodwork",
    short: "أبواب مخفية وتجاليد خشب وغرف ملابس ودواليب بتصنيع وتركيب احترافي.",
    points: ["أبواب مخفية (Hidden Doors)", "غرف ملابس (Dressing)", "تجاليد خشب وليد بروفايل"],
    image: IMG.realDressing1,
  },
  {
    slug: "landscape",
    no: "09",
    title: "لاند سكيب وأنظمة ري حديثة",
    en: "Landscape",
    short: "تنسيق حدائق وتراسات وحمامات سباحة مع أنظمة ري أوتوماتيكية.",
    points: ["تنسيق حدائق وتراسات", "نجيل صناعي وطبيعي", "ري ذكي بالتنقيط"],
    image: "",
  },
];

/* ---------------- Supervision Plans (نظام نسبة الإشراف - Cost-Plus) ---------------- */
export const supervisionPlans = [
  {
    name: "الإشراف والتنفيذ الهندسي",
    en: "Engineering Supervision",
    badge: "نسبة إشراف ثابتة",
    sub: "شفافية 100% بالفواتير الأصلية",
    featured: false,
    features: [
      "شراء الخامات بسعر السوق الفعلي وبفواتير أصلية",
      "توفير صنايعية وفنيين معتمدين بأفضل مصنعيات",
      "إشراف هندسي يومي واستلام كل بند بدقة",
      "كشف حساب مالي مفصّل لكل بند أسبوعياً",
      "حرية كاملة في اختيار خاماتك ومستوى تشطيبك",
      "بدون أي زيادة خفية على الخامات أو المصنعيات",
    ],
  },
  {
    name: "التصميم والإشراف المتكامل",
    en: "Design & Build · Cost-Plus",
    badge: "نسبة إشراف + تصميم 3D",
    sub: "من الفكرة والـ 3D حتى تسليم المفتاح",
    featured: true,
    features: [
      "كل مميزات الإشراف والتنفيذ الهندسي",
      "تصميم داخلي 3D واقعي لكل مساحات الوحدة",
      "رسومات تنفيذية كاملة (كهرباء، سباكة، تكييف، جبس)",
      "مرافقة المهندس في اختيار السيراميك والأخشاب والدهانات",
      "جدول زمني واضح وتقارير فيديو أسبوعية",
      "ضمان مكتوب على أعمال التنفيذ والتأسيسات",
    ],
  },
  {
    name: "الإدارة الكاملة للمغتربين",
    en: "Remote Turnkey · Cost-Plus",
    badge: "إدارة شاملة بالنيابة عنك",
    sub: "شطّب بيتك في مصر وإنت في مكانك",
    featured: false,
    features: [
      "كل مميزات التصميم والإشراف المتكامل",
      "إدارة المشتريات والتعاقدات بالكامل بالنيابة عنك",
      "تقارير مالية ومصوّرة أسبوعية بالفواتير على واتساب",
      "متابعة مباشرة بمكالمات فيديو من داخل الموقع",
      "تصنيع وتركيب المطابخ والدريسنج روم حسب التصميم",
      "تسليم مفتاح جاهز على السكن فوراً",
    ],
  },
];

/* ---------------- Projects ---------------- */
export type ProjectCategory = "residential" | "villas" | "administrative" | "commercial";

export const categories: { key: ProjectCategory | "all"; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "residential", label: "شقق سكنية" },
  { key: "villas", label: "فلل" },
  { key: "administrative", label: "مقرات إدارية" },
  { key: "commercial", label: "تجاري" },
];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area: string;
  duration: string;
  year: string;
  style: string;
  cover: string;
  gallery: string[];
  summary: string;
  description: string;
  scope: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ems-luxury-apartment",
    title: "تشطيب شقة مودرن فاخرة – تنفيذ EMS",
    category: "residential",
    location: "قريباً",
    area: "قريباً",
    duration: "قريباً",
    year: "2026",
    style: "Modern Luxury",
    cover: IMG.realReception1,
    gallery: [IMG.realReception1, IMG.realDining, IMG.realReception2, IMG.realTvUnit, IMG.realWoodWall],
    summary: "تنفيذ وتشطيب كامل على المفتاح لريسبشن وسفرة ومكتبة تلفزيون خشب وإضاءة ليد بروفايل.",
    description:
      "أحد مشروعات EMS المنفّذة بالكامل على أرض الواقع: أرضيات بورسلين رمادي، أسقف جبس بورد بإضاءة دافئة مخفية، تجاليد خشب طبيعي، ومكتبة تلفزيون مصنّعة خصيصاً.",
    scope: ["تشطيب على المفتاح", "تجاليد خشب", "مكتبة TV", "إضاءة ليد بروفايل", "بورسلين"],
    featured: true,
  },
  {
    slug: "ems-modern-kitchen",
    title: "تصميم وتنفيذ مطبخ مودرن فاخر",
    category: "residential",
    location: "قريباً",
    area: "قريباً",
    duration: "قريباً",
    year: "2026",
    style: "Modern Kitchen",
    cover: IMG.realKitchen1,
    gallery: [IMG.realKitchen1, IMG.realKitchen2, IMG.realKitchen3],
    summary: "مطبخ عصري بدمج الخشب الدافئ والكشمير مع دولاب زجاج فيميه مضيء وإضاءة مخفية.",
    description:
      "تصنيع وتركيب مطبخ متكامل بخامات مقاومة للرطوبة والحرارة، مع توزيع مدروس للأجهزة المدمجة ودولاب عرض زجاجي بإضاءة داخلية.",
    scope: ["تصميم 3D", "تصنيع وتركيب", "إضاءة ليد داخلية", "أجهزة بلت إن"],
    featured: true,
  },
  {
    slug: "ems-walkin-dressing",
    title: "غرفة ملابس (Dressing Room) بالكامل",
    category: "residential",
    location: "قريباً",
    area: "قريباً",
    duration: "قريباً",
    year: "2026",
    style: "Warm Wood",
    cover: IMG.realDressing1,
    gallery: [IMG.realDressing1, IMG.realDressing2, IMG.realHiddenDoor],
    summary: "غرفة ملابس خشب دافئ بوحدات تخزين مقسّمة وإضاءة ليد داخلية وأبواب مخفية.",
    description:
      "تنفيذ غرفة ملابس كاملة باستغلال مثالي للمساحة، تشمل أدراج منظمة ووحدات تعليق وإضاءة داخلية دافئة وأرضيات باركيه.",
    scope: ["تصنيع خشب", "إضاءة داخلية", "أبواب مخفية", "أرضيات باركيه"],
    featured: true,
  },
  {
    slug: "ems-wood-cladding-doors",
    title: "تجاليد خشب وأبواب مخفية وعمود مضيء",
    category: "residential",
    location: "قريباً",
    area: "قريباً",
    duration: "قريباً",
    year: "2026",
    style: "Contemporary",
    cover: IMG.realWoodWall,
    gallery: [IMG.realWoodWall, IMG.realColumnLed, IMG.realMirrorWall, IMG.realPanelWall, IMG.realHiddenDoor],
    summary: "أعمال ديكور وتجاليد حوائط خشبية مع مرايات فيميه وأبواب مخفية وإضاءة ديكورية.",
    description:
      "تنفيذ تفاصيل ديكورية دقيقة تشمل تجاليد خشب شرائح، أبواب مخفية مدمجة مع الحائط، عمود ديكوري بإضاءة ليد، ومرايات فيميه.",
    scope: ["تجاليد خشب", "أبواب مخفية", "مرايات فيميه", "إضاءة معمارية"],
    featured: true,
  },
];

/* ---------------- Process ---------------- */
export const processSteps = [
  { title: "التواصل والمعاينة", desc: "نزور موقعك مجاناً، نسمع احتياجاتك ونرفع المقاسات بدقة." },
  { title: "التصميم والتسعير", desc: "نجهز التصميم الـ 3D وعرض سعر تفصيلي واضح بدون مفاجآت." },
  { title: "التعاقد والجدول الزمني", desc: "عقد رسمي بمواصفات الخامات وجدول زمني ملزم لكل مرحلة." },
  { title: "التنفيذ والمتابعة", desc: "فريق متخصص وإشراف هندسي يومي وتقارير مصورة أسبوعياً." },
  { title: "التسليم والضمان", desc: "نسلمك على المفتاح في الميعاد مع ضمان مكتوب وخدمة ما بعد البيع." },
];

/* ---------------- Why us ---------------- */
export const whyUs = [
  { title: "التزام بالمواعيد", desc: "جدول زمني مكتوب في العقد وغرامة تأخير لصالحك." },
  { title: "شفافية في الأسعار", desc: "عرض سعر تفصيلي بالبند والكمية، ومفيش أي تكاليف مخفية." },
  { title: "خامات أصلية", desc: "بنتعامل مع موردين معتمدين وبنوريك الخامات قبل التركيب." },
  { title: "ضمان حقيقي", desc: "ضمان مكتوب يصل إلى 5 سنوات وصيانة دورية." },
];

/* ---------------- Testimonials (قريباً — بانتظار آراء العملاء الحقيقية) ---------------- */
export const testimonials: { name: string; role: string; text: string }[] = [];

/* ---------------- Team (قريباً — بانتظار بيانات فريق العمل الحقيقية) ---------------- */
export const team: { name: string; role: string }[] = [];

/* ---------------- Brands (الخامات اللي بنشتغل بيها) ---------------- */
export const brands = [
  "Jotun", "Sipes", "GROHE", "Duravit", "Ideal Standard", "Schneider", "Legrand", "Cleopatra", "Knauf", "Porcelanosa",
];

/* ---------------- FAQ ---------------- */
export const faqs = [
  {
    q: "إزاي بتشتغلوا بنظام نسبة الإشراف (Cost-Plus)؟",
    a: "بتدفع التكلفة الفعلية للخامات والمصنعيات بسعر السوق الحقيقي مع استلام كل الفواتير الأصلية، وتتقاضى EMS نسبة إشراف هندسي متفق عليها في العقد مقابل الإدارة والتنفيذ والاستلام.",
  },
  {
    q: "ليه نظام نسبة الإشراف أفضل وأوفر من الباقات؟",
    a: "لأنك مش مجبر على خامات محددة بجودة أقل عشان تظبط سعر الباقة؛ بتختار خاماتك بحرية كاملة وبتدفع سعرها الحقيقي فقط بدون أي هامش ربح خفي على المواد.",
  },
  { q: "هل المعاينة مجانية؟", a: "أيوه، المعاينة ورفع المقاسات مجاناً تماماً داخل القاهرة الكبرى والجيزة." },
  { q: "المدة المتوقعة لتشطيب شقة؟", a: "شقة متوسطة (150–200م²) بتاخد من 3 لـ 4 شهور حسب حجم الأعمال والتعديلات المطلوبة." },
  { q: "هل أقدر أشوف التصميم قبل التنفيذ؟", a: "طبعاً، بنعملك تصميم 3D واقعي ومش بنبدأ التنفيذ غير بعد اعتمادك النهائي لكل تفصيلة." },
  { q: "إيه الضمان اللي بتقدموه؟", a: "ضمان مكتوب على جودة التنفيذ والتأسيسات (السباكة والكهرباء) مع التزام كامل بالمواصفات الهندسية." },
];

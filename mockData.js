/* =========================================================
   mockData.js - بيانات وهمية مؤقتة
   ========================================================= */

// ---------- إعدادات المتجر العامة ----------
export const storeInfo = {
  name: "Tech Phone",
  tagline: "المركز الأول لخدمات الاتصالات الراقية",
  heroTitle: "مرحباً بك في Tech Phone",
  heroSubtitle:
    "نقدم لكم أحدث إصدارات الهواتف العالمية وأفخم الإكسسوارات مع ضمان استثنائي",
  heroCtaText: "تصفح الأجهزة الآن",
  phone: "0940994351",
  whatsapp: "963940994351", // بدون صفر بالأول عشان الواتساب يشتغل صح
  address: "دمشق - شارع الحمرا - مقابل المركز التجاري",
  workHours: "يومياً من 10 صباحاً حتى 10 مساءً",
  mapLocation: { lat: 33.5138, lng: 36.2765 },
  copyright: "© 2024 Tech Phone - جميع الحقوق محفوظة",
};

// ---------- سعر الصرف (1$ = X ل.س) ----------
export const exchangeRate = 15000;

// ---------- الإعلانات ----------
export const advertisements = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1400&q=80&auto=format&fit=crop",
    link: "#/category/phones",
    active: true,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1400&q=80&auto=format&fit=crop",
    link: "#/products",
    active: true,
  },
];

// ---------- الأقسام ----------
export const categories = [
  {
    id: "phones",
    name: "الهواتف الذكية",
    icon: "bi-phone",
    description: "أحدث إصدارات الهواتف من كبرى الشركات العالمية",
  },
  {
    id: "tablets",
    name: "الأجهزة اللوحية",
    icon: "bi-tablet",
    description: "تابلت احترافي للعمل والترفيه بمواصفات عالية",
  },
  {
    id: "watches",
    name: "الساعات الذكية",
    icon: "bi-smartwatch",
    description: "ساعات ذكية تجمع بين الأناقة والتقنية",
  },
  {
    id: "headphones",
    name: "السماعات",
    icon: "bi-headphones",
    description: "سماعات أصلية بصوت نقي وتقنيات عزل حديثة",
  },
  {
    id: "accessories",
    name: "الإكسسوارات",
    icon: "bi-bag",
    description: "شواحن، كابلات، جرابات وكل ما تحتاجه أجهزتك",
  },
  {
    id: "laptops",
    name: "الحواسيب المحمولة",
    icon: "bi-laptop",
    description: "لابتوبات احترافية للأعمال والدراسة والألعاب",
  },
];

// ---------- المنتجات (وهمية) ----------
export const products = [
  {
    id: "p1",
    categoryId: "phones",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    status: "new",
    priceUsd: 1200,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80&auto=format&fit=crop",
    ],
    description:
      "أقوى إصدار من آبل مع شريحة A17 Pro وكاميرا احترافية وتصميم من التيتانيوم.",
    specs: {
      screen: "6.7 بوصة",
      cpu: "A17 Pro",
      ram: "8GB",
      storage: "256GB",
      camera: "48MP",
      battery: "4441mAh",
    },
    colors: ["تيتانيوم طبيعي", "أزرق", "أسود"],
    createdAt: "2024-11-20",
  },
  {
    id: "p2",
    categoryId: "phones",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    status: "new",
    priceUsd: 1100,
    offerPriceUsd: 999,
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80&auto=format&fit=crop",
    ],
    description: "رائد الأداء مع قلم S Pen وكاميرا 200MP وشاشة Dynamic AMOLED.",
    specs: {
      screen: "6.8 بوصة",
      cpu: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "512GB",
      camera: "200MP",
      battery: "5000mAh",
    },
    colors: ["أسود", "رمادي", "بنفسجي"],
    createdAt: "2024-11-18",
  },
  {
    id: "p3",
    categoryId: "phones",
    name: "Xiaomi 14",
    brand: "Xiaomi",
    status: "new",
    priceUsd: 700,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80&auto=format&fit=crop",
    ],
    description: "أداء استثنائي مع كاميرا Leica وشحن سريع 90W.",
    specs: {
      screen: "6.36 بوصة",
      cpu: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      camera: "50MP",
      battery: "4610mAh",
    },
    colors: ["أسود", "أخضر"],
    createdAt: "2024-11-15",
  },
  {
    id: "p4",
    categoryId: "phones",
    name: "iPhone 13",
    brand: "Apple",
    status: "used",
    priceUsd: 550,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800&q=80&auto=format&fit=crop",
    ],
    description: "جهاز مستعمل بحالة ممتازة، بطارية 89%، بدون خدوش.",
    specs: {
      screen: "6.1 بوصة",
      cpu: "A15 Bionic",
      ram: "4GB",
      storage: "128GB",
      camera: "12MP",
      battery: "3240mAh",
    },
    colors: ["أزرق", "وردي"],
    createdAt: "2024-11-10",
  },
  {
    id: "p5",
    categoryId: "tablets",
    name: "iPad Pro 12.9",
    brand: "Apple",
    status: "new",
    priceUsd: 1300,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop",
    ],
    description: "شاشة Liquid Retina XDR مع شريحة M2 للأعمال الاحترافية.",
    specs: {
      screen: "12.9 بوصة",
      cpu: "M2",
      ram: "8GB",
      storage: "256GB",
      camera: "12MP",
      battery: "10758mAh",
    },
    colors: ["فضي", "رمادي"],
    createdAt: "2024-11-08",
  },
  {
    id: "p6",
    categoryId: "watches",
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    status: "new",
    priceUsd: 800,
    offerPriceUsd: 749,
    image:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80&auto=format&fit=crop",
    ],
    description: "ساعة رياضية احترافية مع شاشة Retina وبطارية تدوم 36 ساعة.",
    specs: {
      screen: "49mm",
      cpu: "S9 SiP",
      ram: "1GB",
      storage: "64GB",
      camera: "—",
      battery: "564mAh",
    },
    colors: ["تيتانيوم"],
    createdAt: "2024-11-05",
  },
  {
    id: "p7",
    categoryId: "headphones",
    name: "AirPods Pro 2",
    brand: "Apple",
    status: "new",
    priceUsd: 250,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80&auto=format&fit=crop",
    ],
    description: "عزل ضوضاء نشط مع صوت مكاني وشريحة H2.",
    specs: {
      screen: "—",
      cpu: "H2",
      ram: "—",
      storage: "—",
      camera: "—",
      battery: "6h",
    },
    colors: ["أبيض"],
    createdAt: "2024-11-02",
  },
  {
    id: "p8",
    categoryId: "laptops",
    name: "MacBook Pro 14 M3",
    brand: "Apple",
    status: "new",
    priceUsd: 1800,
    offerPriceUsd: null,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop",
    ],
    description: "لابتوب احترافي بشريحة M3 وشاشة Liquid Retina XDR.",
    specs: {
      screen: "14.2 بوصة",
      cpu: "M3",
      ram: "16GB",
      storage: "512GB",
      camera: "1080p",
      battery: "70Wh",
    },
    colors: ["فضي", "رمادي فلكي"],
    createdAt: "2024-10-28",
  },
];

// ---------- دوال مساعدة ----------
export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

// ---------- الإحصائيات ----------
export const quickStats = [
  { value: "ضمان 12 شهر", label: "ضمان شامل على كافة الأجهزة" },
  { value: "+100", label: "عميل يثق بنا" },
  { value: "صيانة فورية", label: "بأيدي مهندسين و خبراء" },
];

// ---------- المميزات ----------
export const features = [
  {
    id: 1,
    icon: "bi-patch-check",
    title: "ضمان رسمي",
    description: "ضمان شامل ومعتمد على جميع الأجهزة لمدة تصل إلى 24 شهراً.",
  },
  {
    id: 2,
    icon: "bi-truck",
    title: "شحن سريع",
    description: "توصيل سريع لجميع المحافظات خلال 24 إلى 48 ساعة.",
  },
  {
    id: 3,
    icon: "bi-headset",
    title: "دعم فني",
    description: "فريق دعم فني متاح للإجابة على استفساراتك طوال الأسبوع.",
  },
  {
    id: 4,
    icon: "bi-tags",
    title: "أفضل سعر",
    description: "أسعار تنافسية مع عروض حصرية لا تجدها في أي مكان آخر.",
  },
  {
    id: 5,
    icon: "bi-tools",
    title: "صيانة",
    description: "خدمة صيانة احترافية بأيدي مهندسين خبراء وبقطع أصلية.",
  },
  {
    id: 6,
    icon: "bi-box-seam",
    title: "إكسسوارات أصلية",
    description: "تشكيلة واسعة من الإكسسوارات الأصلية والعلامات الموثوقة.",
  },
];

// ---------- روابط التنقل ----------
export const navLinks = [
  { label: "الرئيسية", href: "#/" },
  { label: "المنتجات", href: "#/products" },
  { label: "موقعنا", href: "#/location" },
  { label: "التواصل", href: "#/contact" },
];

// ---------- السوشال ----------
export const socialLinks = [
  { platform: "facebook", icon: "bi-facebook", url: "#" },
  { platform: "instagram", icon: "bi-instagram", url: "#" },
  { platform: "telegram", icon: "bi-telegram", url: "#" },
];

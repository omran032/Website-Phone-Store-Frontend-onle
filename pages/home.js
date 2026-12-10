/* =========================================================
   pages/home.js - الصفحة الرئيسية
   ========================================================= */

import {
  storeInfo,
  advertisements,
  categories,
  quickStats,
  features,
} from "../mockData.js";

export function renderHome() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
        ${heroHTML()}
        ${adsHTML()}
        ${categoriesHTML()}
        ${statsHTML()}
        ${featuresHTML()}
        ${mapHTML()}
    `;

  // تهيئة الخريطة بعد حقن HTML
  initMap();

  // تشغيل الحركة التلقائية كل 3 ثواني
  startAutoHighlight(".categories-grid", ".category-card", 3000);
  startAutoHighlight(".features-grid", ".feature-card", 3000);

  // تفعيل التمرير الناعم لأزرار CTA
  const cta = document.getElementById("hero-cta");
  if (cta) {
    cta.addEventListener("click", (e) => {
      e.preventDefault();
      document
        .getElementById("categories-section")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

/* ---------- Hero ---------- */
function heroHTML() {
  return `
    <section class="hero-section">
        <div class="container">
            <span class="hero-badge">${storeInfo.tagline}</span>
            <h1 class="hero-title">${storeInfo.heroTitle}</h1>
            <p class="hero-subtitle">${storeInfo.heroSubtitle}</p>
            <a href="#/category/phones" id="hero-cta" class="btn-sky hero-cta">
                <i class="bi bi-grid-3x3-gap me-2"></i>
                ${storeInfo.heroCtaText}
            </a>
        </div>
    </section>
    `;
}

/* ---------- الإعلانات (1 أو 2 كحد أقصى) ---------- */
function adsHTML() {
  const activeAds = advertisements.filter((a) => a.active).slice(0, 2);
  if (activeAds.length === 0) return "";

  const gridClass = activeAds.length === 2 ? "ads-grid two-ads" : "ads-grid";

  const banners = activeAds
    .map(
      (ad) => `
        <a href="${ad.link || "#/"}" class="ad-banner">
            <img src="${ad.image}" alt="إعلان" loading="lazy" />
        </a>`,
    )
    .join("");

  return `
    <section class="ads-section">
        <div class="container">
            <div class="${gridClass}">
                ${banners}
            </div>
        </div>
    </section>
    `;
}

//* ---------- الأقسام ---------- */
function categoriesHTML() {
  const cards = categories
    .map(
      (cat) => `
        <a href="#/category/${cat.id}" class="text-decoration-none">
            <div class="category-card">
                <div class="category-icon">
                    <i class="bi ${cat.icon}"></i>
                </div>
                <h3 class="category-name">${cat.name}</h3>
                <p class="category-desc">${cat.description}</p>
                <span class="category-link">
                    استكشف
                    <i class="bi bi-arrow-left"></i>
                </span>
            </div>
        </a>`,
    )
    .join("");

  return `
    <section class="section categories-section" id="products-section">
            <div class="container">
            <div class="section-title">
                <h2>تسوق حسب القسم</h2>
                <p>اختر القسم الذي تبحث عنه واستكشف أحدث المنتجات</p>
            </div>
            <div class="categories-grid">
                ${cards}
            </div>
        </div>
    </section>
    `;
}

/* ---------- الإحصائيات ---------- */
function statsHTML() {
  const items = quickStats
    .map(
      (stat) => `
        <div class="stat-item">
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label"><span>${stat.label}</span></div>
        </div>`,
    )
    .join("");

  return `
    <section class="stats-section">
        <div class="container">
            <div class="stats-grid">
                ${items}
            </div>
        </div>
    </section>
    `;
}

/* ---------- المميزات ---------- */
function featuresHTML() {
  const cards = features
    .map(
      (f) => `
        <div class="feature-card">
            <div class="feature-icon">
                <i class="bi ${f.icon}"></i>
            </div>
            <h4 class="feature-title">${f.title}</h4>
            <p class="feature-desc">${f.description}</p>
        </div>`,
    )
    .join("");

  return `
     <section class="section" id="offers-section">
        <div class="container">
            <div class="section-title">
                <h2>لماذا تختارنا؟</h2>
                <p>نقدم لك تجربة تسوق استثنائية بمعايير احترافية</p>
            </div>
            <div class="features-grid">
                ${cards}
            </div>
        </div>
    </section>
    `;
}

/* ---------- الخريطة والتواصل ---------- */
function mapHTML() {
  return `
    <section class="section map-section" id="location-section">
            <div class="container">
            <div class="section-title">
                <h2>موقعنا وتواصل معنا</h2>
                <p>زورونا في المتجر أو تواصلوا معنا مباشرة</p>
            </div>
            <div class="row g-4">
                <div class="col-lg-7">
                    <div class="map-wrapper">
                        <div id="store-map"></div>
                    </div>
                </div>
                <div class="col-lg-5">
                    <div class="contact-info-card" id="contact-section">
                                            <h3>معلومات التواصل</h3>
                        <div class="contact-info-item">
                            <div class="contact-info-icon"><i class="bi bi-geo-alt"></i></div>
                            <div class="contact-info-text">
                                <h6>العنوان</h6>
                                <p>${storeInfo.address}</p>
                            </div>
                        </div>
                        <div class="contact-info-item">
                            <div class="contact-info-icon"><i class="bi bi-telephone"></i></div>
                            <div class="contact-info-text">
                                <h6>الهاتف</h6>
                                <p dir="ltr">${storeInfo.phone}</p>
                            </div>
                        </div>
                        <div class="contact-info-item">
                            <div class="contact-info-icon"><i class="bi bi-clock"></i></div>
                            <div class="contact-info-text">
                                <h6>ساعات العمل</h6>
                                <p>${storeInfo.workHours}</p>
                            </div>
                        </div>
  
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

/* ---------- تهيئة خريطة Leaflet ---------- */
function initMap() {
  const mapEl = document.getElementById("store-map");
  if (!mapEl || typeof L === "undefined") return;

  const { lat, lng } = storeInfo.mapLocation;

  const map = L.map("store-map", { scrollWheelZoom: false }).setView(
    [lat, lng],
    14,
  );

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  L.marker([lat, lng])
    .addTo(map)
    .bindPopup(`<b>${storeInfo.name}</b><br>${storeInfo.address}`)
    .openPopup();
}

/* =========================================================
   حركة التحديد التلقائي (Auto Highlight)
   ========================================================= */
function startAutoHighlight(
  containerSelector,
  cardSelector,
  intervalTime = 3000,
) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const cards = container.querySelectorAll(cardSelector);
  if (cards.length === 0) return;

  let currentIndex = 0;

  // نبدأ بتفعيل أول كرت
  cards[currentIndex].classList.add("auto-highlight");

  setInterval(() => {
    // نشيل التفعيل عن الكرت الحالي
    cards[currentIndex].classList.remove("auto-highlight");

    // ننتقل للكرت التالي
    currentIndex = (currentIndex + 1) % cards.length;

    // نضيف التفعيل للكرت الجديد
    cards[currentIndex].classList.add("auto-highlight");
  }, intervalTime);
}

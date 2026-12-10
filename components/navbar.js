/* =========================================================
   components/navbar.js - الناف بار الثابت (موحد لجميع الشاشات)
   ========================================================= */

import { storeInfo, navLinks } from "../mockData.js";

export function renderNavbar() {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  // روابط التنقل
  const links = navLinks
    .map(
      (link) => `
        <li class="nav-item">
            <a class="nav-link" href="${link.href}">${link.label}</a>
        </li>`,
    )
    .join("");

  const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(
    "مرحباً، أرغب بالاستفسار عن منتجاتكم",
  )}`;

  container.innerHTML = `
    <nav class="navbar site-navbar">
        <div class="container d-flex justify-content-between align-items-center">
            
            <!-- الشعار -->
            <a class="navbar-brand" href="#/">
                <i class="bi bi-shield-fill-check brand-logo-icon"></i>
                <span class="brand-text">${storeInfo.name}</span>
            </a>

            <!-- روابط التنقل (تظهر دائماً) -->
            <ul class="navbar-nav flex-row mx-auto mb-0 nav-links-list">
                ${links}
            </ul>

            <!-- زر واتساب (يظهر دائماً) -->
            <a href="${whatsappUrl}" target="_blank" rel="noopener"
               class="btn-whatsapp-nav">
                <i class="bi bi-whatsapp"></i>
                <span class="whatsapp-text">اتصل فوراً</span>
            </a>

        </div>
    </nav>
    `;

  highlightActiveLink();
  window.removeEventListener("hashchange", highlightActiveLink);
  window.addEventListener("hashchange", highlightActiveLink);
}

/* =========================================================
   التفعيل الذكي (عند الضغط + عند السكرول)
   ========================================================= */
function highlightActiveLink() {
  const currentHash = window.location.hash || "#/";

  document.querySelectorAll(".site-navbar .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentHash) {
      link.classList.add("active");
    } else if (href === "#/" && currentHash.startsWith("#/category/")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// نربط التفعيل مع تغيير الرابط
window.removeEventListener("hashchange", highlightActiveLink);
window.addEventListener("hashchange", highlightActiveLink);

// دالة ذكية لمراقبة السكرول
function handleScroll() {
  // إذا كنا داخل صفحة من صفحات الناف بار (المنتجات، الموقع، التواصل)، نوقف السكرول عشان ما يلغي التفعيل
  if (
    window.location.hash === "#/products" ||
    window.location.hash === "#/location" ||
    window.location.hash === "#/contact"
  ) {
    return;
  }

  // إذا كنا داخل صفحة قسم فرعي (مثلاً الهواتف)، نلغي التفعيل عن الكل
  if (window.location.hash.startsWith("#/category/")) {
    document.querySelectorAll(".site-navbar .nav-link").forEach((link) => {
      link.classList.remove("active");
    });
    return;
  }
  const sections = [
    { id: "products-section", href: "#/products" },
    { id: "location-section", href: "#/location" },
    { id: "contact-section", href: "#/contact" },
  ];

  let currentActive = "#/"; // الافتراضي هو الرئيسية
  const scrollPosition = window.scrollY + 100; // نضيف 100 عشان نتفادى تغطية الناف بار

  // نفحص كل قسم ونشوف وين إحنا واقفين
  for (let i = 0; i < sections.length; i++) {
    const el = document.getElementById(sections[i].id);
    if (el) {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      // إذا كنا واقفين جوات القسم
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentActive = sections[i].href;
        break;
      }
    }
  }

  // إذا وصلنا لآخر الصفحة (قسم التواصل)، نأكد إن زر التواصل هو المفعل
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
    currentActive = "#/contact";
  }

  // نطبق التفعيل
  document.querySelectorAll(".site-navbar .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentHash) {
      link.classList.add("active");
    } else {
      // إذا الرابط مش مطابق لأي زر (مثلاً داخل صفحة قسم)، يلتغى التفعيل
      link.classList.remove("active");
    }
  });
}

// نربط حدث السكرول
window.removeEventListener("scroll", handleScroll);
window.addEventListener("scroll", handleScroll);

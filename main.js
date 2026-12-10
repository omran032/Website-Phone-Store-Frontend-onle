/* =========================================================
   main.js - نقطة الانطلاق + Hash Router
   ========================================================= */

import { renderNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";
import { renderHome } from "./pages/home.js";
import { renderCategory } from "./pages/category.js";

function initLayout() {
  renderNavbar();
  renderFooter();
}

function router() {
  const hash = window.location.hash || "#/";
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = "";
  // الرئيسية
  if (hash === "#/" || hash === "" || hash === "#") {
    renderHome();
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
  // صفحة قسم
  else if (hash.startsWith("#/category/")) {
    const categoryId = hash.replace("#/category/", "").split("/")[0];
    renderCategory(categoryId);
  }
  // صفحات الأقسام (تفتح الرئيسية وتنزل للقسم المطلوب)
  else if (
    hash === "#/products" ||
    hash === "#/location" ||
    hash === "#/contact"
  ) {
    renderHome();

    // ننتظر شوية لحد ما الصفحة تترسم، بعدين ننزل للقسم
    setTimeout(() => {
      let targetId = "";
      if (hash === "#/products") targetId = "products-section";
      if (hash === "#/location") targetId = "location-section";
      if (hash === "#/contact") targetId = "contact-section";

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150); // 150 جزء من الثانية كافية لترسيم الصفحة
  }
  // أي رابط غير معروف
  else {
    renderPlaceholder("404", "الصفحة غير موجودة");
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderPlaceholder(title, msg) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <section class="section" style="min-height: 60vh; display:flex; align-items:center;">
        <div class="container text-center">
            <div style="font-size:3rem; color:var(--sky); margin-bottom:1rem;">
                <i class="bi bi-cone-striped"></i>
            </div>
            <h2 class="fw-bold mb-2">${title}</h2>
            <p class="text-muted mb-4">${msg}</p>
            <a href="#/" class="btn-sky">العودة للرئيسية</a>
        </div>
    </section>
    `;
}

document.addEventListener("DOMContentLoaded", () => {
  initLayout();
  router();
  window.addEventListener("hashchange", router);
});

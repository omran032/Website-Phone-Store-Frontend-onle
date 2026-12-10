/* =========================================================
   pages/category.js - صفحة عرض منتجات قسم معيّن
   ========================================================= */

import {
  categories,
  getProductsByCategory,
  exchangeRate,
} from "../mockData.js";
import { openProductModal } from "../components/productModal.js";

let currentSort = "newest";
let currentCategoryId = null;

export function renderCategory(categoryId) {
  const app = document.getElementById("app");
  if (!app) return;

  currentCategoryId = categoryId;
  currentSort = "newest";

  const category = categories.find((c) => c.id === categoryId);
  if (!category) {
    app.innerHTML = `
        <section class="section" style="min-height:60vh;display:flex;align-items:center;">
            <div class="container text-center">
                <i class="bi bi-exclamation-circle" style="font-size:3rem;color:var(--warning);"></i>
                <h2 class="fw-bold mt-3">القسم غير موجود</h2>
                <a href="#/" class="btn-sky mt-3">العودة للرئيسية</a>
            </div>
        </section>`;
    return;
  }

  app.innerHTML = `
        <section class="category-header">
            <div class="container">
                <div class="category-header-icon">
                    <i class="bi ${category.icon}"></i>
                </div>
                <h1 class="category-header-title">${category.name}</h1>
                <p class="category-header-desc">${category.description}</p>
            </div>
        </section>

        <section class="section pt-0">
            <div class="container">
                <div class="sort-bar" id="sort-bar">
                    ${sortButton("newest", "الجديد أولاً")}
                    ${sortButton("used", "المستعمل أولاً")}
                    ${sortButton("offers", "العروض الحصرية")}
                    ${sortButton("price-desc", "الأعلى سعراً")}
                    ${sortButton("price-asc", "الأقل سعراً")}
                </div>

                <div class="products-grid" id="products-grid"></div>
            </div>
        </section>
    `;

  renderProducts();

  // ربط أزرار الترتيب
  document.querySelectorAll("#sort-bar .sort-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      document
        .querySelectorAll("#sort-bar .sort-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    });
  });
}

function sortButton(key, label) {
  const active = currentSort === key ? "active" : "";
  return `<button class="sort-pill ${active}" data-sort="${key}">${label}</button>`;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  let list = getProductsByCategory(currentCategoryId);

  // ترتيب حسب الاختيار
  switch (currentSort) {
    case "newest":
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case "used":
      list.sort((a, b) => (a.status === "used" ? -1 : 1));
      break;
    case "offers":
      list.sort(
        (a, b) => (b.offerPriceUsd ? 1 : 0) - (a.offerPriceUsd ? 1 : 0),
      );
      break;
    case "price-desc":
      list.sort(
        (a, b) =>
          (b.offerPriceUsd || b.priceUsd) - (a.offerPriceUsd || a.priceUsd),
      );
      break;
    case "price-asc":
      list.sort(
        (a, b) =>
          (a.offerPriceUsd || a.priceUsd) - (b.offerPriceUsd || b.priceUsd),
      );
      break;
  }

  if (list.length === 0) {
    grid.innerHTML = `
        <div class="empty-products">
            <i class="bi bi-inbox"></i>
            <p>لا توجد منتجات حالياً في هذا القسم</p>
        </div>`;
    return;
  }

  grid.innerHTML = list.map(productCard).join("");

  // ربط أحداث فتح التفاصيل
  grid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;
      const product = list.find((p) => p.id === id);
      if (product) openProductModal(product);
    });
  });
}

/* بطاقة المنتج داخل شبكة القسم */
function productCard(p) {
  const syp = (p.priceUsd * exchangeRate).toLocaleString("en-US");
  const offerSyp = p.offerPriceUsd
    ? (p.offerPriceUsd * exchangeRate).toLocaleString("en-US")
    : null;
  const statusLabel = p.status === "new" ? "جديد" : "مستعمل";
  const statusClass = p.status === "new" ? "badge-new" : "badge-used";

  return `
    <div class="product-card" data-id="${p.id}">
        <div class="product-image-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="badge-status ${statusClass}">${statusLabel}</span>
            ${p.offerPriceUsd ? `<span class="badge-offer">عرض</span>` : ""}
        </div>
        <div class="product-body">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-specs-mini">
                ${p.specs?.ram && p.specs.ram !== "—" ? `<span><i class="bi bi-memory"></i> ${p.specs.ram}</span>` : ""}
                ${p.specs?.storage && p.specs.storage !== "—" ? `<span><i class="bi bi-hdd"></i> ${p.specs.storage}</span>` : ""}
                ${p.specs?.camera && p.specs.camera !== "—" ? `<span><i class="bi bi-camera"></i> ${p.specs.camera}</span>` : ""}
            </div>
            <div class="product-price">
                ${
                  p.offerPriceUsd
                    ? `<span class="price-old">$${p.priceUsd}</span>
                           <span class="price-usd">$${p.offerPriceUsd}</span>`
                    : `<span class="price-usd">$${p.priceUsd}</span>`
                }
                <span class="price-syp">${offerSyp || syp} ل.س</span>
            </div>
            <small class="price-note">السعر بالليرة متغير حسب سعر الصرف</small>
            <button class="btn-sky w-100 mt-2 product-details-btn">
                التفاصيل
            </button>
        </div>
    </div>`;
}

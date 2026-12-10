/* =========================================================
   components/productModal.js - نافذة تفاصيل المنتج
   ========================================================= */

import { storeInfo, exchangeRate } from "../mockData.js";

let modalEl = null;

/* إنشاء النافذة في DOM مرة واحدة فقط */
function ensureModalExists() {
  if (modalEl) return;

  modalEl = document.createElement("div");
  modalEl.className = "product-modal-overlay";
  modalEl.id = "product-modal";
  modalEl.innerHTML = `<div class="product-modal-box"></div>`;
  document.body.appendChild(modalEl);

  // إغلاق عند الضغط على الخلفية
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  // إغلاق بزر ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* فتح النافذة بمنتج معيّن */
export function openProductModal(product) {
  ensureModalExists();

  const box = modalEl.querySelector(".product-modal-box");
  const sypPrice = (product.priceUsd * exchangeRate).toLocaleString("en-US");
  const offerSyp = product.offerPriceUsd
    ? (product.offerPriceUsd * exchangeRate).toLocaleString("en-US")
    : null;

  const whatsappMsg = encodeURIComponent(
    `مرحباً، أرغب بحجز الجهاز:\n` +
      `📱 ${product.name}\n` +
      `💰 السعر: $${product.offerPriceUsd || product.priceUsd}\n` +
      `🔖 الحالة: ${product.status === "new" ? "جديد" : "مستعمل"}`,
  );
  const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${whatsappMsg}`;

  const gallery =
    product.gallery && product.gallery.length
      ? product.gallery
      : [product.image];

  const thumbs = gallery
    .map(
      (img, i) => `
        <img src="${img}" alt="صورة ${i + 1}"
             class="modal-thumb ${i === 0 ? "active" : ""}"
             data-index="${i}" />`,
    )
    .join("");

  const specItems = Object.entries(product.specs || {})
    .filter(([, v]) => v && v !== "—")
    .map(
      ([key, val]) => `
        <div class="spec-item">
            <i class="bi ${specIcon(key)}"></i>
            <span class="spec-label">${specLabel(key)}</span>
            <span class="spec-value">${val}</span>
        </div>`,
    )
    .join("");

  const colors = (product.colors || [])
    .map((c) => `<span class="color-chip">${c}</span>`)
    .join("");

  box.innerHTML = `
        <button class="modal-close" aria-label="إغلاق">
            <i class="bi bi-x-lg"></i>
        </button>

        <div class="modal-grid">
            <!-- معرض الصور -->
            <div class="modal-gallery">
                <div class="modal-main-image">
                    <img id="modal-main-img" src="${gallery[0]}" alt="${product.name}" />
                </div>
                ${gallery.length > 1 ? `<div class="modal-thumbs">${thumbs}</div>` : ""}
            </div>

            <!-- التفاصيل -->
            <div class="modal-details">
                <div class="d-flex gap-2 mb-2">
                    <span class="modal-badge ${product.status === "new" ? "badge-new" : "badge-used"}">
                        ${product.status === "new" ? "جديد" : "مستعمل"}
                    </span>
                    ${product.offerPriceUsd ? `<span class="modal-badge" style="background: #d9534f;">عرض</span>` : ""}
                </div>
                
                <h2 class="modal-title">${product.name}</h2>
                <p class="modal-brand">${product.brand}</p>

                <div class="modal-price-block">
                    ${
                      product.offerPriceUsd
                        ? `<div class="modal-price-old">$${product.priceUsd}</div>`
                        : ""
                    }
                    <div class="modal-price-usd">$${product.offerPriceUsd || product.priceUsd}</div>
                    <div class="modal-price-syp">${offerSyp || sypPrice} ل.س</div>
                    <small class="modal-price-note">السعر بالليرة متغير حسب سعر الصرف</small>
                </div>

                <p class="modal-desc">${product.description}</p>

                ${specItems ? `<div class="modal-specs">${specItems}</div>` : ""}

                ${
                  colors
                    ? `<div class="modal-colors">
                             <span class="colors-label">الألوان المتاحة:</span>
                             <div class="colors-list">${colors}</div>
                           </div>`
                    : ""
                }

                <a href="${whatsappUrl}" target="_blank" rel="noopener"
                   class="btn-whatsapp-order">
                    <i class="bi bi-whatsapp"></i>
                    اطلب أو احجز الجهاز عبر واتساب
                </a>
            </div>
        </div>
    `;

  // ربط الأحداث
  box.querySelector(".modal-close").addEventListener("click", closeModal);

  box.querySelectorAll(".modal-thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const idx = parseInt(thumb.dataset.index, 10);
      box.querySelector("#modal-main-img").src = gallery[idx];
      box
        .querySelectorAll(".modal-thumb")
        .forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  // إظهار النافذة
  modalEl.classList.add("show");
  document.body.style.overflow = "hidden";

  // إضافة حالة جديدة لتاريخ المتصفح عشان زر الرجوع يشتغل
  history.pushState({ modalOpen: true }, "");
}

export function closeModal(isBackButton = false) {
  if (!modalEl) return;
  modalEl.classList.remove("show");
  document.body.style.overflow = "";

  // إذا تم الإغلاق عن طريق زر "X" أو الخلفية، نرجع خطوة للخلف بالتاريخ
  // عشان نمسح الحالة يلي أضفناها لما فتحنا النافذة
  if (!isBackButton && history.state && history.state.modalOpen) {
    history.back();
  }
}

// الاستماع لزر الرجوع تبع الهاتف/المتصفح
window.addEventListener("popstate", () => {
  if (modalEl && modalEl.classList.contains("show")) {
    closeModal(true); // نمرر true عشان ما يكرر الرجوع بالتاريخ
  }
});

/* أيقونات المواصفات */
function specIcon(key) {
  const map = {
    screen: "bi-phone",
    cpu: "bi-cpu",
    ram: "bi-memory",
    storage: "bi-hdd",
    camera: "bi-camera",
    battery: "bi-battery-charging",
  };
  return map[key] || "bi-gear";
}

function specLabel(key) {
  const map = {
    screen: "الشاشة",
    cpu: "المعالج",
    ram: "الرام",
    storage: "التخزين",
    camera: "الكاميرا",
    battery: "البطارية",
  };
  return map[key] || key;
}
